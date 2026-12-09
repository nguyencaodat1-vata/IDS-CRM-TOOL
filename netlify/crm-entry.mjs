import { envStorage } from 'cloudflare:workers';
import worker from '../worker/standalone';
import { getSqlEngine, openDatabaseBindings } from 'virtual:sql-runtime';

function readBlobsContext() {
  const g = globalThis;
  const raw =
    (typeof g.netlifyBlobsContext === 'string' && g.netlifyBlobsContext) ||
    g.Netlify?.env?.get?.('NETLIFY_BLOBS_CONTEXT') ||
    process.env.NETLIFY_BLOBS_CONTEXT ||
    '';
  if (!raw) return null;
  try {
    const parsed = JSON.parse(Buffer.from(raw, 'base64').toString('utf8'));
    if (parsed?.siteID && parsed?.token) return parsed;
  } catch {}
  return null;
}

const STORE_NAME = 'site:ids-crm-v1';

function createNetlifyBlobsStore(ctx) {
  const edgeBase = ctx.uncachedEdgeURL || ctx.edgeURL;
  const apiBase = ctx.apiURL || ['https:', '', 'api.netlify.com'].join('/');
  const auth = { authorization: `Bearer ${ctx.token}` };

  async function resolveEndpoint(method, key) {
    const encodedKey = encodeURIComponent(key);
    if (edgeBase) {
      const u = new URL(`/${ctx.siteID}/${STORE_NAME}/${encodedKey}`, edgeBase);
      return { url: u.toString(), headers: { ...auth } };
    }
    const apiUrl = new URL(`/api/v1/blobs/${ctx.siteID}/${STORE_NAME}/${encodedKey}`, apiBase);
    if (method === 'DELETE' || method === 'HEAD') {
      return { url: apiUrl.toString(), headers: { ...auth } };
    }
    const signedRes = await fetch(apiUrl.toString(), {
      method,
      headers: { ...auth, accept: 'application/json;type=signed-url' }
    });
    if (signedRes.status === 404) {
      return { url: '', headers: {} };
    }
    if (!signedRes.ok) {
      throw new Error(`Netlify Blobs signed URL error: ${signedRes.status}`);
    }
    const { url } = await signedRes.json();
    return { url, headers: {} };
  }

  return {
    async getWithEtag(key) {
      const { url, headers } = await resolveEndpoint('GET', key);
      if (!url) return { bytes: null, etag: null };
      const res = await fetch(url, { method: 'GET', headers });
      if (res.status === 404) {
        await res.body?.cancel().catch(() => {});
        return { bytes: null, etag: null };
      }
      if (!res.ok) {
        const txt = await res.text().catch(() => '');
        throw new Error(`Netlify Blobs GET failed (${res.status}): ${txt}`);
      }
      const etag = res.headers.get('etag');
      const buf = new Uint8Array(await res.arrayBuffer());
      return { bytes: buf, etag };
    },
    async put(key, bytes, opts = {}) {
      const { url, headers } = await resolveEndpoint('PUT', key);
      const reqHeaders = {
        ...headers,
        'cache-control': 'max-age=0, stale-while-revalidate=60',
        'content-type': 'application/octet-stream'
      };
      if (opts.ifMatch) reqHeaders['if-match'] = opts.ifMatch;
      else if (opts.ifNoneMatch) reqHeaders['if-none-match'] = '*';
      const res = await fetch(url, {
        method: 'PUT',
        headers: reqHeaders,
        body: bytes
      });
      await res.body?.cancel().catch(() => {});
      if (res.status === 412 || res.status === 409) return false;
      if (!res.ok) throw new Error(`Netlify Blobs PUT failed (${res.status})`);
      return true;
    },
    async del(key) {
      const { url, headers } = await resolveEndpoint('DELETE', key);
      if (!url) return;
      const res = await fetch(url, { method: 'DELETE', headers });
      await res.body?.cancel().catch(() => {});
    }
  };
}

async function createLocalFsStore() {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const crypto = await import('node:crypto');
  const dir = process.env.IDS_LOCAL_BLOBS_DIR || '/tmp/ids-netlify-blobs';
  fs.mkdirSync(dir, { recursive: true });
  const fileOf = k => path.join(dir, Buffer.from(k).toString('hex') + '.bin');
  const tagOf = b => '"' + crypto.createHash('sha1').update(b).digest('hex') + '"';

  return {
    async getWithEtag(key) {
      const f = fileOf(key);
      if (!fs.existsSync(f)) return { bytes: null, etag: null };
      const bytes = new Uint8Array(fs.readFileSync(f));
      return { bytes, etag: tagOf(bytes) };
    },
    async put(key, bytes, opts = {}) {
      const f = fileOf(key);
      const exists = fs.existsSync(f);
      if (opts.ifNoneMatch && exists) return false;
      if (opts.ifMatch) {
        if (!exists) return false;
        const cur = new Uint8Array(fs.readFileSync(f));
        if (tagOf(cur) !== opts.ifMatch) return false;
      }
      fs.writeFileSync(f, bytes);
      return true;
    },
    async del(key) {
      const f = fileOf(key);
      if (fs.existsSync(f)) fs.rmSync(f, { force: true });
    }
  };
}

function createBlobR2Bucket(store) {
  return {
    async put(key, value) {
      let bytes;
      if (value instanceof Uint8Array) bytes = value;
      else if (value instanceof ArrayBuffer) bytes = new Uint8Array(value);
      else if (ArrayBuffer.isView(value)) bytes = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
      else if (value instanceof Blob) bytes = new Uint8Array(await value.arrayBuffer());
      else if (typeof value === 'string') bytes = new TextEncoder().encode(value);
      else if (value) bytes = new Uint8Array(await new Response(value).arrayBuffer());
      else bytes = new Uint8Array(0);
      await store.put('photo:' + key, bytes);
      return null;
    },
    async get(key) {
      const { bytes } = await store.getWithEtag('photo:' + key);
      if (!bytes) return null;
      return { body: bytes };
    },
    async delete(keys) {
      const list = Array.isArray(keys) ? keys : [keys];
      await Promise.all(list.map(k => store.del('photo:' + k)));
    }
  };
}

const DEFAULT_GH_PAGES_ORIGIN = ['https:', '', 'nguyencaodat1-vata.github.io'].join('/');

export default async function handler(request, context) {
  if (context?.blobs && !globalThis.netlifyBlobsContext) {
    globalThis.netlifyBlobsContext = context.blobs;
  }
  const blobsCtx = readBlobsContext();
  const store = blobsCtx ? createNetlifyBlobsStore(blobsCtx) : await createLocalFsStore();
  const SQL = await getSqlEngine();

  const isMutating = request.method === 'POST';
  const bodyBuffer = isMutating ? await request.arrayBuffer() : null;
  const maxAttempts = isMutating ? 4 : 1;

  const configuredCors = [DEFAULT_GH_PAGES_ORIGIN, process.env.IDS_CORS_ORIGIN || '']
    .filter(Boolean)
    .join(',');

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const { bytes: initialBytes, etag } = await store.getWithEtag('db.sqlite');
    const { DB, sql, getWriteCount } = openDatabaseBindings(SQL, initialBytes);
    try {
      const runtimeEnv = {
        ...process.env,
        DB,
        BUCKET: createBlobR2Bucket(store),
        IDS_CORS_ORIGIN: configuredCors
      };

      const clonedReq = new Request(request.url, {
        method: request.method,
        headers: request.headers,
        body: bodyBuffer !== null ? bodyBuffer.slice(0) : undefined
      });

      const response = await envStorage.run(runtimeEnv, () => worker.fetch(clonedReq, runtimeEnv));

      if (getWriteCount() > 0) {
        const exported = sql.export();
        const saved = await store.put(
          'db.sqlite',
          exported,
          etag ? { ifMatch: etag } : { ifNoneMatch: true }
        );
        if (!saved && attempt + 1 < maxAttempts) {
          continue;
        }
      }
      return response;
    } finally {
      sql.close();
    }
  }

  return Response.json(
    { error: 'Hệ thống đang xử lý đồng thời nhiều cập nhật. Vui lòng thử lại ngay.' },
    { status: 409 }
  );
}

export const config = {
  path: '/*'
};

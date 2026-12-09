import { env } from 'cloudflare:workers';
import seed from '../ui/seed.json';
import { ensureUsernames, resolveSession } from '../app/roles';
import { GET, POST, OPTIONS, HEAD } from '../app/[[...path]]/route';

let schemaReady: Promise<void> | null = null;
async function ensureSchema(database: D1Database): Promise<void> {
  if (!schemaReady) {
    schemaReady = database.batch([
      database.prepare(
        'CREATE TABLE IF NOT EXISTS crm_records (kind TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, version INTEGER NOT NULL, PRIMARY KEY (kind, id))'
      ),
      database.prepare(
        'CREATE TABLE IF NOT EXISTS crm_blobs (key TEXT PRIMARY KEY NOT NULL, body TEXT NOT NULL, updated_at TEXT NOT NULL)'
      )
    ]).then(() => undefined).catch(err => {
      schemaReady = null;
      throw err;
    });
  }
  return schemaReady;
}

function bytesToBase64(bytes: Uint8Array): string {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

function base64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function createD1PhotoBucket(database: D1Database): R2Bucket {
  const fallback = {
    async put(key: string, value: ReadableStream | ArrayBuffer | ArrayBufferView | string | null | Blob) {
      let bytes: Uint8Array;
      if (value instanceof Uint8Array) bytes = value;
      else if (value instanceof ArrayBuffer) bytes = new Uint8Array(value);
      else if (ArrayBuffer.isView(value)) bytes = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
      else if (value instanceof Blob) bytes = new Uint8Array(await value.arrayBuffer());
      else if (typeof value === 'string') bytes = new TextEncoder().encode(value);
      else if (value) bytes = new Uint8Array(await new Response(value).arrayBuffer());
      else bytes = new Uint8Array(0);
      await database
        .prepare('INSERT OR REPLACE INTO crm_blobs(key,body,updated_at) VALUES(?,?,?)')
        .bind(key, bytesToBase64(bytes), new Date().toISOString())
        .run();
      return null as unknown as R2Object;
    },
    async get(key: string) {
      const row = await database.prepare('SELECT body FROM crm_blobs WHERE key=?').bind(key).first<{ body: string }>();
      if (!row?.body) return null;
      return { body: base64ToBytes(row.body) } as unknown as R2ObjectBody;
    },
    async delete(keys: string | string[]) {
      const list = Array.isArray(keys) ? keys : [keys];
      if (!list.length) return;
      await database.batch(list.map(k => database.prepare('DELETE FROM crm_blobs WHERE key=?').bind(k)));
    }
  };
  return fallback as unknown as R2Bucket;
}

function parseOrigins(raw?: string): string[] {
  return (raw || '').split(',').map(s => s.trim().replace(/\/$/, '')).filter(Boolean);
}

function corsHeaders(request: Request, runtimeEnv: Cloudflare.Env): Record<string, string> {
  const origin = request.headers.get('origin')?.trim().replace(/\/$/, '');
  const allowed = [...parseOrigins(runtimeEnv.IDS_CORS_ORIGIN), ...parseOrigins(runtimeEnv.IDS_TRUSTED_ORIGIN)];
  if (!origin || !allowed.includes(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-IDS-Session',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

const worker = {
  async fetch(request: Request, runtimeEnv: Cloudflare.Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const cors = corsHeaders(request, runtimeEnv);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method === 'GET' && path === '/favicon.ico') {
      return new Response(null, { status: 204 });
    }
    if (request.method === 'GET' && path === '/api/health') {
      const d1Bound = Boolean(runtimeEnv.DB);
      const r2Bound = Boolean(runtimeEnv.BUCKET);
      let needsBootstrap = false;
      if (d1Bound) {
        await ensureSchema(runtimeEnv.DB!);
        await ensureUsernames(runtimeEnv.DB!, seed.sales);
        const s = await resolveSession(request, runtimeEnv.DB!, (runtimeEnv.IDS_ADMIN_EMAIL || '').trim().toLowerCase(), seed.sales, {
          adminPassword: runtimeEnv.IDS_ADMIN_PASSWORD,
          authSecret: runtimeEnv.IDS_AUTH_SECRET,
          allowGatewayIdentity: false
        });
        needsBootstrap = Boolean(s.needsBootstrap);
      }
      return Response.json(
        {
          ok: d1Bound,
          service: 'ids-crm-tool',
          d1Bound,
          r2Bound,
          photoStorage: r2Bound ? 'r2' : 'd1',
          needsBootstrap,
          standaloneReady: d1Bound
        },
        { status: d1Bound ? 200 : 503, headers: { 'cache-control': 'no-store', ...cors } }
      );
    }

    if (!runtimeEnv.DB) {
      return Response.json(
        { error: 'Máy chủ Worker chưa gắn cơ sở dữ liệu D1 (binding: DB). Hãy gắn D1 trong Cloudflare Worker -> Settings -> Bindings.' },
        { status: 503, headers: { 'cache-control': 'no-store', ...cors } }
      );
    }

    await ensureSchema(runtimeEnv.DB);
    if (!runtimeEnv.BUCKET) {
      const fallbackBucket = createD1PhotoBucket(runtimeEnv.DB);
      try {
        (runtimeEnv as { BUCKET?: R2Bucket }).BUCKET = fallbackBucket;
      } catch {}
      try {
        (env as { BUCKET?: R2Bucket }).BUCKET = fallbackBucket;
      } catch {}
    }

    // Allow localhost HTTP during local wrangler dev while enforcing HTTPS on all public hosts
    let forwarded = request;
    if (url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
      const httpsUrl = new URL(request.url);
      httpsUrl.protocol = 'https:';
      const headers = new Headers(request.headers);
      const orig = headers.get('origin');
      if (orig === url.origin) headers.set('origin', httpsUrl.origin);
      forwarded = new Request(httpsUrl.toString(), {
        method: request.method,
        headers,
        body: ['GET', 'HEAD'].includes(request.method) ? undefined : request.body,
        // @ts-expect-error duplex is supported in Workers runtime for streaming request bodies
        duplex: 'half'
      });
    }

    if (forwarded.method === 'HEAD') return HEAD(forwarded);
    if (forwarded.method === 'POST') return POST(forwarded);
    return GET(forwarded);
  }
};

export default worker;

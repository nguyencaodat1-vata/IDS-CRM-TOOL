/* Runtime máy chủ IDS CRM chính thức tích hợp trên trình duyệt (SQLite WASM + IndexedDB bền vững)
   và tự động chuyển tiếp sang máy chủ đám mây HTTPS khi được cấu hình trong mục Máy chủ CRM. */
(() => {
  'use strict';
  const runtimeBase = new URL('./', document.currentScript.src);
  const appBase = new URL('../', runtimeBase);
  const siteBase = new URL('../', appBase);
  const TOKEN_KEY = 'ids-crm-auth-token';
  const SERVER_KEY = 'ids-crm-server-url';
  const LOCAL_ORIGIN = ['https:', '', 'ids-crm.local'].join('/');
  const SHORT_ALIASES = {
    salerep: 'salerep01',
    saleadmin: 'saleadmin01',
    giamsat: 'giamsat01',
    giamdoc: 'giamdoc01'
  };
  const folder = location.pathname.slice(appBase.pathname.length).split('/')[0] || 'login';

  function getStoredToken() {
    try {
      return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY) || '';
    } catch {
      return '';
    }
  }

  function setStoredToken(token) {
    try {
      if (token) {
        sessionStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(TOKEN_KEY, token);
      } else {
        sessionStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(TOKEN_KEY);
      }
    } catch {}
  }

  function getRemoteServer() {
    try {
      const raw = String(localStorage.getItem(SERVER_KEY) || '').trim().replace(/\/+$/, '');
      return /^https?:\/\//i.test(raw) ? raw : '';
    } catch {
      return '';
    }
  }

  const remoteOrigin = getRemoteServer();
  if (folder !== 'login' && !getStoredToken() && !remoteOrigin) {
    location.replace(appBase.href + 'login/?return_to=' + encodeURIComponent('/' + folder));
    return;
  }

  document.addEventListener(
    'submit',
    e => {
      const form = e.target;
      if (form && (form.id === 'logoutForm' || form.id === 'logout-form')) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const tok = getStoredToken();
        setStoredToken('');
        if (remoteOrigin && tok) {
          fetch(remoteOrigin + '/api/auth/logout', {
            method: 'POST',
            headers: { Authorization: 'Bearer ' + tok },
            mode: 'cors'
          }).catch(() => {});
        }
        location.replace(appBase.href + 'login/');
      }
    },
    true
  );

  const nativeFetch = window.fetch.bind(window);
  let runtimeModules = null;

  async function loadLocalEngine() {
    const [dbMod, workerMod] = await Promise.all([
      import(new URL('app-database.js', runtimeBase).href),
      import(new URL('standalone.js', runtimeBase).href)
    ]);
    return { dbMod, workerMod };
  }

  function normalizeApiUrl(rawUrl) {
    const parsed = new URL(rawUrl, location.href);
    if (parsed.origin !== location.origin) return null;
    let p = parsed.pathname;
    if (p.startsWith(appBase.pathname + 'api/')) {
      p = '/' + p.slice(appBase.pathname.length);
    } else if (p.startsWith(siteBase.pathname + 'api/')) {
      p = '/' + p.slice(siteBase.pathname.length);
    }
    if (!p.startsWith('/api/')) return null;
    return { apiPath: p + parsed.search };
  }

  async function normalizeLoginBody(apiPath, method, bodyBuf) {
    if (method !== 'POST' || apiPath !== '/api/auth/login' || !bodyBuf) return bodyBuf;
    try {
      const parsed = JSON.parse(new TextDecoder().decode(bodyBuf));
      const u = String(parsed?.username || '').trim().toLowerCase();
      if (u && Object.hasOwn(SHORT_ALIASES, u)) {
        parsed.username = SHORT_ALIASES[u];
        return new TextEncoder().encode(JSON.stringify(parsed)).buffer;
      }
    } catch {}
    return bodyBuf;
  }

  window.fetch = async function idsProductionFetch(input, options = {}) {
    const rawUrl = input instanceof Request ? input.url : String(input);
    const norm = normalizeApiUrl(rawUrl);
    if (!norm) return nativeFetch(input, options);

    const baseReq = new Request(input instanceof Request ? input : new URL(rawUrl, location.href).href, options);
    const headers = new Headers(baseReq.headers);
    const tok = getStoredToken();
    if (tok && !headers.has('Authorization')) {
      headers.set('Authorization', 'Bearer ' + tok);
    }

    const rawBody = ['GET', 'HEAD', 'OPTIONS'].includes(baseReq.method) ? undefined : await baseReq.arrayBuffer();
    const bodyBuf = await normalizeLoginBody(norm.apiPath, baseReq.method, rawBody);

    const activeRemote = getRemoteServer();
    if (activeRemote) {
      const res = await nativeFetch(activeRemote + norm.apiPath, {
        method: baseReq.method,
        headers,
        body: bodyBuf,
        mode: 'cors',
        cache: 'no-store'
      });
      if (res.ok && norm.apiPath.startsWith('/api/auth/')) {
        const cloned = res.clone();
        cloned.json().then(d => { if (d && d.token) setStoredToken(d.token); }).catch(() => {});
      }
      if (res.status === 401 && folder !== 'login' && !norm.apiPath.startsWith('/api/auth/')) {
        setStoredToken('');
        location.replace(appBase.href + 'login/?return_to=' + encodeURIComponent('/' + folder));
      }
      return res;
    }

    try {
      runtimeModules ||= loadLocalEngine().catch(err => {
        runtimeModules = null;
        throw err;
      });
      const { dbMod, workerMod } = await runtimeModules;
      const syntheticUrl = LOCAL_ORIGIN + norm.apiPath;
      if (!headers.has('Origin')) headers.set('Origin', LOCAL_ORIGIN);

      const res = await dbMod.withProductionDatabase(
        ({ DB, BUCKET }) => {
          const req = new Request(syntheticUrl, {
            method: baseReq.method,
            headers,
            body: bodyBuf
          });
          return workerMod.dispatchStandalone(req, { DB, BUCKET });
        },
        dbMod.initializeStarterAccounts
      );

      if (res.ok && norm.apiPath.startsWith('/api/auth/')) {
        const cloned = res.clone();
        cloned.json().then(d => { if (d && d.token) setStoredToken(d.token); }).catch(() => {});
      }
      if (res.status === 401 && folder !== 'login' && !norm.apiPath.startsWith('/api/auth/')) {
        setStoredToken('');
        location.replace(appBase.href + 'login/?return_to=' + encodeURIComponent('/' + folder));
      }
      return res;
    } catch (err) {
      if (err && err.status === 409) return Response.json({ error: err.message }, { status: 409 });
      console.error('IDS CRM runtime error:', err);
      return Response.json(
        { error: 'Chưa mở được cơ sở dữ liệu SQLite trên trình duyệt. Hãy kiểm tra quyền lưu dữ liệu trang web.' },
        { status: 503 }
      );
    }
  };

  const marker = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=#ids-app-photo-';
  const media = new Map();
  const validPath = value => /^\/api\/(photo\/[a-zA-Z0-9-]+|proposals\/[a-zA-Z0-9-]+\/photos\/[a-fA-F0-9-]+)$/.test(value);
  window.demoMediaUrl = value => (validPath(value) ? media.get(value)?.url || marker + encodeURIComponent(value) : '');

  function loadMedia(path) {
    if (media.has(path)) return media.get(path).promise;
    const entry = {};
    entry.promise = (async () => {
      const response = await window.fetch(path);
      if (!response.ok) throw new Error('Ảnh chưa tải được.');
      entry.url = URL.createObjectURL(await response.blob());
      return entry.url;
    })().catch(err => {
      media.delete(path);
      throw err;
    });
    media.set(path, entry);
    return entry.promise;
  }

  function updateImage(element) {
    const attr = element.tagName === 'IMG' ? 'src' : 'href';
    const address = element.getAttribute(attr);
    if (!address || !address.startsWith(marker)) return;
    const path = decodeURIComponent(address.slice(marker.length));
    if (!validPath(path)) return;
    loadMedia(path)
      .then(url => {
        if (element.getAttribute(attr) === address) element.setAttribute(attr, url);
      })
      .catch(() => {});
  }

  function scanImages(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.tagName === 'IMG' || node.tagName === 'A') updateImage(node);
    for (const child of node.querySelectorAll?.('img,a') || []) updateImage(child);
  }

  window.addEventListener('DOMContentLoaded', () => {
    scanImages(document.documentElement);
    new MutationObserver(records => {
      for (const rec of records) {
        if (rec.type === 'attributes') updateImage(rec.target);
        else for (const added of rec.addedNodes) scanImages(added);
      }
    }).observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['src', 'href']
    });

    const bar = document.querySelector('[data-app-storage-bar]');
    if (!bar) return;
    const modeLabel = bar.querySelector('[data-storage-label]');
    const statusEl = bar.querySelector('[data-storage-status]');
    const exportBtn = bar.querySelector('[data-export-sqlite]');
    const importBtn = bar.querySelector('[data-import-sqlite]');
    const fileInput = bar.querySelector('[data-sqlite-input]');
    const activeSrv = getRemoteServer();

    if (activeSrv) {
      let host = activeSrv;
      try { host = new URL(activeSrv).host; } catch {}
      if (modeLabel) modeLabel.textContent = 'Máy chủ đám mây đang kết nối: ' + host;
      if (exportBtn) exportBtn.hidden = true;
      if (importBtn) importBtn.hidden = true;
    } else {
      if (modeLabel) modeLabel.textContent = 'Máy chủ IDS CRM chính thức · Cơ sở dữ liệu SQLite bền vững';
      exportBtn?.addEventListener('click', async () => {
        try {
          runtimeModules ||= loadLocalEngine();
          const { dbMod } = await runtimeModules;
          const bytes = await dbMod.exportProductionSnapshot();
          const blob = new Blob([bytes], { type: 'application/vnd.sqlite3' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'ids-crm-' + new Date().toISOString().slice(0, 10) + '.sqlite';
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 2000);
          if (statusEl) statusEl.textContent = 'Đã xuất bản sao lưu SQLite.';
        } catch (err) {
          if (statusEl) statusEl.textContent = 'Không thể xuất tệp SQLite: ' + (err?.message || err);
        }
      });
      importBtn?.addEventListener('click', () => fileInput?.click());
      fileInput?.addEventListener('change', async () => {
        const file = fileInput.files?.[0];
        fileInput.value = '';
        if (!file) return;
        try {
          const buf = new Uint8Array(await file.arrayBuffer());
          const header = new TextDecoder().decode(buf.slice(0, 15));
          if (header !== 'SQLite format 3') throw new Error('Tệp không đúng định dạng cơ sở dữ liệu SQLite 3.');
          runtimeModules ||= loadLocalEngine();
          const { dbMod } = await runtimeModules;
          await dbMod.importProductionSnapshot(buf);
          if (statusEl) statusEl.textContent = 'Đã khôi phục cơ sở dữ liệu SQLite. Đang tải lại…';
          setTimeout(() => location.reload(), 400);
        } catch (err) {
          if (statusEl) statusEl.textContent = 'Lỗi khôi phục: ' + (err?.message || err);
        }
      });
    }
  });
})();

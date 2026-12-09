/* The CRM screens call their normal API. On the public demo those requests
   run against a separate database and photo store in this browser. */
(() => {
  'use strict';
  document.documentElement.dataset.demo = 'true';
  const runtime = new URL('./', document.currentScript.src);
  const base = new URL('../', runtime);
  const allowedFolders = {
    'adminroot.demo': ['accounts', 'director', 'supervisor', 'admin', 'sale'],
    'giamdoc.demo': ['director'],
    'saleadmin.demo': ['admin'],
    'giamsat.demo': ['supervisor'],
    'salerep.demo': ['sale']
  };
  const chooserRole = { accounts: 'root', admin: 'saleadmin', director: 'director', supervisor: 'supervisor', sale: 'sale' };
  const folder = location.pathname.slice(base.pathname.length).split('/')[0];
  function currentUser() {
    try { return sessionStorage.getItem('ids-crm-demo-session-v1'); }
    catch { return null; }
  }
  function signedIn() {
    const user = currentUser();
    return Object.hasOwn(allowedFolders, user) && allowedFolders[user].includes(folder);
  }
  function checkPage() {
    if (signedIn()) return true;
    location.replace(base.href + '?role=' + encodeURIComponent(chooserRole[folder] || ''));
    return false;
  }
  if (!checkPage()) return;
  window.addEventListener('pageshow', checkPage);
  const nativeFetch = window.fetch.bind(window);
  const team = window.idsDemoTeam;
  let lastHidden = null;
  document.addEventListener('visibilitychange', () => {
    if (!team?.active() || !signedIn()) return;
    if (document.hidden) { lastHidden = Date.now(); return; }
    const editing = document.querySelector('dialog[open]') || document.activeElement?.matches('input,textarea,select,[contenteditable="true"]');
    if (lastHidden && Date.now() - lastHidden > 15000 && !editing) location.reload();
    lastHidden = null;
  });
  let modules;
  async function setup() {
    const [engine, backend, fixture, seedResponse] = await Promise.all([
      import(new URL('database.js', runtime).href),
      import(new URL('backend.js', runtime).href),
      import(new URL('fixtures.js', runtime).href),
      nativeFetch(new URL('seed.json', runtime))
    ]);
    if (!seedResponse.ok) throw new Error('Không tải được dữ liệu mẫu.');
    const seed = await seedResponse.json();
    async function initialize({ DB, BUCKET }) {
      let previous = null;
      try {
        const raw = localStorage.getItem('ids.crm.public-demo.workspace.v1');
        if (raw) previous = JSON.parse(raw);
      } catch { /* First visit or unavailable storage. */ }
      const data = await fixture.buildFixtures(previous);
      const rows = [...data.rows, ...backend.demoGrants].map(row =>
        DB.prepare('INSERT OR IGNORE INTO crm_records (kind,id,data,version) VALUES (?,?,?,?)')
          .bind(row.kind, row.id, JSON.stringify(row.data), row.version ?? 1));
      await DB.batch(rows);
      for (const photo of data.photos) {
        const source = photo.dataUrl || photo.url;
        const uri = new URL(source, runtime);
        if (uri.protocol !== 'data:' && !uri.href.startsWith(runtime.href)) throw new Error('Nguồn ảnh mẫu chưa hợp lệ.');
        const response = await nativeFetch(uri);
        if (!response.ok) throw new Error('Không đọc được ảnh mẫu.');
        let image = await response.blob();
        const builtInDiagram = !photo.dataUrl && uri.origin === location.origin && uri.pathname.endsWith('.svg');
        if (builtInDiagram || ['image/png', 'image/webp'].includes(image.type)) {
          const objectUrl = URL.createObjectURL(image);
          try {
            const picture = new Image();
            picture.src = objectUrl;
            await picture.decode();
            const canvas = document.createElement('canvas');
            canvas.width = picture.naturalWidth;
            canvas.height = picture.naturalHeight;
            canvas.getContext('2d').drawImage(picture, 0, 0);
            image = await new Promise((resolve, reject) => canvas.toBlob(
              blob => blob ? resolve(blob) : reject(new Error('Không chuyển được ảnh demo.')), 'image/jpeg', 0.88));
          } finally { URL.revokeObjectURL(objectUrl); }
        }
        await BUCKET.put(photo.key, image, { httpMetadata: { contentType: 'image/jpeg' } });
      }
    }
    return request => {
      const actor = currentUser();
      if (!signedIn()) return Response.json({ error: 'Vui lòng đăng nhập lại bản demo.' }, { status: 401 });
      return engine.withDemoDatabase(
        bindings => backend.createBackend({ ...bindings, seed })(request, actor),
        initialize
      );
    };
  }

  window.fetch = async function demoFetch(input, options) {
    const path = new URL(input instanceof Request ? input.url : input, location.href);
    if (path.origin !== location.origin || !path.pathname.startsWith('/api/')) {
      return nativeFetch(input, options);
    }
    if (!signedIn()) return Response.json({ error: 'Vui lòng đăng nhập lại bản demo.' }, { status: 401 });
    if (team?.active()) {
      const token = team.bearer();
      if (!token) {
        team.expire();
        return Response.json({ error: 'Vui lòng đăng nhập lại vào nhóm demo.' }, { status: 401 });
      }
      const request = new Request(input instanceof Request ? input : path.href, options);
      const headers = new Headers({ 'X-IDS-Demo-Session': token });
      const type = request.headers.get('Content-Type');
      if (type) headers.set('Content-Type', type);
      try {
        const response = await nativeFetch(new URL(path.pathname + path.search, team.origin), {
          method: request.method, headers, credentials: 'omit', cache: 'no-store', redirect: 'error', referrerPolicy: 'no-referrer',
          body: ['GET', 'HEAD'].includes(request.method) ? undefined : await request.blob()
        });
        if (response.status === 401) team.expire();
        return response;
      } catch {
        return Response.json({ error: 'Chưa kết nối được nhóm demo. Kiểm tra mạng rồi tải lại dữ liệu trước khi thử lại.' }, { status: 503 });
      }
    }
    try {
      modules ||= setup().catch(error => { modules = null; throw error; });
      const dispatch = await modules;
      const request = new Request(input instanceof Request ? input : path.href, options);
      return await dispatch(request);
    } catch (error) {
      if (error?.status === 409) return Response.json({ error: error.message }, { status: 409 });
      console.warn('IDS CRM demo: lỗi xử lý dữ liệu trên thiết bị.', error);
      return Response.json({ error: 'Trình duyệt chưa mở hoặc lưu được dữ liệu demo. Kiểm tra dung lượng, cho phép lưu dữ liệu trang web và tải lại trang.' }, { status: 503 });
    }
  };

  const marker = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=#ids-photo-';
  const media = new Map();
  const validPath = value => /^\/api\/(photo\/[a-zA-Z0-9-]+|proposals\/[a-zA-Z0-9-]+\/photos\/[a-fA-F0-9-]+)$/.test(value);
  window.demoMediaUrl = value => validPath(value) ? (media.get(value)?.url || marker + encodeURIComponent(value)) : '';
  function loadMedia(path) {
    if (media.has(path)) return media.get(path).promise;
    const entry = {};
    entry.promise = (async () => {
      const response = await window.fetch(path);
      if (!response.ok) throw new Error('Ảnh chưa tải được.');
      entry.url = URL.createObjectURL(await response.blob());
      return entry.url;
    })().catch(error => { media.delete(path); throw error; });
    media.set(path, entry);
    return entry.promise;
  }
  function updateImage(element) {
    const attr = element.tagName === 'IMG' ? 'src' : 'href';
    const address = element.getAttribute(attr);
    if (!address?.startsWith(marker)) return;
    const path = decodeURIComponent(address.slice(marker.length));
    if (!validPath(path)) return;
    loadMedia(path).then(url => {
      if (element.getAttribute(attr) === address) element.setAttribute(attr, url);
    }).catch(() => {
      if (element.isConnected) element.setAttribute('title', 'Ảnh chưa tải được. Vui lòng tải lại trang.');
    });
  }
  const selector = 'img[src^="data:image/gif;base64,"][src*="#ids-photo-"],a[href^="data:image/gif;base64,"][href*="#ids-photo-"]';
  new MutationObserver(mutations => {
    for (const mutation of mutations) {
      if (mutation.type === 'attributes') { updateImage(mutation.target); continue; }
      for (const node of mutation.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches(selector)) updateImage(node);
        node.querySelectorAll(selector).forEach(updateImage);
      }
    }
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['href', 'src'] });
  document.addEventListener('click', event => {
    const anchor = event.target.closest?.('a');
    const address = anchor?.getAttribute('href');
    if (address?.startsWith(marker)) {
      event.preventDefault();
      const viewer = window.open('about:blank', '_blank');
      if (!viewer) return;
      viewer.opener = null;
      viewer.document.title = 'Ảnh CRM demo';
      viewer.document.body.textContent = 'Đang mở ảnh…';
      loadMedia(decodeURIComponent(address.slice(marker.length))).then(url => viewer.location.replace(url))
        .catch(() => { if (!viewer.closed) viewer.document.body.textContent = 'Ảnh chưa tải được.'; });
    }
  });
})();

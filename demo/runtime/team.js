// A private invitation grants access only to its demo group; the API checks each role.
(() => {
  'use strict';
  const origin = 'https://ids-crm-nhom-dung-thu.nguyencaodat1.chatgpt.site';
  const base = new URL('../', document.currentScript.src);
  const request = window.fetch.bind(window);
  const usernameKey = 'ids-crm-demo-session-v1';
  const groupKey = 'ids-crm-demo-group-v1';
  const tokenKey = 'ids-crm-demo-team-session-v1';
  const keyFormat = /^[A-Za-z0-9_-]{32,96}$/;
  const read = key => {
    try { return sessionStorage.getItem(key) || ''; } catch { return ''; }
  };
  function clearIdentity() {
    try {
      sessionStorage.removeItem(usernameKey);
      sessionStorage.removeItem(tokenKey);
    } catch {}
  }
  function bearer() {
    return read(tokenKey);
  }
  let group = read(groupKey);
  let bootError = '';
  let revocation = Promise.resolve();
  async function service(path, options) {
    if (!origin.startsWith('https://')) throw Error('Máy chủ demo nhóm chưa sẵn sàng.');
    try {
      return await request(origin + path, {
        mode:'cors', credentials:'omit', cache:'no-store', redirect:'error', referrerPolicy:'no-referrer',
        ...options,
      });
    } catch {
      throw Error('Chưa kết nối được máy chủ demo nhóm. Kiểm tra kết nối rồi thử lại.');
    }
  }
  async function revoke(token) {
    if (!token) return;
    const response = await service('/session', {
      method:'DELETE', headers:{Authorization:'Bearer ' + token},
    });
    if (!response.ok && response.status !== 401 && response.status !== 403) {
      throw Error('Máy chủ chưa xác nhận đăng xuất. Vui lòng thử lại.');
    }
  }
  const invitation = location.hash.startsWith('#nhom=');
  if (invitation) {
    const incoming = new URLSearchParams(location.hash.slice(1)).get('nhom') || '';
    const cleaned = new URL(location.href);
    cleaned.hash = '';
    history.replaceState(null, '', cleaned);
    const next = keyFormat.test(incoming) ? incoming : 'invalid';
    if (next !== group) {
      const oldToken = bearer();
      clearIdentity();
      revocation = revoke(oldToken).catch(error => { bootError = error.message; });
    }
    group = next;
    try {
      sessionStorage.setItem(groupKey, group);
    } catch {
      bootError = 'Cho phép lưu dữ liệu trang web trong trình duyệt, rồi mở lại liên kết mời.';
    }
  }
  function active() {
    return Boolean(group);
  }
  function initialError() {
    return bootError || (active() && !keyFormat.test(group) ? 'Liên kết mời chưa đầy đủ. Mở lại đúng liên kết riêng của nhóm.' : '');
  }
  async function logout() {
    const token = bearer();
    clearIdentity();
    await revocation;
    await revoke(token);
  }
  async function login(username, password) {
    if (!active() || initialError()) throw Error(initialError() || 'Mở liên kết riêng của nhóm để đăng nhập.');
    await logout();
    const response = await service('/session', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({groupKey:group, username, password}),
    });
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw Error('Máy chủ chưa chấp nhận liên kết mời hoặc tài khoản này. Kiểm tra lại ID, mật khẩu và liên kết nhóm.');
      }
      throw Error(response.status === 429 ? 'Đã thử đăng nhập nhiều lần. Vui lòng đợi rồi thử lại.' : 'Máy chủ demo nhóm chưa đăng nhập được. Vui lòng thử lại.');
    }
    const data = await response.json();
    if (typeof data.token !== 'string' || !data.token || data.username !== username) {
      throw Error('Máy chủ trả về phiên demo chưa hợp lệ. Vui lòng đăng nhập lại.');
    }
    try {
      sessionStorage.setItem(tokenKey, data.token);
      sessionStorage.setItem(usernameKey, username);
    } catch {
      clearIdentity();
      await revoke(data.token);
      throw Error('Cho phép trình duyệt lưu phiên để đăng nhập vào nhóm.');
    }
  }
  function expire() {
    clearIdentity();
    location.replace(new URL('?choose=1&expired=1',base).href);
  }
  async function leave() {
    let failure;
    try { await logout(); } catch (err) { failure = err; }
    if (failure) throw failure;
    try { sessionStorage.removeItem(groupKey); } catch {}
    group = '';
    location.replace(new URL('?choose=1',base).href);
  }
  function setupNotice() {
    const scope = document.querySelector('[data-demo-scope]');
    if (!scope) return;
    const shared = active();
    scope.querySelector('[data-mode]').textContent = shared ? 'Nhóm demo riêng · Dữ liệu dùng chung' : 'Bản demo cá nhân · Dữ liệu trên trình duyệt này';
    const share = scope.querySelector('[data-share]');
    const leaveButton = scope.querySelector('[data-local]');
    share.hidden = !shared || !bearer() || !keyFormat.test(group);
    leaveButton.hidden = !shared;
    const note = scope.querySelector('[data-team-status]');
    share.addEventListener('click',async () => {
      if (!bearer() || !keyFormat.test(group)) return;
      const url = new URL(base.href);
      url.hash = 'nhom=' + group;
      try {
        await navigator.clipboard.writeText(url.href);
        note.textContent = 'Đã sao chép liên kết mời riêng.';
      } catch {
        let input = scope.querySelector('[data-invite]');
        if (!input) {
          input = document.createElement('input');
          input.dataset.invite = '';
          input.readOnly = true;
          input.setAttribute('aria-label','Liên kết mời riêng của nhóm');
          scope.append(input);
        }
        input.value = url.href;
        input.focus();
        input.select();
        note.textContent = 'Chọn Sao chép để lấy liên kết mời riêng.';
      }
    });
    leaveButton.addEventListener('click', async () => {
      leaveButton.disabled = true;
      try { await leave(); } catch(error) {
        leaveButton.disabled = false;
        note.textContent = error.message;
      }
    });
  }
  window.idsDemoTeam = Object.freeze({active,bearer,origin,expire,login,logout,initialError,ready:revocation});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',setupNotice,{once:true});
  else setupNotice();
})();

import { getState, updateState, localDay, money, litres, escapeHtml } from './store.js';
import { render as renderSale } from './sale.js';
import { render as renderAdmin } from './admin.js';
import { render as renderReview } from './review.js';

const accounts = [
  { role: 'director', label: 'Giám đốc', username: 'giamdoc.demo', password: 'GiamDoc!Demo26',
    detail: 'Xem báo cáo kinh doanh và duyệt mở điểm.', render: renderReview },
  { role: 'saleadmin', label: 'Sale Admin', username: 'saleadmin.demo', password: 'SaleAdmin!Demo26',
    detail: 'Quản lý dữ liệu mua hàng, công nợ và lý do chưa mua.', render: renderAdmin },
  { role: 'supervisor', label: 'Giám sát', username: 'giamsat.demo', password: 'GiamSat!Demo26',
    detail: 'Theo dõi hoạt động Sale và duyệt đề xuất.', render: renderReview },
  { role: 'sale', label: 'Sale Rep', username: 'salerep.demo', password: 'SaleRep!Demo26',
    detail: 'Ghi nhận chăm sóc khách hàng và đề xuất mở điểm.', render: renderSale }
];
const roleMapping = {
  'giam-doc': 'director', 'giam-sat': 'supervisor', 'sale-admin': 'saleadmin', salerep: 'sale'
};
const sessionKey = 'ids-crm-demo-session-v1';
const $ = id => document.getElementById(id);
let currentAccount = null;
let chosenAccount = accounts[0];

function requestedAccount() {
  const key = new URLSearchParams(location.search).get('role');
  return accounts.find(a => a.role === key || a.role === roleMapping[key]);
}

function readSession() {
  try {
    const saved = sessionStorage.getItem(sessionKey);
    return accounts.find(a => a.username === saved);
  } catch {
    return undefined;
  }
}

function writeSession(account) {
  try {
    if (account) sessionStorage.setItem(sessionKey, account.username);
    else sessionStorage.removeItem(sessionKey);
  } catch {
    // A restrictive storage setting still permits a demo session in this tab.
  }
}

function clearLoginError() {
  $('login-error').hidden = true;
  $('login-error').textContent = '';
  $('username').removeAttribute('aria-invalid');
  $('password').removeAttribute('aria-invalid');
}

function showPassword(visible) {
  $('password').type = visible ? 'text' : 'password';
  $('toggle-password').textContent = visible ? 'Ẩn' : 'Hiện';
  $('toggle-password').setAttribute('aria-label', visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
  $('toggle-password').setAttribute('aria-pressed', String(visible));
}

function selectAccount(account) {
  chosenAccount = account;
  $('pick-' + account.role).checked = true;
  $('username').value = account.username;
  $('password').value = account.password;
  clearLoginError();
}

for (const account of accounts) {
  const label = document.createElement('label');
  label.className = 'account-choice';
  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'role';
  radio.id = 'pick-' + account.role;
  radio.value = account.role;
  radio.addEventListener('click', () => selectAccount(account));
  radio.addEventListener('change', () => { if (chosenAccount !== account) selectAccount(account); });
  const words = document.createElement('span');
  const title = document.createElement('strong');
  title.textContent = account.label;
  const detail = document.createElement('span');
  detail.className = 'choice-description';
  detail.textContent = account.detail;
  words.append(title, detail);
  label.append(radio, words);
  $('choices').append(label);
}

function showLogin(focus = false) {
  currentAccount = null;
  $('workspace-content').replaceChildren();
  $('workspace-error').hidden = true;
  $('workspace-view').hidden = true;
  $('logout').hidden = true;
  $('login-view').hidden = false;
  showPassword(false);
  selectAccount(chosenAccount);
  document.title = 'Đăng nhập demo · IDS CRM';
  if (focus) $('login-title').focus();
}

function refresh() {
  if (!currentAccount) return;
  const { role, username, render } = currentAccount;
  const root = $('workspace-content');
  $('workspace-error').hidden = true;
  try {
    render(root, { role, username, getState, updateState, localDay, money, litres, escapeHtml, refresh });
  } catch {
    root.replaceChildren();
    $('workspace-error').textContent = 'Chưa mở được không gian làm việc. Tải lại trang để thử lại.';
    $('workspace-error').hidden = false;
  }
}

function showWorkspace(account, focus) {
  currentAccount = account;
  chosenAccount = account;
  $('login-view').hidden = true;
  $('workspace-view').hidden = false;
  $('logout').hidden = false;
  $('current-account').textContent = account.username;
  $('role-title').textContent = account.label;
  document.title = account.label + ' · Demo IDS CRM';
  refresh();
  if (focus) {
    $('role-title').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

$('toggle-password').addEventListener('click', () => showPassword($('password').type === 'password'));
$('login-form').addEventListener('input', clearLoginError);
$('login-form').addEventListener('submit', event => {
  event.preventDefault();
  const username = $('username').value.trim().toLowerCase();
  const matched = accounts.find(a => a.username === username && a.password === $('password').value);
  if (!matched) {
    $('username').setAttribute('aria-invalid', 'true');
    $('password').setAttribute('aria-invalid', 'true');
    $('login-error').textContent = 'ID hoặc mật khẩu demo chưa đúng. Chọn lại một tài khoản mẫu để điền thông tin.';
    $('login-error').hidden = false;
    return;
  }
  clearLoginError();
  const entry = new URL(location.href);
  if (entry.searchParams.has('role')) {
    entry.searchParams.delete('role');
    history.replaceState(null, '', entry);
  }
  writeSession(matched);
  showWorkspace(matched, true);
});
$('logout').addEventListener('click', () => {
  writeSession(null);
  showLogin(true);
});
$('login-submit').disabled = false;
const savedAccount = readSession();
const requested = requestedAccount();
if (requested) chosenAccount = requested;
if (savedAccount && (!requested || requested === savedAccount)) {
  showWorkspace(savedAccount, false);
} else {
  if (savedAccount) writeSession(null);
  showLogin();
}

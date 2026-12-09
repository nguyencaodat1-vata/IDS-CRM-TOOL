const accounts = [
  { role: 'director', path: 'director/', label: 'Giám đốc', username: 'giamdoc.demo', password: 'GiamDoc!Demo26',
    description: 'Xem báo cáo PCO, tuổi nợ toàn đội, hợp đồng đầu tư, chăm sóc khách hàng và duyệt mở điểm.' },
  { role: 'supervisor', path: 'supervisor/', label: 'Giám sát', username: 'giamsat.demo', password: 'GiamSat!Demo26',
    description: 'Theo dõi kết quả đội Sale, tra cứu từng khách hàng và duyệt đề xuất mở điểm.' },
  { role: 'saleadmin', path: 'admin/', label: 'Sale Admin', username: 'saleadmin.demo', password: 'SaleAdmin!Demo26',
    description: 'Quản trị danh mục, nhập Excel mua hàng & công nợ, tổng hợp PCO tự động và bổ sung ảnh.' },
  { role: 'sale', path: 'sale/', label: 'Sale Rep', username: 'salerep.demo', password: 'SaleRep!Demo26',
    description: 'Ghi nhật ký, chụp ảnh ghé thăm, theo dõi khách phụ trách và đề xuất mở điểm.' },
  { role: 'root', path: 'accounts/', label: 'Admin Root', username: 'adminroot.demo', password: 'AdminRoot!Demo26',
    description: 'Quản lý tài khoản nhân sự, cấp mã 24 giờ / đặt mật khẩu và chuyển đổi qua mọi không gian.' }
];
const aliases = { 'giam-doc': 'director', 'giam-sat': 'supervisor', 'sale-admin': 'saleadmin', salerep: 'sale', 'admin-root': 'root', adminroot: 'root' };
const sessionKey = 'ids-crm-demo-session-v1';
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const requested = accounts.find(a => [a.role, a.path.slice(0, -1)].includes(params.get('role')) ||
  a.role === aliases[params.get('role')]);
const chooser = params.has('choose');
const signedOut = params.has('logout');
const team = window.idsDemoTeam;
await team.ready;
let logoutError = '';
if (signedOut) {
  try { await team.logout(); } catch (error) { logoutError = error.message; }
}
let saved;
try {
  if (!signedOut && (!team.active() || team.bearer())) saved = accounts.find(a => a.username === sessionStorage.getItem(sessionKey));
} catch {}
if (signedOut) {
  const clean = new URL(location.href);
  clean.searchParams.delete('logout');
  history.replaceState(null, '', clean);
}

function message(text) {
  $('login-error').textContent = text;
  $('login-error').hidden = !text;
}
function clearError() {
  message('');
  for (const input of [$('username'), $('password')]) input.removeAttribute('aria-invalid');
}
function pick(account) {
  $('pick-' + account.role).checked = true;
  $('username').value = account.username;
  $('password').value = account.password;
  clearError();
}
function accountDescription(account) {
  return Object.assign(document.createElement('span'), { textContent: account.description, className: 'choice-description' });
}
for (const account of accounts) {
  const label = Object.assign(document.createElement('label'), { className: 'account-choice' });
  const radio = Object.assign(document.createElement('input'), {
    id: 'pick-' + account.role, value: account.role, type: 'radio', name: 'role'
  });
  radio.addEventListener('click', () => pick(account));
  radio.addEventListener('change', () => pick(account));
  const words = document.createElement('span');
  words.append(Object.assign(document.createElement('strong'), { textContent: account.label }), accountDescription(account));
  label.append(radio, words);
  $('choices').append(label);
}
pick(requested || saved || accounts[0]);
$('local-note').textContent = team.active()
  ? 'Các tài khoản trong cùng nhóm thấy dữ liệu đã lưu khi tải lại màn hình. Chỉ dùng dữ liệu mẫu.'
  : 'Các thay đổi trong bản demo cá nhân được lưu trên trình duyệt này. Dùng thử đầy đủ cả 5 vai trò.';
if (logoutError || team.initialError()) message(logoutError || team.initialError());
else if (params.has('expired')) message('Phiên đăng nhập demo đã hết hiệu lực. Vui lòng đăng nhập lại.');
$('toggle-password').addEventListener('click', () => {
  const show = $('password').type === 'password';
  $('password').type = show ? 'text' : 'password';
  $('toggle-password').textContent = show ? 'Ẩn' : 'Hiện';
  $('toggle-password').setAttribute('aria-label', show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
  $('toggle-password').setAttribute('aria-pressed', String(show));
});
$('login-form').addEventListener('input', clearError);
$('login-form').addEventListener('submit', async event => {
  event.preventDefault();
  const username = $('username').value.trim().toLowerCase();
  const account = accounts.find(a => a.username === username && a.password === $('password').value);
  if (!account) {
    for (const input of [$('username'), $('password')]) input.setAttribute('aria-invalid', 'true');
    message('ID hoặc mật khẩu demo chưa đúng. Chọn một tài khoản mẫu để điền lại thông tin.');
    return;
  }
  const submit = $('login-submit');
  if (submit.disabled) return;
  submit.disabled = true;
  submit.textContent = 'Đang đăng nhập…';
  try {
    if (team.active()) await team.login(account.username, account.password);
    else sessionStorage.setItem(sessionKey, account.username);
  } catch (error) {
    message(team.active() ? error.message : 'Cho phép trình duyệt lưu dữ liệu trang web để bắt đầu phiên demo.');
    submit.disabled = false;
    submit.textContent = 'Đăng nhập';
    return;
  }
  location.assign(account.path);
});
$('login-submit').disabled = false;
if (saved && !signedOut && !chooser && (!requested || requested === saved)) location.replace(saved.path);

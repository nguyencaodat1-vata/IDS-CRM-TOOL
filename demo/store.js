// All records in this module are fictional and belong only to the GitHub Pages demo.
const storageKey = 'ids.crm.public-demo.workspace.v1';
const fields = ['customers', 'reasons', 'activities', 'purchases', 'debts', 'proposals'];
const currency = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });
const volume = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 3 });
const vietnamDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function localDay(date = new Date()) {
  const parts = vietnamDate.formatToParts(date);
  const part = type => parts.find(entry => entry.type === type).value;
  return [part('year'), part('month'), part('day')].join('-');
}

export function money(value) {
  return currency.format(value);
}

export function litres(value) {
  return volume.format(value) + ' lít';
}

export function escapeHtml(value) {
  const escaped = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, c => escaped[c]);
}

function initialState() {
  const today = localDay();
  const stamp = Date.parse(today + 'T12:00:00Z');
  const dayOffset = n => new Date(stamp + n * 86400000).toISOString().slice(0, 10);
  const month = today.slice(0, 7);
  const first = month + '-01';
  const previous = new Date(Date.parse(first + 'T12:00:00Z') - 86400000).toISOString().slice(0, 10);
  const previousVisit = dayOffset(-2);
  const rep = 'salerep.demo';
  const other = 'Tuyến B (mẫu)';
  return {
    customers: [
      { id: 'DEMO-001', name: 'Garage Mẫu 01', rep, area: 'Tuyến A' },
      { id: 'DEMO-002', name: 'Cửa hàng Mẫu 02', rep, area: 'Tuyến A' },
      { id: 'DEMO-003', name: 'Xưởng dịch vụ Mẫu 03', rep, area: 'Tuyến A' },
      { id: 'DEMO-004', name: 'Garage Mẫu 04', rep: other, area: 'Tuyến B' },
    ],
    reasons: [
      { id: 'R-TON', label: 'Còn tồn kho', active: true },
      { id: 'R-CN', label: 'Công nợ', active: true },
      { id: 'R-CT', label: 'Chờ chương trình', active: true },
    ],
    purchases: [
      { id: 'P-01', customerId: 'DEMO-001', invoice: 'MH-M01', line: '1', date: first, sku: 'GTX 15W-40', litres: 48 },
      { id: 'P-02', customerId: 'DEMO-001', invoice: 'MH-M01', line: '2', date: first, sku: 'GTX 20W-50', litres: 24 },
      { id: 'P-03', customerId: 'DEMO-002', invoice: 'MH-M02', line: '1', date: previous, sku: 'GTX 15W-40', litres: 36 },
      { id: 'P-04', customerId: 'DEMO-004', invoice: 'MH-M04', line: '1', date: today, sku: 'GTX 10W-40', litres: 60 },
    ],
    debts: [
      { id: 'D-01', customerId: 'DEMO-001', invoice: 'MH-M01', due: dayOffset(10), balance: 4200000, note: 'Thanh toán theo lịch giao hàng.' },
      { id: 'D-02', customerId: 'DEMO-002', invoice: 'MH-M02', due: dayOffset(-4), balance: 1800000, note: 'Sale đã hẹn gọi lại để đối chiếu.' },
      { id: 'D-04', customerId: 'DEMO-004', invoice: 'MH-M04', due: today, balance: 0, note: 'Đã thu đủ.' },
    ],
    activities: [
      { id: 'A-01', customerId: 'DEMO-001', date: first, outcome: 'bought', reason: '', note: 'Đã giao hai dòng sản phẩm theo đơn mẫu.', rep },
      { id: 'A-02', customerId: 'DEMO-002', date: previousVisit, outcome: 'not_bought', reason: 'Còn tồn kho', note: 'Hẹn kiểm tra tồn kho trong lần ghé tới.', rep },
      { id: 'A-03', customerId: 'DEMO-004', date: today, outcome: 'bought', reason: '', note: 'Khách xác nhận đã nhận hàng.', rep: other },
    ],
    proposals: [
      { id: 'DX-01', name: 'Điểm dịch vụ Mẫu 05', address: 'Lô M5, khu dịch vụ mẫu', note: 'Đề nghị khảo sát mặt bằng cho điểm bán mới.', rep, date: today, status: 'pending', image: '', decisionBy: '', decisionNote: '' },
    ],
  };
}

let current;
function readSaved() {
  let raw;
  try {
    raw = localStorage.getItem(storageKey);
  } catch {
    return null;
  }
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed && fields.every(key => Array.isArray(parsed[key])) ? parsed : null;
  } catch {
    return null;
  }
}

export function getState() {
  current = readSaved() || current || initialState();
  return structuredClone(current);
}

export function updateState(mutate) {
  const next = getState();
  mutate(next);
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    throw new Error('Trình duyệt chưa lưu được dữ liệu demo. Vui lòng kiểm tra dung lượng hoặc thử ảnh nhỏ hơn.');
  }
  current = next;
  return structuredClone(current);
}

import { AccessError } from './roles';
import type { ActorGrant } from './proposal-workflow';
import { ensureStarterReasons } from './commerce';

function firstOf(day: string, offset = 0) {
  return new Date(Date.UTC(+day.slice(0, 4), +day.slice(5, 7) - 1 + offset, 1)).toISOString().slice(0, 10);
}
function plusDays(day: string, offset: number) {
  return new Date(Date.parse(day + 'T00:00:00Z') + offset * 86400000).toISOString().slice(0, 10);
}

export async function bootstrapIdsSampleData(
  db: D1Database,
  grant: ActorGrant,
  actorName: string
) {
  const existingCustomer = await db.prepare("SELECT 1 FROM crm_records WHERE kind='customer' LIMIT 1").first();
  if (existingCustomer) {
    throw new AccessError(409, 'Hệ thống đã có danh mục khách hàng. Không ghi đè dữ liệu hiện có.');
  }
  await ensureStarterReasons(db);
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
  const first = firstOf(today, 0);
  const prev = firstOf(today, -1);
  const earlier = firstOf(today, -2);
  const currentMonth = today.slice(0, 7);

  const customers: [string, string, string, string, string, number][] = [
    ['0100260001', 'Garage Ô tô Thành Phát', 'SALE01', 'Garage ô tô', 'Quận 7 · TP.HCM', 180],
    ['0100260002', 'Cửa hàng Phụ tùng Minh Tâm', 'SALE01', 'Cửa hàng phụ tùng', 'Thủ Đức · TP.HCM', 120],
    ['0100260003', 'Xưởng Dịch vụ Nam Sài Gòn', 'SALE01', 'Xưởng dịch vụ', 'Bình Chánh · TP.HCM', 100],
    ['0100260004', 'Garage Quốc Lộ 1A', 'SALE01', 'Garage ô tô', 'Quận 12 · TP.HCM', 140],
    ['0100260005', 'Trung tâm Bảo dưỡng Đại Lợi', 'SALE02', 'Garage ô tô', 'Biên Hòa · Đồng Nai', 200],
    ['0100260006', 'Xưởng Sửa chữa Thuận An', 'SALE02', 'Xưởng dịch vụ', 'Thuận An · Bình Dương', 160],
    ['0100260007', 'Cửa hàng Dầu nhờn & Phụ tùng Hoàng Gia', 'SALE02', 'Cửa hàng phụ tùng', 'Dĩ An · Bình Dương', 90],
    ['0100260008', 'Garage Tân Vạn', 'SALE02', 'Garage ô tô', 'Tân Uyên · Bình Dương', 110]
  ];

  const purchases = [
    { code: '0100260001', invoice: 'HD-2612-01', line: 1, date: first, sku: 'GTX-15W40', product: 'Castrol GTX 15W-40 4L', liters: 96, parts: 0 },
    { code: '0100260001', invoice: 'HD-2612-01', line: 2, date: first, sku: 'PT-LOC-01', product: 'Lọc nhớt động cơ tiêu chuẩn', liters: 0, parts: 12 },
    { code: '0100260002', invoice: 'HD-2612-02', line: 1, date: today, sku: 'MAG-10W40', product: 'Castrol MAGNATEC 10W-40 4L', liters: 48, parts: 6 },
    { code: '0100260004', invoice: 'HD-2612-04', line: 1, date: first, sku: 'GTX-20W50', product: 'Castrol GTX 20W-50 4L', liters: 24, parts: 4 },
    { code: '0100260005', invoice: 'HD-2612-05', line: 1, date: today, sku: 'EDGE-5W30', product: 'Castrol EDGE 5W-30 4L', liters: 120, parts: 0 },
    { code: '0100260005', invoice: 'HD-2612-05', line: 2, date: today, sku: 'PT-BUGI-02', product: 'Bộ bugi đánh lửa Iridium', liters: 0, parts: 16 },
    { code: '0100260007', invoice: 'HD-2612-07', line: 1, date: first, sku: 'GTX-20W50', product: 'Castrol GTX 20W-50 4L', liters: 60, parts: 8 },
    { code: '0100260001', invoice: 'HD-2611-01', line: 1, date: prev, sku: 'GTX-15W40', product: 'Castrol GTX 15W-40 4L', liters: 144, parts: 10 },
    { code: '0100260005', invoice: 'HD-2611-05', line: 1, date: prev, sku: 'EDGE-5W30', product: 'Castrol EDGE 5W-30 4L', liters: 156, parts: 14 },
    { code: '0100260001', invoice: 'HD-2610-01', line: 1, date: earlier, sku: 'GTX-15W40', product: 'Castrol GTX 15W-40 4L', liters: 132, parts: 8 },
    { code: '0100260005', invoice: 'HD-2610-05', line: 1, date: earlier, sku: 'MAG-10W40', product: 'Castrol MAGNATEC 10W-40 4L', liters: 108, parts: 12 }
  ];

  const debts = [
    { code: '0100260001', invoice: 'HD-2612-01', dueDate: plusDays(today, 12), outstanding: 14500000, note: 'Thanh toán đợt 1 theo hợp đồng.' },
    { code: '0100260002', invoice: 'HD-2611-09', dueDate: plusDays(today, -7), outstanding: 6800000, note: 'Đã nhắc kế toán cửa hàng đối chiếu.' },
    { code: '0100260003', invoice: 'HD-2610-15', dueDate: plusDays(today, -35), outstanding: 9200000, note: 'Quá hạn trên 30 ngày, hẹn thu trong tuần.' },
    { code: '0100260005', invoice: 'HD-2612-05', dueDate: plusDays(today, 15), outstanding: 18400000, note: 'Còn trong hạn thanh toán.' },
    { code: '0100260007', invoice: 'HD-2612-07', dueDate: today, outstanding: 0, note: 'Đã tất toán đủ khi giao hàng.' }
  ];

  const statements = [];
  const upsert = (kind: string, id: string, data: unknown) =>
    db.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version) SELECT ?,?,?,1 WHERE ${grant.sql}`)
      .bind(kind, id, JSON.stringify(data), ...grant.args);

  for (const [code, name, rep, segment, area, target] of customers) {
    const custPurchases = purchases.filter(p => p.code === code);
    const actual = custPurchases.filter(p => p.date.startsWith(currentMonth)).reduce((s, p) => s + p.liters, 0);
    const lastBuy = custPurchases.map(p => p.date).sort().at(-1) || '';
    const bought = actual > 0;
    statements.push(upsert('customer', code, {
      name,
      rep,
      area,
      segment,
      status: bought ? 'Đã mua' : 'Chưa mua',
      feedback: bought ? 'Đã nhập đơn định kỳ trong tháng.' : 'Đang theo dõi tồn kho và công nợ.',
      lastBuy,
      lastContact: today,
      contacts: 1,
      target,
      actual
    }));
  }

  for (const p of purchases) {
    const id = `${p.code}/${JSON.stringify([p.invoice, p.line])}`;
    statements.push(upsert('commerce_purchase', id, p));
  }

  for (const d of debts) {
    statements.push(upsert('commerce_debt', `${d.code}/${d.invoice}`, d));
  }

  const careItems = [
    {
      id: 'care-sample-01',
      data: {
        code: '0100260001',
        rep: 'SALE01',
        type: 'Gọi điện',
        at: new Date(first + 'T09:00:00+07:00').toISOString(),
        summary: 'Xác nhận giao đủ 96L GTX 15W-40 và 12 lọc nhớt.',
        next: 'Kiểm tra trưng bày kệ dầu giữa tháng',
        due: plusDays(today, 5),
        done: false,
        buyStatus: 'Đã mua'
      }
    },
    {
      id: 'care-sample-02',
      data: {
        code: '0100260003',
        rep: 'SALE01',
        type: 'Zalo / email',
        at: new Date(today + 'T08:30:00+07:00').toISOString(),
        summary: 'Xưởng đang thu xếp thanh toán hóa đơn cũ trước khi lên đơn mới.',
        next: 'Đối chiếu công nợ với chủ xưởng',
        due: plusDays(today, 2),
        done: false,
        buyStatus: 'Chưa mua',
        reasonId: 'reason-cong-no',
        reasonLabel: 'Công nợ chưa tất toán'
      }
    },
    {
      id: 'care-sample-03',
      data: {
        code: '0100260006',
        rep: 'SALE02',
        type: 'Gọi điện',
        at: new Date(today + 'T10:00:00+07:00').toISOString(),
        summary: 'Khách còn tồn kho đợt nhập cuối tháng trước, hẹn tuần sau báo số lượng.',
        next: 'Gọi lại chốt đơn bổ sung',
        due: plusDays(today, 4),
        done: false,
        buyStatus: 'Chưa mua',
        reasonId: 'reason-ton-kho',
        reasonLabel: 'Còn tồn kho'
      }
    }
  ];
  for (const item of careItems) statements.push(upsert('care', item.id, item.data));

  // Build 3 months of PCO with Spare Parts (Phụ tùng)
  const repLabels: Record<string, string> = {
    SALE01: 'SALE01 · Phụ trách TP.HCM',
    SALE02: 'SALE02 · Phụ trách Đông Nam Bộ'
  };
  for (const offset of [-2, -1, 0]) {
    const period = firstOf(today, offset).slice(0, 7);
    const members = [];
    for (const repCode of ['SALE01', 'SALE02']) {
      const repCusts = customers.filter(c => c[2] === repCode);
      const target = repCusts.reduce((s, c) => s + c[5], 0);
      const monthly = purchases.filter(p => p.date.startsWith(period) && repCusts.some(c => c[0] === p.code));
      const byCust = new Map<string, number>();
      let actual = 0;
      let parts = 0;
      for (const p of monthly) {
        actual += p.liters;
        parts += p.parts;
        byCust.set(p.code, (byCust.get(p.code) || 0) + p.liters);
      }
      const pcoRow = {
        month: period,
        name: repLabels[repCode],
        liters: target,
        garages: repCusts.length,
        actual,
        points: [...byCust.values()].filter(v => v >= 18).length,
        parts,
        groupName: 'Đội kinh doanh IDS',
        isGroupTotal: false
      };
      members.push(pcoRow);
      statements.push(upsert('pco', `${period}-${repCode}`, pcoRow));
    }
    statements.push(upsert('pco', `${period}-group`, {
      month: period,
      name: 'Tổng Đội kinh doanh IDS',
      liters: members.reduce((s, m) => s + m.liters, 0),
      garages: members.reduce((s, m) => s + m.garages, 0),
      actual: members.reduce((s, m) => s + m.actual, 0),
      points: members.reduce((s, m) => s + m.points, 0),
      parts: members.reduce((s, m) => s + m.parts, 0),
      groupName: 'Đội kinh doanh IDS',
      isGroupTotal: true
    }));
  }

  // Investment contract sample
  for (const code of ['0100260001', '0100260005']) {
    const start = earlier;
    const end = plusDays(firstOf(start, 12), -1);
    const matrix: Record<string, (number | null)[][]> = {};
    for (let i = 0; i < 3; i++) {
      const m = firstOf(start, i);
      const y = m.slice(0, 4);
      const idx = Number(m.slice(5, 7)) - 1;
      matrix[y] ||= Array.from({ length: 3 }, () => Array(12).fill(null));
      const groups = [0, 0, 0];
      for (const p of purchases.filter(r => r.code === code && r.date.startsWith(m.slice(0, 7)))) {
        const cat = p.sku.startsWith('EDGE') || p.sku.startsWith('MAG') ? 0 : p.liters > 0 ? 1 : 2;
        groups[cat] += p.liters;
      }
      groups.forEach((val, g) => { matrix[y][g][idx] = val; });
    }
    statements.push(upsert('investment', code, {
      code,
      start,
      end,
      asOf: today,
      amount: code === '0100260005' ? 36000000 : 24000000,
      monthly: code === '0100260005' ? 150 : 120,
      months: 12,
      elapsed: 3,
      matrix
    }));
  }

  statements.push(upsert('proposal', 'DX-IDS-01', {
    name: 'Garage Ô tô Hiệp Bình',
    area: 'Quốc lộ 13, Hiệp Bình Phước, Thủ Đức',
    rep: 'SALE01',
    contact: 'Anh Hùng · 0909123456',
    reason: 'Mặt tiền rộng 2 cầu nâng, lưu lượng 25 xe/ngày, cam kết trưng bày kệ dầu IDS.',
    status: 'Chờ xem xét',
    created: { at: new Date().toISOString(), by: actorName, role: 'sale' },
    photos: []
  }));

  // Ensure staff accounts for SALE01 and SALE02 exist
  statements.push(
    db.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES
      ('role_named','salerep01',?,1),
      ('role_named','salerep02',?,1)`)
      .bind(
        JSON.stringify({ role: 'sale', rep: 'SALE01', seedRep: 'SALE01', fullName: 'Nhân viên Sale · TP.HCM', active: true }),
        JSON.stringify({ role: 'sale', rep: 'SALE02', seedRep: 'SALE02', fullName: 'Nhân viên Sale · Đông Nam Bộ', active: true })
      )
  );

  await db.batch(statements);
  return { ok: true, customers: customers.length, purchases: purchases.length, debts: debts.length };
}

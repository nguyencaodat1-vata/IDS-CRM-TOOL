import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
globalThis.require = createRequire(import.meta.url);
globalThis.__dirname = path.join(rootDir, 'dist-pages/demo/runtime');

const initSqlJs = (await import(path.join(rootDir, 'dist-pages/demo/runtime/sql-wasm.js'))).default;
const { createMemoryBindings } = await import(path.join(rootDir, 'dist-pages/demo/runtime/database.js'));
const { createBackend, demoGrants } = await import(path.join(rootDir, 'dist-pages/demo/runtime/backend.js'));
const { buildFixtures } = await import(path.join(rootDir, 'dist-pages/demo/runtime/fixtures.js'));

const wasmBinary = fs.readFileSync(path.join(rootDir, 'dist-pages/demo/runtime/sql-wasm.wasm'));
const SQL = await initSqlJs({ wasmBinary });
const emptySeed = { directory: [], sales: {}, pco: [], inv: {} };
const demoSeed = JSON.parse(fs.readFileSync(path.join(rootDir, 'dist-pages/demo/runtime/seed.json'), 'utf8'));

function req(pathname, { method = 'GET', body, token, headers = {} } = {}) {
  const testOrigin = ['https:', '', 'crm.ids.local'].join('/');
  const h = new Headers({ origin: testOrigin, ...headers });
  if (token) h.set('Authorization', `Bearer ${token}`);
  if (body !== undefined && !(body instanceof FormData)) {
    h.set('Content-Type', 'application/json');
  }
  return new Request(`${testOrigin}${pathname}`, {
    method,
    headers: h,
    body: body === undefined ? undefined : (body instanceof FormData ? body : JSON.stringify(body))
  });
}

test('1. Xác thực độc lập: Khởi tạo Admin Root, kích hoạt mã 24h, tạo phiên làm việc & thu hồi phiên cũ', async () => {
  const { DB, BUCKET, sql } = createMemoryBindings(SQL);
  try {
    const app = createBackend({ DB, BUCKET, seed: emptySeed, authOptions: { allowGatewayIdentity: false } });

    const s0 = await (await app(req('/api/session'))).json();
    assert.equal(s0.authenticated, false);
    assert.equal(s0.needsBootstrap, true);

    const bootRes = await app(req('/api/auth/bootstrap', {
      method: 'POST',
      body: { fullName: 'Nguyễn Cao Đạt', password: 'AdminPassword!2026' }
    }));
    assert.equal(bootRes.status, 200);
    const boot = await bootRes.json();
    assert.equal(boot.ok, true);
    assert.equal(boot.role, 'root');
    assert.ok(boot.token);

    const s1 = await (await app(req('/api/session', { token: boot.token }))).json();
    assert.equal(s1.authenticated, true);
    assert.equal(s1.role, 'root');
    assert.equal(s1.username, 'adminroot');
    assert.equal(s1.authSource, 'standalone');

    const createSale = await app(req('/api/usernames', {
      method: 'POST',
      token: boot.token,
      body: { action: 'save', username: 'salerep01', fullName: 'Trần Văn Sale', role: 'sale', rep: 'SALE01', active: true, version: 0 }
    }));
    assert.equal(createSale.status, 200);

    const list1 = await (await app(req('/api/usernames', { token: boot.token }))).json();
    const saleAcc = list1.accounts.find(a => a.username === 'salerep01');
    assert.ok(saleAcc);

    const issueRes = await app(req('/api/usernames', {
      method: 'POST',
      token: boot.token,
      body: { action: 'issue', username: 'salerep01', version: saleAcc.version }
    }));
    assert.equal(issueRes.status, 200);
    const issued = await issueRes.json();
    assert.ok(issued.code);

    const actRes = await app(req('/api/auth/activate-password', {
      method: 'POST',
      body: { username: 'salerep01', code: issued.code, password: 'SalePassword!26' }
    }));
    assert.equal(actRes.status, 200);
    const activated = await actRes.json();
    assert.equal(activated.role, 'sale');
    assert.ok(activated.token);

    const reuseRes = await app(req('/api/auth/activate-password', {
      method: 'POST',
      body: { username: 'salerep01', code: issued.code, password: 'AnotherPassword!26' }
    }));
    assert.equal(reuseRes.status, 403);

    const pwdRes = await app(req('/api/auth/password', {
      method: 'POST',
      token: activated.token,
      body: { currentPassword: 'SalePassword!26', newPassword: 'NewSalePassword!99' }
    }));
    assert.equal(pwdRes.status, 200);
    const pwdData = await pwdRes.json();

    const oldTokenSession = await (await app(req('/api/session', { token: activated.token }))).json();
    assert.equal(oldTokenSession.authenticated, false);

    const newLogin = await app(req('/api/auth/login', {
      method: 'POST',
      body: { username: 'salerep01', password: 'NewSalePassword!99' }
    }));
    assert.equal(newLogin.status, 200);
    const newLoginData = await newLogin.json();
    assert.equal(newLoginData.rep, 'SALE01');
    assert.ok(pwdData.token);
  } finally {
    sql.close();
  }
});

test('2. Bản Demo 5 vai trò (bao gồm Admin Root) và dữ liệu PCO Phụ tùng không còn ô trống', async () => {
  const { DB, BUCKET, sql } = createMemoryBindings(SQL);
  try {
    const data = buildFixtures(null, '2026-12-09');
    await DB.batch([...data.rows, ...demoGrants].map(row =>
      DB.prepare('INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES(?,?,?,?)')
        .bind(row.kind, row.id, JSON.stringify(row.data), row.version ?? 1)
    ));
    const app = createBackend({ DB, BUCKET, seed: demoSeed });

    for (const [actor, expectedRole] of [
      ['adminroot.demo', 'root'],
      ['giamdoc.demo', 'director'],
      ['giamsat.demo', 'supervisor'],
      ['saleadmin.demo', 'saleadmin'],
      ['salerep.demo', 'sale']
    ]) {
      const s = await (await app(req('/api/session'), actor)).json();
      assert.equal(s.authenticated, true, `${actor} should be authenticated`);
      assert.equal(s.role, expectedRole, `${actor} role mismatch`);
    }

    const accRes = await app(req('/api/usernames'), 'adminroot.demo');
    assert.equal(accRes.status, 200);
    const accData = await accRes.json();
    assert.ok(accData.accounts.some(a => a.username === 'adminroot' && a.role === 'root'));
    assert.ok(accData.accounts.some(a => a.username === 'salerep.demo' && a.rep === 'DEMO01'));

    const rootSale = await (await app(req('/api/state?workspace=sale&rep=DEMO02'), 'adminroot.demo')).json();
    assert.equal(rootSale.rep, 'DEMO02');
    assert.ok(rootSale.directory.length > 0);

    const supState = await (await app(req('/api/state'), 'giamsat.demo')).json();
    const pcoRows = supState.rows.filter(r => r.kind === 'pco' && r.data.month === '2026-12');
    assert.equal(pcoRows.length, 3);
    const groupRow = pcoRows.find(r => r.data.isGroupTotal);
    assert.ok(groupRow);
    assert.ok(typeof groupRow.data.parts === 'number' && groupRow.data.parts > 0, 'PCO group spare parts must be > 0');

    for (const folder of ['director', 'supervisor', 'admin', 'sale', 'accounts']) {
      assert.ok(fs.existsSync(path.join(rootDir, `dist-pages/demo/${folder}/index.html`)), `Missing demo/${folder}/index.html`);
    }
  } finally {
    sql.close();
  }
});

test('3. Nghiệp vụ CRM: Nạp dữ liệu mẫu IDS, nhập Excel Dầu nhờn + Phụ tùng, Công nợ, Tổng hợp PCO tự động & Duyệt mở điểm', async () => {
  const { DB, BUCKET, sql } = createMemoryBindings(SQL);
  try {
    const app = createBackend({ DB, BUCKET, seed: emptySeed });

    const { token } = await (await app(req('/api/auth/bootstrap', {
      method: 'POST',
      body: { fullName: 'Admin IDS', password: 'StrongPassword!2026' }
    }))).json();

    const reasonsRes = await (await app(req('/api/commerce/reasons', { token }))).json();
    assert.ok(reasonsRes.reasons.length >= 5);

    const bootSample = await app(req('/api/bootstrap-sample', { method: 'POST', token, body: {} }));
    assert.equal(bootSample.status, 200);
    const bootInfo = await bootSample.json();
    assert.equal(bootInfo.customers, 8);

    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
    const month = today.slice(0, 7);
    const importPurchases = await app(req('/api/commerce/purchases/import', {
      method: 'POST',
      token,
      body: {
        rows: [
          { code: '0100260003', invoice: 'HD-TEST-01', line: 1, date: today, sku: 'GTX-15W40', product: 'Castrol GTX 15W-40', liters: 36, parts: 0 },
          { code: '0100260003', invoice: 'HD-TEST-01', line: 2, date: today, sku: 'PT-GAT-01', product: 'Gạt mưa kính chắn gió', liters: 0, parts: 20 }
        ]
      }
    }));
    assert.equal(importPurchases.status, 200);
    const impData = await importPurchases.json();
    assert.equal(impData.inserted, 2);

    const syncRes = await app(req('/api/commerce/pco/sync', {
      method: 'POST',
      token,
      body: { month, groupName: 'Đội kinh doanh IDS' }
    }));
    assert.equal(syncRes.status, 200);
    const syncData = await syncRes.json();
    const syncedGroup = syncData.rows.find(r => r.data.isGroupTotal);
    assert.ok(syncedGroup);
    assert.ok(syncedGroup.data.actual >= 36);
    assert.ok(syncedGroup.data.parts >= 20);
    assert.ok(syncedGroup.data.points >= 2);

    const summary = await (await app(req(`/api/commerce/summary?month=${month}`, { token }))).json();
    assert.equal(summary.month, month);
    assert.ok(summary.monthlyParts >= 20);
    assert.ok(summary.overdueInvoiceCount >= 1);
    assert.ok(summary.topOverdue.length >= 1);

    const rejectEmpty = await app(req('/api/proposals/DX-IDS-01/review', {
      method: 'POST',
      token,
      body: { version: 1, status: 'Từ chối', note: '' }
    }));
    assert.equal(rejectEmpty.status, 400);

    const approveRes = await app(req('/api/proposals/DX-IDS-01/review', {
      method: 'POST',
      token,
      body: { version: 1, status: 'Đã duyệt', note: 'Đạt tiêu chuẩn mở điểm IDS.' }
    }));
    assert.equal(approveRes.status, 200);

    const doubleApprove = await app(req('/api/proposals/DX-IDS-01/review', {
      method: 'POST',
      token,
      body: { version: 2, status: 'Từ chối', note: 'Thử duyệt lại' }
    }));
    assert.equal(doubleApprove.status, 409);
  } finally {
    sql.close();
  }
});

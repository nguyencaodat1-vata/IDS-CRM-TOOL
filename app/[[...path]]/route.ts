import { env } from 'cloudflare:workers';
import { z } from 'zod';
import { buyStatusSchema, careOutcome, commerceRequest, ensureStarterReasons } from '../commerce';
import commerceAdmin from '../../ui/commerce-admin.js?raw';
import commerceExcel from '../../ui/commerce-excel.js?raw';
import { purchaseTemplate, debtTemplate } from '../../ui/commerce-templates';
import commerceReport from '../../ui/commerce-report.js?raw';
import template from '../../ui/index.html?raw';
import ui from '../../ui/operations.js?raw';
import proposalPhotos from '../../ui/proposal-photos.js?raw';
import css from '../../ui/operations.css?raw';
import { actorGrant, appendProposalPhotos, audit, cleanup, decision, jpeg, pending, photoKey, type ActorGrant } from '../proposal-workflow';
import seed from '../../ui/seed.json';
import loginPage from '../../ui/login.html?raw';
import accountsPage from '../../ui/accounts.html?raw';
import salePage from '../../ui/sale.html?raw';
import {
  AccessError,
  listAccounts,
  resolveSession,
  saleState,
  saveAccount,
  ensureUsernames,
  listUsernames,
  editUsername,
  activateUsername,
  bootstrapStandaloneAdmin,
  loginStandalone,
  activateStandalonePassword,
  changeStandalonePassword,
  type AuthEnvOptions
} from '../roles';
import { clearSessionCookieHeader, sessionCookieHeader } from '../standalone-auth';
import { bootstrapIdsSampleData } from '../sample-data';

const withPhotoTools = (markup: string) => markup.replace('/* IDS_PROPOSAL_PHOTOS */', () => proposalPhotos);
const saleWorkspace = withPhotoTools(salePage);
const commerceTemplate = template.replace('/* IDS_COMMERCE_ADMIN */', () => commerceAdmin)
  .replace('/* IDS_EXCEL */', () => commerceExcel)
  .replace('/* IDS_COMMERCE_REPORT */', () => commerceReport);
const page = withPhotoTools(commerceTemplate)
  .replace('__IDS_SEED__', () => JSON.stringify(seed).replaceAll('<', '\\u003c'))
  .replace('/* IDS_OPERATIONS */', () => ui)
  .replace('/* IDS_CSS */', () => css);

function html(content: string, status = 200) {
  return new Response(content, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'private, no-store'
    }
  });
}

const ids = new Set(seed.directory.map(r => String(r[0])));
const code = z.string().regex(/^\d{10}$/);
const short = z.string().trim().max(180);
const required = short.min(1);
const note = z.string().trim().max(3000);
const optionalQty = z.number().finite().nonnegative().max(1e12).nullable();
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v => {
  const d = new Date(v + 'T00:00:00Z');
  return !isNaN(+d) && d.toISOString().slice(0, 10) === v;
});
const dateOpt = z.union([day, z.literal('')]);
const rep = z.string().trim().regex(/^[A-Za-z0-9_-]{1,40}$/);
const customer = z.object({
  name: required,
  rep,
  area: short,
  segment: short,
  status: z.enum(['', 'Đã mua', 'Chưa mua']),
  feedback: note,
  lastBuy: dateOpt,
  lastContact: dateOpt,
  contacts: z.number().int().min(0).max(1e7),
  target: optionalQty,
  actual: optionalQty
});
const care = z.object({
  code,
  rep,
  type: z.enum(['Gọi điện', 'Zalo / email', 'Ghé thăm', 'Khác']),
  at: z.string().datetime().refine(v => Date.parse(v) <= Date.now() + 300000),
  summary: note.min(1),
  next: short,
  due: dateOpt,
  done: z.boolean(),
  buyStatus: buyStatusSchema.optional(),
  reasonId: z.string().max(64).optional()
}).refine(v => !v.due || !!v.next);
const proposal = z.object({
  name: required,
  area: required,
  rep,
  reason: note.min(1),
  contact: short,
  status: z.enum(['Chờ xem xét', 'Đã duyệt', 'Từ chối'])
});
const pco = z.object({
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
  name: required,
  liters: optionalQty,
  garages: optionalQty,
  actual: optionalQty,
  points: optionalQty,
  parts: optionalQty,
  groupName: short.optional(),
  isGroupTotal: z.boolean().optional()
});
const investment = z.object({
  code,
  start: day,
  end: day,
  asOf: day,
  amount: optionalQty,
  monthly: z.number().positive(),
  months: z.number().int().positive().max(600),
  elapsed: z.number().int().nonnegative().max(600),
  matrix: z.record(z.string().regex(/^\d{4}$/), z.array(z.array(optionalQty).length(12)).length(3))
}).refine(v => v.end >= v.start && v.elapsed <= v.months);
const schemas = { customer, care, proposal, pco, investment };
type Kind = keyof typeof schemas;
type Row = { kind: Kind; id: string; data: string; version: number };

class Fault extends Error {
  constructor(public status: number, msg: string) { super(msg); }
}
function fail(status: number, msg: string): never { throw new Fault(status, msg); }
const collision = 'Dữ liệu đã thay đổi hoặc mã đã tồn tại. Hãy tải lại trước khi lưu.';
const db = () => env.DB!;
const json = (obj: unknown, status = 200, extraHeaders?: Record<string, string>) =>
  Response.json(obj, { status, headers: { 'cache-control': 'no-store', ...extraHeaders } });

const find = (kind: Kind, id: string) =>
  db().prepare('SELECT kind,id,data,version FROM crm_records WHERE kind=? AND id=?').bind(kind, id).first<Row>();

async function exists(id: string) { return ids.has(id) || !!await find('customer', id); }

function statement(kind: Kind, id: string, version: number, data: unknown, guard: ActorGrant) {
  const body = JSON.stringify(data);
  if (version) {
    return db().prepare('UPDATE crm_records SET data=?,version=version+1 WHERE kind=? AND id=? AND version=? AND ' + guard.sql)
      .bind(body, kind, id, version, ...guard.args);
  }
  return db().prepare('INSERT INTO crm_records(kind,id,data,version) SELECT ?,?,?,1 WHERE ' + guard.sql)
    .bind(kind, id, body, ...guard.args);
}

const photoResponse = (obj: R2ObjectBody) => new Response(obj.body, {
  headers: {
    'content-type': 'image/jpeg',
    'cache-control': 'private, no-store',
    'x-content-type-options': 'nosniff'
  }
});

async function proposalForm(req: Request) {
  const length = Number(req.headers.get('content-length'));
  if (length > 12_500_000) fail(413, 'Ảnh gửi trong một lần vượt quá dung lượng cho phép.');
  try { return await req.formData(); }
  catch { return fail(400, 'Dữ liệu ảnh chưa hợp lệ.'); }
}
const asVersion = z.coerce.number().int().positive();

const knownCustomers = ids;
const seedReps = new Map<string, string>(seed.directory.map(r => [String(r[0]), String(r[2])]));
async function assignedRep(id: string) {
  const current = await find('customer', id);
  return current ? JSON.parse(current.data).rep : seedReps.get(id);
}

function parseOrigins(raw?: string): string[] {
  return (raw || '').split(',').map(s => s.trim().replace(/\/$/, '')).filter(Boolean);
}

function corsHeadersFor(req: Request, allowedCorsOrigins: string[]): Record<string, string> {
  const origin = req.headers.get('origin')?.trim().replace(/\/$/, '');
  if (!origin || !allowedCorsOrigins.includes(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-IDS-Session',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function withCors(res: Response, cors: Record<string, string>): Response {
  if (!Object.keys(cors).length) return res;
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(cors)) headers.set(k, v);
  return new Response(res.body, { status: res.status, headers });
}

async function handle(req: Request, cors: Record<string, string>) {
  const url = new URL(req.url), path = url.pathname.replace(/\/+$/, '') || '/';
  const localDevelopment = import.meta.env.DEV && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  const trustedOrigins = parseOrigins(env.IDS_TRUSTED_ORIGIN);
  const corsOrigins = parseOrigins(env.IDS_CORS_ORIGIN);

  if (!localDevelopment && url.protocol !== 'https:') {
    fail(403, 'Ứng dụng yêu cầu kết nối HTTPS an toàn.');
  }
  if (!localDevelopment && trustedOrigins.length > 0 && !trustedOrigins.includes(url.origin)) {
    fail(403, 'Ứng dụng chưa cấu hình cổng đăng nhập cho địa chỉ này.');
  }

  // Only trust gateway-injected ChatGPT headers when IDS_TRUSTED_ORIGIN is explicitly configured & matched, or in local dev.
  const allowGatewayIdentity = localDevelopment || (trustedOrigins.length > 0 && trustedOrigins.includes(url.origin));
  const chatgptGatewayMode = trustedOrigins.some(o => o.endsWith('.chatgpt.site'));

  const reqOrigin = req.headers.get('origin')?.trim().replace(/\/$/, '') || '';
  const hasBearerAuth = Boolean(req.headers.get('authorization') || req.headers.get('x-ids-session'));
  const validWriteOrigin = reqOrigin === url.origin || (hasBearerAuth && corsOrigins.includes(reqOrigin));

  if (req.method === 'GET' && (path === '/templates/mua-hang.xlsx' || path === '/templates/cong-no.xlsx')) {
    const purchase = path === '/templates/mua-hang.xlsx';
    const bytes = Uint8Array.from(atob(purchase ? purchaseTemplate : debtTemplate), c => c.charCodeAt(0));
    const filename = purchase ? 'IDS_Mau_lich_su_mua_hang.xlsx' : 'IDS_Mau_cong_no.xlsx';
    return new Response(bytes, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="' + filename + '"',
        'Content-Length': String(bytes.byteLength),
        'Cache-Control': 'private, no-cache',
        'X-Content-Type-Options': 'nosniff'
      }
    });
  }

  const ownerEmail = (env.IDS_ADMIN_EMAIL || '').trim().toLowerCase();
  const authOpts: AuthEnvOptions = {
    ownerEmail,
    adminPassword: env.IDS_ADMIN_PASSWORD,
    authSecret: env.IDS_AUTH_SECRET,
    allowGatewayIdentity
  };

  if (['/', '/login', '/api/session', '/api/usernames', '/api/activate', '/api/auth/bootstrap', '/api/auth/login', '/api/auth/activate-password'].includes(path)) {
    await ensureUsernames(db(), seed.sales);
    await ensureStarterReasons(db());
  }

  if (req.method === 'GET' && (path === '/' || path === '/login')) return html(loginPage);

  // Standalone Auth endpoints (accessible before being authenticated)
  const secureCookie = url.protocol === 'https:';
  if (req.method === 'POST' && path === '/api/auth/bootstrap') {
    if (!validWriteOrigin) fail(403, 'Phiên gửi dữ liệu không hợp lệ.');
    const result = await bootstrapStandaloneAdmin(req, db(), authOpts);
    return json(result, 200, { 'Set-Cookie': sessionCookieHeader(result.token, secureCookie) });
  }
  if (req.method === 'POST' && path === '/api/auth/login') {
    if (!validWriteOrigin) fail(403, 'Phiên gửi dữ liệu không hợp lệ.');
    const result = await loginStandalone(req, db(), seed.sales, authOpts);
    return json(result, 200, { 'Set-Cookie': sessionCookieHeader(result.token, secureCookie) });
  }
  if (req.method === 'POST' && path === '/api/auth/activate-password') {
    if (!validWriteOrigin) fail(403, 'Phiên gửi dữ liệu không hợp lệ.');
    const result = await activateStandalonePassword(req, db(), authOpts);
    return json(result, 200, { 'Set-Cookie': sessionCookieHeader(result.token, secureCookie) });
  }
  if (req.method === 'POST' && path === '/api/auth/logout') {
    const clearCookie = clearSessionCookieHeader(secureCookie);
    const acceptsHtml = (req.headers.get('accept') || '').includes('text/html') &&
      !(req.headers.get('content-type') || '').includes('application/json');
    if (acceptsHtml) {
      return new Response(null, {
        status: 302,
        headers: { location: '/login', 'Set-Cookie': clearCookie, 'cache-control': 'private, no-store' }
      });
    }
    return json({ ok: true }, 200, { 'Set-Cookie': clearCookie });
  }

  const session = await resolveSession(req, db(), ownerEmail, seed.sales, authOpts);
  const root = session.role === 'root';
  const admin = root || session.role === 'saleadmin';
  const canReview = root || session.role === 'director' || session.role === 'supervisor';
  const apiPath = path.startsWith('/api/');

  if (req.method === 'GET' && path === '/api/session') {
    return json({ ...session, chatgptGatewayMode });
  }

  if (req.method === 'POST' && path === '/api/auth/password') {
    if (!validWriteOrigin) fail(403, 'Phiên gửi dữ liệu không hợp lệ.');
    const result = await changeStandalonePassword(req, db(), session, authOpts);
    return json(result, 200, { 'Set-Cookie': sessionCookieHeader(result.token, secureCookie) });
  }

  if (!session.authenticated) {
    if (req.method === 'GET' && ['/sale', '/director', '/supervisor', '/admin', '/accounts'].includes(path)) {
      const loginTarget = chatgptGatewayMode && !env.IDS_ADMIN_PASSWORD
        ? '/login?return_to=' + encodeURIComponent(path)
        : '/login?return_to=' + encodeURIComponent(path);
      return new Response(null, { status: 302, headers: { location: loginTarget, 'cache-control': 'private, no-store' } });
    }
    fail(apiPath ? 401 : 404, apiPath ? 'Vui lòng đăng nhập.' : 'Không tìm thấy trang.');
  }

  if (req.method === 'GET' && ['/sale', '/director', '/supervisor', '/admin', '/accounts'].includes(path)) {
    if (path === '/admin' && admin) return html(page);
    if (path === '/accounts' && root) return html(accountsPage);
    if ((path === '/director' || path === '/supervisor') && canReview) return html(page);
    if (path === '/sale' && (root || session.role === 'sale')) return html(saleWorkspace);
    return html(loginPage, 403);
  }

  if (path === '/api/activate' && req.method === 'POST') {
    if (!validWriteOrigin) fail(403, 'Phiên gửi dữ liệu không hợp lệ.');
    return json(await activateUsername(req, db(), session, ownerEmail));
  }

  if (!session.role) fail(403, 'Tài khoản chưa được cấp quyền CRM.');
  const grant = actorGrant(session, session.userId, ownerEmail);

  if (path.startsWith('/api/commerce/')) {
    return commerceRequest(
      { db: db(), session, grant, base: seed.directory, known: knownCustomers, sales: seed.sales, exists, assignedRep },
      req,
      url,
      path,
      validWriteOrigin
    );
  }

  if (path === '/api/bootstrap-sample' && req.method === 'POST') {
    if (!admin) fail(403, 'Chỉ Sale Admin hoặc Admin Root được nạp dữ liệu mẫu.');
    if (!validWriteOrigin) fail(403, 'Phiên gửi dữ liệu không hợp lệ.');
    return json(await bootstrapIdsSampleData(db(), grant, session.username || session.email || 'adminroot'));
  }

  if (path === '/api/usernames') {
    if (!root) fail(403, 'Quản lý tài khoản yêu cầu quyền Admin Root.');
    if (req.method === 'GET') return json(await listUsernames(db(), seed.sales));
    if (req.method === 'POST') {
      if (!validWriteOrigin) fail(403, 'Phiên gửi dữ liệu không hợp lệ.');
      return json(await editUsername(req, db(), session, v => rep.safeParse(v).success));
    }
  }

  if (path === '/api/accounts') {
    if (!root) fail(403, 'Quản lý tài khoản yêu cầu quyền Admin Root.');
    if (req.method === 'GET') return json(await listAccounts(db(), ownerEmail, seed.sales));
    if (req.method === 'POST') {
      if (!validWriteOrigin) fail(403, 'Phiên gửi dữ liệu không hợp lệ.');
      return json(await saveAccount(req, db(), session, ownerEmail, v => rep.safeParse(v).success));
    }
  }

  if (req.method === 'GET' && path === '/api/state') {
    const { results } = await db().prepare("SELECT * FROM crm_records WHERE kind IN ('customer','care','proposal','pco','investment') ORDER BY kind,id").all<Row>();
    const rows = results.map(r => ({ ...r, data: JSON.parse(r.data) }));
    const context = {
      admin,
      canReview,
      canManageAccounts: root,
      role: session.role,
      username: session.username,
      fullName: session.fullName,
      email: session.email,
      rep: session.rep,
      authSource: session.authSource
    };
    if (root && url.searchParams.get('workspace') === 'sale') {
      const { results: granted } = await db().prepare("SELECT DISTINCT json_extract(data,'$.rep') AS rep FROM crm_records WHERE kind IN ('role_named','role_grant') AND json_extract(data,'$.role')='sale'").all<{ rep: string }>();
      const codes = new Set([...Object.keys(seed.sales), ...rows.map(r => r.data.rep), ...granted.map(g => g.rep)].filter(Boolean));
      const sales: Record<string, string> = seed.sales;
      const reps = [...codes].sort().map(code => ({ code, name: sales[code] || code }));
      const choice = url.searchParams.get('rep');
      if (choice && !codes.has(choice)) fail(400, 'Mã Sale chưa được đăng ký.');
      const selected = choice || reps[0]?.code || '';
      return json({ ...context, ...saleState(seed.directory, rows, selected), rep: selected, reps });
    }
    return json({ ...context, ...(session.role === 'sale' ? saleState(seed.directory, rows, session.rep) : { rows }) });
  }

  if (req.method === 'GET' && path.startsWith('/api/photo/')) {
    const id = path.slice(11), record = await find('care', id);
    const entry = record && JSON.parse(record.data);
    if (!entry || (session.role === 'sale' && (entry.rep !== session.rep || await assignedRep(entry.code) !== session.rep))) {
      fail(404, 'Không tìm thấy ảnh.');
    }
    const obj = entry.photo && await env.BUCKET!.get(entry.photo);
    if (!obj) fail(404, 'Không tìm thấy ảnh.');
    return photoResponse(obj);
  }

  const proposalPath = /^\/api\/proposals\/([a-zA-Z0-9-]{1,60})\/(photos|review)(?:\/([a-f0-9-]{36}))?$/.exec(path);
  if (proposalPath && req.method === 'GET' && proposalPath[2] === 'photos' && proposalPath[3]) {
    const [, id, , photoId] = proposalPath;
    const row = await find('proposal', id);
    const data = row && JSON.parse(row.data);
    if (!data || (session.role === 'sale' && data.rep !== session.rep) || !data.photos?.some((p: { id: string }) => p.id === photoId)) {
      fail(404, 'Không tìm thấy ảnh mở điểm.');
    }
    const obj = await env.BUCKET!.get(photoKey(id, photoId));
    if (!obj) fail(404, 'Không tìm thấy ảnh mở điểm.');
    return photoResponse(obj);
  }

  if (req.method !== 'POST') fail(404, 'Không tìm thấy trang.');
  if (!validWriteOrigin) fail(403, 'Phiên gửi dữ liệu không hợp lệ.');

  if (proposalPath && !proposalPath[3]) {
    const [, id, action] = proposalPath;
    if (action === 'review' && !canReview) fail(403, 'Chỉ Giám đốc, Giám sát hoặc Admin Root được duyệt đề xuất.');
    if (action === 'photos' && !(admin || session.role === 'sale')) fail(403, 'Tài khoản này chỉ xem ảnh và xét duyệt đề xuất.');
    const prior = await find('proposal', id);
    if (!prior) fail(404, 'Không tìm thấy đề xuất mở điểm.');
    const data = JSON.parse(prior.data);
    if (session.role === 'sale' && data.rep !== session.rep) fail(404, 'Không tìm thấy đề xuất mở điểm.');
    if (data.status !== pending) fail(409, 'Đề xuất đã có quyết định. Hãy tải lại để xem kết quả.');
    const uploaded: string[] = [];
    try {
      let version: number;
      if (action === 'review') {
        const review = decision(await req.json(), session);
        version = review.version;
        Object.assign(data, { status: review.status, review: review.review });
      } else {
        const form = await proposalForm(req);
        version = asVersion.parse(form.get('version'));
        if (version !== prior.version) fail(409, collision);
        const files = form.getAll('photo');
        if (!files.length) fail(400, 'Vui lòng chọn ảnh cần bổ sung.');
        data.photos = await appendProposalPhotos(env.BUCKET!, id, data, files, session, uploaded);
        data.updated = audit(session);
      }
      if (version !== prior.version) fail(409, collision);
      const result = await statement('proposal', id, version, data, grant).run();
      if (!result.meta.changes) fail(409, collision);
      return json({ row: { kind: 'proposal', id, data, version: version + 1 } });
    } catch (e) { await cleanup(env.BUCKET!, uploaded); throw e; }
  }

  if (!admin && session.role !== 'sale') fail(403, 'Tài khoản này có quyền xem báo cáo và xét duyệt đề xuất mở điểm.');
  if (path === '/api/import') {
    if (!admin) fail(403, 'Chỉ quản trị viên được nhập dữ liệu.');
    const rows = z.array(z.object({ id: code, data: customer })).min(1).max(200).parse(await req.json());
    if (new Set(rows.map(r => r.id)).size !== rows.length || rows.some(r => ids.has(r.id))) fail(409, collision);
    const inserted = await db().batch(rows.map(r => statement('customer', r.id, 0, r.data, grant)));
    if (inserted.some(r => !r.meta.changes)) fail(409, collision);
    return json({ count: rows.length });
  }

  if (path !== '/api/save') fail(404, 'Không tìm thấy trang.');
  let body, files: FormDataEntryValue[] = [];
  if (req.headers.get('content-type')?.startsWith('multipart/form-data')) {
    const form = await proposalForm(req);
    body = JSON.parse(String(form.get('record')));
    files = form.getAll('photo');
  } else body = await req.json();

  const { kind, id, version, create } = z.object({
    kind: z.enum(['customer', 'care', 'proposal', 'pco', 'investment']),
    id: z.string().regex(/^[a-zA-Z0-9-]{1,60}$/),
    version: z.number().int().nonnegative(),
    create: z.boolean()
  }).parse(body);

  if (!admin && (!create || version !== 0 || !['care', 'proposal'].includes(kind))) fail(403, 'Thao tác này cần quyền quản trị.');
  const prior = await find(kind, id);
  if ((prior?.version || 0) !== version) fail(409, collision);
  if (!admin && (kind !== 'care' && kind !== 'proposal' || prior)) fail(403, 'Thao tác này cần quyền quản trị.');
  const old = prior ? JSON.parse(prior.data) : null;
  const data: any = schemas[kind].parse(body.data);
  const rootSaleWorkspace = root && url.searchParams.get('workspace') === 'sale';
  if (rootSaleWorkspace && (!create || version !== 0 || !['care', 'proposal'].includes(kind) || data.rep !== url.searchParams.get('rep'))) {
    fail(403, 'Hồ sơ phải thuộc mã Sale đang chọn.');
  }
  if (!admin && (data.rep !== session.rep || (kind === 'care' && await assignedRep(data.code) !== session.rep))) {
    fail(403, 'Chỉ được ghi hoạt động trong phạm vi Sale phụ trách.');
  }
  if (kind === 'customer') { code.parse(id); if (create && ids.has(id)) fail(409, collision); }
  if (kind === 'investment' || kind === 'care') {
    if (!await exists(data.code)) fail(400, 'Mã khách hàng chưa có trong danh mục.');
    if (old && old.code !== data.code) fail(400, 'Mã khách hàng đã được cố định.');
  }
  if (kind === 'investment' && data.code !== id) fail(400, 'Mã hợp đồng phải khớp mã khách hàng.');
  if (kind === 'proposal') {
    if (old && old.status !== pending) fail(409, 'Đề xuất đã có quyết định và được giữ nguyên để đối chiếu.');
    if (!old && !create) fail(409, collision);
    if (data.status !== pending) fail(403, 'Hãy sử dụng chức năng xét duyệt để ghi nhận quyết định.');
    if (old) Object.assign(data, { ...old, ...data, updated: audit(session) });
    else data.created = audit(session);
  }
  if (files.length && kind !== 'proposal' && !(kind === 'care' && !old && data.type === 'Ghé thăm' && files.length === 1)) {
    fail(400, 'Ảnh chưa gắn đúng loại hồ sơ.');
  }
  const outcomeGuard = kind === 'care' ? await careOutcome(db(), data, old) : null;
  const uploaded: string[] = [];
  try {
    if (kind === 'proposal') data.photos = await appendProposalPhotos(env.BUCKET!, id, old || {}, files, session, uploaded);
    if (kind === 'care') {
      if (old && old.type !== data.type) fail(400, 'Loại hoạt động đã được cố định.');
      if (data.type === 'Ghé thăm') {
        if (old) { data.at = old.at; data.photo = old.photo; }
        else {
          const bytes = await jpeg(files[0], 'Ghé thăm cần ảnh chụp trực tiếp dưới 2 MB.');
          const key = 'visits/' + crypto.randomUUID() + '.jpg';
          await env.BUCKET!.put(key, bytes);
          uploaded.push(key);
          data.photo = key;
          data.at = new Date().toISOString();
        }
      }
    }
    let guard = grant;
    if (kind === 'care' && (session.role === 'sale' || rootSaleWorkspace)) {
      const assignment = "COALESCE((SELECT json_extract(data,'$.rep') FROM crm_records WHERE kind='customer' AND id=?),?)=?";
      guard = { sql: grant.sql + ' AND ' + assignment, args: [...grant.args, data.code, seedReps.get(data.code) || '', data.rep] };
    }
    if (outcomeGuard) guard = { sql: guard.sql + ' AND ' + outcomeGuard.sql, args: [...guard.args, ...outcomeGuard.args] };
    const saved = await statement(kind, id, version, data, guard).run();
    if (!saved.meta.changes) fail(409, collision);
  } catch (error) { await cleanup(env.BUCKET!, uploaded); throw error; }
  return json({ row: { kind, id, version: version + 1, data } });
}

async function endpoint(req: Request) {
  const allowedCors = [...parseOrigins(env.IDS_CORS_ORIGIN), ...parseOrigins(env.IDS_TRUSTED_ORIGIN)];
  const cors = corsHeadersFor(req, allowedCors);
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: cors });
  }
  try {
    return withCors(await handle(req, cors), cors);
  } catch (e) {
    let errRes: Response;
    if (e instanceof Fault || e instanceof AccessError) errRes = json({ error: e.message }, e.status);
    else if (e instanceof z.ZodError || e instanceof SyntaxError) {
      const msg = e instanceof z.ZodError && e.issues[0]?.message && e.issues[0].message !== 'Required'
        ? e.issues[0].message
        : 'Dữ liệu chưa hợp lệ. Kiểm tra mã, ngày và các trường bắt buộc.';
      errRes = json({ error: msg }, 400);
    } else if (String(e).includes('UNIQUE constraint')) errRes = json({ error: collision }, 409);
    else {
      console.error('IDS request failed', e instanceof Error ? e.name : 'error');
      errRes = json({ error: 'Chưa thể xử lý dữ liệu. Vui lòng thử lại.' }, 503);
    }
    return withCors(errRes, cors);
  }
}

export const GET = endpoint;
export const POST = endpoint;
export const OPTIONS = endpoint;
async function headResponse(req: Request) {
  const res = await endpoint(new Request(req.url, { method: 'GET', headers: req.headers }));
  return new Response(null, { status: res.status, headers: res.headers });
}
export const HEAD = headResponse;

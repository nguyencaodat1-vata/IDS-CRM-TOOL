/* IDS CRM demo & portable runtime backend: executes real CRM business & auth logic against any D1-compatible database + R2-compatible bucket. */
import { z } from 'zod';
import { buyStatusSchema, careOutcome, commerceRequest, ensureStarterReasons } from './commerce';
import { actorGrant, appendProposalPhotos, audit, cleanup, decision, jpeg, pending, photoKey, type ActorGrant } from './proposal-workflow';
import {
  AccessError,
  resolveSession,
  saleState,
  listUsernames,
  editUsername,
  listAccounts,
  saveAccount,
  bootstrapStandaloneAdmin,
  loginStandalone,
  activateStandalonePassword,
  changeStandalonePassword,
  type AuthEnvOptions
} from './roles';
import { bootstrapIdsSampleData } from './sample-data';

const DEMO_OWNER_EMAIL = 'adminroot.demo@example.invalid';

const demoAccountsList: [string, string, string, string][] = [
  ['giamdoc.demo', 'director', 'Giám đốc · Mẫu', ''],
  ['saleadmin.demo', 'saleadmin', 'Sale Admin · Mẫu', ''],
  ['giamsat.demo', 'supervisor', 'Giám sát · Mẫu', ''],
  ['salerep.demo', 'sale', 'Sale mẫu · Tuyến A', 'DEMO01'],
  ['salerep02.demo', 'sale', 'Sale mẫu · Tuyến B', 'DEMO02']
];

export const demoGrants = [
  { kind: 'role_schema', id: 'account_roles_v2', version: 1, data: {} },
  { kind: 'role_owner', id: DEMO_OWNER_EMAIL, version: 1, data: { userId: 'demo:adminroot.demo' } },
  {
    kind: 'role_named',
    id: 'adminroot',
    version: 1,
    data: { role: 'root', rep: '', fullName: 'Admin Root · Quản trị mẫu', active: true, userId: 'demo:adminroot.demo' }
  },
  ...demoAccountsList.map(([id, role, fullName, rep]) => ({
    kind: 'role_named',
    id,
    version: 1,
    data: { role, rep, seedRep: rep || undefined, fullName, active: true, userId: 'demo:' + id }
  }))
];

const actorIds = new Map<string, { id: string; email: string }>([
  ['adminroot.demo', { id: 'demo:adminroot.demo', email: DEMO_OWNER_EMAIL }],
  ...demoAccountsList.map(([id]) => [id, { id: 'demo:' + id, email: id + '@example.invalid' }] as [string, { id: string; email: string }])
]);

export type PortableSeed = {
  directory: unknown[][];
  sales: Record<string, string>;
  pco: unknown[];
  inv: Record<string, unknown>;
};

export function createBackend({
  DB,
  BUCKET,
  seed,
  authOptions
}: {
  DB: D1Database;
  BUCKET: R2Bucket;
  seed: PortableSeed;
  authOptions?: AuthEnvOptions;
}) {
  const ids = new Set(seed.directory.map(g => String(g[0])));
  const code = z.string().regex(/^\d{10}$/);
  const short = z.string().trim().max(180);
  const required = short.min(1);
  const note = z.string().trim().max(3000);
  const optionalQty = z.number().finite().nonnegative().max(1e12).nullable();
  const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(g => {
    const k = new Date(g + 'T00:00:00Z');
    return !isNaN(+k) && k.toISOString().slice(0, 10) === g;
  });
  const dateOpt = z.union([day, z.literal('')]);
  const rep = z.string().trim().regex(/^[A-Za-z0-9_-]{1,40}$/);
  const customer = z.object({
    name: required, rep, area: short, segment: short,
    status: z.enum(['', 'Đã mua', 'Chưa mua']), feedback: note,
    lastBuy: dateOpt, lastContact: dateOpt,
    contacts: z.number().int().min(0).max(1e7), target: optionalQty, actual: optionalQty
  });
  const care = z.object({
    code, rep, type: z.enum(['Gọi điện', 'Zalo / email', 'Ghé thăm', 'Khác']),
    at: z.string().datetime().refine(g => Date.parse(g) <= Date.now() + 300_000),
    summary: note.min(1), next: short, due: dateOpt, done: z.boolean(),
    buyStatus: buyStatusSchema.optional(), reasonId: z.string().max(64).optional()
  }).refine(g => !g.due || !!g.next);
  const proposal = z.object({
    name: required, area: required, rep, reason: note.min(1), contact: short,
    status: z.enum(['Chờ xem xét', 'Đã duyệt', 'Từ chối'])
  });
  const pco = z.object({
    month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/), name: required,
    liters: optionalQty, garages: optionalQty, actual: optionalQty, points: optionalQty, parts: optionalQty,
    groupName: short.optional(), isGroupTotal: z.boolean().optional()
  });
  const investment = z.object({
    code, start: day, end: day, asOf: day, amount: optionalQty,
    monthly: z.number().positive(), months: z.number().int().positive().max(600),
    elapsed: z.number().int().nonnegative().max(600),
    matrix: z.record(z.string().regex(/^\d{4}$/), z.array(z.array(optionalQty).length(12)).length(3))
  }).refine(g => g.end >= g.start && g.elapsed <= g.months);
  const schemas = { customer, care, proposal, pco, investment };
  type Kind = keyof typeof schemas;

  class Fault extends Error {
    constructor(public status: number, msg: string) { super(msg); }
  }
  function fail(status: number, msg: string): never { throw new Fault(status, msg); }
  const collision = 'Dữ liệu đã thay đổi hoặc mã đã tồn tại. Hãy tải lại trước khi lưu.';
  const json = (obj: unknown, status = 200) => Response.json(obj, { status, headers: { 'cache-control': 'no-store' } });
  const find = (kind: Kind, id: string) =>
    DB.prepare('SELECT kind,id,data,version FROM crm_records WHERE kind=? AND id=?').bind(kind, id)
      .first<{ kind: Kind; id: string; data: string; version: number }>();
  const exists = async (id: string) => ids.has(id) || !!await find('customer', id);
  const statement = (kind: Kind, id: string, version: number, data: unknown, guard: ActorGrant) => {
    const body = JSON.stringify(data);
    return version
      ? DB.prepare('UPDATE crm_records SET data=?,version=version+1 WHERE kind=? AND id=? AND version=? AND ' + guard.sql)
          .bind(body, kind, id, version, ...guard.args)
      : DB.prepare('INSERT INTO crm_records(kind,id,data,version) SELECT ?,?,?,1 WHERE ' + guard.sql)
          .bind(kind, id, body, ...guard.args);
  };
  const photoResponse = (obj: R2ObjectBody) => new Response(obj.body, {
    headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, no-store', 'x-content-type-options': 'nosniff' }
  });
  const proposalForm = async (req: Request) => {
    if (Number(req.headers.get('content-length')) > 12_500_000) fail(413, 'Ảnh gửi trong một lần vượt quá dung lượng cho phép.');
    try { return await req.formData(); }
    catch { return fail(400, 'Dữ liệu ảnh chưa hợp lệ.'); }
  };
  const asVersion = z.coerce.number().int().positive();
  const seedReps = new Map<string, string>(seed.directory.map(g => [String(g[0]), String(g[2])]));
  const assignedRep = async (id: string) => {
    const current = await find('customer', id);
    return current ? JSON.parse(current.data).rep : seedReps.get(id);
  };

  async function handle(req: Request, ownerEmail: string) {
    const url = new URL(req.url), path = url.pathname.replace(/\/+$/, '') || '/';
    const opts: AuthEnvOptions = { ownerEmail, ...authOptions };
    await ensureStarterReasons(DB);

    if (req.method === 'POST' && path === '/api/auth/bootstrap') return json(await bootstrapStandaloneAdmin(req, DB, opts));
    if (req.method === 'POST' && path === '/api/auth/login') return json(await loginStandalone(req, DB, seed.sales, opts));
    if (req.method === 'POST' && path === '/api/auth/activate-password') return json(await activateStandalonePassword(req, DB, opts));
    if (req.method === 'POST' && path === '/api/auth/logout') return json({ ok: true });

    const session = await resolveSession(req, DB, ownerEmail, seed.sales, opts);
    const root = session.role === 'root';
    const admin = root || session.role === 'saleadmin';
    const canReview = root || session.role === 'director' || session.role === 'supervisor';

    if (req.method === 'GET' && path === '/api/session') return json(session);
    if (req.method === 'POST' && path === '/api/auth/password') return json(await changeStandalonePassword(req, DB, session, opts));

    if (!session.authenticated) fail(401, 'Vui lòng đăng nhập.');
    if (!session.role) fail(403, 'Tài khoản chưa được cấp quyền CRM.');
    const grant = actorGrant(session, session.userId, ownerEmail);

    if (path.startsWith('/api/commerce/')) {
      return commerceRequest(
        { db: DB, session, grant, base: seed.directory, known: ids, sales: seed.sales, exists, assignedRep },
        req, url, path, req.headers.get('origin') === url.origin
      );
    }

    if (path === '/api/bootstrap-sample' && req.method === 'POST') {
      if (!admin) fail(403, 'Chỉ Sale Admin hoặc Admin Root được nạp dữ liệu mẫu.');
      return json(await bootstrapIdsSampleData(DB, grant, session.username || 'adminroot'));
    }

    if (path === '/api/usernames') {
      if (!root) fail(403, 'Quản lý tài khoản yêu cầu quyền Admin Root.');
      if (req.method === 'GET') return json(await listUsernames(DB, seed.sales));
      if (req.method === 'POST') {
        if (req.headers.get('origin') !== url.origin) fail(403, 'Phiên gửi dữ liệu không hợp lệ.');
        return json(await editUsername(req, DB, session, v => rep.safeParse(v).success));
      }
    }

    if (path === '/api/accounts') {
      if (!root) fail(403, 'Quản lý tài khoản yêu cầu quyền Admin Root.');
      if (req.method === 'GET') return json(await listAccounts(DB, ownerEmail, seed.sales));
      if (req.method === 'POST') {
        if (req.headers.get('origin') !== url.origin) fail(403, 'Phiên gửi dữ liệu không hợp lệ.');
        return json(await saveAccount(req, DB, session, ownerEmail, v => rep.safeParse(v).success));
      }
    }

    if (req.method === 'GET' && path === '/api/state') {
      const { results } = await DB.prepare("SELECT * FROM crm_records WHERE kind IN ('customer','care','proposal','pco','investment') ORDER BY kind,id")
        .all<{ kind: Kind; id: string; data: string; version: number }>();
      const rows = results.map(r => ({ ...r, data: JSON.parse(r.data) }));
      const context = {
        admin, canReview, canManageAccounts: root,
        role: session.role, username: session.username, fullName: session.fullName,
        email: session.email, rep: session.rep, authSource: session.authSource
      };
      if (root && url.searchParams.get('workspace') === 'sale') {
        const { results: granted } = await DB.prepare("SELECT DISTINCT json_extract(data,'$.rep') AS rep FROM crm_records WHERE kind IN ('role_named','role_grant') AND json_extract(data,'$.role')='sale'")
          .all<{ rep: string }>();
        const codes = new Set([...Object.keys(seed.sales), ...rows.map(r => r.data.rep), ...granted.map(g => g.rep)].filter(Boolean));
        const reps = [...codes].sort().map(c => ({ code: c, name: seed.sales[c] || c }));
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
      const obj = entry.photo && await BUCKET.get(entry.photo);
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
      const obj = await BUCKET.get(photoKey(id, photoId));
      if (!obj) fail(404, 'Không tìm thấy ảnh mở điểm.');
      return photoResponse(obj);
    }

    if (req.method !== 'POST') fail(404, 'Không tìm thấy trang.');
    if (req.headers.get('origin') !== url.origin) fail(403, 'Phiên gửi dữ liệu không hợp lệ.');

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
          data.photos = await appendProposalPhotos(BUCKET, id, data, files, session, uploaded);
          data.updated = audit(session);
        }
        if (version !== prior.version) fail(409, collision);
        const result = await statement('proposal', id, version, data, grant).run();
        if (!result.meta.changes) fail(409, collision);
        return json({ row: { kind: 'proposal', id, data, version: version + 1 } });
      } catch (e) { await cleanup(BUCKET, uploaded); throw e; }
    }

    if (!admin && session.role !== 'sale') fail(403, 'Tài khoản này có quyền xem báo cáo và xét duyệt đề xuất mở điểm.');
    if (path === '/api/import') {
      if (!admin) fail(403, 'Chỉ quản trị viên được nhập dữ liệu.');
      const rows = z.array(z.object({ id: code, data: customer })).min(1).max(200).parse(await req.json());
      if (new Set(rows.map(r => r.id)).size !== rows.length || rows.some(r => ids.has(r.id))) fail(409, collision);
      const inserted = await DB.batch(rows.map(r => statement('customer', r.id, 0, r.data, grant)));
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
    const outcomeGuard = kind === 'care' ? await careOutcome(DB, data, old) : null;
    const uploaded: string[] = [];
    try {
      if (kind === 'proposal') data.photos = await appendProposalPhotos(BUCKET, id, old || {}, files, session, uploaded);
      if (kind === 'care') {
        if (old && old.type !== data.type) fail(400, 'Loại hoạt động đã được cố định.');
        if (data.type === 'Ghé thăm') {
          if (old) { data.at = old.at; data.photo = old.photo; }
          else {
            const bytes = await jpeg(files[0], 'Ghé thăm cần ảnh chụp trực tiếp dưới 2 MB.');
            const key = 'visits/' + crypto.randomUUID() + '.jpg';
            await BUCKET.put(key, bytes);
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
    } catch (error) { await cleanup(BUCKET, uploaded); throw error; }
    return json({ row: { kind, id, version: version + 1, data } });
  }

  async function dispatch(req: Request, ownerEmail: string) {
    try { return await handle(req, ownerEmail); }
    catch (e) {
      if (e instanceof Fault || e instanceof AccessError) return json({ error: e.message }, e.status);
      if (e instanceof z.ZodError || e instanceof SyntaxError) {
        const msg = e instanceof z.ZodError && e.issues[0]?.message && e.issues[0].message !== 'Required'
          ? e.issues[0].message
          : 'Dữ liệu chưa hợp lệ. Kiểm tra mã, ngày và các trường bắt buộc.';
        return json({ error: msg }, 400);
      }
      if (String(e).includes('UNIQUE constraint')) return json({ error: collision }, 409);
      console.error('IDS request failed', e instanceof Error ? e.name : 'error');
      return json({ error: 'Chưa thể xử lý dữ liệu. Vui lòng thử lại.' }, 503);
    }
  }

  return async function invoke(req: Request, demoActor?: string) {
    const headers = new Headers(req.headers);
    let ownerEmail = authOptions?.ownerEmail || '';
    if (demoActor !== undefined) {
      headers.delete('oai-authenticated-user-id');
      headers.delete('oai-authenticated-user-email');
      ownerEmail = DEMO_OWNER_EMAIL;
      const mapped = actorIds.get(demoActor);
      if (mapped) {
        headers.set('oai-authenticated-user-id', mapped.id);
        headers.set('oai-authenticated-user-email', mapped.email);
      }
    }
    const origin = new URL(req.url).origin;
    if (typeof location !== 'undefined' && location?.origin && origin !== location.origin) {
      return json({ error: 'Yêu cầu phải xuất phát từ bản demo đang mở.' }, 403);
    }
    if (!headers.has('origin')) headers.set('origin', origin);
    const wrapped = new Request(req.url, {
      method: req.method,
      headers,
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : await req.arrayBuffer()
    });
    return dispatch(wrapped, ownerEmail);
  };
}

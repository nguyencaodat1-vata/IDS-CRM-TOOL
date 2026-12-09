import { z } from 'zod';
import {
  extractSessionToken,
  getAuthSecret,
  hashPassword,
  issueSessionToken,
  passwordSchema,
  timingSafeEqualText,
  verifyPassword,
  verifySessionToken
} from './standalone-auth';

const assignableRoles = ['sale', 'saleadmin', 'director', 'supervisor'] as const;
const assignedRoleSchema = z.enum(assignableRoles);
const rootUsername = 'adminroot';
const formerOwnerUsername = 'admin01';
type AssignedRole = typeof assignableRoles[number];
export type Role = AssignedRole | 'root';
export type AuthSource = 'chatgpt' | 'standalone' | null;
type Identity = { id: string; email: string };
export type Session = {
  username: string;
  fullName: string;
  authenticated: boolean;
  role: Role | null;
  email: string;
  rep: string;
  userId: string;
  authSource: AuthSource;
  needsBootstrap?: boolean;
};
type Grant = {
  role: string;
  rep: string;
  active: boolean;
  userId?: string;
  fullName?: string;
  passwordHash?: string;
  passwordSalt?: string;
  passwordIterations?: number;
  sessionEpoch?: number;
};
type GrantRow = { id: string; data: string; version: number };
type CrmRow = { id: string; kind: string; data: Record<string, any>; version: number };

export type AuthEnvOptions = {
  ownerEmail?: string;
  adminPassword?: string;
  authSecret?: string;
  allowGatewayIdentity?: boolean;
};

export class AccessError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
const conflict = () => new AccessError(409, 'Quyền đã thay đổi hoặc mã Sale đang được sử dụng. Hãy tải lại danh sách tài khoản.');
const changes = (result: D1Result) => result.meta.changes === 1;
const fullNameSchema = z.string().trim().min(1).max(120).regex(/^[^\u0000-\u001f\u007f]+$/u);
const accountInput = z.object({
  fullName: fullNameSchema.optional(),
  email: z.string().trim().toLowerCase().email().max(254),
  role: assignedRoleSchema,
  rep: z.string().trim().max(40),
  active: z.boolean(),
  version: z.number().int().min(0)
});

function gatewayIdentity(req: Request, allow = true): Identity | null {
  if (!allow) return null;
  const id = req.headers.get('oai-authenticated-user-id')?.trim();
  const email = req.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
  return id && email ? { id, email } : null;
}

// A stored ordinary grant can never confer owner authority, even if imported
// from an older database or edited outside the CRM.
function assignedRole(stored: string): AssignedRole | null {
  const parsed = assignedRoleSchema.safeParse(stored === 'admin' ? 'saleadmin' : stored);
  return parsed.success ? parsed.data : null;
}

function requireRoot(actor: Session) {
  if (actor.role !== 'root') throw new AccessError(403, 'Chỉ Admin Root được quản lý tài khoản.');
}

function displayName(grant: Grant, sales: Record<string, string>): string {
  if (grant.fullName) return grant.fullName;
  const repName = grant.role === 'sale' && Object.hasOwn(sales, grant.rep) ? sales[grant.rep] : '';
  return repName === grant.rep ? '' : repName;
}

function presentation(row: GrantRow, sales: Record<string, string>) {
  const grant: Grant = JSON.parse(row.data);
  return {
    email: row.id,
    fullName: displayName(grant, sales),
    role: assignedRole(grant.role),
    rep: grant.rep,
    active: grant.active,
    bound: Boolean(grant.userId),
    version: row.version
  };
}

async function migrateRoles(db: D1Database) {
  const marker = "kind='role_schema' AND id='account_roles_v2'";
  if (await db.prepare('SELECT 1 FROM crm_records WHERE ' + marker).first()) return;
  const pending = 'NOT EXISTS (SELECT 1 FROM crm_records WHERE ' + marker + ')';
  const batch = [
    db.prepare(`UPDATE crm_records SET id='legacy-'||lower(hex(randomblob(12))),
      data=json_remove(data,'$.claimDigest','$.expiresAt'),version=version+1
      WHERE kind='role_named' AND (id='adminroot'
        OR (id='saleadmin01' AND json_extract(data,'$.role') NOT IN ('admin','saleadmin'))
        OR (id='giamdoc01' AND json_extract(data,'$.role')<>'director')) AND ${pending}`),
    db.prepare("DELETE FROM crm_records WHERE kind='role_named' AND id='admin01' AND " + pending),
    db.prepare(`UPDATE crm_records SET data=json_set(data,'$.role','saleadmin'),version=version+1
      WHERE kind IN ('role_named','role_grant') AND json_extract(data,'$.role')='admin' AND ${pending}`),
    db.prepare(`UPDATE crm_records SET data=json_set(data,'$.role','supervisor'),version=version+1
      WHERE kind='role_named' AND id='giamsat01' AND json_extract(data,'$.role')='director' AND ${pending}`)
  ];
  for (const [username, role] of [[rootUsername, 'root'], ['saleadmin01', 'saleadmin'], ['giamdoc01', 'director'], ['giamsat01', 'supervisor']]) {
    batch.push(db.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version)
      SELECT 'role_named',?,?,1 WHERE ${pending}`).bind(username, JSON.stringify({ role, rep: '', active: true })));
  }
  batch.push(db.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES('role_schema','account_roles_v2','{}',1)"));
  await db.batch(batch);
}

export async function checkNeedsBootstrap(db: D1Database, opts: AuthEnvOptions = {}): Promise<boolean> {
  await migrateRoles(db);
  if (opts.adminPassword?.trim()) return false;
  const rootRow = await db.prepare(
    "SELECT json_extract(data,'$.passwordHash') AS passwordHash, json_extract(data,'$.userId') AS userId FROM crm_records WHERE kind='role_named' AND id=?"
  ).bind(rootUsername).first<{ passwordHash: string | null; userId: string | null }>();
  if (rootRow?.passwordHash || rootRow?.userId) return false;
  const ownerRow = await db.prepare("SELECT 1 FROM crm_records WHERE kind='role_owner' LIMIT 1").first();
  return !ownerRow;
}

async function resolveStandaloneSession(
  req: Request,
  db: D1Database,
  sales: Record<string, string>,
  opts: AuthEnvOptions
): Promise<Session | null> {
  const token = extractSessionToken(req);
  if (!token) return null;
  await migrateRoles(db);
  const secret = await getAuthSecret(db, opts.authSecret);
  const verified = await verifySessionToken(secret, token);
  if (!verified) return null;
  const row = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' AND id=?")
    .bind(verified.u).first<GrantRow>();
  if (!row) return null;
  const grant: NamedGrant = JSON.parse(row.data);
  const epoch = grant.sessionEpoch || 1;
  if (verified.ep !== epoch || grant.active === false) return null;
  const isRoot = row.id === rootUsername;
  const role: Role | null = isRoot ? 'root' : assignedRole(grant.role);
  if (!role) return null;
  const localId = grant.userId || `local:${row.id}`;
  if (!grant.userId && !isRoot) {
    await db.prepare(
      "UPDATE crm_records SET data=json_set(data,'$.userId',?),version=version+1 WHERE kind='role_named' AND id=? AND version=? AND json_extract(data,'$.userId') IS NULL"
    ).bind(localId, row.id, row.version).run();
  }
  return {
    username: row.id,
    fullName: isRoot ? (grant.fullName || 'Quản trị hệ thống') : displayName(grant, sales),
    authenticated: true,
    email: grant.boundEmail || '',
    role,
    rep: role === 'sale' ? grant.rep : '',
    userId: localId,
    authSource: 'standalone'
  };
}

export async function resolveSession(
  req: Request,
  db: D1Database,
  ownerEmail: string,
  sales: Record<string, string> = {},
  opts: AuthEnvOptions = {}
): Promise<Session> {
  // 1. Check standalone signed session first (cookie or Bearer token)
  const standalone = await resolveStandaloneSession(req, db, sales, opts);
  if (standalone) return standalone;

  // 2. Fall back to ChatGPT gateway headers when running behind trusted gateway
  const user = gatewayIdentity(req, opts.allowGatewayIdentity !== false);
  const needsBootstrap = !user ? await checkNeedsBootstrap(db, { ...opts, ownerEmail }) : false;
  const session: Session = {
    username: '',
    fullName: '',
    authenticated: Boolean(user),
    email: user?.email ?? '',
    role: null,
    rep: '',
    userId: user?.id ?? '',
    authSource: user ? 'chatgpt' : null,
    needsBootstrap
  };
  if (!user) return session;
  await migrateRoles(db);

  if (ownerEmail) {
    const readOwner = () => db.prepare("SELECT json_extract(data,'$.userId') AS userId FROM crm_records WHERE kind='role_owner' AND id=?")
      .bind(ownerEmail).first<{ userId: string }>();
    let bootstrap = await readOwner();
    if (user.email === ownerEmail && !bootstrap) {
      await db.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES('role_owner',?,?,1)")
        .bind(ownerEmail, JSON.stringify({ userId: user.id })).run();
      bootstrap = await readOwner();
    }
    if (bootstrap?.userId === user.id) {
      const named = await db.prepare("SELECT json_extract(data,'$.userId') AS userId, json_extract(data,'$.fullName') AS fullName FROM crm_records WHERE kind='role_named' AND id=?").bind(rootUsername).first<{ userId: string | null; fullName: string | null }>();
      if (named && named.userId !== user.id) {
        await db.prepare("UPDATE crm_records SET data=json_set(data,'$.userId',?),version=version+1 WHERE kind='role_named' AND id=? AND COALESCE(json_extract(data,'$.userId'),'')<>?")
          .bind(user.id, rootUsername, user.id).run();
      }
      return { ...session, username: rootUsername, fullName: named?.fullName || '', role: 'root' };
    }
    if (user.email === ownerEmail) return session;
  }

  const named = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' AND id NOT IN (?,?) AND json_extract(data,'$.userId')=? LIMIT 1")
    .bind(rootUsername, formerOwnerUsername, user.id).first<GrantRow>();
  if (named) {
    const grant: Grant = JSON.parse(named.data);
    const role = grant.active ? assignedRole(grant.role) : null;
    return { ...session, username: named.id, fullName: role ? displayName(grant, sales) : '', role, rep: role === 'sale' ? grant.rep : '' };
  }
  const bound = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_grant' AND json_extract(data,'$.userId')=? LIMIT 1")
    .bind(user.id).first<GrantRow>();
  let row = bound ?? await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_grant' AND id=?")
    .bind(user.email).first<GrantRow>();
  if (!row) return session;
  let grant: Grant = JSON.parse(row.data);
  if (!grant.active || !assignedRole(grant.role) || (grant.userId && grant.userId !== user.id)) return session;
  if (!grant.userId) {
    await db.prepare("UPDATE crm_records SET data=json_set(data,'$.userId',?),version=version+1 WHERE kind='role_grant' AND id=? AND version=? AND json_extract(data,'$.active')=1 AND json_extract(data,'$.userId') IS NULL")
      .bind(user.id, row.id, row.version).run();
    row = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_grant' AND id=?")
      .bind(row.id).first<GrantRow>();
    if (!row) return session;
    grant = JSON.parse(row.data);
    if (!grant.active || grant.userId !== user.id) return session;
  }
  const role = assignedRole(grant.role);
  return { ...session, fullName: displayName(grant, sales), role, rep: role === 'sale' ? grant.rep : '' };
}

export async function listAccounts(db: D1Database, ownerEmail: string, sales: Record<string, string>) {
  const { results } = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_grant' ORDER BY id").all<GrantRow>();
  const root = ownerEmail ? await db.prepare(`SELECT json_extract(data,'$.fullName') AS fullName,
    EXISTS (SELECT 1 FROM crm_records WHERE kind='role_owner' AND id=?) AS bound
    FROM crm_records WHERE kind='role_named' AND id=?`).bind(ownerEmail, rootUsername).first<{ fullName: string | null; bound: number }>() : null;
  const accounts = results.map(row => presentation(row, sales));
  const { results: dynamic } = await db.prepare("SELECT DISTINCT json_extract(data,'$.rep') AS rep FROM crm_records WHERE kind='customer'").all<{ rep: string }>();
  const codes = new Set([...Object.keys(sales), ...dynamic.map(item => item.rep), ...accounts.map(item => item.rep)].filter(Boolean));
  return {
    accounts: [
      ...(ownerEmail ? [{ email: ownerEmail, fullName: root?.fullName || '', role: 'root', rep: '', active: true, bound: Boolean(root?.bound), version: 0, bootstrap: true }] : []),
      ...accounts
    ],
    reps: [...codes].sort().map(code => ({ code, name: sales[code] || code }))
  };
}

export async function saveAccount(req: Request, db: D1Database, actor: Session, ownerEmail: string, validRep: (v: string) => boolean) {
  requireRoot(actor);
  const input = accountInput.parse(await req.json());
  const rep = input.role === 'sale' ? input.rep : '';
  const userId = actor.userId;
  if (input.email === ownerEmail || (actor.email && input.email === actor.email)) {
    throw new AccessError(403, 'Không thể thay đổi tài khoản chủ hệ thống hoặc quyền của chính mình.');
  }
  if (input.role === 'sale' && !validRep(rep)) throw new AccessError(400, 'Mã Sale không hợp lệ.');
  const named = await db.prepare("SELECT 1 FROM crm_records WHERE kind='role_named' AND json_extract(data,'$.boundEmail')=? LIMIT 1").bind(input.email).first();
  if (named) throw new AccessError(409, 'Danh tính này đã liên kết với một tên tài khoản CRM.');
  const data = JSON.stringify({ role: input.role, rep, active: input.active, fullName: input.fullName });
  const uniqueRep = otherActiveRep('role_grant');
  const checkRep = input.active && input.role === 'sale' ? 1 : 0;
  let result;
  if (input.version === 0) {
    result = await db.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) SELECT 'role_grant',?,?,1 WHERE (?=0 OR " + uniqueRep + ")")
      .bind(input.email, data, checkRep, input.email, rep).run();
  } else {
    result = await db.prepare("UPDATE crm_records SET data=json_patch(data,?),version=version+1 WHERE kind='role_grant' AND id=? AND version=? AND COALESCE(json_extract(data,'$.userId'),'')<>? AND (?=0 OR " + uniqueRep + ")")
      .bind(data, input.email, input.version, userId, checkRep, input.email, rep).run();
  }
  if (!changes(result)) throw conflict();
  return { ok: true };
}

function displayDay(iso: string | null) { return iso ? iso.split('-').reverse().join('/') : ''; }

export function saleState(base: readonly unknown[][], rows: CrmRow[], rep: string) {
  const directory = new Map<string, readonly unknown[]>();
  for (const r of base) if (r[2] === rep) directory.set(String(r[0]), r);
  for (const row of rows) {
    if (row.kind !== 'customer') continue;
    const d = row.data;
    if (d.rep !== rep) { directory.delete(row.id); continue; }
    directory.set(row.id, [row.id, d.name, d.rep, d.segment, d.area, displayDay(d.lastBuy), displayDay(d.lastContact), d.contacts, d.target, d.actual, d.status, d.feedback]);
  }
  const scoped = rows.filter(r => r.data.rep === rep && (
    r.kind === 'customer' || r.kind === 'proposal' || (r.kind === 'care' && directory.has(r.data.code))
  ));
  return { directory: [...directory.values()], rows: scoped };
}

const usernameSchema = z.string().trim().toLowerCase().regex(/^[a-z][a-z0-9_.-]{2,39}$/);
const namedAction = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('save'),
    username: usernameSchema,
    fullName: fullNameSchema.optional(),
    password: passwordSchema.optional(),
    version: z.number().int().min(0),
    role: assignedRoleSchema,
    rep: z.string().trim().max(40),
    active: z.boolean()
  }),
  z.object({
    action: z.literal('rename'),
    username: usernameSchema,
    version: z.number().int().positive(),
    fullName: fullNameSchema,
    password: passwordSchema.optional()
  }),
  z.object({
    action: z.literal('set-password'),
    username: usernameSchema,
    version: z.number().int().positive(),
    password: passwordSchema
  }),
  z.object({ action: z.literal('issue'), username: usernameSchema, version: z.number().int().positive() }),
  z.object({ action: z.literal('reset'), username: usernameSchema, version: z.number().int().positive() })
]);
type NamedGrant = Grant & { boundEmail?: string; claimDigest?: string; expiresAt?: string };

const otherActiveRep = (kind: 'role_named' | 'role_grant') => `NOT EXISTS (
  SELECT 1 FROM crm_records WHERE kind IN ('role_named','role_grant') AND NOT (kind='${kind}' AND id=?)
  AND json_extract(data,'$.role')='sale' AND json_extract(data,'$.rep')=? AND json_extract(data,'$.active')=1)`;

export async function ensureUsernames(db: D1Database, sales: Record<string, string>) {
  await migrateRoles(db);
  const { results } = await db.prepare(`SELECT id,json_extract(data,'$.rep') AS rep,json_extract(data,'$.seedRep') AS seedRep
    FROM crm_records WHERE kind='role_named'`).all<{ id: string; rep: string; seedRep: string | null }>();
  const existing = new Set(results.map(r => r.id));
  const knownReps = new Set(results.flatMap(r => [r.rep, r.seedRep]).filter(Boolean));
  let sequence = results.reduce((max, r) => {
    const match = /^salerep(\d+)$/.exec(r.id);
    if (!match) return max;
    const number = Number(match[1]);
    return Number.isSafeInteger(number) && number < 1000000 ? Math.max(max, number) : max;
  }, 0);
  const pending: { username: string; role: AssignedRole; rep: string }[] = [];
  for (const rep of Object.keys(sales).sort()) {
    if (knownReps.has(rep)) continue;
    let username;
    do { username = 'salerep' + String(++sequence).padStart(2, '0'); } while (existing.has(username));
    pending.push({ username, role: 'sale', rep });
  }
  if (!pending.length) return;
  await db.batch(pending.map(d => db.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version)
    SELECT 'role_named',?,json_object('role',?,'rep',?,'seedRep',?,'active',json(CASE WHEN ?<>'sale' OR ${otherActiveRep('role_named')}
      THEN 'true' ELSE 'false' END)),1`).bind(d.username, d.role, d.rep, d.rep, d.role, d.username, d.rep)));
}

function showNamed(row: GrantRow, sales: Record<string, string>) {
  const d: NamedGrant = JSON.parse(row.data);
  const bootstrap = row.id === rootUsername;
  return {
    username: row.id,
    fullName: displayName(d, sales),
    role: bootstrap ? 'root' : assignedRole(d.role),
    rep: d.rep,
    active: d.active,
    bound: Boolean(d.userId || d.passwordHash),
    hasPassword: Boolean(d.passwordHash),
    version: row.version,
    bootstrap,
    expiresAt: d.expiresAt ?? null
  };
}

export async function listUsernames(db: D1Database, sales: Record<string, string>) {
  await migrateRoles(db);
  const { results } = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' ORDER BY id").all<GrantRow>();
  const accounts = results.map(row => showNamed(row, sales));
  const { results: customerReps } = await db.prepare("SELECT DISTINCT json_extract(data,'$.rep') AS rep FROM crm_records WHERE kind='customer'").all<{ rep: string }>();
  const codes = new Set([...Object.keys(sales), ...customerReps.map(r => r.rep), ...accounts.map(r => r.rep)].filter(Boolean));
  return { accounts, reps: [...codes].sort().map(code => ({ code, name: sales[code] || code })) };
}

async function codeDigest(username: string, code: string) {
  const raw = new TextEncoder().encode(username + '\u0000' + code.replace(/[\s-]/g, '').toUpperCase());
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', raw));
  return Array.from(digest, b => b.toString(16).padStart(2, '0')).join('');
}
function newCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('').toUpperCase().match(/.{4}/g)!.join('-');
}

export async function editUsername(req: Request, db: D1Database, actor: Session, validRep: (v: string) => boolean) {
  requireRoot(actor);
  const input = namedAction.parse(await req.json());
  if (input.action === 'rename') {
    const patch: Record<string, unknown> = { fullName: input.fullName };
    if (input.password) {
      const hashed = await hashPassword(input.password);
      patch.passwordHash = hashed.hash;
      patch.passwordSalt = hashed.salt;
      patch.passwordIterations = hashed.iterations;
    }
    const changed = await db.prepare(`UPDATE crm_records SET data=json_patch(data,?),version=version+1
      WHERE kind='role_named' AND id=? AND version=?`).bind(JSON.stringify(patch), input.username, input.version).run();
    if (!changes(changed)) throw new AccessError(409, 'Tài khoản đã thay đổi. Hãy tải lại danh sách trước khi lưu họ và tên.');
    return { ok: true };
  }
  if (input.action === 'set-password') {
    const prior = await db.prepare("SELECT data FROM crm_records WHERE kind='role_named' AND id=? AND version=?")
      .bind(input.username, input.version).first<{ data: string }>();
    if (!prior) throw conflict();
    const current: NamedGrant = JSON.parse(prior.data);
    const hashed = await hashPassword(input.password);
    const patch: Record<string, unknown> = {
      passwordHash: hashed.hash,
      passwordSalt: hashed.salt,
      passwordIterations: hashed.iterations,
      sessionEpoch: (current.sessionEpoch || 1) + 1,
      userId: current.userId || `local:${input.username}`,
      claimDigest: null,
      expiresAt: null
    };
    const changed = await db.prepare(`UPDATE crm_records SET data=json_patch(data,?),version=version+1
      WHERE kind='role_named' AND id=? AND version=?`).bind(JSON.stringify(patch), input.username, input.version).run();
    if (!changes(changed)) throw conflict();
    return { ok: true };
  }
  if ([rootUsername, formerOwnerUsername, actor.username].includes(input.username)) {
    throw new AccessError(403, 'Tên tài khoản này được dành cho chủ hệ thống.');
  }
  if (input.action === 'issue') {
    const code = newCode();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    const changed = await db.prepare(`UPDATE crm_records SET data=json_patch(data,?),version=version+1
      WHERE kind='role_named' AND id=? AND version=? AND json_extract(data,'$.active')=1 AND (json_extract(data,'$.userId') IS NULL OR substr(json_extract(data,'$.userId'),1,6)='local:')`)
      .bind(JSON.stringify({ claimDigest: await codeDigest(input.username, code), expiresAt }), input.username, input.version).run();
    if (!changes(changed)) throw conflict();
    return { ok: true, username: input.username, code, expiresAt };
  }
  if (input.action === 'reset') {
    const changed = await db.prepare(`UPDATE crm_records SET
      data=json_set(json_remove(data,'$.userId','$.boundEmail','$.claimDigest','$.expiresAt','$.passwordHash','$.passwordSalt','$.passwordIterations'),
        '$.sessionEpoch', COALESCE(json_extract(data,'$.sessionEpoch'),1)+1),
      version=version+1
      WHERE kind='role_named' AND id=? AND version=? AND COALESCE(json_extract(data,'$.userId'),'')<>?`)
      .bind(input.username, input.version, actor.userId).run();
    if (!changes(changed)) throw conflict();
    return { ok: true };
  }
  const rep = input.role === 'sale' ? input.rep : '';
  if (input.role === 'sale' && !validRep(rep)) throw new AccessError(400, 'Mã Sale không hợp lệ.');
  const payload: Record<string, unknown> = { role: input.role, rep, active: input.active };
  if (input.fullName !== undefined) payload.fullName = input.fullName;
  if (input.password) {
    const hashed = await hashPassword(input.password);
    payload.passwordHash = hashed.hash;
    payload.passwordSalt = hashed.salt;
    payload.passwordIterations = hashed.iterations;
    payload.userId = `local:${input.username}`;
    payload.claimDigest = null;
    payload.expiresAt = null;
  }
  const record = JSON.stringify(payload);
  const checkRep = input.active && input.role === 'sale' ? 1 : 0;
  let changed;
  if (input.version === 0) {
    changed = await db.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version) SELECT 'role_named',?,?,1 WHERE (?=0 OR ${otherActiveRep('role_named')})`)
      .bind(input.username, record, checkRep, input.username, rep).run();
  } else {
    changed = await db.prepare(`UPDATE crm_records SET data=json_patch(CASE
      WHEN json_extract(data,'$.role')=? AND json_extract(data,'$.rep')=? AND json_extract(data,'$.active')=?
        THEN data ELSE json_remove(data,'$.claimDigest','$.expiresAt') END,?),version=version+1
      WHERE kind='role_named' AND id=? AND version=? AND COALESCE(json_extract(data,'$.userId'),'')<>? AND (?=0 OR ${otherActiveRep('role_named')})`)
      .bind(input.role, rep, Number(input.active), record, input.username, input.version, actor.userId, checkRep, input.username, rep).run();
  }
  if (!changes(changed)) throw conflict();
  return { ok: true };
}

export async function activateUsername(req: Request, db: D1Database, session: Session, ownerEmail: string) {
  const { username, code } = z.object({ username: usernameSchema, code: z.string().trim().min(1).max(96) }).parse(await req.json());
  if (!session.authenticated || session.authSource !== 'chatgpt' || !session.userId) {
    throw new AccessError(401, 'Vui lòng đăng nhập hoặc đặt mật khẩu kèm mã kích hoạt.');
  }
  const invalid = () => new AccessError(403, 'Tên tài khoản hoặc mã kích hoạt chưa đúng, đã hết hạn hoặc đã sử dụng.');
  if ([rootUsername, formerOwnerUsername].includes(username) || (ownerEmail && session.email === ownerEmail)) throw invalid();
  if (session.role || session.username) throw new AccessError(409, 'Danh tính đăng nhập đã được liên kết. Liên hệ Admin Root nếu cần đổi tài khoản.');
  const result = await db.prepare(`UPDATE crm_records SET
    data=json_remove(json_patch(data,?),'$.claimDigest','$.expiresAt'),version=version+1
    WHERE kind='role_named' AND id=? AND json_extract(data,'$.role') IN ('sale','saleadmin','director','supervisor')
    AND json_extract(data,'$.claimDigest')=?
    AND json_extract(data,'$.expiresAt')>? AND json_extract(data,'$.active')=1
    AND json_extract(data,'$.userId') IS NULL AND NOT EXISTS (
      SELECT 1 FROM crm_records WHERE (kind IN ('role_named','role_grant','role_owner') AND json_extract(data,'$.userId')=?)
        OR (kind='role_grant' AND id=?))`)
    .bind(JSON.stringify({ userId: session.userId, boundEmail: session.email }), username, await codeDigest(username, code), new Date().toISOString(), session.userId, session.email).run();
  if (!changes(result)) throw invalid();
  const bound = await db.prepare("SELECT json_extract(data,'$.role') AS role FROM crm_records WHERE kind='role_named' AND id=? AND json_extract(data,'$.userId')=?").bind(username, session.userId).first<{ role: string }>();
  const role = bound && assignedRole(bound.role);
  if (!role) throw invalid();
  return { ok: true, username, role };
}

export async function bootstrapStandaloneAdmin(req: Request, db: D1Database, opts: AuthEnvOptions = {}) {
  await migrateRoles(db);
  if (!await checkNeedsBootstrap(db, opts)) {
    throw new AccessError(409, 'Hệ thống đã được khởi tạo quản trị viên trước đó.');
  }
  const input = z.object({
    fullName: fullNameSchema.optional(),
    password: passwordSchema
  }).parse(await req.json());
  const hashed = await hashPassword(input.password);
  const patch = JSON.stringify({
    role: 'root',
    rep: '',
    active: true,
    fullName: input.fullName || 'Admin Root',
    userId: `local:${rootUsername}`,
    passwordHash: hashed.hash,
    passwordSalt: hashed.salt,
    passwordIterations: hashed.iterations,
    sessionEpoch: 1
  });
  const updated = await db.prepare(`UPDATE crm_records SET data=json_patch(data,?),version=version+1
    WHERE kind='role_named' AND id=? AND json_extract(data,'$.passwordHash') IS NULL AND json_extract(data,'$.userId') IS NULL`)
    .bind(patch, rootUsername).run();
  if (!changes(updated)) throw new AccessError(409, 'Tài khoản Admin Root vừa được khởi tạo. Hãy đăng nhập bằng mật khẩu.');
  const secret = await getAuthSecret(db, opts.authSecret);
  const token = await issueSessionToken(secret, rootUsername, 1);
  return { ok: true, username: rootUsername, role: 'root' as const, token };
}

export async function loginStandalone(req: Request, db: D1Database, sales: Record<string, string>, opts: AuthEnvOptions = {}) {
  await migrateRoles(db);
  const { username, password } = z.object({
    username: usernameSchema,
    password: z.string().min(1).max(128)
  }).parse(await req.json());
  const invalid = () => new AccessError(401, 'Tên đăng nhập hoặc mật khẩu chưa đúng.');
  const row = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' AND id=?")
    .bind(username).first<GrantRow>();
  if (!row) throw invalid();
  const grant: NamedGrant = JSON.parse(row.data);
  if (grant.active === false) throw new AccessError(403, 'Tài khoản đang tạm ngừng truy cập. Liên hệ Admin Root.');

  let matched = false;
  if (grant.passwordHash && grant.passwordSalt) {
    matched = await verifyPassword(password, grant.passwordHash, grant.passwordSalt, grant.passwordIterations);
  } else if (username === rootUsername && opts.adminPassword?.trim()) {
    matched = timingSafeEqualText(password, opts.adminPassword.trim());
  }
  if (!matched) throw invalid();

  const isRoot = username === rootUsername;
  const role: Role | null = isRoot ? 'root' : assignedRole(grant.role);
  if (!role) throw invalid();

  const epoch = grant.sessionEpoch || 1;
  if (!grant.userId) {
    await db.prepare(
      "UPDATE crm_records SET data=json_set(data,'$.userId',?),version=version+1 WHERE kind='role_named' AND id=? AND version=? AND json_extract(data,'$.userId') IS NULL"
    ).bind(`local:${username}`, username, row.version).run();
  }
  const secret = await getAuthSecret(db, opts.authSecret);
  const token = await issueSessionToken(secret, username, epoch);
  return {
    ok: true,
    username,
    role,
    rep: role === 'sale' ? grant.rep : '',
    fullName: isRoot ? (grant.fullName || 'Quản trị hệ thống') : displayName(grant, sales),
    token
  };
}

export async function activateStandalonePassword(req: Request, db: D1Database, opts: AuthEnvOptions = {}) {
  await migrateRoles(db);
  const { username, code, password, fullName } = z.object({
    username: usernameSchema,
    code: z.string().trim().min(1).max(96),
    password: passwordSchema,
    fullName: fullNameSchema.optional()
  }).parse(await req.json());
  const invalid = () => new AccessError(403, 'Tên tài khoản hoặc mã kích hoạt chưa đúng, đã hết hạn hoặc đã sử dụng.');
  if ([rootUsername, formerOwnerUsername].includes(username)) throw invalid();

  const prior = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' AND id=?")
    .bind(username).first<GrantRow>();
  if (!prior) throw invalid();
  const current: NamedGrant = JSON.parse(prior.data);
  const nextEpoch = (current.sessionEpoch || 1) + 1;
  const hashed = await hashPassword(password);
  const patch: Record<string, unknown> = {
    userId: `local:${username}`,
    passwordHash: hashed.hash,
    passwordSalt: hashed.salt,
    passwordIterations: hashed.iterations,
    sessionEpoch: nextEpoch
  };
  if (fullName) patch.fullName = fullName;

  const result = await db.prepare(`UPDATE crm_records SET
    data=json_remove(json_patch(data,?),'$.claimDigest','$.expiresAt'),version=version+1
    WHERE kind='role_named' AND id=? AND version=? AND json_extract(data,'$.role') IN ('sale','saleadmin','director','supervisor')
    AND json_extract(data,'$.claimDigest')=?
    AND json_extract(data,'$.expiresAt')>? AND json_extract(data,'$.active')=1
    AND (json_extract(data,'$.userId') IS NULL OR substr(json_extract(data,'$.userId'),1,6)='local:')`)
    .bind(JSON.stringify(patch), username, prior.version, await codeDigest(username, code), new Date().toISOString()).run();
  if (!changes(result)) throw invalid();

  const role = assignedRole(current.role);
  if (!role) throw invalid();
  const secret = await getAuthSecret(db, opts.authSecret);
  const token = await issueSessionToken(secret, username, nextEpoch);
  return { ok: true, username, role, token };
}

export async function changeStandalonePassword(req: Request, db: D1Database, actor: Session, opts: AuthEnvOptions = {}) {
  if (!actor.authenticated || !actor.username) throw new AccessError(401, 'Vui lòng đăng nhập để đổi mật khẩu.');
  const { currentPassword, newPassword } = z.object({
    currentPassword: z.string().min(1).max(128),
    newPassword: passwordSchema
  }).parse(await req.json());
  const row = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' AND id=?")
    .bind(actor.username).first<GrantRow>();
  if (!row) throw new AccessError(404, 'Không tìm thấy tài khoản.');
  const grant: NamedGrant = JSON.parse(row.data);

  if (actor.authSource === 'standalone') {
    let validCurrent = false;
    if (grant.passwordHash && grant.passwordSalt) {
      validCurrent = await verifyPassword(currentPassword, grant.passwordHash, grant.passwordSalt, grant.passwordIterations);
    } else if (actor.username === rootUsername && opts.adminPassword?.trim()) {
      validCurrent = timingSafeEqualText(currentPassword, opts.adminPassword.trim());
    }
    if (!validCurrent) throw new AccessError(401, 'Mật khẩu hiện tại chưa đúng.');
  }

  const nextEpoch = (grant.sessionEpoch || 1) + 1;
  const hashed = await hashPassword(newPassword);
  const patch = JSON.stringify({
    passwordHash: hashed.hash,
    passwordSalt: hashed.salt,
    passwordIterations: hashed.iterations,
    sessionEpoch: nextEpoch,
    userId: grant.userId || `local:${actor.username}`
  });
  const changed = await db.prepare("UPDATE crm_records SET data=json_patch(data,?),version=version+1 WHERE kind='role_named' AND id=? AND version=?")
    .bind(patch, actor.username, row.version).run();
  if (!changes(changed)) throw conflict();
  const secret = await getAuthSecret(db, opts.authSecret);
  const token = await issueSessionToken(secret, actor.username, nextEpoch);
  return { ok: true, token };
      }

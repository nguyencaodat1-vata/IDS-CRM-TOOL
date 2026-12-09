import { z } from 'zod';

const assignableRoles = ['sale', 'saleadmin', 'director', 'supervisor'] as const;
const assignedRoleSchema = z.enum(assignableRoles);
const rootUsername = 'adminroot';
const formerOwnerUsername = 'admin01';
type AssignedRole = typeof assignableRoles[number];
export type Role = AssignedRole | 'root';
type Identity = { id: string; email: string };
export type Session = { username: string; fullName: string; authenticated: boolean; role: Role | null; email: string; rep: string };
type Grant = { role: string; rep: string; active: boolean; userId?: string; fullName?: string };
type GrantRow = { id: string; data: string; version: number };
type CrmRow = { id: string; kind: string; data: Record<string, any>; version: number };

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

function identity(req: Request): Identity | null {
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
  if (actor.role !== 'root') throw new AccessError(403,'Chỉ Admin Root được quản lý tài khoản.');
}

function displayName(grant: Grant, sales: Record<string,string>): string {
  if (grant.fullName) return grant.fullName;
  const repName = grant.role === 'sale' && Object.hasOwn(sales, grant.rep) ? sales[grant.rep] : '';
  return repName === grant.rep ? '' : repName;
}

function presentation(row: GrantRow, sales: Record<string,string>) {
  const grant: Grant = JSON.parse(row.data);
  return { email: row.id, fullName: displayName(grant, sales), role: assignedRole(grant.role), rep: grant.rep, active: grant.active,
    bound: Boolean(grant.userId), version: row.version };
}

async function migrateRoles(db: D1Database) {
  const marker = "kind='role_schema' AND id='account_roles_v2'";
  if (await db.prepare('SELECT 1 FROM crm_records WHERE '+marker).first()) return;
  // D1 batches commit atomically. Guard each operation inside the batch as
  // concurrent first requests may both observe an absent migration marker.
  const pending = 'NOT EXISTS (SELECT 1 FROM crm_records WHERE '+marker+')';
  const batch = [
    // Preserve any prior ordinary account that happened to use a newly reserved
    // username. Codes include the username in their digest, so they must be reissued.
    db.prepare(`UPDATE crm_records SET id='legacy-'||lower(hex(randomblob(12))),
      data=json_remove(data,'$.claimDigest','$.expiresAt'),version=version+1
      WHERE kind='role_named' AND (id='adminroot'
        OR (id='saleadmin01' AND json_extract(data,'$.role') NOT IN ('admin','saleadmin'))
        OR (id='giamdoc01' AND json_extract(data,'$.role')<>'director')) AND ${pending}`),
    // The old bootstrap record belonged to the owner. The new operational
    // account must never inherit its identity, email or activation credential.
    db.prepare("DELETE FROM crm_records WHERE kind='role_named' AND id='admin01' AND "+pending),
    db.prepare(`UPDATE crm_records SET data=json_set(data,'$.role','saleadmin'),version=version+1
      WHERE kind IN ('role_named','role_grant') AND json_extract(data,'$.role')='admin' AND ${pending}`),
    db.prepare(`UPDATE crm_records SET data=json_set(data,'$.role','supervisor'),version=version+1
      WHERE kind='role_named' AND id='giamsat01' AND json_extract(data,'$.role')='director' AND ${pending}`)
  ];
  for (const [username,role] of [[rootUsername,'root'],['saleadmin01','saleadmin'],['giamdoc01','director'],['giamsat01','supervisor']]) {
    batch.push(db.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version)
      SELECT 'role_named',?,?,1 WHERE ${pending}`).bind(username,JSON.stringify({role,rep:'',active:true})));
  }
  batch.push(db.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES('role_schema','account_roles_v2','{}',1)"));
  await db.batch(batch);
}

export async function resolveSession(req: Request, db: D1Database, ownerEmail: string, sales: Record<string,string> = {}): Promise<Session> {
  const user = identity(req);
  const session: Session = {username:'',fullName:'',authenticated: Boolean(user), email: user?.email ?? '', role: null, rep: ''};
  if (!user) return session;
  await migrateRoles(db);

  // Persist the bootstrap identity as well. Reusing a previously granted email
  // with a different signed-in identity must never transfer an existing grant.
  if (ownerEmail) {
    const readOwner = () => db.prepare("SELECT json_extract(data,'$.userId') AS userId FROM crm_records WHERE kind='role_owner' AND id=?")
      .bind(ownerEmail).first<{userId:string}>();
    let bootstrap = await readOwner();
    if (user.email === ownerEmail && !bootstrap) {
      await db.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES('role_owner',?,?,1)")
        .bind(ownerEmail, JSON.stringify({userId:user.id})).run();
      bootstrap = await readOwner();
    }
    if (bootstrap?.userId === user.id) {
      const named = await db.prepare("SELECT json_extract(data,'$.userId') AS userId, json_extract(data,'$.fullName') AS fullName FROM crm_records WHERE kind='role_named' AND id=?").bind(rootUsername).first<{userId:string|null;fullName:string|null}>();
      if (named && named.userId !== user.id) {
        await db.prepare("UPDATE crm_records SET data=json_set(data,'$.userId',?),version=version+1 WHERE kind='role_named' AND id=? AND COALESCE(json_extract(data,'$.userId'),'')<>?")
          .bind(user.id,rootUsername,user.id).run();
      }
      return {...session,username:rootUsername,fullName:named?.fullName || '',role:'root'};
    }
    if (user.email === ownerEmail) return session;
  }

  const named = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' AND id NOT IN (?,?) AND json_extract(data,'$.userId')=? LIMIT 1")
    .bind(rootUsername,formerOwnerUsername,user.id).first<GrantRow>();
  if (named) {
    const grant: Grant = JSON.parse(named.data);
    const role = grant.active ? assignedRole(grant.role) : null;
    return {...session,username:named.id,fullName:role ? displayName(grant, sales) : '',role,rep:role === 'sale' ? grant.rep : ''};
  }
  const bound = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_grant' AND json_extract(data,'$.userId')=? LIMIT 1")
    .bind(user.id).first<GrantRow>();
  let row = bound ?? await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_grant' AND id=?")
    .bind(user.email).first<GrantRow>();
  if (!row) return session;
  let grant: Grant = JSON.parse(row.data);
  if (!grant.active || !assignedRole(grant.role) || (grant.userId && grant.userId !== user.id)) return session;
  if (!grant.userId) {
    // Both the version and unbound checks participate in the write, so revocation
    // and two simultaneous first logins cannot overwrite one another.
    await db.prepare("UPDATE crm_records SET data=json_set(data,'$.userId',?),version=version+1 WHERE kind='role_grant' AND id=? AND version=? AND json_extract(data,'$.active')=1 AND json_extract(data,'$.userId') IS NULL")
      .bind(user.id, row.id, row.version).run();
    row = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_grant' AND id=?")
      .bind(row.id).first<GrantRow>();
    if (!row) return session;
    grant = JSON.parse(row.data);
    if (!grant.active || grant.userId !== user.id) return session;
  }
  const role = assignedRole(grant.role);
  return {...session, fullName:displayName(grant, sales), role, rep:role === 'sale' ? grant.rep : ''};
}

export async function listAccounts(db: D1Database, ownerEmail:string, sales:Record<string,string>) {
  const {results} = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_grant' ORDER BY id").all<GrantRow>();
  const root = ownerEmail ? await db.prepare(`SELECT json_extract(data,'$.fullName') AS fullName,
    EXISTS (SELECT 1 FROM crm_records WHERE kind='role_owner' AND id=?) AS bound
    FROM crm_records WHERE kind='role_named' AND id=?`).bind(ownerEmail,rootUsername).first<{fullName:string|null;bound:number}>() : null;
  const accounts = results.map(row => presentation(row, sales));
  const {results: dynamic} = await db.prepare("SELECT DISTINCT json_extract(data,'$.rep') AS rep FROM crm_records WHERE kind='customer'").all<{rep:string}>();
  const codes = new Set([...Object.keys(sales),...dynamic.map(item=>item.rep),...accounts.map(item=>item.rep)].filter(Boolean));
  return {accounts:[
    ...(ownerEmail ? [{email:ownerEmail,fullName:root?.fullName || '',role:'root',rep:'',active:true,bound:Boolean(root?.bound),version:0,bootstrap:true}] : []),
    ...accounts
  ],reps:[...codes].sort().map(code=>({code,name:sales[code] || code}))};
}

export async function saveAccount(req: Request, db: D1Database, actor: Session, ownerEmail: string, validRep: (v:string)=>boolean) {
  requireRoot(actor);
  const input = accountInput.parse(await req.json());
  const rep = input.role === 'sale' ? input.rep : '';
  const userId = identity(req)!.id;
  if (input.email === ownerEmail || input.email === actor.email) {
    throw new AccessError(403,'Không thể thay đổi tài khoản chủ hệ thống hoặc quyền của chính mình.');
  }
  if (input.role === 'sale' && !validRep(rep)) throw new AccessError(400,'Mã Sale không hợp lệ.');
  const named = await db.prepare("SELECT 1 FROM crm_records WHERE kind='role_named' AND json_extract(data,'$.boundEmail')=? LIMIT 1").bind(input.email).first();
  if (named) throw new AccessError(409,'Danh tính này đã liên kết với một tên tài khoản CRM.');
  const data = JSON.stringify({role:input.role,rep,active:input.active,fullName:input.fullName});
  const uniqueRep = otherActiveRep('role_grant');
  const checkRep = input.active && input.role === 'sale' ? 1 : 0;
  let result;
  if (input.version === 0) {
    result = await db.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) SELECT 'role_grant',?,?,1 WHERE (?=0 OR "+uniqueRep+")")
      .bind(input.email,data,checkRep,input.email,rep).run();
  } else {
    // json_patch retains the identity bound on first use, including after a
    // suspension. A person cannot edit their own grant via an old email alias.
    result = await db.prepare("UPDATE crm_records SET data=json_patch(data,?),version=version+1 WHERE kind='role_grant' AND id=? AND version=? AND COALESCE(json_extract(data,'$.userId'),'')<>? AND (?=0 OR "+uniqueRep+")")
      .bind(data,input.email,input.version,userId,checkRep,input.email,rep).run();
  }
  if (!changes(result)) throw conflict();
  return {ok:true};
}

function displayDay(iso: string | null) { return iso ? iso.split('-').reverse().join('/') : ''; }

export function saleState(base: readonly unknown[][], rows: CrmRow[], rep: string) {
  const directory = new Map<string,readonly unknown[]>();
  for (const r of base) if (r[2] === rep) directory.set(String(r[0]),r);
  for (const row of rows) {
    if (row.kind !== 'customer') continue;
    const d = row.data;
    if (d.rep !== rep) { directory.delete(row.id); continue; }
    directory.set(row.id,[row.id,d.name,d.rep,d.segment,d.area,displayDay(d.lastBuy),displayDay(d.lastContact),d.contacts,d.target,d.actual,d.status,d.feedback]);
  }
  const scoped = rows.filter(r => r.data.rep === rep && (
    r.kind === 'customer' || r.kind === 'proposal' || (r.kind === 'care' && directory.has(r.data.code))
  ));
  return {directory:[...directory.values()],rows:scoped};
}


const usernameSchema = z.string().trim().toLowerCase().regex(/^[a-z][a-z0-9_-]{2,39}$/);
const namedAction = z.discriminatedUnion('action', [
  z.object({action:z.literal('save'),username:usernameSchema,fullName:fullNameSchema.optional(),version:z.number().int().min(0),role:assignedRoleSchema,rep:z.string().trim().max(40),active:z.boolean()}),
  z.object({action:z.literal('rename'),username:usernameSchema,version:z.number().int().positive(),fullName:fullNameSchema}).strict(),
  z.object({action:z.literal('issue'),username:usernameSchema,version:z.number().int().positive()}),
  z.object({action:z.literal('reset'),username:usernameSchema,version:z.number().int().positive()})
]);
type NamedGrant = Grant & { boundEmail?: string; claimDigest?: string; expiresAt?: string };

const otherActiveRep = (kind:'role_named'|'role_grant') => `NOT EXISTS (
  SELECT 1 FROM crm_records WHERE kind IN ('role_named','role_grant') AND NOT (kind='${kind}' AND id=?)
  AND json_extract(data,'$.role')='sale' AND json_extract(data,'$.rep')=? AND json_extract(data,'$.active')=1)`;

export async function ensureUsernames(db: D1Database, sales:Record<string,string>) {
  await migrateRoles(db);
  // Remember each seeded rep separately from its editable current assignment.
  // Newly configured reps take the next free name, even when their code sorts
  // before an existing rep, or an administrator has reassigned an older name.
  const {results} = await db.prepare(`SELECT id,json_extract(data,'$.rep') AS rep,json_extract(data,'$.seedRep') AS seedRep
    FROM crm_records WHERE kind='role_named'`).all<{id:string;rep:string;seedRep:string|null}>();
  const existing = new Set(results.map(r=>r.id));
  const knownReps = new Set(results.flatMap(r=>[r.rep,r.seedRep]).filter(Boolean));
  let sequence = results.reduce((max,r)=>{
    const match = /^salerep(\d+)$/.exec(r.id);
    if (!match) return max;
    const number = Number(match[1]);
    return Number.isSafeInteger(number) && number < 1000000 ? Math.max(max,number) : max;
  },0);
  const pending: {username:string;role:AssignedRole;rep:string}[] = [];
  for (const rep of Object.keys(sales).sort()) {
    if (knownReps.has(rep)) continue;
    let username;
    do { username='salerep'+String(++sequence).padStart(2,'0'); } while(existing.has(username));
    pending.push({username,role:'sale',rep});
  }
  if (!pending.length) return;
  await db.batch(pending.map(d => db.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version)
    SELECT 'role_named',?,json_object('role',?,'rep',?,'seedRep',?,'active',json(CASE WHEN ?<>'sale' OR ${otherActiveRep('role_named')}
      THEN 'true' ELSE 'false' END)),1`).bind(d.username,d.role,d.rep,d.rep,d.role,d.username,d.rep)));
}

function showNamed(row: GrantRow, sales:Record<string,string>) {
  const d: NamedGrant=JSON.parse(row.data);
  const bootstrap = row.id === rootUsername;
  return {username:row.id,fullName:displayName(d, sales),role:bootstrap ? 'root' : assignedRole(d.role),rep:d.rep,active:d.active,bound:!!d.userId,
    version:row.version,bootstrap,expiresAt:d.expiresAt ?? null};
}

export async function listUsernames(db:D1Database,sales:Record<string,string>) {
  const {results} = await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='role_named' ORDER BY id").all<GrantRow>();
  const accounts = results.map(row => showNamed(row, sales));
  const {results:customerReps} = await db.prepare("SELECT DISTINCT json_extract(data,'$.rep') AS rep FROM crm_records WHERE kind='customer'").all<{rep:string}>();
  const codes = new Set([...Object.keys(sales),...customerReps.map(r=>r.rep),...accounts.map(r=>r.rep)].filter(Boolean));
  return {accounts,reps:[...codes].sort().map(code=>({code,name:sales[code] || code}))};
}

async function codeDigest(username:string,code:string) {
  const raw = new TextEncoder().encode(username+'\u0000'+code.replace(/[\s-]/g,'').toUpperCase());
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',raw));
  return Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('');
}
function newCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('').toUpperCase().match(/.{4}/g)!.join('-');
}
export async function editUsername(req:Request,db:D1Database,actor:Session,validRep:(v:string)=>boolean) {
  requireRoot(actor);
  const input = namedAction.parse(await req.json());
  // The owner's profile is editable independently of its protected grant and identity.
  if (input.action === 'rename') {
    const changed = await db.prepare(`UPDATE crm_records SET data=json_set(data,'$.fullName',?),version=version+1
      WHERE kind='role_named' AND id=? AND version=?`).bind(input.fullName,input.username,input.version).run();
    if (!changes(changed)) throw new AccessError(409,'Tài khoản đã thay đổi. Hãy tải lại danh sách trước khi lưu họ và tên.');
    return {ok:true};
  }
  if ([rootUsername,formerOwnerUsername,actor.username].includes(input.username)) throw new AccessError(403,'Tên tài khoản này được dành cho chủ hệ thống.');
  const user = identity(req)!;
  if (input.action === 'issue') {
    const code = newCode();
    const expiresAt = new Date(Date.now()+24*60*60*1000).toISOString();
    const changed = await db.prepare(`UPDATE crm_records SET data=json_patch(data,?),version=version+1
      WHERE kind='role_named' AND id=? AND version=? AND json_extract(data,'$.active')=1 AND json_extract(data,'$.userId') IS NULL`)
      .bind(JSON.stringify({claimDigest:await codeDigest(input.username,code),expiresAt}),input.username,input.version).run();
    if (!changes(changed)) throw conflict();
    return {ok:true,username:input.username,code,expiresAt};
  }
  if (input.action === 'reset') {
    const changed = await db.prepare(`UPDATE crm_records SET data=json_remove(data,'$.userId','$.boundEmail','$.claimDigest','$.expiresAt'),version=version+1
      WHERE kind='role_named' AND id=? AND version=? AND COALESCE(json_extract(data,'$.userId'),'')<>?`)
      .bind(input.username,input.version,user.id).run();
    if (!changes(changed)) throw conflict();
    return {ok:true};
  }
  const rep = input.role==='sale' ? input.rep : '';
  if (input.role==='sale' && !validRep(rep)) throw new AccessError(400,'Mã Sale không hợp lệ.');
  const record=JSON.stringify({role:input.role,rep,active:input.active,fullName:input.fullName});
  const checkRep=input.active && input.role==='sale' ? 1 : 0;
  let changed;
  if (input.version===0) {
    changed=await db.prepare(`INSERT OR IGNORE INTO crm_records(kind,id,data,version) SELECT 'role_named',?,?,1 WHERE (?=0 OR ${otherActiveRep('role_named')})`)
      .bind(input.username,record,checkRep,input.username,rep).run();
  } else {
    // A change of role, portfolio or activation status invalidates an outstanding invitation.
    changed=await db.prepare(`UPDATE crm_records SET data=json_patch(CASE
      WHEN json_extract(data,'$.role')=? AND json_extract(data,'$.rep')=? AND json_extract(data,'$.active')=?
        THEN data ELSE json_remove(data,'$.claimDigest','$.expiresAt') END,?),version=version+1
      WHERE kind='role_named' AND id=? AND version=? AND COALESCE(json_extract(data,'$.userId'),'')<>? AND (?=0 OR ${otherActiveRep('role_named')})`)
      .bind(input.role,rep,Number(input.active),record,input.username,input.version,user.id,checkRep,input.username,rep).run();
  }
  if(!changes(changed)) throw conflict();
  return {ok:true};
}

export async function activateUsername(req:Request,db:D1Database,session:Session,ownerEmail:string) {
  const {username,code} = z.object({username:usernameSchema,code:z.string().trim().min(1).max(96)}).parse(await req.json());
  const user=identity(req)!;
  const invalid = () => new AccessError(403,'Tên tài khoản hoặc mã kích hoạt chưa đúng, đã hết hạn hoặc đã sử dụng.');
  if ([rootUsername,formerOwnerUsername].includes(username) || user.email===ownerEmail) throw invalid();
  if (session.role || session.username) throw new AccessError(409,'Danh tính đăng nhập đã được liên kết. Liên hệ Admin Root nếu cần đổi tài khoản.');
  const result=await db.prepare(`UPDATE crm_records SET
    data=json_remove(json_patch(data,?),'$.claimDigest','$.expiresAt'),version=version+1
    WHERE kind='role_named' AND id=? AND json_extract(data,'$.role') IN ('sale','saleadmin','director','supervisor')
    AND json_extract(data,'$.claimDigest')=?
    AND json_extract(data,'$.expiresAt')>? AND json_extract(data,'$.active')=1
    AND json_extract(data,'$.userId') IS NULL AND NOT EXISTS (
      SELECT 1 FROM crm_records WHERE (kind IN ('role_named','role_grant','role_owner') AND json_extract(data,'$.userId')=?)
        OR (kind='role_grant' AND id=?))`)
    .bind(JSON.stringify({userId:user.id,boundEmail:user.email}),username,await codeDigest(username,code),new Date().toISOString(),user.id,user.email).run();
  if (!changes(result)) throw invalid();
  const bound=await db.prepare("SELECT json_extract(data,'$.role') AS role FROM crm_records WHERE kind='role_named' AND id=? AND json_extract(data,'$.userId')=?").bind(username,user.id).first<{role:string}>();
  const role = bound && assignedRole(bound.role);
  if (!role) throw invalid();
  return {ok:true,username,role};
}

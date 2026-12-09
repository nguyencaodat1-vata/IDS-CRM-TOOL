import {z} from 'zod';
import {AccessError, type Session} from './roles';
import type {ActorGrant} from './proposal-workflow';
import {customerCode,textId,isoDay,revision,debtSnapshot} from './commerce-fields';
import {debtsImport} from './debt-import';

const name = z.string().trim().min(1).max(240);
const purchaseSchema = z.object({
  code:customerCode, invoice:textId, line:z.number().int().positive().max(10000000),
  date:isoDay, sku:textId, product:name, liters:z.number().positive().max(1e9)
    .refine(n => Number(n.toFixed(6))===n)
});
const reasonSchema = z.object({id:z.string().regex(/^[\w-]{1,64}$/).optional(),version:revision,
  label:z.string().trim().min(1).max(160),active:z.boolean()});
const debtSchema = debtSnapshot.extend({version:revision});
export const buyStatusSchema = z.enum(['Đã mua','Chưa mua']);
type Purchase = z.infer<typeof purchaseSchema>;
type AccountDebt = Omit<z.infer<typeof debtSchema>,'version'>;
type Reason = {id:string,label:string,active:boolean,version:number};
type DbRow = {id:string,data:string,version:number};
type Issue = {row:number,message:string};
type CommerceContext = {
  db:D1Database; session:Session; grant:ActorGrant; base:unknown[][]; known:Set<string>;
  exists:(code:string)=>Promise<boolean>; assignedRep:(code:string)=>Promise<string|undefined>;
};
const normalizeLabel = (label:string) => label.normalize('NFC').trim().toLocaleLowerCase('vi');
const fail = (status:number,message:string):never => {throw new AccessError(status,message)};
const changed = 'Dữ liệu đã thay đổi. Vui lòng tải lại và kiểm tra trước khi lưu.';
const queryDay = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'}).format(new Date());
const rounded = (v:number) => Number(v.toFixed(6));

// VND uses integer units. Preserve exact totals beyond JSON's safe-number
// range as decimal strings consumable by Intl.NumberFormat.
function sumVnd(amounts:number[]) {
  const total=amounts.reduce((sum,v)=>sum+BigInt(v),BigInt(0));
  return total<=BigInt(Number.MAX_SAFE_INTEGER)?Number(total):total.toString();
}

function suggestedReasons(base:unknown[][],managed:Reason[]) {
  // Only recognize short category labels known to be non-personal. Free-form customer
  // feedback is never copied into a directory shared by all sales representatives.
  const categories = new Set(['Còn tồn kho','Công nợ','Mua hàng đối thủ','Garage vắng khách','Chờ chương trình']);
  const managedLabels = new Set(managed.map(item=>normalizeLabel(item.label)));
  const labels = new Set<string>();
  for (const row of base) {
    const label=row[11];
    if (row[10]==='Chưa mua' && typeof label==='string' && categories.has(label) && !managedLabels.has(normalizeLabel(label))) labels.add(label);
  }
  return [...labels].sort((a,b)=>a.localeCompare(b,'vi'));
}

// In v7 only the automatic seeder generated a starter-* id. Editing that
// entry through the admin screen always incremented the version.
const managedReasonSql = "(version>1 OR substr(id,1,8)<>'starter-')";
async function reasons(db:D1Database):Promise<Reason[]> {
  const result=await db.prepare("SELECT id,data,version FROM crm_records WHERE kind='commerce_reason' AND "+managedReasonSql).all<DbRow>();
  return result.results.map(r=>{
    const d=JSON.parse(r.data);
    return {id:r.id,label:d.label,active:d.active,version:r.version};
  }).sort((a,b)=>a.label.localeCompare(b.label,'vi'));
}

export async function careOutcome(db:D1Database,data:Record<string,any>,old:Record<string,any>|null) {
  // Older clients did not collect an outcome. Editing their other fields
  // must not drop a historical snapshot or force staff to recreate one.
  if (!data.buyStatus) {
    if (data.reasonId) fail(400,'Vui lòng chọn kết quả mua hàng cho lý do này.');
    delete data.reasonId;
    if (old?.buyStatus) {
      data.buyStatus=old.buyStatus;
      if (old.reasonId) {data.reasonId=old.reasonId;data.reasonLabel=old.reasonLabel;}
    }
    return null;
  }
  if (data.buyStatus==='Đã mua') {delete data.reasonId;return null;}
  if (!data.reasonId) fail(400,'Vui lòng chọn lý do chưa mua.');
  if (old?.buyStatus===data.buyStatus && old?.reasonId===data.reasonId && old?.reasonLabel) {
    data.reasonLabel=old.reasonLabel;
    return null;
  }
  const item=(await reasons(db)).find(r=>r.id===data.reasonId && r.active);
  if (!item) return fail(409,'Lý do này không có trong danh mục đang sử dụng của Sale Admin. Hãy tải lại danh sách và chọn lại.');
  data.reasonLabel=item.label;
  return {sql:"EXISTS (SELECT 1 FROM crm_records WHERE kind='commerce_reason' AND id=? AND version=? AND json_extract(data,'$.active')=1)",
    args:[item.id,String(item.version)]};
}

async function saveReason(ctx:CommerceContext,req:Request) {
  const input=reasonSchema.parse(await req.json());
  if (!!input.id !== (input.version>0)) fail(400,'Phiên bản lý do không hợp lệ.');
  const key=normalizeLabel(input.label);
  // Adopt an untouched starter using its original ID, so historical care
  // records retain their link when an administrator chooses the same label.
  const starter=input.id ? null : await ctx.db.prepare(
    "SELECT id,version FROM crm_records WHERE kind='commerce_reason' AND NOT "+managedReasonSql+" AND json_extract(data,'$.key')=? ORDER BY id LIMIT 1"
  ).bind(key).first<{id:string,version:number}>();
  const id=input.id || starter?.id || crypto.randomUUID();
  const version=starter?.version ?? input.version;
  const data=JSON.stringify({label:input.label,key,active:input.active});
  const guard=ctx.grant.sql+" AND NOT EXISTS (SELECT 1 FROM crm_records WHERE kind='commerce_reason' AND "+managedReasonSql+" AND id<>? AND json_extract(data,'$.key')=?)";
  const result=version
    ? await ctx.db.prepare("UPDATE crm_records SET data=?,version=version+1 WHERE kind='commerce_reason' AND id=? AND version=? AND "+guard).bind(data,id,version,...ctx.grant.args,id,key).run()
    : await ctx.db.prepare("INSERT INTO crm_records(kind,id,data,version) SELECT 'commerce_reason',?,?,1 WHERE "+guard).bind(id,data,...ctx.grant.args,id,key).run();
  if (!result.meta.changes) fail(409,'Lý do bị trùng tên hoặc vừa được cập nhật. Vui lòng tải lại.');
  return {reason:{id,label:input.label,active:input.active,version:version+1}};
}

function aging(d:AccountDebt,version:number,today:string) {
  const days=d.outstanding===0 ? 0 : Math.max(0,Math.round((Date.parse(today)-Date.parse(d.dueDate))/86400000));
  return {...d,version,daysOverdue:days,status:d.outstanding===0?'Đã tất toán':days>0?'Quá hạn':'Còn hạn'};
}

async function debtRows(db:D1Database,today:string,code?:string) {
  const base="SELECT id,data,version FROM crm_records WHERE kind='commerce_debt'";
  const query=code?db.prepare(base+" AND id>=? AND id<?").bind(code+'/',code+'0'):db.prepare(base);
  const {results}=await query.all<DbRow>();
  return results.map(r=>aging(JSON.parse(r.data),r.version,today)).sort((a,b)=>
    Number(b.outstanding>0)-Number(a.outstanding>0) || a.dueDate.localeCompare(b.dueDate) || a.invoice.localeCompare(b.invoice));
}

async function saveDebt(ctx:CommerceContext,req:Request) {
  const {version,...d}=debtSchema.parse(await req.json());
  if (!await ctx.exists(d.code)) fail(400,'Mã khách hàng chưa có trong CRM.');
  const id=d.code+'/'+d.invoice;
  const data=JSON.stringify(d);
  const result=version
    ? await ctx.db.prepare("UPDATE crm_records SET data=?,version=version+1 WHERE kind='commerce_debt' AND id=? AND version=? AND "+ctx.grant.sql).bind(data,id,version,...ctx.grant.args).run()
    : await ctx.db.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) SELECT 'commerce_debt',?,?,1 WHERE "+ctx.grant.sql).bind(id,data,...ctx.grant.args).run();
  if (!result.meta.changes) fail(409,changed);
  return {debt:aging(d,version+1,queryDay())};
}

type InputLine={id:string,body:string,row:number};
const purchaseId=(d:Purchase)=>d.code+'/'+JSON.stringify([d.invoice,d.line]);
const fieldNames:Record<string,string>={code:'Mã khách hàng (10 chữ số)',invoice:'Số chứng từ',line:'Số dòng chứng từ',
  date:'Ngày mua (YYYY-MM-DD)',sku:'Mã sản phẩm',product:'Tên sản phẩm',liters:'Số lít (> 0, tối đa 6 chữ số thập phân)'};

async function validatePurchases(ctx:CommerceContext,lines:unknown[]) {
  const issues:Issue[]=[];
  const items=new Map<string,InputLine>();
  const codes=new Set<string>();
  let unchanged=0;
  const today=queryDay();
  for (const [i,raw] of lines.entries()) {
    const n=(raw as {rowNumber?:number}|null)?.rowNumber;
    const row=n && Number.isInteger(n) && n>=2 ? n : i+2;
    const parsed=purchaseSchema.safeParse(raw);
    if (!parsed.success) {
      const fields=parsed.error.issues.map(e=>fieldNames[String(e.path[0])]||'Dòng dữ liệu');
      issues.push({row,message:'Kiểm tra '+[...new Set(fields)].join(', ')+'.'});continue;
    }
    const d=parsed.data;
    if (d.date>today) {
      issues.push({row,message:'Ngày mua đang ở tương lai theo giờ Việt Nam.'});continue;
    }
    const id=purchaseId(d),body=JSON.stringify(d),prior=items.get(id);
    if (prior) {
      if (prior.body!==body) issues.push({row,message:'Cùng khách, chứng từ và số dòng với dòng '+prior.row+' nhưng nội dung khác.'});
      else unchanged++;
      continue;
    }
    items.set(id,{id,body,row});codes.add(d.code);
  }
  const entries=[...items.values()];
  const otherCodes=[...codes].filter(c=>!ctx.known.has(c));
  const {results:extra}=otherCodes.length ? await ctx.db.prepare(
    "SELECT id FROM crm_records WHERE kind='customer' AND id IN (SELECT value FROM json_each(?))"
  ).bind(JSON.stringify(otherCodes)).all<{id:string}>() : {results:[]};
  const resolved=new Set(extra.map(r=>r.id));
  const payload=JSON.stringify(entries);
  const stored=await ctx.db.prepare("SELECT id,data FROM crm_records WHERE kind='commerce_purchase' AND id IN (SELECT json_extract(value,'$.id') FROM json_each(?))")
    .bind(payload).all<{id:string,data:string}>();
  const previous=new Map(stored.results.map(r=>[r.id,r.data]));
  for (const e of entries) {
    const code=e.id.slice(0,10);
    if (!ctx.known.has(code)&&!resolved.has(code)) issues.push({row:e.row,message:'Mã khách '+code+' chưa có trong CRM.'});
    if (previous.has(e.id)) {
      if (previous.get(e.id)!==e.body) issues.push({row:e.row,message:'Dòng chứng từ đã có trong hệ thống với nội dung khác.'});
      else unchanged++;
    }
  }
  return {entries,payload,unchanged,issues};
}

async function purchasesImport(ctx:CommerceContext,req:Request,commit:boolean) {
  const {rows}=z.object({rows:z.array(z.unknown()).min(1).max(1000)}).parse(await req.json());
  const checked=await validatePurchases(ctx,rows);
  if (checked.issues.length || !commit) return {ok:!checked.issues.length,inserted:checked.issues.length?0:rows.length-checked.unchanged,unchanged:checked.unchanged,issues:checked.issues};
  // One statement checks every key and the current grant, then inserts only
  // missing rows. A differing invoice line blocks the entire workbook.
  const result=await ctx.db.prepare(`WITH incoming AS (SELECT json_extract(value,'$.id') AS id,json_extract(value,'$.body') AS body FROM json_each(?))
    INSERT OR IGNORE INTO crm_records(kind,id,data,version)
    SELECT 'commerce_purchase',i.id,i.body,1 FROM incoming AS i WHERE ${ctx.grant.sql}
    AND NOT EXISTS (SELECT 1 FROM incoming AS v JOIN crm_records AS r ON r.kind='commerce_purchase' AND r.id=v.id WHERE r.data<>v.body)`)
    .bind(checked.payload,...ctx.grant.args).run();
  const inserted=result.meta.changes||0;
  if (!inserted) {
    const again=await validatePurchases(ctx,rows);
    if (again.issues.length) return {ok:false,inserted:0,unchanged:again.unchanged,issues:again.issues};
    if (again.unchanged!==rows.length) fail(409,changed);
  }
  return {ok:true,inserted,unchanged:rows.length-inserted,issues:[]};
}

async function listPurchases(db:D1Database,url:URL) {
  const {code,month,page}=z.object({code:customerCode.optional(),month:z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/).optional(),
    page:z.coerce.number().int().min(1).default(1)}).parse(Object.fromEntries(url.searchParams));
  const filters=["kind='commerce_purchase'"],args:string[]=[];
  if (code) {filters.push('id>=? AND id<?');args.push(code+'/',code+'0');}
  if (month) {filters.push("substr(json_extract(data,'$.date'),1,7)=?");args.push(month);}
  const where=' FROM crm_records WHERE '+filters.join(' AND ');
  const pageSize=50;
  const [count,list]=await db.batch<{total?:number,data?:string}>([
    db.prepare('SELECT count(*) AS total'+where).bind(...args),
    db.prepare("SELECT data"+where+" ORDER BY json_extract(data,'$.date') DESC,id LIMIT ? OFFSET ?").bind(...args,pageSize,(page-1)*pageSize)
  ]);
  return {rows:list.results.map(r=>JSON.parse(r.data!)),total:count.results[0].total,page,pageSize};
}

async function customerCommerce(ctx:CommerceContext,code:string,url:URL) {
  if (!await ctx.exists(code)) fail(404,'Không tìm thấy khách hàng.');
  const assignment=await ctx.assignedRep(code);
  if (ctx.session.role==='sale' && ctx.session.rep!==assignment) fail(404,'Không tìm thấy khách hàng.');
  if (ctx.session.role==='root' && url.searchParams.get('workspace')==='sale' && assignment!==url.searchParams.get('rep')) fail(404,'Không tìm thấy khách hàng.');
  const today=queryDay();
  const saleView=ctx.session.role==='sale'||(ctx.session.role==='root' && url.searchParams.get('workspace')==='sale');
  let activitySql="SELECT data FROM crm_records WHERE kind='care' AND json_extract(data,'$.code')=? AND json_extract(data,'$.buyStatus') IN ('Đã mua','Chưa mua')";
  const activityArgs=[code];
  if (saleView) {
    activitySql+=" AND json_extract(data,'$.rep')=?";
    activityArgs.push(assignment||'');
  }
  activitySql+=" ORDER BY json_extract(data,'$.at') DESC,id DESC LIMIT 1";
  // Aggregate in D1 so a customer with years of invoices returns one row per
  // month and SKU. Choose the most recent non-empty product name for each SKU.
  const [purchaseRows,careRow,customer,debts]=await Promise.all([
    ctx.db.prepare(`WITH filtered AS (SELECT id,data FROM crm_records WHERE kind='commerce_purchase' AND id>=? AND id<?),
      lines AS (SELECT id,substr(json_extract(data,'$.date'),1,7) AS month,json_extract(data,'$.sku') AS sku,
        json_extract(data,'$.product') AS product,json_extract(data,'$.date') AS date,json_extract(data,'$.liters') AS liters FROM filtered),
      ordered AS (SELECT *,ROW_NUMBER() OVER(PARTITION BY month,sku ORDER BY date DESC,id DESC) AS position FROM lines)
      SELECT month,sku,MAX(CASE WHEN position=1 THEN product END) AS product,MAX(date) AS date,
        ROUND(SUM(liters),6) AS liters FROM ordered GROUP BY month,sku ORDER BY month DESC,sku`)
      .bind(code+'/',code+'0').all<{month:string,sku:string,product:string,date:string,liters:number}>(),
    ctx.db.prepare(activitySql).bind(...activityArgs).first<{data:string}>(),
    ctx.db.prepare("SELECT data FROM crm_records WHERE kind='customer' AND id=?").bind(code).first<{data:string}>(),
    debtRows(ctx.db,today,code)
  ]);
  const months=new Map<string,{month:string,liters:number,products:{sku:string,product:string,liters:number}[]}>();
  let lastImportedDate:string|null=null;
  for (const p of purchaseRows.results) {
    const month=months.get(p.month)||{month:p.month,liters:0,products:[]};
    month.liters=rounded(month.liters+p.liters);
    month.products.push({sku:p.sku,product:p.product,liters:p.liters});months.set(p.month,month);
    if (!lastImportedDate||p.date>lastImportedDate) lastImportedDate=p.date;
  }
  const override=customer && JSON.parse(customer.data);
  const base=ctx.base.find(r=>String(r[0])===code);
  const oldDate=String(base?.[5]||'').split('/').reverse().join('-');
  const status=override ? override.status : base?.[10];
  const fallback=override ? override.lastBuy : oldDate;
  const legacyPurchaseDate=status==='Đã mua' && isoDay.safeParse(fallback).success ? String(fallback) : null;
  const lastPurchaseDate=[legacyPurchaseDate,lastImportedDate].filter((d):d is string=>!!d).sort().at(-1)||null;
  const activity=careRow && JSON.parse(careRow.data);
  const latestOutcome=activity ? {buyStatus:activity.buyStatus,reasonId:activity.reasonId||null,reasonLabel:activity.reasonLabel||null,at:activity.at} : null;
  const totalOutstanding=sumVnd(debts.map(d=>d.outstanding));
  const overdueOutstanding=sumVnd(debts.filter(d=>d.daysOverdue>0).map(d=>d.outstanding));
  return {code,lastPurchaseDate,lastImportedDate,legacyPurchaseDate,months:[...months.values()],debts,totalOutstanding,overdueOutstanding,asOf:today,latestOutcome};
}

export async function commerceRequest(ctx:CommerceContext,req:Request,url:URL,path:string) {
  const manager=ctx.session.role==='root'||ctx.session.role==='saleadmin';
  const response=(v:unknown,status=200)=>Response.json(v,{status,headers:{'cache-control':'private, no-store'}});
  const route=path.slice('/api/commerce/'.length);
  if (req.method==='GET' && route==='reasons') {
    const list=await reasons(ctx.db);
    return response(manager
      ? {reasons:list,suggestions:suggestedReasons(ctx.base,list)}
      : {reasons:list.filter(r=>r.active)});
  }
  if (req.method==='GET' && /^customer\/\d{10}$/.test(route)) return response(await customerCommerce(ctx,route.slice(9),url));
  if (!manager) fail(403,'Chỉ Sale Admin và Admin Root được quản lý dữ liệu mua hàng, công nợ và lý do chưa mua.');
  if (req.method==='GET' && route==='purchases') return response(await listPurchases(ctx.db,url));
  if (req.method==='GET' && route==='debts') {
    const asOf=queryDay();
    return response({asOf,debts:await debtRows(ctx.db,asOf)});
  }
  if (req.method==='POST') {
    if (req.headers.get('origin')!==url.origin) fail(403,'Phiên gửi dữ liệu không hợp lệ.');
    if (route==='reasons') return response(await saveReason(ctx,req));
    if (route==='debts') return response(await saveDebt(ctx,req));
    if (route==='debts/preview'||route==='debts/import') {
      const commit=route==='debts/import',result=await debtsImport(ctx,req,commit);
      return response(result,!result.ok&&commit?409:200);
    }
    if (route==='purchases/preview'||route==='purchases/import') {
      const commit=route==='purchases/import',r=await purchasesImport(ctx,req,commit);
      return response(r,!r.ok&&commit?409:200);
    }
  }
  return fail(404,'Không tìm thấy chức năng.');
}

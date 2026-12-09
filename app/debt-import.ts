import {z} from 'zod';
import {debtSnapshot,revision,type DebtSnapshot} from './commerce-fields';
import {AccessError} from './roles';
import type {ActorGrant} from './proposal-workflow';

type ImportContext = {db:D1Database; known:Set<string>; grant:ActorGrant};
type Entry = {id:string; debt:DebtSnapshot; index:number; row:number};
type Stored = {id:string; data:string; version:number};
type Write = {id:string; body:string; expected:number; seeded:boolean};
type Issue = {row:number; message:string};
type Detail = {row:number; action:'insert'|'update'|'unchanged'; previous:Pick<DebtSnapshot,'dueDate'|'outstanding'|'note'>|null};

const maxRows=1000;
const importRow=debtSnapshot.extend({note:debtSnapshot.shape.note.default('')});
const envelope=z.object({
  rows:z.array(z.unknown()).min(1).max(maxRows), versions:z.array(revision).max(maxRows).optional()
});
const fieldNames:Record<string,string>={
  code:'Mã khách hàng (10 chữ số)',invoice:'Số hóa đơn',dueDate:'Hạn thanh toán',
  outstanding:'Số tiền còn nợ (đồng nguyên, từ 0 trở lên)',note:'Ghi chú (tối đa 3.000 ký tự)'
};
const stale='Hóa đơn đã thay đổi sau khi xem trước. Hãy đối chiếu lại công nợ.';

function readEntries(rows:unknown[],issues:Issue[]) {
  const entries:Entry[]=[];
  for (const [index,raw] of rows.entries()) {
    const n=(raw as {rowNumber?:number}|null)?.rowNumber;
    const row=n && Number.isSafeInteger(n) && n>=2?n:index+2;
    const parsed=importRow.safeParse(raw);
    if (!parsed.success) {
      const fields=parsed.error.issues.map(i=>fieldNames[String(i.path[0])]||'Dòng dữ liệu');
      issues.push({row,message:'Kiểm tra '+[...new Set(fields)].join(', ')+'.'});
      continue;
    }
    const debt=parsed.data;
    entries.push({id:debt.code+'/'+debt.invoice,debt,row,index});
  }
  return entries;
}

async function plan(ctx:ImportContext,entries:Entry[],rowCount:number,parseIssues:Issue[],expected?:number[]) {
  const issues=[...parseIssues];
  const ids=[...new Set(entries.map(e=>e.id))];
  const codes=[...new Set(entries.map(e=>e.debt.code).filter(code=>!ctx.known.has(code)))];
  const [customers,accounts]=await ctx.db.batch<Stored>([
    ctx.db.prepare("SELECT id FROM crm_records WHERE kind='customer' AND id IN (SELECT value FROM json_each(?))")
      .bind(JSON.stringify(codes)),
    ctx.db.prepare("SELECT id,data,version FROM crm_records WHERE kind='commerce_debt' AND id IN (SELECT value FROM json_each(?))")
      .bind(JSON.stringify(ids))
  ]);
  const known=new Set([...ctx.known,...customers.results.map(r=>String(r.id))]);
  const stored=new Map(accounts.results.map(r=>[r.id,r]));
  const versions=Array<number>(rowCount).fill(0);
  const details:Detail[]=[];
  const unique=new Map<string,{write:Write; firstRow:number}>();
  let inserted=0,updated=0,unchanged=0;

  for(const entry of entries) {
    const {id,debt,row,index}=entry;
    if(!known.has(debt.code)) {
      issues.push({row,message:'Mã khách '+debt.code+' chưa có trong CRM.'});
      continue;
    }
    const record=stored.get(id),existing=record?JSON.parse(record.data) as DebtSnapshot:null;
    const currentVersion=record?.version||0;
    versions[index]=currentVersion;
    // Blank accounting exports should not remove a collection note entered by staff.
    const target={...debt,note:debt.note||existing?.note||''};
    const body=JSON.stringify(target);
    const same=existing?.outstanding===target.outstanding && existing.dueDate===target.dueDate && existing.note===target.note;
    const first=unique.get(id);
    if(first && first.write.body!==body) {
      issues.push({row,message:'Cùng mã khách và số hóa đơn với dòng '+first.firstRow+' nhưng dữ liệu khác nhau.'});
      continue;
    }
    if(expected && expected[index]!==currentVersion && !same) {
      issues.push({row,message:stale});
      continue;
    }
    const action=first||same?'unchanged':existing?'update':'insert';
    details.push({row,action,previous:existing?{dueDate:existing.dueDate,outstanding:existing.outstanding,note:existing.note}:null});
    if(action==='insert')inserted++;else if(action==='update')updated++;else unchanged++;
    if(!first)unique.set(id,{firstRow:row,write:{id,body,expected:currentVersion,seeded:ctx.known.has(debt.code)}});
  }
  const ok=!issues.length;
  return {writes:[...unique.values()].map(e=>e.write),result:{ok,inserted:ok?inserted:0,updated:ok?updated:0,unchanged,issues,versions,details}};
}

async function applyPlan(ctx:ImportContext,writes:Write[]) {
  // Keep individual JSON bindings well under D1's value limit, including long
  // Unicode notes. One SQL statement still commits the whole workbook.
  const chunks:string[]=[];
  for(let i=0;i<writes.length;i+=40)chunks.push(JSON.stringify(writes.slice(i,i+40)));
  const parts=chunks.map(()=>'SELECT value FROM json_each(?)').join(' UNION ALL ');
  const sql=`WITH input AS MATERIALIZED (
      SELECT json_extract(value,'$.id') AS id,json_extract(value,'$.body') AS body,
        json_extract(value,'$.expected') AS expected,json_extract(value,'$.seeded') AS seeded FROM (${parts})
    ), snapshot AS MATERIALIZED (
      SELECT i.*,coalesce(d.version,0) AS version,d.data AS current_data,
        i.seeded OR EXISTS (SELECT 1 FROM crm_records WHERE kind='customer' AND id=substr(i.id,1,10)) AS known
      FROM input AS i LEFT JOIN crm_records AS d ON d.kind='commerce_debt' AND d.id=i.id
    )
    INSERT INTO crm_records(kind,id,data,version)
    SELECT 'commerce_debt',s.id,s.body,1 FROM snapshot AS s
    WHERE s.current_data IS NOT s.body AND ${ctx.grant.sql}
      AND NOT EXISTS (SELECT 1 FROM snapshot WHERE NOT known OR (version<>expected AND current_data IS NOT body))
    ON CONFLICT(kind,id) DO UPDATE SET data=excluded.data,version=crm_records.version+1
    RETURNING version`;
  return ctx.db.prepare(sql).bind(...chunks,...ctx.grant.args).all<{version:number}>();
}

export async function debtsImport(ctx:ImportContext,req:Request,commit:boolean) {
  const {rows,versions}=envelope.parse(await req.json());
  if(commit && versions?.length!==rows.length)throw new AccessError(400,'Vui lòng xem trước đúng tệp công nợ rồi xác nhận nhập.');
  const issues:Issue[]=[];
  const entries=readEntries(rows,issues);
  const {writes,result}=await plan(ctx,entries,rows.length,issues,commit?versions:undefined);
  if(!commit||!result.ok||!result.inserted&&!result.updated)return result;
  const changed=await applyPlan(ctx,writes);
  if(!changed.results.length) {
    // A concurrent upload may have already applied exactly this snapshot.
    // A changed balance or due date must instead surface as a row conflict.
    if(!await ctx.db.prepare('SELECT 1 WHERE '+ctx.grant.sql).bind(...ctx.grant.args).first())
      throw new AccessError(403,'Quyền cập nhật dữ liệu đã thay đổi.');
    const retry=await plan(ctx,entries,rows.length,issues,versions);
    if(!retry.result.ok||retry.result.unchanged===rows.length)return retry.result;
    throw new AccessError(409,'Công nợ vừa thay đổi. Vui lòng xem trước lại tệp.');
  }
  const inserted=changed.results.filter(r=>r.version===1).length;
  return {...result,inserted,updated:changed.results.length-inserted,unchanged:rows.length-changed.results.length};
}

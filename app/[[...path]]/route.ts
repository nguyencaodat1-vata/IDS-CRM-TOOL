import { env } from 'cloudflare:workers';
import { z } from 'zod';
import template from '../../ui/index.html?raw';
import ui from '../../ui/operations.js?raw';
import css from '../../ui/operations.css?raw';
import seed from '../../ui/seed.json';
import loginPage from '../../ui/login.html?raw';
import accountsPage from '../../ui/accounts.html?raw';
import salePage from '../../ui/sale.html?raw';
import { AccessError, listAccounts, resolveSession, saleState, saveAccount, ensureUsernames, listUsernames, editUsername, activateUsername } from '../roles';
const page=template.replace('__IDS_SEED__',()=>JSON.stringify(seed).replaceAll('<','\\u003c')).replace('/* IDS_OPERATIONS */',()=>ui).replace('/* IDS_CSS */',()=>css);
function html(content: string, status = 200) {
 return new Response(content, {status, headers: {
  'content-type': 'text/html; charset=utf-8',
  'cache-control': 'private, no-store'
 }});
}
const ids=new Set(seed.directory.map(r=>String(r[0])));
const code=z.string().regex(/^\d{10}$/);
const short=z.string().trim().max(180);
const required=short.min(1);
const note=z.string().trim().max(3000);
const optionalQty=z.number().finite().nonnegative().max(1e12).nullable();
const day=z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v=>{const d=new Date(v+'T00:00:00Z');return !isNaN(+d)&&d.toISOString().slice(0,10)===v});
const dateOpt=z.union([day,z.literal('')]);
const rep=z.string().trim().regex(/^[A-Za-z0-9_-]{1,40}$/);
const customer=z.object({name:required,rep,area:short,segment:short,status:z.enum(['','Đã mua','Chưa mua']),feedback:note,lastBuy:dateOpt,lastContact:dateOpt,contacts:z.number().int().min(0).max(1e7),target:optionalQty,actual:optionalQty});
const care=z.object({code,rep,type:z.enum(['Gọi điện','Zalo / email','Ghé thăm','Khác']),at:z.string().datetime().refine(v=>Date.parse(v)<=Date.now()+300000),summary:note.min(1),next:short,due:dateOpt,done:z.boolean()}).refine(v=>!v.due||!!v.next);
const proposal=z.object({name:required,area:required,rep,reason:note.min(1),contact:short,status:z.enum(['Chờ xem xét','Đã duyệt','Từ chối'])});
const pco=z.object({month:z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),name:required,liters:optionalQty,garages:optionalQty,actual:optionalQty,points:optionalQty,parts:optionalQty,groupName:short.optional(),isGroupTotal:z.boolean().optional()});
const investment=z.object({code,start:day,end:day,asOf:day,amount:optionalQty,monthly:z.number().positive(),months:z.number().int().positive().max(600),elapsed:z.number().int().nonnegative().max(600),matrix:z.record(z.string().regex(/^\d{4}$/),z.array(z.array(optionalQty).length(12)).length(3))}).refine(v=>v.end>=v.start&&v.elapsed<=v.months);
const schemas={customer,care,proposal,pco,investment};
type Kind=keyof typeof schemas;
type Row={kind:Kind,id:string,data:string,version:number};
class Fault extends Error{constructor(public status:number,msg:string){super(msg)}}
function fail(status:number,msg:string):never {throw new Fault(status,msg)}
const collision='Dữ liệu đã thay đổi hoặc mã đã tồn tại. Hãy tải lại trước khi lưu.';
const db=()=>env.DB!;
const json=(obj:unknown,status=200)=>Response.json(obj,{status,headers:{'cache-control':'no-store'}});
const find=(kind:Kind,id:string)=>db().prepare('SELECT kind,id,data,version FROM crm_records WHERE kind=? AND id=?').bind(kind,id).first<Row>();
async function exists(id:string){return ids.has(id)||!!await find('customer',id)}
function statement(kind:Kind,id:string,version:number,data:unknown){
 const body=JSON.stringify(data);
 return version ? db().prepare('UPDATE crm_records SET data=?,version=version+1 WHERE kind=? AND id=? AND version=?').bind(body,kind,id,version) : db().prepare('INSERT INTO crm_records(kind,id,data,version) VALUES (?,?,?,1)').bind(kind,id,body);
}
const seedReps = new Map<string,string>(seed.directory.map(r=>[String(r[0]),String(r[2])]));
async function assignedRep(id: string) {
 const current = await find('customer',id);
 return current ? JSON.parse(current.data).rep : seedReps.get(id);
}
async function handle(req:Request){
 const url=new URL(req.url),path=url.pathname.replace(/\/+$/,'')||'/';
 // Sites injects identity only after the private gateway has authenticated the
 // request. Configure its exact origin and keep the underlying Worker private.
 const localDevelopment=import.meta.env.DEV && ['localhost','127.0.0.1','[::1]'].includes(url.hostname);
 const trustedOrigin=env.IDS_TRUSTED_ORIGIN?.trim().replace(/\/$/, '');
 if(!localDevelopment && (url.protocol!=='https:' || url.origin!==trustedOrigin)){
  fail(403,'Ứng dụng chưa cấu hình cổng đăng nhập cho địa chỉ này.');
 }
 const ownerEmail=(env.IDS_ADMIN_EMAIL || '').trim().toLowerCase();
 if(['/', '/login', '/api/session', '/api/usernames', '/api/activate'].includes(path)) await ensureUsernames(db(),seed.sales);
 if(req.method==='GET' && (path==='/' || path==='/login')) return html(loginPage);
 const session=await resolveSession(req,db(),ownerEmail);
 const admin=session.role==='admin';
 const apiPath=path.startsWith('/api/');
 if(req.method==='GET' && path==='/api/session') return json(session);
 if(!session.authenticated){
  if(req.method==='GET' && ['/sale','/director','/admin','/accounts'].includes(path)){
   return new Response(null,{status:302,headers:{location:'/signin-with-chatgpt?return_to='+encodeURIComponent(path),'cache-control':'private, no-store'}});
  }
  fail(apiPath?401:404,apiPath?'Vui lòng đăng nhập.':'Không tìm thấy trang.');
 }
 if(req.method==='GET' && ['/sale','/director','/admin','/accounts'].includes(path)){
  if(path==='/admin' && admin) return html(page);
  if(path==='/accounts' && admin) return html(accountsPage);
  if(path==='/director' && (admin||session.role==='director')) return html(page);
  if(path==='/sale' && session.role==='sale') return html(salePage);
  return html(loginPage,403);
 }
 if(path==='/api/activate' && req.method==='POST'){
  if(req.headers.get('origin')!==url.origin)fail(403,'Phiên gửi dữ liệu không hợp lệ.');
  return json(await activateUsername(req,db(),session,ownerEmail));
 }
 if(!session.role)fail(403,'Tài khoản chưa được cấp quyền CRM.');
 if(path==='/api/usernames'){
  if(!admin)fail(403,'Quản lý tài khoản yêu cầu quyền Admin.');
  if(req.method==='GET')return json(await listUsernames(db(),seed.sales));
  if(req.method==='POST'){
   if(req.headers.get('origin')!==url.origin)fail(403,'Phiên gửi dữ liệu không hợp lệ.');
   return json(await editUsername(req,db(),session,v=>rep.safeParse(v).success));
  }
 }
 if(path==='/api/accounts'){
  if(!admin)fail(403,'Quản lý tài khoản yêu cầu quyền Admin.');
  if(req.method==='GET') return json(await listAccounts(db(),ownerEmail,seed.sales));
  if(req.method==='POST'){
   if(req.headers.get('origin')!==url.origin)fail(403,'Phiên gửi dữ liệu không hợp lệ.');
   return json(await saveAccount(req,db(),session,ownerEmail,v=>rep.safeParse(v).success));
  }
 }
 if(req.method==='GET'&&path==='/api/state'){
  const {results}=await db().prepare("SELECT * FROM crm_records WHERE kind IN ('customer','care','proposal','pco','investment') ORDER BY kind,id").all<Row>();
  const rows=results.map(r=>({...r,data:JSON.parse(r.data)}));
  return json({admin,role:session.role,username:session.username,email:session.email,rep:session.rep,...(session.role==='sale'?saleState(seed.directory,rows,session.rep):{rows})});
 }
 if(req.method==='GET'&&path.startsWith('/api/photo/')){
  const id=path.slice(11),record=await find('care',id);
  const entry=record && JSON.parse(record.data);
  if(!entry || (session.role==='sale' && (entry.rep!==session.rep || await assignedRep(entry.code)!==session.rep)))fail(404,'Không tìm thấy ảnh.');
  const key=entry.photo;
  const obj=key&&await env.BUCKET!.get(key);
  if(!obj)fail(404,'Không tìm thấy ảnh.');
  return new Response(obj.body,{headers:{'content-type':'image/jpeg','cache-control':'private, no-store','x-content-type-options':'nosniff'}});
 }
 if(req.method!=='POST')fail(404,'Không tìm thấy trang.');
 if(req.headers.get('origin')!==url.origin)fail(403,'Phiên gửi dữ liệu không hợp lệ.');
 if(session.role==='director')fail(403,'Tài khoản Giám đốc chỉ có quyền xem báo cáo.');
 if(path==='/api/import'){
  if(!admin)fail(403,'Chỉ quản trị viên được nhập dữ liệu.');
  const rows=z.array(z.object({id:code,data:customer})).min(1).max(200).parse(await req.json());
  if(new Set(rows.map(r=>r.id)).size!==rows.length||rows.some(r=>ids.has(r.id)))fail(409,collision);
  await db().batch(rows.map(r=>statement('customer',r.id,0,r.data)));
  return json({count:rows.length});
 }
 if(path!=='/api/save')fail(404,'Không tìm thấy trang.');
 let body,photo:File|null=null;
 if(req.headers.get('content-type')?.startsWith('multipart/form-data')){
  const form=await req.formData();body=JSON.parse(String(form.get('record')));photo=form.get('photo') as File|null;
 }else body=await req.json();
 const {kind,id,version,create}=z.object({kind:z.enum(['customer','care','proposal','pco','investment']),id:z.string().regex(/^[a-zA-Z0-9-]{1,60}$/),version:z.number().int().nonnegative(),create:z.boolean()}).parse(body);
 if(!admin && (!create || version!==0 || !['care','proposal'].includes(kind)))fail(403,'Thao tác này cần quyền quản trị.');
 const prior=await find(kind,id);
 if((prior?.version||0)!==version)fail(409,collision);
 if(!admin&&(kind!=='care'&&kind!=='proposal'||prior))fail(403,'Thao tác này cần quyền quản trị.');
 const old=prior?JSON.parse(prior.data):null;
 const data:any=schemas[kind].parse(body.data);
 if(!admin && (data.rep!==session.rep || (kind==='care' && await assignedRep(data.code)!==session.rep)))fail(403,'Chỉ được ghi hoạt động trong phạm vi Sale phụ trách.');
 if(kind==='customer'){code.parse(id);if(create&&ids.has(id))fail(409,collision)}
 if(kind==='investment'||kind==='care'){
  if(!await exists(data.code))fail(400,'Mã khách hàng chưa có trong danh mục.');
  if(old&&old.code!==data.code)fail(400,'Mã khách hàng đã được cố định.');
 }
 if(kind==='investment'&&data.code!==id)fail(400,'Mã hợp đồng phải khớp mã khách hàng.');
 if(kind==='proposal'&&!admin&&data.status!=='Chờ xem xét')fail(403,'Đề xuất mới cần chờ xét duyệt.');
 let photoKey='';
 if(kind==='care'){
  if(old&&old.type!==data.type)fail(400,'Loại hoạt động đã được cố định.');
  if(data.type==='Ghé thăm'){
   if(old){data.at=old.at;data.photo=old.photo}
   else{
    if(!(photo instanceof File)||photo.size<4||photo.size>2_000_000)fail(400,'Ghé thăm cần ảnh chụp trực tiếp dưới 2 MB.');
    const bytes=new Uint8Array(await photo.arrayBuffer());
    if(bytes[0]!==255||bytes[1]!==216||bytes[2]!==255)fail(400,'Ảnh JPEG không hợp lệ.');
    photoKey='visits/'+crypto.randomUUID()+'.jpg';
    await env.BUCKET!.put(photoKey,bytes);
    data.photo=photoKey;data.at=new Date().toISOString();
   }
  }
 }
 let saved;
 try{
  if(admin) saved=await statement(kind,id,version,data).run();
  else {
   // Confirm the grant and customer assignment at insert time in case either
   // changed during photo upload. Failed inserts remove the uploaded object.
   const activeGrant="EXISTS (SELECT 1 FROM crm_records WHERE kind IN ('role_named','role_grant') AND json_extract(data,'$.active')=1 AND json_extract(data,'$.role')='sale' AND json_extract(data,'$.userId')=? AND json_extract(data,'$.rep')=?)";
   const assignment="COALESCE((SELECT json_extract(data,'$.rep') FROM crm_records WHERE kind='customer' AND id=?),?)=?";
   saved=await db().prepare("INSERT INTO crm_records(kind,id,data,version) SELECT ?,?,?,1 WHERE "+activeGrant+" AND (?='proposal' OR "+assignment+")")
    .bind(kind,id,JSON.stringify(data),req.headers.get('oai-authenticated-user-id')!.trim(),session.rep,kind,data.code||'',seedReps.get(data.code)||'',session.rep).run();
  }
  if(!saved.meta.changes)fail(409,collision)
 }
 catch(error){if(photoKey)await env.BUCKET!.delete(photoKey);throw error}
 return json({row:{kind,id,version:version+1,data}});
}
async function endpoint(req:Request){
 try{return await handle(req)}catch(e){
  if(e instanceof Fault || e instanceof AccessError)return json({error:e.message},e.status);
  if(e instanceof z.ZodError||e instanceof SyntaxError)return json({error:'Dữ liệu chưa hợp lệ. Kiểm tra mã, ngày và các trường bắt buộc.'},400);
  if(String(e).includes('UNIQUE constraint'))return json({error:collision},409);
  console.error('IDS request failed',e instanceof Error?e.name:'error');
  return json({error:'Chưa thể xử lý dữ liệu. Vui lòng thử lại.'},503);
 }
}
export const GET=endpoint;
export const POST=endpoint;

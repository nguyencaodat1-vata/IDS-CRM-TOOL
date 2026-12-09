'use strict';

(() => {
 if (document.documentElement.dataset.demo) return;
 const nativeFetch = window.fetch.bind(window);
 const p = new URLSearchParams(location.search);
 if (p.has('api')) {
  const v = (p.get('api') || '').trim().replace(/\/$/, '');
  try { if (!v || v === 'reset') localStorage.removeItem('ids-crm-api-origin'); else if (/^https?:\/\//i.test(v)) localStorage.setItem('ids-crm-api-origin', v); } catch {}
 }
 let apiOrigin = '';
 try { apiOrigin = localStorage.getItem('ids-crm-api-origin') || ''; } catch {}
 window.idsApiUrl = path => (apiOrigin && path.startsWith('/')) ? apiOrigin + path : path;
 if (apiOrigin && apiOrigin !== location.origin) {
  window.fetch = (input, init = {}) => {
   const raw = typeof input === 'string' ? input : input.url;
   const u = new URL(raw, location.href);
   if (u.origin === location.origin && (u.pathname.startsWith('/api/') || u.pathname.startsWith('/templates/'))) {
    const headers = new Headers(init.headers || (input instanceof Request ? input.headers : undefined));
    try { const t = sessionStorage.getItem('ids-crm-auth-token'); if (t && !headers.has('Authorization')) headers.set('Authorization', 'Bearer ' + t); } catch {}
    return nativeFetch(apiOrigin + u.pathname + u.search, { ...init, headers, mode: 'cors' });
   }
   return nativeFetch(input, init);
  };
 }
})();
const $=id=>document.getElementById(id);
const cleanEmail=e=>(e&&!/@(example\.invalid|ids\.local)$/i.test(e))?e:'';
const roles={sale:'Sale',director:'Giám đốc',supervisor:'Giám sát',saleadmin:'Sale Admin',root:'Admin Root'};
let accounts=[],repNames=new Map(),editing=null,ready=false,busy=false,loading=false;
const dateText=x=>new Intl.DateTimeFormat('vi-VN',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Ho_Chi_Minh'}).format(new Date(x));
function note(s,error=false){const out=$('feedback');out.hidden=!s;out.textContent=s;out.className=error?'message error':'message';}
function clearCode(){$('code-panel').hidden=true;$('issued-code').textContent='';$('copy-status').textContent='';$('code-person').textContent='';$('deadline').textContent='';}
function fields(){
 $('role').disabled=Boolean(editing?.bootstrap);
 const sale=$('role').value==='sale';$('rep-field').hidden=!sale;$('rep').required=sale;$('rep').disabled=!sale;
 $('save').disabled=!ready||busy||loading;$('refresh').disabled=busy||loading;$('cancel').disabled=busy||loading;
}
function resetForm(){
 editing=null;$('account-form').reset();$('username').readOnly=false;$('cancel').hidden=true;
 $('password').type='password';$('toggle-pwd').textContent='Hiện';$('toggle-pwd').setAttribute('aria-pressed','false');
 $('form-title').textContent='Thêm tên đăng nhập';$('save').textContent='Lưu tài khoản';$('status-field').hidden=true;fields();
}
function edit(account){
 clearCode();editing={...account};note('');$('username').value=account.username;$('username').readOnly=true;
 $('fullName').value=account.fullName||'';$('password').value='';
 $('role').value=account.role;$('rep').value=account.rep||'';$('status').value=account.active?'active':'disabled';
 $('form-title').textContent='Chỉnh sửa '+account.username;$('save').textContent='Lưu thay đổi';$('status-field').hidden=Boolean(account.bootstrap);$('cancel').hidden=false;fields();$('fullName').focus();
}
function cell(row,cls,value){const td=document.createElement('td');td.className=cls;if(typeof value==='string')td.textContent=value;else td.append(value);row.append(td);}
function action(title,account,fn){const btn=document.createElement('button');btn.type='button';btn.className='edit';btn.textContent=title;btn.setAttribute('aria-label',title+' cho '+account.username);btn.disabled=busy||loading||!ready;btn.addEventListener('click',()=>fn(account));return btn;}
function canIssueCode(a){return a.active&&!a.bootstrap&&(!a.bound||a.hasPassword);}
function pendingCode(a){return Boolean(a.expiresAt&&Number.isFinite(Date.parse(a.expiresAt))&&Date.parse(a.expiresAt)>Date.now());}
function renderList(){
 const term=$('search').value.trim().toLocaleLowerCase('vi');const visible=accounts.filter(a=>[a.username,a.fullName,a.rep,roles[a.role]].some(x=>String(x||'').toLocaleLowerCase('vi').includes(term)));
 $('rows').replaceChildren();
 for(const a of visible){
  const tr=document.createElement('tr');const account=document.createElement('div'),name=document.createElement('strong'),sub=document.createElement('span');
  name.className='account-id';name.textContent=a.username;account.append(name);sub.className='subline';
  sub.textContent=[a.fullName,a.rep].filter(Boolean).join(' · ');
  if(sub.textContent)account.append(sub);
  const badge=document.createElement('span');badge.className='status';
  if(!a.active){badge.classList.add('off');badge.textContent='Đã ngừng';}
  else if(a.bootstrap)badge.textContent=a.hasPassword?'Chủ sở hữu · Có mật khẩu':'Chủ sở hữu';
  else if(a.hasPassword)badge.textContent='Đã đặt mật khẩu';
  else if(a.bound)badge.textContent='Đã kích hoạt';
  else{badge.classList.add('pill');badge.textContent=pendingCode(a)?'Đã cấp mã':a.expiresAt?'Mã hết hạn':'Chưa kích hoạt';}
  cell(tr,'email',account);cell(tr,'role',roles[a.role]||'');cell(tr,'state',badge);
  const buttons=document.createElement('div');buttons.className='row-actions';
  if(a.bootstrap)buttons.append(action('Sửa hồ sơ / mật khẩu',a,edit));
  else{
   if(canIssueCode(a))buttons.append(action(pendingCode(a)?'Cấp lại mã':'Cấp mã',a,issue));
   buttons.append(action('Chỉnh sửa',a,edit));
   if(a.bound||a.hasPassword)buttons.append(action('Đặt lại',a,unbind));
  }
  cell(tr,'rowaction',buttons);$('rows').append(tr);
 }
 $('load-status').textContent=visible.length?visible.length+' tài khoản':(term?'Không tìm thấy tài khoản phù hợp.':'Chưa có tài khoản nào.');
}
async function response(res){const data=await res.json().catch(()=>({}));if(!res.ok){throw Error(typeof data.error==='string'?data.error:res.status===409?'Tài khoản đã thay đổi. Tải lại danh sách trước khi tiếp tục.':'Không hoàn tất được yêu cầu. Vui lòng thử lại.');}return data;}
async function post(data){return response(await fetch('/api/usernames',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),cache:'no-store'}));}
async function loadSessionInfo(){
 try{
  const s=await response(await fetch('/api/session',{cache:'no-store'}));
  if($('sessionIdentity'))$('sessionIdentity').textContent=[s.fullName,s.username,cleanEmail(s.email)].filter(Boolean).join(' · ')||'adminroot';
  const logoutForm=$('logoutForm');
  if(logoutForm&&!document.documentElement.dataset.demo){
   if(s.authSource==='chatgpt')logoutForm.action='/signout-with-chatgpt?return_to=%2Flogin';
   else{
    logoutForm.action='/api/auth/logout';
    logoutForm.onsubmit=()=>{try{sessionStorage.removeItem('ids-crm-auth-token')}catch{}};
   }
  }
 }catch{}
}
async function load(){
 if(loading)return;loading=true;ready=false;$('load-status').textContent='Đang tải danh sách…';fields();
 try{const data=await response(await fetch('/api/usernames',{cache:'no-store'}));
  accounts=Array.isArray(data.accounts)?data.accounts:[];repNames=new Map((data.reps||[]).map(r=>[r.code,r.name]));$('rep-options').replaceChildren();
  for(const [code,name] of repNames){const option=document.createElement('option');option.value=code;option.label=name||code;$('rep-options').append(option);}ready=true;
 }catch(err){accounts=[];note(err.message,true);}
 finally{loading=false;renderList();if(!ready)$('load-status').textContent='Chưa tải được danh sách.';fields();}
}
async function mutate(work){
 if(!ready||busy||loading)return;
 busy=true;fields();renderList();
 try{await work();await load();}
 catch(err){note(err.message||'Không thể kết nối máy chủ.',true);}
 finally{busy=false;fields();renderList();if(!ready)$('load-status').textContent='Chưa tải được danh sách.';}
}
async function issue(a){
 if(pendingCode(a)&&!window.confirm('Cấp mã mới cho '+a.username+' và thu hồi mã đã cấp trước đó?'))return;
 clearCode();note('');
 await mutate(async()=>{
  const data=await post({action:'issue',username:a.username,version:a.version});
  if(typeof data.code!=='string'||!data.code)throw Error('Không nhận được mã. Vui lòng tải lại trước khi cấp lại.');
  $('code-person').textContent='Tên đăng nhập: '+a.username+(a.rep?' · Mã Sale '+a.rep:'');
  $('issued-code').textContent=data.code;
  $('deadline').textContent='Hết hạn lúc '+dateText(data.expiresAt)+' (giờ Việt Nam). Nhân sự dùng mã này để đặt mật khẩu hoặc kích hoạt tài khoản.';
  $('code-panel').hidden=false;$('issued-code').focus();
 });
}
async function unbind(a){
 if(!window.confirm('Đặt lại thông tin đăng nhập & liên kết của '+a.username+'? Người đang dùng sẽ cần mật khẩu mới hoặc mã kích hoạt mới.'))return;
 clearCode();
 await mutate(async()=>{await post({action:'reset',username:a.username,version:a.version});resetForm();note('Đã đặt lại liên kết và phiên đăng nhập của '+a.username+'.');});
}
$('toggle-pwd').addEventListener('click',()=>{
 const show=$('password').type==='password';
 $('password').type=show?'text':'password';
 $('toggle-pwd').textContent=show?'Ẩn':'Hiện';
 $('toggle-pwd').setAttribute('aria-pressed',String(show));
});
$('account-form').addEventListener('submit',async event=>{
 event.preventDefault();if(!ready||busy||loading)return;
 const username=$('username').value.trim().toLowerCase(),role=$('role').value;
 if(!/^[a-z][a-z0-9_.-]{2,39}$/.test(username)){note('Tên đăng nhập cần 3–40 ký tự, bắt đầu bằng chữ cái thường.',true);return;}
 if(!editing&&accounts.some(a=>a.username===username)){note('Tên đăng nhập đã có. Chọn Chỉnh sửa tại đúng tài khoản.',true);return;}
 const fullName=$('fullName').value.trim();
 const password=$('password').value;
 if(password&&password.length<8){note('Mật khẩu cần tối thiểu 8 ký tự.',true);$('password').focus();return;}
 if(!fullName&&(editing?.bootstrap||editing?.fullName||$('fullName').value)&&!password){
  note('Vui lòng nhập họ và tên.',true);$('fullName').focus();return;
 }
 const active=!editing||editing.bootstrap||$('status').value==='active';
 const rep=role==='sale'?$('rep').value.trim():'';
 const roleUnchanged=editing&&(editing.bootstrap||(role===editing.role&&rep===(editing.rep||'')&&active===editing.active));
 if(roleUnchanged&&fullName===(editing.fullName||'')&&!password){note('Thông tin tài khoản chưa thay đổi.');return;}
 if(editing?.active&&!active&&!window.confirm('Ngừng quyền truy cập CRM của '+username+'?'))return;
 let change;
 if(roleUnchanged && !fullName && password){
  change={action:'set-password',username,password,version:editing.version};
 } else if(roleUnchanged){
  change={action:'rename',username,fullName:fullName||editing.fullName||'Admin Root',version:editing.version};
  if(password)change.password=password;
 } else {
  change={action:'save',username,role,rep,active,version:editing?editing.version:0};
  if(fullName&&fullName!==(editing?.fullName||''))change.fullName=fullName;
  if(password)change.password=password;
 }
 clearCode();
 await mutate(async()=>{
  await post(change);
  resetForm();note(password?'Đã lưu tài khoản và cập nhật mật khẩu cho '+username+'.':'Đã lưu tài khoản '+username+'.');
 });
});
$('close-code').addEventListener('click',clearCode);
$('copy-code').addEventListener('click',async()=>{
 if(!$('issued-code').textContent)return;
 try{await navigator.clipboard.writeText($('issued-code').textContent);$('copy-status').textContent='Đã sao chép mã.';}
 catch{$('copy-status').textContent='Chọn và sao chép mã đang hiển thị ở trên.';$('issued-code').focus();}
});
$('refresh').addEventListener('click',()=>{if(!busy&&!loading){clearCode();note('');resetForm();load();}});
$('cancel').addEventListener('click',()=>{resetForm();note('');$('username').focus();});
$('search').addEventListener('input',()=>{if(ready)renderList();});$('role').addEventListener('change',fields);
window.addEventListener('pagehide',clearCode);
loadSessionInfo();
load();

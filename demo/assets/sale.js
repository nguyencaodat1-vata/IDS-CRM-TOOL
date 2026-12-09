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
// Shared by the Sale form and the proposal review workspace.
window.IDSProposalPhotos = (() => {
  const maxPhotos = 6;
  const maxBytes = 2000000;
  const maxSide = 1920;

  async function prepareOne(source) {
    if (!(source instanceof Blob) || !source.size) {
      throw new Error('Tệp ảnh trống. Vui lòng chọn lại ảnh.');
    }
    const picture = new Image();
    const url = URL.createObjectURL(source);
    const canvas = document.createElement('canvas');
    try {
      await new Promise((resolve, reject) => {
        picture.onload = resolve;
        picture.onerror = () => reject(new Error('Thiết bị không đọc được ảnh này. Hãy chọn ảnh JPEG, PNG hoặc WebP.'));
        picture.src = url;
      });
      if (!picture.naturalWidth || !picture.naturalHeight) throw new Error('Ảnh không có kích thước hợp lệ.');
      let scale = Math.min(1, maxSide / Math.max(picture.naturalWidth, picture.naturalHeight));
      for (let attempt = 0; attempt < 4; attempt++) {
        canvas.width = Math.max(1, Math.round(picture.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(picture.naturalHeight * scale));
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Chưa xử lý được ảnh. Vui lòng chọn lại ảnh hoặc tải lại trang.');
        context.fillStyle = '#fff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(picture, 0, 0, canvas.width, canvas.height);
        const jpeg = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.86));
        if (jpeg && jpeg.type === 'image/jpeg' && jpeg.size > 0 && jpeg.size <= maxBytes) {
          const stem = (source.name || 'anh-mo-diem').replace(/\.[^.]+$/, '') || 'anh-mo-diem';
          return new File([jpeg], stem + '.jpg', {type: 'image/jpeg'});
        }
        scale *= 0.72;
      }
      throw new Error('Không thể tạo ảnh JPEG dưới 2 MB. Vui lòng chọn ảnh có kích thước nhỏ hơn.');
    } finally {
      picture.onload = picture.onerror = null;
      URL.revokeObjectURL(url);
      canvas.width = canvas.height = 0;
    }
  }

  async function prepare(files, remaining = maxPhotos) {
    const selection = Array.from(files || []);
    if (selection.length > Math.min(maxPhotos, Math.max(0, remaining))) {
      throw new Error('Mỗi đề xuất có tối đa 6 ảnh. Hãy giảm số ảnh đã chọn.');
    }
    const output = [];
    for (const file of selection) output.push(await prepareOne(file));
    return output;
  }
  return {prepare};
})();

const $ = id => document.getElementById(id);
const mediaUrl = p => typeof window.demoMediaUrl === 'function' ? window.demoMediaUrl(p) : (typeof window.idsApiUrl === 'function' ? window.idsApiUrl(p) : p);
const cleanEmail = e => (e && !/@(example\.invalid|ids\.local)$/i.test(e)) ? e : '';
const escapeText = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const folded = text => String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().trim();
const includesQuery = (parts, query) => folded(parts.join(' ')).includes(folded(query));
const integerFormat = new Intl.NumberFormat('vi-VN');
const literFormat = new Intl.NumberFormat('vi-VN',{maximumFractionDigits:6});
const dateFormat = new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
function dateOnly(value) {
  if (!value) return 'Chưa ghi';
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value.split('-').reverse().join('/') : value;
}
const quantity = (value,unit='') => value === null || value === undefined || value === '' ? 'Chưa nhập' : (unit===' L'?literFormat:integerFormat).format(value)+unit;
const empty = text => '<p class="empty">'+escapeText(text)+'</p>';
const fields = (pairs) => '<dl>'+pairs.map(([name,value])=>'<dt>'+escapeText(name)+'</dt><dd>'+escapeText(value)+'</dd>').join('')+'</dl>';
let session = null;
let selectedRep = '';
let latestLoad = 0;
let previewUrls = [];
let rows = [];
let customers = new Map();
let reasons = [];
const currentLoad = new WeakMap();
let tab = 'journal';
let page = 0;
let editing = null;
let busy = false;
let cameraStream = null;
let cameraTicket = 0;
let capture = null;
let captureUrl = '';
const perPage = 12;
function customerName(code) { return customers.get(String(code))?.[1] || code; }
function filteredKind(kind) { return rows.filter(row=>row.kind===kind); }
function byNewest(a,b) { return String(b.data.at).localeCompare(String(a.data.at)); }
function setNotice(message,bad=false) { $('notice').textContent=message; $('notice').classList.toggle('error',bad); }
function sessionEnded() {
  session=null;rows=[];reasons=[];customers.clear();
  $('workspace').hidden=true;$('rep-scope').hidden=true;$('new-care').disabled=true;$('new-point').disabled=true;$('identity').textContent='';
  for(const id of ['editor','detail']) if($(id).open) $(id).close();
  clearPreviews();$('journal-list').replaceChildren();$('customer-list').replaceChildren();$('proposal-list').replaceChildren();$('detail-body').replaceChildren();$('fields').replaceChildren();stopCamera();
}
async function request(path,options={}) {
  let response;
  try { response=await fetch(path,{...options,cache:'no-store',credentials:'same-origin'}); }
  catch { throw Error('Chưa kết nối được máy chủ. Vui lòng thử lại.'); }
  if(response.status===401||(response.status===403&&path.startsWith('/api/state'))) {
    sessionEnded();
    if(!document.documentElement.dataset.demo)location.replace('../login/');
    throw Error('Phiên làm việc hoặc quyền truy cập đã thay đổi.');
  }
  let result;
  try { result=await response.json(); } catch { throw Error('Không đọc được dữ liệu. Vui lòng kiểm tra tài khoản rồi thử lại.'); }
  if(!response.ok) {const error=Error(result.error||'Không thể thực hiện thao tác.');error.status=response.status;throw error;}
  return result;
}
async function load() {
  const ticket=++latestLoad;
  sessionEnded();
  $('reload').hidden=true;$('rep-scope').hidden=true;$('workspace').hidden=true;
  $('new-care').disabled=true;$('new-point').disabled=true;
  setNotice('Đang tải không gian Sale…');
  try {
    const query=new URLSearchParams({workspace:'sale'});
    if(selectedRep)query.set('rep',selectedRep);
    const state=await request('/api/state?'+query);
    if(ticket!==latestLoad)return;
    if(!['sale','root'].includes(state.role)){
      sessionEnded();
      if(!document.documentElement.dataset.demo)location.replace('../login/');
      return;
    }
    session={email:state.email,rep:state.rep,username:state.username,role:state.role,fullName:state.fullName,authSource:state.authSource||''};
    selectedRep=state.rep||'';
    customers=new Map(state.directory.map(row=>[String(row[0]),row]));
    rows=state.rows;
    const isRoot=session.role==='root';
    const isDemo=Boolean(document.documentElement.dataset.demo);
    $('sessionRole').textContent=isRoot?'Admin Root':'Sale';
    $('brandName').textContent=isRoot?'Không gian Sale · Admin Root':'Không gian Sale';
    if($('accountsLink'))$('accountsLink').hidden=!isRoot;
    if($('workLink'))$('workLink').hidden=!isRoot;
    if($('navAdmin'))$('navAdmin').hidden=!isRoot;
    if($('changePwdBtn'))$('changePwdBtn').hidden=isDemo||session.authSource!=='standalone';
    const logoutForm=$('logoutForm');
    if(logoutForm&&!isDemo){
      if(session.authSource==='chatgpt')logoutForm.action='/signout-with-chatgpt?return_to=%2Flogin';
      else{
        logoutForm.action='/api/auth/logout';
        logoutForm.onsubmit=()=>{try{sessionStorage.removeItem('ids-crm-auth-token')}catch{}};
      }
    }
    if(isRoot){
      $('scope-rep').replaceChildren(...(state.reps||[]).map(rep=>new Option(rep.code+(rep.name?' · '+rep.name:''),rep.code)));
      $('scope-rep').value=selectedRep;
      $('rep-scope').hidden=false;
      $('journal-heading').textContent='Nhật ký của '+(selectedRep||'Sale');
      $('proposals-heading').textContent='Đề xuất mở điểm của '+(selectedRep||'Sale');
      document.querySelector('[data-tab="journal"]').textContent='Nhật ký Sale';
    }
    $('identity').textContent=[session.fullName,session.username,session.role==='sale'&&session.rep?'Mã Sale '+session.rep:'',cleanEmail(session.email)].filter(Boolean).join(' · ');
    $('workspace').hidden=false;$('new-care').disabled=!customers.size;$('new-point').disabled=!selectedRep;
    setNotice(selectedRep?'':'Chưa có mã Sale để ghi nhận hoạt động.');render();
  } catch(error) {
    if(ticket!==latestLoad)return;
    sessionEnded();setNotice(error.message,true);$('reload').hidden=false;
  }
}
$('scope-rep').addEventListener('change',event=>{
  selectedRep=event.target.value;page=0;
  $('journal-query').value='';$('customer-query').value='';$('customer-status').value='';$('proposal-filter').value='';
  load();
});
function photoPath(row,id) {
  return mediaUrl('/api/proposals/'+encodeURIComponent(row.id)+'/photos/'+encodeURIComponent(id));
}
function proposalCard(row) {
  const d=row.data,photos=Array.isArray(d.photos)?d.photos:[];
  const review=d.review;
  const by=review?.by?escapeText(review.by):'';
  const at=review?.at&&Number.isFinite(Date.parse(review.at))?escapeText(dateFormat.format(new Date(review.at))):'';
  const gallery=photos.map((photo,i)=>{
    const src=photoPath(row,photo.id);
    return '<a class="photo" href="'+src+'" target="_blank" rel="noopener"><img src="'+src+'" loading="lazy" alt="Xem ảnh '+(i+1)+' của '+escapeText(d.name)+'"></a>';
  }).join('');
  return '<article class="item"><div class="row"><h3>'+escapeText(d.name)+'</h3><span class="tag">'+escapeText(d.status)+'</span></div>'+
    '<small>'+escapeText([d.area,d.contact].filter(Boolean).join(' · '))+'</small><p class="line">'+escapeText(d.reason)+'</p>'+
    (gallery?'<div class="gallery">'+gallery+'</div>':'<small>Chưa có ảnh của điểm.</small>')+
    (review?'<p class="decision">'+[by,at].filter(Boolean).join(' · ')+(review.note?'<br>'+escapeText(review.note):'')+'</p>':'')+
    (d.status==='Chờ xem xét'&&photos.length<6?'<button type="button" class="link" data-add-photo="'+escapeText(row.id)+'">Bổ sung ảnh</button>':'')+'</article>';
}
function careCard(row,withCustomer=true) {
  const data=row.data, time=new Date(data.at);
  const name=customerName(data.code);
  const client=withCustomer ? '<button class="link" type="button" data-customer="'+escapeText(data.code)+'">'+escapeText(name)+' · '+escapeText(data.code)+'</button>' : '';
  const pUrl=data.photo?mediaUrl('/api/photo/'+encodeURIComponent(row.id)):'';
  const photo=data.photo?'<a class="photo" href="'+pUrl+'" target="_blank" rel="noopener"><img loading="lazy" alt="Mở ảnh ghé thăm tại '+escapeText(name)+'" src="'+pUrl+'"></a>':'';
  const followup=data.next?'<small>Việc tiếp theo · '+escapeText(data.next)+(data.due?' · Hạn '+escapeText(dateOnly(data.due)):'')+' · '+(data.done?'Đã xong':'Đang theo dõi')+'</small>':'';
  const outcome=data.buyStatus?'<p class="outcome-line"><b>'+escapeText(data.buyStatus)+'</b>'+(data.reasonLabel?' · '+escapeText(data.reasonLabel):'')+'</p>':'';
  return '<article class="item"><div class="row"><strong>'+escapeText(data.type)+'</strong><small>'+escapeText(Number.isNaN(time.valueOf())?'':dateFormat.format(time))+'</small></div>'+client+outcome+'<p class="line">'+escapeText(data.summary)+'</p>'+followup+photo+'</article>';
}
function customerOutcomes(sortedCare) {
  const outcomes=new Map();
  for(const {data} of sortedCare){
    if(data.buyStatus&&!outcomes.has(data.code))outcomes.set(data.code,data);
  }
  return outcomes;
}
function render() {
  if(!session)return;
  const care=filteredKind('care').sort(byNewest);
  const follow = row=>row.data.next&&!row.data.done;
  $('n-clients').textContent=customers.size;
  $('n-visits').textContent=care.filter(row=>row.data.type==='Ghé thăm'&&row.data.photo).length;
  $('n-tasks').textContent=care.filter(follow).length;
  for(const button of document.querySelectorAll('[data-tab]')) {
    const active=button.dataset.tab===tab;
    button.setAttribute('aria-pressed',String(active));$(button.dataset.tab).hidden=!active;
  }
  let list,html,host,absent;
  if(tab==='journal') {
    const filter=$('journal-filter').value;
    list=care.filter(({data})=>includesQuery([data.code,customerName(data.code),data.summary,data.next,data.type,data.buyStatus,data.reasonLabel],$('journal-query').value))
      .filter(row=>filter==='open'?follow(row):filter==='visit'?row.data.type==='Ghé thăm'&&row.data.photo:filter==='all'||row.data.buyStatus===filter);
    host='journal-list';html=row=>careCard(row);absent='Chưa có hoạt động phù hợp trong nhật ký của bạn.';
  } else if(tab==='customers') {
    const outcomes=customerOutcomes(care);
    const classification=row=>outcomes.get(String(row[0]))?.buyStatus||row[10]||'Chưa phân loại';
    list=[...customers.values()].filter(row=>includesQuery([row[0],row[1],row[4]],$('customer-query').value)&&(!$('customer-status').value||classification(row)===$('customer-status').value));
    host='customer-list';absent=customers.size?'Chưa tìm thấy khách phù hợp.':'Bạn chưa được phân công khách hàng. Liên hệ Sale Admin để kiểm tra mã Sale.';
    html=row=>'<article class="item row"><div><button class="link" type="button" data-customer="'+escapeText(row[0])+'">'+escapeText(row[1])+'</button><small>'+escapeText(row[0])+(row[4]?' · '+escapeText(row[4]):'')+'</small></div><span class="tag">'+escapeText(classification(row))+'</span></article>';
  } else {
    list=filteredKind('proposal').filter(row=>!$('proposal-filter').value||row.data.status===$('proposal-filter').value);
    host='proposal-list';absent='Chưa có đề xuất phù hợp.';
    html=proposalCard;
  }
  page=Math.min(page,Math.max(0,Math.ceil(list.length/perPage)-1));
  const start=page*perPage;
  $(host).innerHTML=list.length?list.slice(start,start+perPage).map(html).join(''):empty(absent);
  $('pager').hidden=list.length<=perPage;$('prev').disabled=!page;$('next').disabled=start+perPage>=list.length;
  $('range').textContent=(list.length?start+1:0)+'–'+Math.min(start+perPage,list.length)+' / '+list.length;
}
function detail(code) {
  const row=customers.get(code);if(!row)return;
  const entries=filteredKind('care').filter(r=>String(r.data.code)===code).sort(byNewest);
  $('detail-title').textContent=row[1];
  $('detail-body').innerHTML='<small>'+escapeText(code)+' · '+escapeText(session.rep)+'</small><h3>Hồ sơ CRM</h3>'+
    fields([['Khu vực',row[4]||'Chưa ghi'],['Loại hình',row[3]||'Chưa ghi'],['Phân loại trong hồ sơ CRM',row[10]||'Chưa phân loại'],['Liên hệ gần nhất trong hồ sơ',dateOnly(row[6])],['Lượt liên hệ trong hồ sơ',quantity(row[7])],['Phản hồi đã ghi',row[11]||'Chưa ghi'],['Chỉ tiêu trong hồ sơ',quantity(row[8],' L')],['Thực đạt trong hồ sơ',quantity(row[9],' L')]])+
    '<div id="detail-trade" class="trade profile-section"></div>'+
    '<div class="row"><h3>Nhật ký trên website</h3><button type="button" class="primary" data-record="'+escapeText(code)+'">Ghi hoạt động</button></div><div class="list">'+(entries.length?entries.map(r=>careCard(r,false)).join(''):empty('Chưa có hoạt động trong nhật ký của khách này.'))+'</div>';
  $('detail').showModal();
  loadCommerce('detail-trade',code);
}
function monthText(value) {return /^\d{4}-\d{2}$/.test(value)?value.slice(5)+'/'+value.slice(0,4):value;}
function tradeData(host,data) {
  const months=[...(data.months||[])].sort((a,b)=>b.month.localeCompare(a.month));
  const debts=data.debts||[];
  const latest=data.lastImportedDate||data.lastPurchaseDate;
  const previous=data.latestOutcome;
  let previousText='';
  if(previous){
    const date=new Date(previous.at);
    previousText='<p class="trade-summary">Kết quả lần chăm sóc gần nhất'+
      (Number.isFinite(date.valueOf())?' ('+escapeText(dateFormat.format(date))+')':'')+
      ' · <strong>'+escapeText(previous.buyStatus)+'</strong>'+(previous.reasonLabel?' · '+escapeText(previous.reasonLabel):'')+'</p>';
  }
  const tradeLabel=data.lastImportedDate?'Ngày mua gần nhất theo giao dịch':'Ngày mua theo hồ sơ CRM';
  const purchaseHint=latest?tradeLabel+' · '+dateOnly(latest):'Chưa ghi nhận ngày mua';
  const visibleHistory=host.id==='detail-trade'||$('edit-form').elements.buyStatus?.value==='Đã mua';
  const dateInfo=data.lastImportedDate&&data.lastPurchaseDate&&data.lastImportedDate!==data.lastPurchaseDate?
    '<small>Ngày mua trong hồ sơ CRM · '+escapeText(dateOnly(data.lastPurchaseDate))+'</small>':'';
  const purchaseBody=dateInfo+(months.length?
    '<label class="month">Tháng có giao dịch<select data-month>'+months.map(m=>'<option value="'+escapeText(m.month)+'">'+escapeText(monthText(m.month))+'</option>').join('')+'</select></label><div data-products></div>':
    empty('Chưa có giao dịch Excel để thống kê sản lượng theo tháng và sản phẩm.'));
  const debtSummary=debts.length?'Còn phải thu '+quantity(data.totalOutstanding,' ₫')+' · Quá hạn '+quantity(data.overdueOutstanding,' ₫'):'Chưa có dữ liệu công nợ';
  const debtBody=debts.length?'<small>Tình trạng tính đến '+escapeText(dateOnly(data.asOf))+'</small>'+debts.map(d=>{
    const overdue=d.status==='Quá hạn';
    return '<article class="debt-line"><div class="row"><strong>'+escapeText(d.invoice)+'</strong><span class="debt-label'+(overdue?' late':'')+'">'+escapeText(overdue?'Quá hạn '+d.daysOverdue+' ngày':d.status)+'</span></div><p>Còn phải thu <b>'+escapeText(quantity(d.outstanding,' ₫'))+'</b> · Hạn thanh toán '+escapeText(dateOnly(d.dueDate))+'</p>'+(d.note?'<p class="line">Ghi chú · '+escapeText(d.note)+'</p>':'')+'</article>';
  }).join(''):empty('Sale Admin chưa cập nhật công nợ cho khách hàng này.');
  host.innerHTML=previousText+
    '<details class="trade-block" data-history'+(visibleHistory?' open':'')+'><summary>Lịch sử mua hàng<small>'+escapeText(purchaseHint)+'</small></summary><div class="trade-content">'+purchaseBody+'</div></details>'+
    '<details class="trade-block"><summary>Công nợ theo chứng từ<small>'+escapeText(debtSummary)+'</small></summary><div class="trade-content">'+debtBody+'</div></details>';
  const select=host.querySelector('[data-month]');
  if(select){
    const update=()=>{
      const month=months.find(row=>row.month===select.value);
      if(!month)return;
      const products=month.products||[];
      const hasParts=products.some(p=>(p.parts||0)>0);
      host.querySelector('[data-products]').innerHTML='<p>Tổng sản lượng tháng '+escapeText(monthText(month.month))+' · <strong>'+escapeText(quantity(month.liters,' L'))+'</strong>'+(month.parts?' · <strong>'+escapeText(quantity(month.parts,' chiếc phụ tùng'))+'</strong>':'')+'</p>'+
        '<table class="trade-table"><thead><tr><th scope="col">Sản phẩm / SKU</th>'+(hasParts?'<th scope="col">Phụ tùng</th>':'')+'<th scope="col">Số lít</th></tr></thead><tbody>'+products.map(p=>'<tr><td>'+escapeText(p.product||p.sku)+(p.product&&p.sku?'<span class="sku">'+escapeText(p.sku)+'</span>':'')+'</td>'+(hasParts?'<td>'+escapeText(quantity(p.parts||0,' chiếc'))+'</td>':'')+'<td>'+escapeText(quantity(p.liters,' L'))+'</td></tr>').join('')+'</tbody></table>';
    };
    select.onchange=update;update();
  }
}
async function loadCommerce(targetId,code) {
  const host=$(targetId);
  if(!host)return;
  const ticket=Symbol();
  currentLoad.set(host,ticket);
  host.dataset.code=code;
  host.hidden=!code;
  host.replaceChildren();
  if(!session||!customers.has(code))return;
  const scope=session;
  const query=scope.role==='root'?'?'+new URLSearchParams({workspace:'sale',rep:scope.rep}):'';
  const matches=()=>host.isConnected&&currentLoad.get(host)===ticket&&session===scope;
  host.innerHTML='<p class="trade-loading" role="status">Đang tải lịch sử mua và công nợ…</p>';
  try{
    const result=await request('/api/commerce/customer/'+encodeURIComponent(code)+query);
    if(matches())tradeData(host,result);
  }catch(error){
    if(!matches())return;
    host.innerHTML='<p class="error" role="alert">'+escapeText(error.message)+'</p><button type="button" class="link">Tải lại thông tin khách hàng</button>';
    host.querySelector('button').onclick=()=>loadCommerce(targetId,code);
  }
}
async function loadReasons(form) {
  const select=form.elements.reasonId, message=$('reason-message'), button=$('reload-reasons');
  if(!select||!message||!button)return;
  const ticket=Symbol();
  currentLoad.set(select,ticket);
  const scope=session,selected=select.value;
  const applicable=()=>select.isConnected&&currentLoad.get(select)===ticket&&session===scope&&form.elements.buyStatus.value==='Chưa mua';
  reasons=[];
  select.replaceChildren(new Option('Chọn lý do chưa mua',''));
  select.disabled=true;button.disabled=true;message.textContent='Đang tải danh mục lý do…';
  try{
    const result=await request('/api/commerce/reasons');
    if(!applicable())return;
    reasons=result.reasons.filter(r=>r.active);
    select.append(...reasons.map(r=>new Option(r.label,r.id)));
    if(reasons.some(r=>r.id===selected))select.value=selected;
    message.textContent=reasons.length?'Chọn một lý do do Sale Admin cung cấp.':'Sale Admin chưa có lý do nào đang sử dụng. Nhờ Sale Admin thêm lý do, sau đó bấm “Tải lại danh mục lý do”.';
    if(!reasons.length)select.replaceChildren(new Option('Chưa có lý do để chọn',''));
  }catch(error){
    if(applicable()){reasons=[];message.textContent=error.message;}
  }finally{
    if(applicable()){select.disabled=!reasons.length;button.disabled=false;}
  }
}
function bindContact(form) {
  function changeOutcome(){
    setFormError('');
    const status=form.elements.buyStatus.value;
    const needsReason=status==='Chưa mua';
    $('reason-field').hidden=!needsReason;
    form.elements.reasonId.required=needsReason;
    form.elements.reasonId.disabled=!needsReason;
    if(needsReason)loadReasons(form);
    else form.elements.reasonId.value='';
    if(status==='Đã mua'){
      const details=$('editor-trade')?.querySelector('[data-history]');
      if(details)details.open=true;
    }
  }
  form.querySelectorAll('[name="buyStatus"]').forEach(input=>input.addEventListener('change',changeOutcome));
  form.elements.code.onchange=()=>{
    form.querySelectorAll('[name="buyStatus"]').forEach(input=>{input.checked=false;});
    changeOutcome();
    loadCommerce('editor-trade',form.elements.code.value);
  };
  $('reload-reasons').onclick=()=>loadReasons(form);
  loadCommerce('editor-trade',form.elements.code.value);
}
function clearPhoto() {
  capture=null;
  if(captureUrl) URL.revokeObjectURL(captureUrl);
  captureUrl='';
}
function stopCamera() {
  cameraTicket++;
  if(cameraStream)cameraStream.getTracks().forEach(track=>track.stop());
  cameraStream=null;
  if($('camera-video')){$('camera-video').srcObject=null;$('camera-video').hidden=true;$('snap').hidden=true;}
}
function clearCamera() {stopCamera();clearPhoto();if($('camera-still')){$('camera-still').hidden=true;$('camera-still').removeAttribute('src');$('start-camera').textContent='Mở camera';}}
function setFormError(message) {$('form-error').textContent=message;}
async function openCamera() {
  stopCamera();
  const ticket=cameraTicket,button=$('start-camera');
  button.disabled=true;setFormError('');
  try {
    if(!navigator.mediaDevices?.getUserMedia)throw Error('camera unavailable');
    const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280}}});
    if(ticket!==cameraTicket){stream.getTracks().forEach(track=>track.stop());return;}
    clearPhoto();$('camera-still').hidden=true;
    cameraStream=stream;
    const video=$('camera-video');video.srcObject=stream;video.hidden=false;await video.play();
    if(ticket===cameraTicket)$('snap').hidden=false;
  } catch {
    if(ticket===cameraTicket){stopCamera();setFormError('Chưa mở được camera. Cho phép trình duyệt dùng camera và thử lại.');}
  } finally {button.disabled=false;}
}
async function takePhoto() {
  const video=$('camera-video');
  if(!video?.videoWidth){setFormError('Camera đang khởi động. Vui lòng thử lại.');return;}
  const ticket=cameraTicket,canvas=document.createElement('canvas');
  const scale=Math.min(1,1280/video.videoWidth,1280/video.videoHeight);
  canvas.width=Math.round(video.videoWidth*scale);canvas.height=Math.round(video.videoHeight*scale);
  canvas.getContext('2d').drawImage(video,0,0,canvas.width,canvas.height);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.8));
  if(ticket!==cameraTicket)return;
  if(!blob||blob.size>2000000){setFormError('Ảnh chưa hợp lệ. Vui lòng chụp lại.');return;}
  stopCamera();clearPhoto();capture=blob;captureUrl=URL.createObjectURL(blob);
  $('camera-still').src=captureUrl;$('camera-still').hidden=false;$('start-camera').textContent='Chụp lại';setFormError('');
}
function clearPreviews() {
  previewUrls.forEach(url=>URL.revokeObjectURL(url));previewUrls=[];
}
function imageInput(limit,required=false) {
  return '<div class="wide"><label for="point-images">Hình ảnh điểm bán'+(required?'':' (nếu có)')+'</label>'+
    '<input id="point-images" type="file" accept="image/jpeg,image/png,image/webp" multiple'+(required?' required':'')+' aria-describedby="photo-hint">'+
    '<small id="photo-hint">Chọn tối đa '+limit+' ảnh JPG, PNG hoặc WebP. Ảnh lớn sẽ được thu nhỏ trước khi gửi.</small>'+
    '<div id="image-previews" class="gallery" aria-live="polite"></div></div>';
}
function bindImages(limit) {
  const input=$('point-images');if(!input)return;
  input.onchange=()=>{
    clearPreviews();$('image-previews').replaceChildren();setFormError('');
    const files=Array.from(input.files);
    let message='';
    if(files.length>limit)message='Chỉ có thể thêm tối đa '+limit+' ảnh vào đề xuất này.';
    else if(files.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)))message='Vui lòng chọn ảnh JPG, PNG hoặc WebP.';
    input.setCustomValidity(message);
    if(message){setFormError(message);return;}
    for(const file of files) {
      const url=URL.createObjectURL(file),img=document.createElement('img');
      previewUrls.push(url);img.src=url;img.alt=file.name;$('image-previews').append(img);
    }
  };
}
function openPasswordDialog() {
  if(!session||busy)return;
  if($('detail').open)$('detail').close();
  editing={kind:'password'};
  $('editor-title').textContent='Đổi mật khẩu đăng nhập';
  $('fields').innerHTML='<label class="wide">Mật khẩu hiện tại<input name="currentPassword" type="password" required minlength="1" maxlength="128" autocomplete="current-password"></label>'+
    '<label class="wide">Mật khẩu mới (ít nhất 8 ký tự)<input name="newPassword" type="password" required minlength="8" maxlength="128" autocomplete="new-password"></label>'+
    '<label class="wide">Nhập lại mật khẩu mới<input name="confirmPassword" type="password" required minlength="8" maxlength="128" autocomplete="new-password"></label>';
  setFormError('');$('save').textContent='Cập nhật mật khẩu';
  $('editor').showModal();
}
function openAppend(id) {
  const row=rows.find(row=>row.kind==='proposal'&&row.id===id);
  if(busy||!row||row.data.status!=='Chờ xem xét')return;
  const limit=6-(row.data.photos?.length||0);if(limit<=0)return;
  editing={kind:'append',id,version:row.version,remaining:limit};
  $('editor-title').textContent='Bổ sung ảnh · '+row.data.name;
  $('fields').innerHTML=imageInput(limit,true);setFormError('');$('save').textContent='Lưu ảnh';
  bindImages(limit);$('editor').showModal();
}
function openEditor(kind,code='') {
  if(!session||busy)return;
  if(kind==='care'&&!customers.size)return;
  if($('detail').open)$('detail').close();
  clearCamera();
  editing={kind,id:crypto.randomUUID()};
  $('editor-title').textContent=(kind==='care'?'Ghi hoạt động chăm sóc':'Đề xuất mở điểm mới')+(session.role==='root'?' · '+session.rep:'');
  let markup;
  if(kind==='care') {
    const options=[...customers.values()].map(row=>'<option value="'+escapeText(row[0])+'">'+escapeText(row[1])+' · '+escapeText(row[0])+'</option>').join('');
    markup='<label class="wide">Khách hàng phụ trách<select name="code" required><option value="">Chọn khách hàng</option>'+options+'</select></label>'+
      '<label>Loại hoạt động<select name="type"><option>Gọi điện</option><option>Zalo / email</option><option>Ghé thăm</option><option>Khác</option></select></label>'+
      '<label>Thời điểm (giờ Việt Nam)<input name="at" type="datetime-local" required></label>'+
      '<div class="wide camera" id="camera" hidden><h3>Ảnh ghé thăm tại điểm</h3><p>Chụp ảnh tại điểm trước khi lưu lượt ghé.</p><video id="camera-video" playsinline autoplay muted hidden></video><img alt="Ảnh vừa chụp tại điểm" id="camera-still" hidden><button type="button" id="start-camera">Mở camera</button> <button type="button" id="snap" hidden>Chụp ảnh</button></div>'+
      '<fieldset class="buy-outcome wide"><legend>Kết quả mua hàng của lần chăm sóc này</legend><div class="outcome-choices"><label><input type="radio" name="buyStatus" value="Đã mua" required>Đã mua</label><label><input type="radio" name="buyStatus" value="Chưa mua" required>Chưa mua</label></div>'+
      '<div id="reason-field" class="reason-field" hidden><label>Lý do chưa mua<select name="reasonId" disabled aria-describedby="reason-message"><option value="">Chọn lý do chưa mua</option></select></label><small id="reason-message" role="status"></small><button type="button" id="reload-reasons" class="link">Tải lại danh mục lý do</button></div></fieldset>'+
      '<div id="editor-trade" class="wide trade" hidden></div>'+
      '<label class="wide">Nội dung trao đổi và kết quả<textarea name="summary" required maxlength="3000"></textarea></label>'+
      '<label>Việc tiếp theo<input name="next" maxlength="180"></label><label>Hạn theo dõi<input name="due" type="date"></label>'+
      '<label class="wide">Tiến độ việc tiếp theo<select name="done"><option value="false">Đang theo dõi</option><option value="true">Đã xong</option></select></label>';
  } else {
    markup='<label class="wide">Tên điểm đề xuất<input name="name" maxlength="180" required></label>'+
      '<label class="wide">Địa chỉ hoặc khu vực<input name="area" maxlength="180" required></label>'+
      '<label class="wide">Người hoặc số liên hệ<input name="contact" maxlength="180"></label>'+
      '<label class="wide">Lý do đề xuất và nhu cầu của điểm<textarea name="reason" required maxlength="3000"></textarea></label>'+imageInput(6);
  }
  $('fields').innerHTML=markup;setFormError('');$('save').textContent=kind==='care'?'Lưu hoạt động':'Gửi đề xuất';
  const form=$('edit-form');form.reset();
  if(kind==='proposal')bindImages(6);
  if(kind==='care') {
    form.elements.code.value=code;
    bindContact(form);
    form.elements.at.value=new Date(Date.now()+7*3600_000).toISOString().slice(0,16);
    form.elements.type.onchange=()=>{
      clearCamera();setFormError('');
      const visit=form.elements.type.value==='Ghé thăm';
      $('camera').hidden=!visit;
      form.elements.at.readOnly=visit;
      if(visit)form.elements.at.value=new Date(Date.now()+7*3600_000).toISOString().slice(0,16);
    };
    $('start-camera').onclick=openCamera;$('snap').onclick=takePhoto;
  }
  $('editor').showModal();
}
$('edit-form').onsubmit=async event=>{
  event.preventDefault();if(!session||!editing||busy)return;
  const form=event.currentTarget;
  if(editing.kind==='password'){
    const cp=form.elements.currentPassword.value, np=form.elements.newPassword.value, cf=form.elements.confirmPassword.value;
    if(np!==cf){setFormError('Mật khẩu nhập lại chưa khớp.');return;}
    busy=true;$('save').disabled=true;setFormError('');
    try{
      const res=await request('/api/auth/password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({currentPassword:cp,newPassword:np})});
      if(res.token){try{sessionStorage.setItem('ids-crm-auth-token',res.token)}catch{}}
      $('editor').close();setNotice('Đã cập nhật mật khẩu đăng nhập.');
    }catch(err){setFormError(err.message);}
    finally{busy=false;$('save').disabled=false;}
    return;
  }
  const data=Object.fromEntries(new FormData(form));
  for(const key of Object.keys(data))data[key]=data[key].trim();
  data.rep=session.rep;
  if(editing.kind==='care'){
    if(!customers.has(data.code)){setFormError('Chọn khách thuộc danh mục phụ trách.');return;}
    if(!['Đã mua','Chưa mua'].includes(data.buyStatus)){setFormError('Chọn kết quả mua hàng của lần chăm sóc này.');return;}
    if(data.buyStatus==='Chưa mua'&&!reasons.some(reason=>reason.id===data.reasonId)){setFormError('Chọn một lý do đang sử dụng. Nếu danh mục đã thay đổi, hãy tải lại danh mục lý do.');return;}
    if(data.buyStatus==='Đã mua')data.reasonId='';
    if(!data.summary){setFormError('Nhập kết quả trao đổi.');return;}
    if(data.due&&!data.next){setFormError('Nhập việc tiếp theo cho hạn theo dõi đã chọn.');return;}
    if(data.type==='Ghé thăm'&&!capture){setFormError('Chụp ảnh tại điểm trước khi lưu lượt ghé.');return;}
    const at=data.type==='Ghé thăm'?new Date():new Date(data.at+':00+07:00');
    if(!Number.isFinite(at.valueOf())||at.valueOf()>Date.now()+300_000){setFormError('Kiểm tra lại thời điểm thực hiện hoạt động.');return;}
    data.done=!!data.next&&data.done==='true';data.at=at.toISOString();
  } else if(editing.kind==='proposal') {
    if(!data.name||!data.area||!data.reason){setFormError('Nhập tên điểm, địa chỉ hoặc khu vực và lý do đề xuất.');return;}
    data.status='Chờ xem xét';
  }
  const action=editing;
  const record={kind:action.kind,id:action.id,version:0,create:true,data};
  const append=action.kind==='append';
  const files=Array.from($('point-images')?.files||[]);
  busy=true;$('save').disabled=true;setFormError('');
  const buttonText=$('save').textContent;
  $('save').textContent=files.length?'Đang gửi ảnh…':'Đang lưu…';
  try {
    let path='/api/save';
    if(session.role==='root')path+='?'+new URLSearchParams({workspace:'sale',rep:session.rep});
    let options={method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(record)};
    if(append||files.length||data.type==='Ghé thăm'){
      const formData=new FormData();
      if(append){path='/api/proposals/'+encodeURIComponent(action.id)+'/photos';formData.set('version',String(action.version));}
      else formData.set('record',JSON.stringify(record));
      if(data.type==='Ghé thăm')formData.set('photo',capture,'ghe-tham.jpg');
      if(files.length){
        const images=await window.IDSProposalPhotos.prepare(files,action.remaining??6);
        for(const image of images)formData.append('photo',image);
      }
      options={method:'POST',body:formData};
    }
    const result=await request(path,options);
    rows=rows.filter(row=>row.kind!==result.row.kind||row.id!==result.row.id);rows.unshift(result.row);
    tab=action.kind==='care'?'journal':'proposals';page=0;
    $('journal-query').value='';$('journal-filter').value='all';$('proposal-filter').value='';
    $('editor').close();render();setNotice(append?'Đã bổ sung ảnh vào đề xuất.':action.kind==='care'?'Đã lưu hoạt động vào nhật ký.':'Đã gửi đề xuất tới Giám sát và Giám đốc để xét duyệt.');
  } catch(error){setFormError(error.message);$('reload').hidden=false;}
  finally{busy=false;$('save').disabled=false;$('save').textContent=buttonText;}

};
document.addEventListener('click',event=>{
  const target=event.target.closest('button');if(!target)return;
  if(target.id==='changePwdBtn'){openPasswordDialog();return;}
  if(target.dataset.close){if(!busy)$(target.dataset.close).close();return;}
  if(target.dataset.tab){tab=target.dataset.tab;page=0;render();return;}
  if(target.dataset.addPhoto)openAppend(target.dataset.addPhoto);
  if(target.dataset.customer)detail(target.dataset.customer);
  if(target.dataset.record)openEditor('care',target.dataset.record);
});
$('editor').onclose=()=>{clearCamera();clearPreviews();editing=null;};
$('editor').addEventListener('cancel',event=>{if(busy)event.preventDefault();});
$('new-care').onclick=()=>openEditor('care');$('new-point').onclick=()=>openEditor('proposal');
$('reload').onclick=load;
$('prev').onclick=()=>{page=Math.max(0,page-1);render();};$('next').onclick=()=>{page++;render();};
for(const id of ['customer-query','customer-status','journal-query','journal-filter','proposal-filter'])$(id).addEventListener('input',()=>{page=0;render();});
window.addEventListener('pagehide',clearCamera);
window.addEventListener('pageshow',event=>{if(event.persisted){sessionEnded();load();}});
load();

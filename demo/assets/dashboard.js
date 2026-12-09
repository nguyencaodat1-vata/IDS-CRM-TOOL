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

const workspaceKind=document.documentElement.dataset.workspace||location.pathname.replace(/\/+$/,'').split('/').pop()||'director';
const adminWorkspace=workspaceKind==='admin';
const supervisorWorkspace=workspaceKind==='supervisor';
const source=JSON.parse(document.getElementById('data').textContent);
const {sales}=source;
const directory=source.directory.slice();
const byCode=new Map();
for(const r of directory){if(r[0])byCode.set(r[0],[...(byCode.get(r[0])||[]),r]);}
const $=s=>document.getElementById(s);
const safe=v=>String(v??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const f=v=>typeof v==='number'?new Intl.NumberFormat('vi-VN').format(v):'—';
const pct=v=>v==null?'—':new Intl.NumberFormat('vi-VN',{maximumFractionDigits:1}).format(v*100)+'%';
const opt=(v,label)=>'<option value="'+safe(v)+'">'+safe(label)+'</option>';
const miss=t=>'<span class="missing">'+safe(t)+'</span>';
const line=(n,v)=>'<div class="statline"><span>'+safe(n)+'</span><b>'+v+'</b></div>';
const field=(key,val)=>'<div class="field"><span>'+safe(key)+'</span><b>'+safe(val??'Chưa có dữ liệu')+'</b></div>';
const box=(t,sub,content)=>'<section class="box"><div class="sectiontop"><div><h2>'+t+'</h2><p class="sub">'+sub+'</p></div></div>'+content+'</section>';
const val=(label,value,detail,progress)=>'<div class="card"><span class="label">'+label+'</span><b class="big">'+value+'</b><span class="small">'+detail+'</span>'+(progress!=null?'<span class="track"><i style="width:'+Math.min(100,progress)+'%"></i></span>':'')+'</div>';
const pr='<button type="button" data-export-pco>Xuất CSV PCO</button><button type="button" data-print>In màn hình</button>';
const prSimple='<button type="button" data-print>In màn hình</button>';
let dsr='all',crmRep='all',directoryRep='all',directoryStatus='all',directoryPage=0;
const statusLink=(v,text)=>'<button type="button" class="link" data-status="'+safe(v)+'">'+safe(text)+'</button>';
const codeLink=(id,text)=>'<button class="link" type="button" data-code="'+safe(id)+'">'+safe(text||id)+'</button>';
function bodEyebrow(){
 if(workspaceRole==='supervisor'||supervisorWorkspace)return 'Giám sát kinh doanh';
 if(workspaceRole==='root')return 'Admin Root · Điều hành';
 return 'Ban Giám đốc';
}
function dashboard(){
 if(adminWorkspace||(!liveReady&&!stateFailed))return;
 const directoryOpen=$('directoryBox')?.open ?? false;
 const scope=pcoScope();
 const {row,rows,isGroup}=scope;
 const roster=directory.filter(r=>crmRep==='all'||r[2]===crmRep);
 const outcomes=reportedPurchaseOutcomes(records);
 const n=roster.length,purchased=roster.filter(r=>(outcomes.get(r[0])?.buyStatus||r[10])==='Đã mua').length,unbought=roster.filter(r=>(outcomes.get(r[0])?.buyStatus||r[10])==='Chưa mua').length,contacts=roster.reduce((s,r)=>s+(r[7]||0),0);
 const pcoBody=(r)=>'<tr><td>'+safe(r[0])+'</td>'+[r[1],r[3]].map(c=>'<td class="n">'+f(c)+'</td>').join('')+'<td class="n">'+pct(r[6])+'</td>'+[r[2],r[4]].map(c=>'<td class="n">'+f(c)+'</td>').join('')+'<td class="n">'+pct(r[7])+'</td><td class="n">'+f(r[5]??0)+'</td></tr>';
 $('bod').innerHTML='<div class="bar"><div><p class="eyebrow">'+safe(bodEyebrow())+'</p><h1>Báo cáo điều hành</h1><p class="sub">Kết quả bán hàng, phụ tùng, công nợ và tiến độ hợp đồng đầu tư.</p></div><div class="actions">'+pr+'</div></div>'+
 '<nav class="report-nav no-print" aria-label="Các phần của báo cáo"><button type="button" data-jump="pcoReport">Kết quả PCO</button><button type="button" data-jump="careReport">Chăm sóc</button><button type="button" data-jump="bodCommerceBox">Mua hàng & Công nợ</button><button type="button" data-jump="investmentReport">Hợp đồng đầu tư</button><button type="button" data-jump="directoryBox">Danh mục khách</button></nav><section class="box" id="pcoReport"><div class="sectiontop"><div><h2>Kết quả PCO</h2><p class="sub">'+safe(scope.caption)+'</p></div><div class="filters"><label class="control">Tháng <select id="pcoMonth">'+(scope.months.length?scope.months.map(m=>opt(m,m)).join(''):opt('','Chưa có kỳ'))+'</select></label><label class="control">Phạm vi <select id="dsr">'+scope.options+'</select></label></div></div>'+
 '<div class="cards">'+val('Sản lượng bán ra',f(row[3])+' <small>L</small>',f(row[1])+' L chỉ tiêu · '+pct(row[6]),row[6]==null?null:100*row[6])+val('Điểm bán 18 L',f(row[4])+' <small>gara</small>',f(row[2])+' gara chỉ tiêu · '+pct(row[7]),row[7]==null?null:100*row[7])+val('Phụ tùng',f(row[5]??0)+' <small>chiếc</small>','Số chiếc phụ tùng ghi nhận trong kỳ')+val('DSR trong phạm vi',String(rows.length),isGroup?'Số dòng nhân viên trong phạm vi':'Dòng Sale đang chọn')+'</div>'+
 '<div class="scroll tablewrap"><table class="table"><thead><tr><th>DSR</th><th class="n">Chỉ tiêu (L)</th><th class="n">Đạt (L)</th><th class="n">% lít</th><th class="n">Chỉ tiêu gara</th><th class="n">Gara đạt</th><th class="n">% gara</th><th class="n">Phụ tùng (chiếc)</th></tr></thead><tbody>'+(rows.map(pcoBody).join('')||'<tr><td colspan="8" class="empty-row">Chưa có dòng nhân viên trong phạm vi này.</td></tr>')+'</tbody></table></div>'+
 scope.note+'</section><div class="report-section" id="careReport">'+bodCare()+'</div>'+
 '<div class="twocol"><section class="box"><div class="sectiontop"><div><h2>Hoạt động CRM</h2><p class="sub">Kết quả mua theo lần chăm sóc mới nhất hoặc phân loại sẵn có trong hồ sơ.</p></div><label class="control">Sale <select id="crmRep">'+opt('all','Tất cả Sale')+repOptions().map(([k,v])=>opt(k,v)).join('')+'</select></label></div>'+
 '<div class="mini"><div><b>'+n+'</b><span>Khách quản lý</span></div><div><b>'+new Set(roster.map(r=>r[2])).size+'</b><span>Sale</span></div><div><b>'+contacts+'</b><span>Lượt liên hệ</span></div><div><b>'+purchased+'</b><span>'+statusLink('Đã mua','KH đã mua')+'</span></div></div>'+
 line('Trạng thái “Chưa mua”',statusLink('Chưa mua',f(unbought)+' khách'))+line('Chưa phân loại',statusLink('Chưa phân loại',f(n-purchased-unbought)+' khách'))+line('Ghé thăm có ảnh trong nhật ký',safe(liveReady?careRows().filter(a=>a.data.photo&&(crmRep==='all'||a.data.rep===crmRep)).length:'0'))+
 '<details><summary>Xem phạm vi số liệu CRM</summary><p class="hint">Tệp hoạt động ghi số lượt liên hệ và nhãn mua do Sale nhập. Lượt ghé có ảnh cần mã lượt và ảnh chụp trong phiên.</p></details></section>'+
 '<div id="bodCommerceBox">'+box('Mua hàng và tuổi nợ phải thu','Đang tổng hợp chứng từ…','<p class="hint">Đang tải số liệu mua hàng và công nợ…</p>')+'</div>'+
 '</div><div class="report-section" id="investmentReport">'+investmentList()+'</div>'+
 '<details class="box no-print" id="directoryBox"'+(directoryOpen?' open':'')+'><summary>Danh mục tra cứu · '+f(directory.length)+' mã CRM</summary><p class="hint">Chọn mã để mở báo cáo của đúng khách hàng.</p><div class="picker"><label for="directoryRep">Sale phụ trách</label><select id="directoryRep">'+opt('all','Tất cả Sale')+repOptions().map(([k,v])=>opt(k,v)).join('')+'</select><label for="directoryStatus">Trạng thái mua</label><select id="directoryStatus">'+opt('all','Tất cả trạng thái')+['Đã mua','Chưa mua','Chưa phân loại'].map(s=>opt(s,s)).join('')+'</select><button class="link" type="button" id="resetDir">Xóa bộ lọc</button></div><div id="directoryTable"></div></details>';
 $('pcoMonth').value=month; $('pcoMonth').disabled=!scope.months.length; $('dsr').disabled=!scope.months.length; $('pcoMonth').onchange=e=>{month=e.target.value;dsr='all';dashboard()};
 $('dsr').value=dsr;$('crmRep').value=crmRep;$('directoryRep').value=directoryRep;$('directoryStatus').value=directoryStatus;
 $('dsr').onchange=e=>{dsr=e.target.value;dashboard();$('dsr').focus()};
 $('crmRep').onchange=e=>{crmRep=e.target.value;dashboard();$('crmRep').focus()};
 $('directoryRep').onchange=e=>{directoryRep=e.target.value;directoryPage=0;showDirectory()};
 $('directoryStatus').onchange=e=>{directoryStatus=e.target.value;directoryPage=0;showDirectory()};
 $('resetDir').onclick=()=>{directoryRep='all';directoryStatus='all';directoryPage=0;$('directoryRep').value='all';$('directoryStatus').value='all';showDirectory()};
 showDirectory();
 if(liveReady && typeof loadBodCommerceSummary==='function')loadBodCommerceSummary(crmRep,$('bodCommerceBox'));
}
function showDirectory(){
 const outcomes=reportedPurchaseOutcomes(records);
 const rows=directory.filter(r=>(directoryRep==='all'||r[2]===directoryRep)&&(directoryStatus==='all'||(outcomes.get(r[0])?.buyStatus||r[10]||'Chưa phân loại')===directoryStatus));
 const pageSize=12;
 const start=directoryPage*pageSize,sub=rows.slice(start,start+pageSize);
 const tableRows=sub.length ? sub.map(r=>'<tr><td>'+codeLink(r[0])+'</td><td>'+safe(r[1])+'</td><td>'+safe(r[2])+'</td><td>'+safe(r[4])+'</td></tr>').join('') : '<tr><td class="empty-row" colspan="4">Không có khách hàng khớp bộ lọc.</td></tr>';
 $('directoryTable').innerHTML='<div class="scroll"><table class="table"><thead><tr><th>Mã khách</th><th>Tên khách hàng</th><th>Sale</th><th>Khu vực</th></tr></thead><tbody>'+tableRows+'</tbody></table></div><div class="pager"><small>'+(sub.length?f(start+1)+'–'+f(start+sub.length):'0')+' / '+f(rows.length)+' khách</small><div><button id="prevDir"'+(start===0?' disabled':'')+'>Trước</button><button id="nextDir"'+(start+sub.length>=rows.length?' disabled':'')+'>Sau</button></div></div>';
 $('prevDir').onclick=()=>{directoryPage--;showDirectory()};$('nextDir').onclick=()=>{directoryPage++;showDirectory()};
}
function customerPage(id,status){
 const view=$('customer');
 if(!id||status){
  const text=status==='duplicate'?'Trùng mã trong dữ liệu nguồn':status==='missing'?'Không tìm thấy mã khách hàng':'Tra cứu báo cáo khách hàng';
  const body=status==='missing'?'Mã <b>'+safe(id)+'</b> chưa xuất hiện trong danh mục khách hàng. Kiểm tra lại mã và tra cứu.':status==='duplicate'?'Mã <b>'+safe(id)+'</b> trỏ tới nhiều hồ sơ. Cần đối chiếu nguồn để chọn đúng khách hàng.':'Nhập mã khách hàng vào ô tìm kiếm hoặc chọn khách trong danh mục trên báo cáo điều hành.';
  view.innerHTML='<section class="box noresults"><p class="eyebrow">Báo cáo khách hàng</p><h1>'+text+'</h1><p>'+body+'</p></section>';
  return;
 }
 const r=byCode.get(id)?.[0],name=r?.[1]||id;
 const recentOutcome=reportedPurchaseOutcomes(records).get(id);
 const crmStatus=recentOutcome?.buyStatus||(r?r[10]||'Chưa phân loại':'Chưa có bản ghi CRM theo mã');
 view.innerHTML='<div class="bar"><div><p class="eyebrow">Báo cáo khách hàng</p><h1>'+safe(name)+'</h1><div class="metas"><span class="code">Mã '+safe(id)+'</span><span>'+safe(r?.[4]||'')+'</span><span>·</span><span>'+safe(r?'CRM · '+repLabel(r[2]):'Nguồn hợp đồng đầu tư')+'</span></div></div><div class="actions"><a class="back-bod" href="#bod">Về báo cáo điều hành</a>'+prSimple+'</div></div>'+
 '<div id="customerCommerce" class="twocol" aria-label="Mua hàng và công nợ"><p class="hint" role="status">Đang tải giao dịch và công nợ…</p></div>'+
 customerCare(id)+investmentPanel(id)+'<div class="twocol">'+box('Hồ sơ và chăm sóc',r?'Thông tin trong hồ sơ CRM.':'Hồ sơ từ mẫu hợp đồng đầu tư.',
 field('Sale phụ trách',r?repLabel(r[2]):'Chưa xác định')+field('Loại hình kinh doanh',r?.[3]||'Chưa ghi nhận')+field(recentOutcome?'Kết quả mua ở lần chăm sóc gần nhất':'Tình trạng mua trong hồ sơ',crmStatus)+(recentOutcome?.reasonLabel?field('Lý do chưa mua',recentOutcome.reasonLabel):'')+(r?field('Phản hồi ghi nhận',r[11]||'Chưa ghi nhận')+field('Liên hệ trong hồ sơ',r[6])+field('Lượt liên hệ trong hồ sơ',r[7]):field('Liên hệ trong hồ sơ CRM','Chưa có dữ liệu gốc'))+
 '')+
 box('Chỉ tiêu bán hàng theo khách','Theo số liệu trong hồ sơ CRM.',
 field('Chỉ tiêu (lít)',r?f(r[8])+' L':'Chưa có bản giao chỉ tiêu')+field('Thực đạt',r&&r[9]!=null?f(r[9])+ ' L':'Chưa nhập')+field('Tỷ lệ hoàn thành',r&&r[8]>0&&r[9]!=null?pct(r[9]/r[8]):'Chưa đủ cơ sở tính')+
 '<p class="hint">Chỉ tiêu trong hồ sơ CRM được theo dõi riêng với cam kết của hợp đồng đầu tư.</p>')+'</div>'+
 '<div>'+
 (investments().some(c=>c.id===id)?box('Việc cần theo dõi','Theo biểu xác nhận của NPP IDS.','<p class="hint">Tiếp tục hoàn thành sản lượng cam kết còn lại của hợp đồng.</p>'):box('Đầu tư và sản lượng','Tra đúng mã trong hồ sơ hợp đồng.',miss('Chưa có hồ sơ khớp mã')+'<p class="hint">Chưa xác định khoản đầu tư, cam kết và sản lượng đủ điều kiện của khách này.</p>'))+'</div>';
 bindMatrix(id);
 loadCustomerCommerceReport(id,$('customerCommerce'));
}
function clearValidation(){
 if(adminWorkspace)return;
 $('code').removeAttribute('aria-invalid');
 $('code-message').hidden=true;
 $('code-message').textContent='';
}

function route(){
 if(!liveReady&&!stateFailed)return;
 const hash=location.hash;
 if(!adminWorkspace&&hash.split('/')[0]==='#admin'){
  location.replace('../admin/');
  return;
 }
 stopCamera();
 if($('editor').open)$('editor').close();
 clearValidation();

 if(adminWorkspace){
  const section=hash.startsWith('#data/')?hash.slice(6):'customer';
  const category=Object.hasOwn(labels,section)?section:'customer';
  if(adminTab!==category){
   adminTab=category;
   adminSearch='';
   adminPageNo=0;
  }
  $('admin').hidden=false;
  document.title='IDS | Quản trị dữ liệu · '+labels[adminTab];
  adminPage();
  return;
 }

 const section=hash.split('/')[0];
 const view=section==='#proposals'?'proposals':section==='#customer'?'customer':section==='#care'?'care':'bod';
 for(const name of ['customer','bod','care'])$(name).hidden=name!==(view==='proposals'?'care':view);
 $('lookup').hidden=view==='care'||view==='proposals';
 for(const link of $('workNav').querySelectorAll('a')){
  if(link.hash==='#'+view)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 }
 if(view==='proposals'){
  document.title='IDS | Duyệt đề xuất mở điểm';
  proposalPage();
  return;
 }
 if(view==='care'){
  document.title='IDS | Chăm sóc khách hàng';
  carePage();
  return;
 }
 if(view==='bod'){
  $('code').value='';
  document.title=workspaceRole==='supervisor'||supervisorWorkspace?'IDS | Báo cáo giám sát':'IDS | Báo cáo điều hành';
  return;
 }
 let id='';
 try { id=decodeURIComponent(hash.slice('#customer/'.length)).trim(); } catch {}
 const matchCount=(byCode.get(id)?.length||0)||(investments().some(c=>c.id===id)?1:0);
 $('code').value=id;
 customerPage(id,!id?'':matchCount>1?'duplicate':!matchCount?'missing':'');
 document.title='IDS | Báo cáo khách hàng'+(id?' · '+id:'');
}

function navigate(hash){
 if(location.hash!==hash){
  try { history.pushState(null,'',hash); }
  catch { location.hash=hash; }
 }
 route();
 window.scrollTo(0,0);
}

function openCode(code){
 navigate('#customer/'+encodeURIComponent(code));
 const heading=$('customer').querySelector('h1');
 if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
}

$('code').addEventListener('input',clearValidation);
$('searchForm').addEventListener('submit',event=>{
 event.preventDefault();
 const input=$('code');
 const code=input.value.trim();
 if(!/^\d{10}$/.test(code)){
  const message=$('code-message');
  input.setAttribute('aria-invalid','true');
  message.hidden=false;
  message.textContent=code?'Mã khách hàng gồm 10 chữ số.':'Vui lòng nhập mã khách hàng để tra cứu.';
  input.focus();
  return;
 }
 openCode(code);
});

document.addEventListener('click',event=>{
 const link=event.target.closest('#workNav a,a.back-bod[href="#bod"]');
 if(!adminWorkspace&&link&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){
  event.preventDefault();
  navigate(link.hash);
  if(link.id==='navCus'&&!$('code').value)$('code').focus();
  return;
 }
 const button=event.target.closest('button');
 if(!button)return;
 if(button.dataset.jump){
  const target=$(button.dataset.jump);
  if(!target)return;
  if(target.tagName==='DETAILS')target.open=true;
  const heading=target.querySelector('h2,summary')||target;
  if(heading.tagName!=='SUMMARY')heading.tabIndex=-1;
  heading.focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
  return;
 }
 if(button.dataset.status){
  directoryRep=crmRep;
  directoryStatus=button.dataset.status;
  directoryPage=0;
  $('directoryBox').open=true;
  $('directoryRep').value=directoryRep;
  $('directoryStatus').value=directoryStatus;
  showDirectory();
  $('directoryBox').scrollIntoView({block:'start'});
  return;
 }
 if(button.dataset.code)openCode(button.dataset.code);
 else if(button.hasAttribute('data-print'))window.print();
});

let printDetails=null;
window.addEventListener('beforeprint',()=>{
 const details=$('investmentDetails');
 if(details&&!$('customer').hidden&&!details.open){
  printDetails=details;
  details.open=true;
 }
});
window.addEventListener('afterprint',()=>{
 if(printDetails)printDetails.open=false;
 printDetails=null;
});
let records=[],isAdmin=false,liveReady=false,stateFailed=false,month='';
let adminTab='customer',adminSearch='',adminPageNo=0;
let careTab='care',repFilter='all',kindFilter='all',textFilter='';
let stream=null,captured=null,formSession=0;
const mediaUrl=p=>typeof window.demoMediaUrl==='function'?window.demoMediaUrl(p):(typeof window.idsApiUrl==='function'?window.idsApiUrl(p):p);
const cleanEmail=e=>(e&&!/@(example\.invalid|ids\.local)$/i.test(e))?e:'';
const repPattern=/^[A-Za-z0-9_-]{1,40}$/;
const repName=code=>Object.hasOwn(sales,code)?sales[code]:code;
const repLabel=code=>{
 const name=repName(code);
 return name&&name!==code?code+' · '+name:code;
};
function repOptions(){
 const codes=new Set(Object.keys(sales));
 for(const r of directory)if(r[2])codes.add(r[2]);
 for(const r of records)if(r.data.rep)codes.add(r.data.rep);
 return [...codes].sort().map(code=>[code,repLabel(code)]);
}
const kinds=['Gọi điện','Zalo / email','Ghé thăm','Khác'];
const statuses=['Chờ xem xét','Đã duyệt','Từ chối'];
const labels={customer:'Khách hàng',care:'Nhật ký chăm sóc',proposal:'Đề xuất mở điểm',purchases:'Lịch sử mua hàng',debts:'Công nợ',reasons:'Lý do chưa mua',pco:'Kết quả PCO',investment:'Hợp đồng đầu tư'};
const vnDate=s=>s?s.split('-').reverse().join('/'):'';
const isoDate=s=>s?s.split('/').reverse().join('-'):'';
const localDay=(v=new Date())=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'}).format(v);
const stamp=s=>new Date(s).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',dateStyle:'short',timeStyle:'short'});
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();
const matches=(text,query)=>fold(text).includes(fold(query.trim()));
const nameOf=id=>byCode.get(id)?.[0][1]||id;
const group=kind=>records.filter(r=>r.kind===kind);
const saved=(kind,id)=>records.find(r=>r.kind===kind&&r.id===id);
const careRows=()=>group('care').sort((a,b)=>b.data.at.localeCompare(a.data.at));
const action=(key,label,id='',primary=false)=>!adminWorkspace && (key==='new-care'||key==='new-proposal') ? '' : '<button type="button" data-action="'+safe(key)+'" data-id="'+safe(id)+'" class="'+(primary?'act':'')+'">'+safe(label)+'</button>';
const linkBtn=(hash,text)=>'<a class="back-bod" href="'+hash+'">'+safe(text)+'</a>';
const noRows=text=>'<p class="hint">'+safe(text)+'</p>';
const emptyState=()=>liveReady?'Chưa có hoạt động được ghi trên website.':stateFailed?'Chưa tải được dữ liệu.':'Đang tải dữ liệu…';
function mergeBase(kind,base){
 const map=new Map(base.map(r=>[r.id,r]));
 for(const r of group(kind))map.set(r.id,r);
 return [...map.values()];
}
function crmData(r){return {name:r[1],rep:r[2],segment:r[3]||'',area:r[4]||'',lastBuy:isoDate(r[5]),lastContact:isoDate(r[6]),contacts:r[7]||0,target:r[8],actual:r[9],status:r[10]||'',feedback:r[11]||''}}
function customerRecords(){
 const base=source.directory.map(r=>({id:r[0],version:0,data:crmData(r)}));
 return mergeBase('customer',base);
}
function updateDirectory(){
 const merged=new Map(source.directory.map(r=>[r[0],r]));
 for(const {id,data:d} of group('customer'))merged.set(id,[id,d.name,d.rep,d.segment,d.area,vnDate(d.lastBuy),vnDate(d.lastContact),d.contacts,d.target,d.actual,d.status||null,d.feedback||null]);
 directory.splice(0,directory.length,...merged.values());
 byCode.clear();for(const r of directory)byCode.set(r[0],[r]);
 const quick=$('quickCustomers');
 if(quick){
  quick.hidden=directory.length===0;
  quick.innerHTML=directory.length?'<span>Mở nhanh</span>'+directory.slice(0,2).map(r=>codeLink(r[0],r[1])).join(''):'';
 }
}
function pcoRecords(){return mergeBase('pco',source.pco)}
function ratio(a,b){return b>0&&a!=null?a/b:null}
function toPco(row){
 const d=row.data;
 return [d.name,d.liters,d.garages,d.actual,d.points,d.parts,ratio(d.actual,d.liters),ratio(d.points,d.garages)];
}
function sumPco(rows,label){
 const sum=key=>{
  const values=rows.map(row=>row.data[key]).filter(n=>n!=null);
  return values.length?values.reduce((a,b)=>a+b,0):null;
 };
 return [label,sum('liters'),sum('garages'),sum('actual'),sum('points'),sum('parts'),ratio(sum('actual'),sum('liters')),ratio(sum('points'),sum('garages'))];
}
function pcoScope(){
 const all=pcoRecords(),months=[...new Set(all.map(r=>r.data.month))].sort().reverse();
 if(!months.includes(month))month=months[0]||'';
 const rows=all.filter(r=>r.data.month===month);
 const members=rows.filter(r=>!r.data.isGroupTotal);
 const groups=[...new Set(rows.map(r=>r.data.groupName).filter(Boolean))].sort();
 const namedGroup=groups.find(g=>dsr==='group:'+g);
 const selected=members.find(r=>r.id===dsr);
 if(!selected&&!namedGroup)dsr='all';
 const details=namedGroup?members.filter(r=>r.data.groupName===namedGroup):members;
 const scopeLabel=namedGroup?'Nhóm '+namedGroup:'Tất cả nhân viên';
 const reports=rows.filter(r=>r.data.isGroupTotal&&r.data.groupName===namedGroup);
 const sum=sumPco(details,scopeLabel);
 let result=selected?toPco(selected):sum,note='';
 if(namedGroup&&reports.length===1){
  result=toPco(reports[0]);
  note='<p class="hint">Dòng tổng nhóm '+f(result[3])+' L · Cộng '+details.length+' dòng nhân viên '+f(sum[3])+' L.</p>';
 }else if(namedGroup&&reports.length>1){
  note='<p class="hint">Có nhiều dòng tổng cho cùng nhóm trong kỳ. Số đang hiển thị là tổng các dòng nhân viên.</p>';
 }else if(!selected&&rows.some(r=>r.data.isGroupTotal)){
  note='<p class="hint">Tổng này cộng các dòng nhân viên. Chọn từng nhóm để đối chiếu với dòng tổng nhóm đã nhập.</p>';
 }
 const options=opt('all','Tất cả nhân viên')+groups.map(g=>opt('group:'+g,'Nhóm '+g)).join('')+members.map(r=>opt(r.id,r.data.name)).join('');
 return {row:result,rows:selected?[toPco(selected)]:details.map(toPco),isGroup:!selected,months,options,caption:month?month+' · '+(selected?selected.data.name:scopeLabel):'Chưa có dữ liệu PCO cho kỳ này.',note};
}
function exportPcoCsv(){
 const scope=pcoScope();
 if(!scope.rows.length){syncMessage('Chưa có dữ liệu PCO để xuất.');return}
 const pctNum=v=>v==null?'':(v*100).toFixed(1)+'%';
 const rows=scope.rows.map(r=>[scope.caption.split(' · ')[0]||month,r[0],r[1]??'',r[3]??'',pctNum(r[6]),r[2]??'',r[4]??'',pctNum(r[7]),r[5]??'']);
 if(scope.isGroup&&scope.rows.length>1){
  const t=scope.row;
  rows.push([month,t[0],t[1]??'',t[3]??'',pctNum(t[6]),t[2]??'',t[4]??'',pctNum(t[7]),t[5]??'']);
 }
 commerceAdmin.csvDownload(
  'IDS_PCO_'+(month||'bao_cao')+'.csv',
  ['Kỳ báo cáo','DSR / Phạm vi','Chỉ tiêu (L)','Đạt (L)','% lít','Chỉ tiêu gara','Gara đạt (≥18L)','% gara','Phụ tùng (chiếc)'],
  rows
 );
}
function investments(){return group('investment')}
function totalOf(d){return Object.values(d.matrix).flat(2).reduce((s,x)=>s+(x||0),0)}
function investmentList(){return box('Hợp đồng đầu tư','Tiến độ theo sản lượng đã ghi nhận.',investments().map(({id,data:d})=>'<div class="statline">'+codeLink(id,nameOf(id)+' · '+id)+'<b>'+Math.round(100*totalOf(d)/(d.monthly*d.months))+'% cam kết</b></div>').join('')||noRows('Chưa có hợp đồng đầu tư.'))}
function investmentPanel(id){
 const d=investments().find(r=>r.id===id)?.data;if(!d)return '';
 const t=totalOf(d),commit=d.monthly*d.months;
 return box('Đầu tư và sản lượng cam kết','Chốt ngày '+vnDate(d.asOf),'<div class="cards">'+val('Sản lượng thực hiện',f(t)+' L','Lũy kế theo bảng tháng')+val('Đến kỳ báo cáo',d.elapsed?Math.round(100*t/(d.elapsed*d.monthly))+'%':'—',f(d.elapsed*d.monthly)+' L đến kỳ')+val('Toàn hợp đồng',Math.round(100*t/commit)+'%',f(commit)+' L cam kết')+val('Còn lại',f(Math.max(0,commit-t))+' L','Theo tổng cam kết')+'</div>'+field('Thời hạn',vnDate(d.start)+' – '+vnDate(d.end))+field('Số tiền đầu tư',f(d.amount)+' đồng')+field('Cam kết',f(d.monthly)+' L/tháng × '+f(d.months)+' tháng')+'<details id="investmentDetails"><summary>Xem sản lượng hợp đồng từng tháng theo nhóm sản phẩm</summary><label>Năm <select id="invYear">'+Object.keys(d.matrix).sort().reverse().map(y=>opt(y,y)).join('')+'</select></label><div id="invMatrix" class="scroll"></div></details>');
}
function bindMatrix(id){
 const sel=$('invYear');if(!sel)return;
 const data=investments().find(r=>r.id===id).data.matrix;
 function render(){const rows=data[sel.value]||[];$('invMatrix').innerHTML='<table class="table"><caption>Sản lượng thực hiện theo hợp đồng · '+safe(sel.value)+' (L)</caption><tr><th>Nhóm</th>'+Array.from({length:12},(_,i)=>'<th>T'+(i+1)+'</th>').join('')+'<th>Tổng</th></tr>'+rows.map((row,i)=>'<tr><td>'+['CC','TC','K'][i]+'</td>'+row.map(n=>'<td>'+f(n)+'</td>').join('')+'<td>'+f(row.reduce((s,n)=>s+(n||0),0))+'</td></tr>').join('')+'</table>'}sel.onchange=render;render();
}
function entry(r,showCustomer=true){
 const d=r.data;
 const photoSrc=d.photo?mediaUrl('/api/photo/'+encodeURIComponent(r.id)):'';
 return '<article class="entry"><strong>'+safe(d.type)+'</strong> · '+safe(stamp(d.at))+' · '+safe(repName(d.rep))+(showCustomer?' · '+codeLink(d.code,nameOf(d.code)):'')+'<p>'+safe(d.summary)+'</p>'+(d.buyStatus?'<p><small>Kết quả mua hàng trong lần chăm sóc</small> <strong>'+safe(d.buyStatus)+'</strong>'+(d.reasonLabel?' · '+safe(d.reasonLabel):'')+'</p>':'')+(d.next?'<p><small>Tiếp theo</small> '+safe(d.next)+(d.due?' · '+vnDate(d.due):'')+(d.done?' · Đã xong':' · Đang theo dõi')+'</p>':'')+(d.photo?'<a href="'+photoSrc+'" target="_blank" rel="noopener"><img loading="lazy" alt="Ảnh ghé thăm '+safe(nameOf(d.code))+'" src="'+photoSrc+'"></a>':'')+'</article>';
}
function legacy(r){return '<article class="entry"><span class="origin">Hồ sơ CRM</span> · '+safe(r[6]||'Chưa ghi ngày')+' · '+codeLink(r[0],r[1])+'<p>'+safe([r[10],r[11]].filter(Boolean).join(' · ')||'Chưa ghi nội dung liên hệ')+'</p><small>'+safe(repName(r[2]))+' · '+f(r[7])+' lượt trong hồ sơ</small></article>'}
function kpis(rows){return '<div class="care-kpis">'+[[rows.length,'hoạt động'],[rows.filter(r=>r.data.photo).length,'ghé có ảnh'],[rows.filter(r=>r.data.next&&!r.data.done).length,'việc cần theo dõi']].map(([v,n])=>'<span><b>'+v+'</b> '+n+'</span>').join('')+'</div>'}
function bodCare(){
 const rows=careRows().filter(r=>crmRep==='all'||r.data.rep===crmRep);
 const historic=directory.filter(r=>(r[10]||r[11])&&(crmRep==='all'||r[2]===crmRep));
 return '<section class="box"><div class="tools"><div><h2>Chăm sóc khách hàng</h2><p class="sub">Theo Sale đang chọn · Nhật ký trên website</p></div>'+action('open-care','Xem nhật ký',crmRep)+'</div>'+(liveReady?kpis(rows):noRows(emptyState()))+(liveReady?'<p>'+action('open-proposals','Đề xuất mở điểm · Chờ xem xét '+group('proposal').filter(r=>r.data.status==='Chờ xem xét'&&(crmRep==='all'||r.data.rep===crmRep)).length,crmRep)+'</p>':'')+(rows.length?rows.slice(0,3).map(r=>entry(r)).join(''):noRows(emptyState()))+(historic.length?'<h3>Phản hồi trong hồ sơ CRM</h3>'+historic.slice(0,3).map(legacy).join(''):'')+'</section>';
}
function customerCare(id){
 const rows=careRows().filter(r=>r.data.code===id),r=byCode.get(id)?.[0];
 return '<section class="box"><div class="tools"><div><h2>Nhật ký chăm sóc khách hàng</h2><p class="sub">Lịch sử liên hệ, ảnh ghé thăm và việc tiếp theo</p></div><span class="no-print">'+action('new-care','Ghi hoạt động',id,true)+'</span></div>'+(liveReady?kpis(rows):'')+'<div class="entries">'+(rows.map(a=>entry(a,false)).join('')||noRows(emptyState()))+(r&&(r[7]||r[11])?legacy(r):'')+'</div></section>';
}
function selection(items,selected){return items.map(v=>{const [k,n]=Array.isArray(v)?v:[v,v];return '<option value="'+safe(k)+'" '+(k===selected?'selected':'')+'>'+safe(n)+'</option>'}).join('')}
function tabs(items,active,scope){return '<div class="tabs">'+items.map(([k,n])=>'<button data-tab="'+k+'" data-scope="'+scope+'" aria-pressed="'+(active===k)+'">'+safe(n)+'</button>').join('')+'</div>'}
const roleNames={root:'Admin Root',saleadmin:'Sale Admin',director:'Giám đốc',supervisor:'Giám sát',sale:'Sale'};
let canReviewProposals=false, workspaceRole='', authSource='', proposalStatus='all', proposalRep='all', proposalQuery='', proposalPageNo=0, proposalFiles=null;
const proposalSize=12, photoLimit=6;
const isPending=r=>r.data.status===statuses[0];
const evidence=d=>Array.isArray(d.photos)?d.photos.filter(p=>p&&p.id):[];
function proposalImage(id,photo){return mediaUrl('/api/proposals/'+encodeURIComponent(id)+'/photos/'+encodeURIComponent(photo.id))}
function proposalBadge(status){
 const key=status===statuses[1]?'approved':status===statuses[2]?'rejected':'pending';
 return '<span class="proposal-status '+key+'">'+safe(status||statuses[0])+'</span>';
}
function auditLine(label,actor){
 if(!actor?.at)return '';
 return '<li><b>'+safe(label)+'</b><span>'+[actor.by,roleNames[actor.role],stamp(actor.at)].filter(Boolean).map(safe).join(' · ')+'</span></li>';
}
function gallery(r){
 const photos=evidence(r.data);
 if(!photos.length)return '<p class="proposal-no-photo">Hồ sơ chưa có ảnh điểm kinh doanh.</p>';
 return '<div class="proposal-gallery">'+photos.map((p,i)=>{
  const url=proposalImage(r.id,p);
  return '<figure><a href="'+url+'" target="_blank" rel="noopener" aria-label="Mở ảnh '+(i+1)+' của '+safe(r.data.name)+' ở kích thước đầy đủ"><img src="'+url+'" loading="lazy" alt="Ảnh '+(i+1)+' của '+safe(r.data.name)+'"></a><figcaption>Ảnh '+(i+1)+(p.by?' · '+safe(p.by):'')+(p.at?'<br>'+safe(stamp(p.at)):'')+'</figcaption></figure>';
 }).join('')+'</div>';
}
function proposalFilters(){
 const rows=group('proposal').filter(r=>(proposalRep==='all'||r.data.rep===proposalRep)&&matches([r.data.name,r.data.area,r.data.rep,repName(r.data.rep),r.data.contact].join(' '),proposalQuery));
 return rows.sort((a,b)=>Number(isPending(b))-Number(isPending(a))||String(b.data.created?.at||'').localeCompare(String(a.data.created?.at||''))||a.data.name.localeCompare(b.data.name,'vi'));
}
function proposalPage(){
 if(!liveReady||!canReviewProposals){$('care').innerHTML=noRows(liveReady?'Tài khoản hiện tại chưa có quyền duyệt đề xuất.':stateFailed?'Chưa tải được đề xuất mở điểm.':'Đang tải đề xuất mở điểm…');return}
 $('care').innerHTML='<div class="bar"><div><p class="eyebrow">'+safe(roleNames[workspaceRole])+'</p><h1>Duyệt đề xuất mở điểm</h1><p class="sub">Xem thông tin và ảnh cửa hàng trước khi ghi nhận quyết định.</p></div></div><section class="box" id="proposalQueue"></section>';
 mountProposalQueue();
}
function mountProposalQueue(){
 $('proposalQueue').innerHTML='<div class="tools proposal-tools"><label>Tìm điểm kinh doanh<input type="search" id="proposalSearch" placeholder="Tên điểm, địa chỉ hoặc người liên hệ" value="'+safe(proposalQuery)+'"></label><label>Sale phụ trách<select id="proposalRep">'+selection([['all','Tất cả Sale'],...repOptions()],proposalRep)+'</select></label>'+(adminWorkspace&&isAdmin?action('new-proposal','Thêm đề xuất','',true):'')+'</div><div class="proposal-filters" id="proposalStatuses" aria-label="Lọc theo trạng thái"></div><div id="proposalRows"></div>';
 $('proposalSearch').oninput=e=>{proposalQuery=e.target.value;proposalPageNo=0;renderProposals()};
 $('proposalRep').onchange=e=>{proposalRep=e.target.value;proposalPageNo=0;renderProposals()};
 renderProposals();
}
function renderProposals(){
 const rows=proposalFilters(), visible=rows.filter(r=>proposalStatus==='all'||r.data.status===proposalStatus);
 $('proposalStatuses').innerHTML=[['all','Tất cả'],...statuses.map(s=>[s,s])].map(([k,label])=>'<button type="button" data-proposal-status="'+safe(k)+'" aria-pressed="'+(proposalStatus===k)+'">'+safe(label)+' <span>'+rows.filter(r=>k==='all'||r.data.status===k).length+'</span></button>').join('');
 const pages=Math.max(1,Math.ceil(visible.length/proposalSize));
 proposalPageNo=Math.min(proposalPageNo,pages-1);
 const start=proposalPageNo*proposalSize;
 $('proposalRows').innerHTML=visible.length?'<ul class="proposal-list">'+visible.slice(start,start+proposalSize).map(r=>{
  const d=r.data,photos=evidence(d);
  const thumb=photos.length?'<img loading="lazy" alt="" src="'+proposalImage(r.id,photos[0])+'">':'<span>Chưa có ảnh</span>';
  return '<li><div class="proposal-thumb">'+thumb+'</div><div class="proposal-info">'+proposalBadge(d.status)+'<h3>'+safe(d.name)+'</h3><p>'+safe(d.area)+'</p><p class="proposal-byline">'+safe([d.rep,repName(d.rep)].filter(Boolean).join(' · '))+' · '+photos.length+' ảnh</p></div>'+action('view-proposal',isPending(r)&&canReviewProposals?'Xem và duyệt':'Xem hồ sơ',r.id)+'</li>';
 }).join('')+'</ul>'+(pages>1?'<div class="pager"><span>Trang '+(proposalPageNo+1)+' / '+pages+'</span><div><button data-proposal-page="-1" '+(!start?'disabled':'')+'>Trước</button><button data-proposal-page="1" '+(proposalPageNo+1>=pages?'disabled':'')+'>Sau</button></div></div>':''):'<p class="proposal-empty">'+(group('proposal').length?'Không có đề xuất phù hợp với bộ lọc.':'Chưa có đề xuất mở điểm.')+'</p>';
}
function proposalFileFields(){
 return '<div class="wide proposal-picker"><h3>Ảnh điểm kinh doanh</h3><label for="proposalImages">Chọn ảnh hoặc chụp ảnh cửa hàng</label><input id="proposalImages" type="file" accept="image/*" multiple><p class="hint" id="photoHint"></p><div id="photoDrafts"></div><p id="photoPickStatus" role="status"></p></div>';
}
function clearProposalFiles(){
 const selection=proposalFiles;proposalFiles=null;
 if(selection)selection.items.forEach(item=>URL.revokeObjectURL(item.url));
}
async function prepareProposalPhoto(file){
 const [blob]=await window.IDSProposalPhotos.prepare([file],1);
 return {blob,url:URL.createObjectURL(blob)};
}
function mountProposalFiles(existing){
 clearProposalFiles();
 const state={items:[],limit:photoLimit-existing,busy:false};
 proposalFiles=state;const input=$('proposalImages'),status=$('photoPickStatus'),drafts=$('photoDrafts');
 function paint(){
  input.disabled=state.busy||state.items.length>=state.limit;
  $('photoHint').textContent=existing+' ảnh đã lưu · '+state.items.length+' ảnh mới · tối đa '+photoLimit+' ảnh mỗi đề xuất.';
  drafts.innerHTML=state.items.map((p,i)=>'<div><img alt="Ảnh mới '+(i+1)+'" src="'+p.url+'"><button type="button" data-remove-photo="'+i+'" '+(state.busy?'disabled':'')+' aria-label="Bỏ ảnh mới '+(i+1)+'">Bỏ ảnh</button></div>').join('');
 }
 drafts.onclick=e=>{
  const b=e.target.closest('[data-remove-photo]');if(!b||state.busy)return;
  const [item]=state.items.splice(Number(b.dataset.removePhoto),1);if(item)URL.revokeObjectURL(item.url);status.textContent='';paint();
 };
 input.onchange=async()=>{
  const files=Array.from(input.files);input.value='';status.textContent='';
  if(files.length+state.items.length>state.limit){status.textContent='Có thể thêm tối đa '+(state.limit-state.items.length)+' ảnh nữa. Vui lòng chọn lại.';return}
  state.busy=true;paint();status.textContent='Đang chuẩn bị ảnh…';
  try{
   for(const f of files){
    const item=await prepareProposalPhoto(f);
    if(proposalFiles!==state){URL.revokeObjectURL(item.url);return}state.items.push(item);
   }
   status.textContent='Ảnh đã sẵn sàng để lưu.';
  }catch(err){status.textContent=err.message}
  finally{state.busy=false;if(proposalFiles===state)paint()}
 };paint();
}
function upsertProposal(row){records=records.filter(r=>r.kind!=='proposal'||r.id!==row.id);records.push(row)}
function proposalDecision(r){
 const d=r.data;
 if(!isPending(r)){
  return '<section class="proposal-block"><h3>Kết quả xét duyệt</h3>'+proposalBadge(d.status)+(d.review?.note?'<p>'+safe(d.review.note)+'</p>':'')+'</section>';
 }
 if(!canReviewProposals)return '';
 return '<section class="proposal-block"><h3>Quyết định xét duyệt</h3><label class="proposal-note">Nhận xét xét duyệt<textarea maxlength="3000" id="reviewNote" placeholder="Ghi rõ lý do nếu từ chối"></textarea></label><div class="proposal-actions">'+action('review-reject','Từ chối đề xuất',r.id)+action('review-approve','Duyệt mở điểm',r.id,true)+'</div></section>';
}
function viewProposal(id){
 const r=saved('proposal',id);if(!r||!liveReady)return;
 const d=r.data,canEdit=isAdmin&&adminWorkspace&&isPending(r),dialog=$('editor');
 const audit=[auditLine('Tạo đề xuất',d.created),auditLine('Cập nhật hồ sơ',d.updated),auditLine('Xét duyệt',d.review)].filter(Boolean);
 const actions=(canEdit?action('edit-proposal','Chỉnh sửa thông tin',r.id):'')+(isAdmin&&isPending(r)&&evidence(d).length<photoLimit?action('append-photo','Bổ sung ảnh',r.id):'');
 dialog.innerHTML='<div class="proposal-detail"><div class="form-head"><div>'+proposalBadge(d.status)+'<h2 id="editor-title">'+safe(d.name)+'</h2></div><button type="button" data-close>Đóng</button></div><div class="proposal-content"><dl><dt>Địa chỉ / khu vực</dt><dd>'+safe(d.area)+'</dd><dt>Sale phụ trách</dt><dd>'+safe([d.rep,repName(d.rep)].filter(Boolean).join(' · '))+'</dd><dt>Người / số liên hệ</dt><dd>'+safe(d.contact||'Chưa ghi nhận')+'</dd></dl><section class="proposal-block"><h3>Lý do đề xuất</h3><p>'+safe(d.reason)+'</p></section><section class="proposal-block"><h3>Ảnh điểm kinh doanh ('+evidence(d).length+')</h3>'+gallery(r)+(actions?'<div class="proposal-actions">'+actions+'</div>':'')+'</section>'+proposalDecision(r)+(audit.length?'<section class="proposal-block"><h3>Lịch sử hồ sơ</h3><ul class="proposal-audit">'+audit.join('')+'</ul></section>':'')+'<p id="formError" class="form-error" role="alert"></p></div></div>';
 if(!dialog.open)dialog.showModal();
}
async function submitDecision(id,status){
 const r=saved('proposal',id);if(!r||!canReviewProposals||!isPending(r))return;
 const note=$('reviewNote').value.trim();
 if(status===statuses[2]&&!note){formError('Nhập lý do từ chối để Sale có thể theo dõi.');$('reviewNote').focus();return}
 const panel=$('editor');if(panel.dataset.sending)return;
 if(!window.confirm((status===statuses[1]?'Duyệt mở điểm ':'Từ chối mở điểm ')+r.data.name+'?'))return;
 panel.dataset.sending='yes';const buttons=[...panel.querySelectorAll('button')];buttons.forEach(b=>b.disabled=true);formError('');
 try{
  const result=await api('/api/proposals/'+encodeURIComponent(id)+'/review',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({version:r.version,status,note})});
  upsertProposal(result.row);panel.close();dashboard();route();syncMessage(status+' · '+r.data.name+'.');
 }catch(err){showProposalError(err,id)}
 finally{delete panel.dataset.sending;buttons.forEach(b=>b.disabled=false)}
}
function showProposalError(err,id){
 formError(err.message);
 if(err.status===409&&$('formError'))$('formError').insertAdjacentHTML('beforeend',' '+action('refresh-proposal','Tải lại hồ sơ',id));
}
function appendProposalPhotos(id){
 const r=saved('proposal',id);if(!r||!isAdmin||!isPending(r)||evidence(r.data).length>=photoLimit)return;
 const form=editorShell('Bổ sung ảnh · '+r.data.name,proposalFileFields(),'Lưu ảnh');
 mountProposalFiles(evidence(r.data).length);
 form.onsubmit=async e=>{
  e.preventDefault();const state=proposalFiles;if(!state||state.busy){formError('Chờ ảnh chuẩn bị xong trước khi lưu.');return}
  if(!state.items.length){formError('Chọn ít nhất một ảnh để bổ sung.');return}
  if(form.dataset.sending)return;form.dataset.sending='yes';const submit=$('submitRecord');submit.disabled=true;formError('');
  const body=new FormData();body.set('version',String(r.version));for(const p of state.items)body.append('photo',p.blob,'diem-kinh-doanh.jpg');
  try{
   const result=await api('/api/proposals/'+encodeURIComponent(r.id)+'/photos',{method:'POST',body});
   upsertProposal(result.row);clearProposalFiles();dashboard();route();viewProposal(id);syncMessage('Đã bổ sung ảnh điểm kinh doanh.');
  }catch(err){showProposalError(err,id)}finally{delete form.dataset.sending;submit.disabled=false}
 };
}

function carePage(){
 $('care').innerHTML='<div class="bar"><div><p class="eyebrow">'+safe(roleNames[workspaceRole]||'Báo cáo')+'</p><h1>Chăm sóc khách hàng</h1></div><div class="actions">'+action('new-proposal','Đề xuất mở điểm')+action('new-care','Ghi hoạt động','',true)+'</div></div>'+tabs([['care','Nhật ký'],['legacy','Liên hệ trong hồ sơ CRM']],careTab,'care')+'<section class="box"><div class="tools"><input id="careSearch" aria-label="Tìm tên hoặc mã khách" placeholder="Tìm tên hoặc mã khách" value="'+safe(textFilter)+'"><div class="filters"><label>Sale <select id="careRep">'+selection([['all','Tất cả'],...repOptions()],repFilter)+'</select></label>'+(careTab==='care'?'<label>Hoạt động <select id="careType">'+selection([['all','Tất cả'],...kinds],kindFilter)+'</select></label>':'')+'</div></div><div id="careList"></div></section>';
 $('careSearch').oninput=e=>{textFilter=e.target.value;renderCareList()};$('careRep').onchange=e=>{repFilter=e.target.value;renderCareList()};if($('careType'))$('careType').onchange=e=>{kindFilter=e.target.value;renderCareList()};renderCareList();
}
function renderCareList(){
 let body;
 if(careTab==='legacy'){
  const rows=directory.filter(r=>(r[7]||r[11])&&(repFilter==='all'||r[2]===repFilter)&&matches(r[0]+' '+r[1],textFilter));
  body='<p>'+rows.length+' hồ sơ có liên hệ</p><div class="entries">'+rows.map(legacy).join('')+'</div>';
 }else{
  const rows=careRows().filter(r=>(repFilter==='all'||r.data.rep===repFilter)&&(kindFilter==='all'||r.data.type===kindFilter)&&matches(r.data.code+' '+nameOf(r.data.code),textFilter));
  body=kpis(rows)+'<div class="entries">'+(rows.map(r=>entry(r)).join('')||noRows('Chưa có hoạt động phù hợp.'))+'</div>';
  if(!rows.length && kindFilter==='all'){
   const recent=directory.filter(r=>(r[10]||r[11])&&(repFilter==='all'||r[2]===repFilter)&&matches(r[0]+' '+r[1],textFilter))
     .sort((a,b)=>isoDate(b[6]).localeCompare(isoDate(a[6]))).slice(0,3);
   if(recent.length)body+='<section class="crm-preview"><h2>Phản hồi từ hồ sơ CRM</h2>'+recent.map(legacy).join('')+'<button class="link" data-tab="legacy" data-scope="care">Xem liên hệ trong hồ sơ CRM</button></section>';
  }
 }
 $('careList').innerHTML=liveReady||careTab==='legacy'?body:noRows(emptyState());
}
function adminRecords(){switch(adminTab){case 'customer':return customerRecords();case 'investment':return investments();case 'pco':return pcoRecords();case 'care':return careRows();default:return group(adminTab)}}
function adminPage(){
 if(!liveReady||!isAdmin){$('admin').innerHTML=noRows(liveReady?'Trang này dành cho Sale Admin và Admin Root.':stateFailed?'Chưa tải được dữ liệu quản trị.':'Đang tải dữ liệu quản trị…');return}
 if(['purchases','debts','reasons'].includes(adminTab)){commerceAdmin.mount(adminTab);return}
 if(adminTab==='proposal'){
  $('admin').innerHTML='<div class="bar"><div><p class="eyebrow">'+safe(roleNames[workspaceRole])+'</p><h1>Đề xuất mở điểm</h1><p class="sub">Quản lý hồ sơ mở điểm và bổ sung ảnh cửa hàng.</p></div></div>'+tabs(Object.entries(labels),adminTab,'admin')+'<section class="box" id="proposalQueue"></section>';mountProposalQueue();return;
 }
 const emptyStarter = adminTab==='customer' && customerRecords().length===0
  ? '<div class="aside-note" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 14px"><span>Danh mục khách hàng đang trống. Bạn có thể nhập tệp CSV khách hàng thực tế hoặc nạp nhanh bộ dữ liệu mẫu IDS (khách hàng, hóa đơn dầu & phụ tùng, công nợ, PCO, hợp đồng đầu tư) để kiểm tra quy trình.</span>'+action('bootstrap-sample','Nạp dữ liệu mẫu IDS')+'</div>'
  : '';
 const extraActions = (adminTab==='customer'?action('import','Nhập CSV')+' ':'') +
  (adminTab==='pco'?action('sync-pco','Tổng hợp PCO từ giao dịch')+' ':'');
 $('admin').innerHTML='<div class="bar"><div><p class="eyebrow">'+safe(roleNames[workspaceRole])+'</p><h1>Quản trị dữ liệu</h1></div></div>'+tabs(Object.entries(labels),adminTab,'admin')+'<section class="box">'+emptyStarter+'<div class="tools"><input id="adminSearch" aria-label="Tìm trong danh mục" placeholder="Tìm theo mã, tên hoặc Sale" value="'+safe(adminSearch)+'"><div class="actions">'+extraActions+action('new-'+adminTab,'Thêm '+labels[adminTab].toLowerCase(),'',true)+'</div></div><div id="adminTable"></div></section>';
 $('adminSearch').oninput=e=>{adminSearch=e.target.value;adminPageNo=0;adminList()};adminList();
}
function adminList(){
 const rows=adminRecords().map(r=>{const d=r.data;let a,b,c;
 switch(adminTab){
 case 'customer':a=r.id;b=d.name;c=[d.area,repName(d.rep)].filter(Boolean).join(' · ');break;
 case 'care':a=d.code;b=nameOf(d.code);c=[d.type,stamp(d.at),repName(d.rep)].join(' · ');break;
 case 'proposal':a=d.status;b=d.name;c=d.area+' · '+repName(d.rep);break;
 case 'investment':a=d.code;b=nameOf(d.code);c=vnDate(d.start)+' – '+vnDate(d.end);break;
 case 'pco':a=d.month;b=d.name;c=f(d.actual)+' L · '+f(d.points)+' gara'+(d.parts!=null?' · '+f(d.parts)+' phụ tùng':'');break;
 }return {r,a,b,c}}).filter(x=>matches([x.a,x.b,x.c].join(' '),adminSearch));
 const start=adminPageNo*15;
 $('adminTable').innerHTML='<div class="scroll"><table class="table admin-table"><thead><tr><th>'+({pco:'Kỳ',proposal:'Trạng thái'}[adminTab]||'Mã khách')+'</th><th>'+ (adminTab==='pco'?'DSR / Nhóm':'Tên khách hàng')+'</th><th>Chi tiết</th><th></th></tr></thead><tbody>'+rows.slice(start,start+15).map(({r,a,b,c})=>'<tr><td>'+safe(a)+'</td><td class="wrap">'+safe(b)+'</td><td class="wrap">'+safe(c)+'</td><td>'+action('edit-'+adminTab,'Chỉnh sửa',r.id)+'</td></tr>').join('')+(rows.length?'':'<tr><td colspan="4" class="empty-row">Không có bản ghi phù hợp.</td></tr>')+'</tbody></table></div><div class="pager"><span>'+(rows.length?start+1:0)+'–'+Math.min(start+15,rows.length)+' / '+rows.length+'</span><div><button data-page="-1" '+(!start?'disabled':'')+'>Trước</button><button data-page="1" '+(start+15>=rows.length?'disabled':'')+'>Sau</button></div></div>';
}
function openSyncPco(){
 if(!adminWorkspace||!isAdmin||!liveReady)return;
 const defaultMonth=month||localDay().slice(0,7);
 const form=editorShell('Tổng hợp PCO từ giao dịch mua hàng',
  input('month','Tháng cần tổng hợp',defaultMonth,'month','required')+
  input('groupName','Tên nhóm báo cáo','Đội kinh doanh IDS','text','required maxlength="180"')+
  '<p class="wide hint">Hệ thống tự động cộng Chỉ tiêu (L) và số lượng khách từ danh mục khách hàng, tính Sản lượng đạt (L), số Gara đạt ≥ 18 L và số Phụ tùng (chiếc) từ lịch sử hóa đơn mua hàng trong tháng cho từng mã Sale và dòng Tổng nhóm.</p>',
  'Tổng hợp PCO');
 form.onsubmit=async e=>{
  e.preventDefault();if(form.dataset.sending)return;
  form.dataset.sending='yes';$('submitRecord').disabled=true;formError('');
  try{
   const body={month:form.elements.month.value,groupName:form.elements.groupName.value.trim()};
   const res=await api('/api/commerce/pco/sync',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
   records=records.filter(r=>!(r.kind==='pco'&&r.data.month===res.month));
   records.push(...res.rows);
   month=res.month;dsr='all';
   $('editor').close();dashboard();adminPage();
   syncMessage('Đã tổng hợp PCO kỳ '+res.month+' cho '+res.count+' mã Sale.');
  }catch(err){formError(err.message)}
  finally{delete form.dataset.sending;if($('submitRecord'))$('submitRecord').disabled=false}
 };
}
async function runBootstrapSample(){
 if(!adminWorkspace||!isAdmin||!liveReady)return;
 if(!window.confirm('Nạp bộ dữ liệu mẫu IDS (8 khách hàng, hóa đơn dầu & phụ tùng, công nợ, PCO 3 kỳ, hợp đồng đầu tư và đề xuất mở điểm)?'))return;
 try{
  const res=await api('/api/bootstrap-sample',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
  await loadState();
  syncMessage('Đã nạp dữ liệu mẫu IDS: '+res.customers+' khách hàng, '+res.purchases+' dòng hóa đơn, '+res.debts+' chứng từ công nợ.');
 }catch(err){syncMessage(err.message,true)}
}
function openChangePassword(){
 const form=editorShell('Đổi mật khẩu đăng nhập',
  input('currentPassword','Mật khẩu hiện tại','','password','required minlength="1" maxlength="128" autocomplete="current-password"')+
  input('newPassword','Mật khẩu mới (ít nhất 8 ký tự)','','password','required minlength="8" maxlength="128" autocomplete="new-password"')+
  input('confirmPassword','Nhập lại mật khẩu mới','','password','required minlength="8" maxlength="128" autocomplete="new-password"'),
  'Cập nhật mật khẩu');
 form.onsubmit=async e=>{
  e.preventDefault();if(form.dataset.sending)return;
  const currentPassword=form.elements.currentPassword.value;
  const newPassword=form.elements.newPassword.value;
  const confirmPassword=form.elements.confirmPassword.value;
  if(newPassword!==confirmPassword){formError('Mật khẩu nhập lại chưa khớp.');return}
  form.dataset.sending='yes';$('submitRecord').disabled=true;formError('');
  try{
   const res=await api('/api/auth/password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({currentPassword,newPassword})});
   if(res.token){try{sessionStorage.setItem('ids-crm-auth-token',res.token)}catch{}}
   $('editor').close();syncMessage('Đã cập nhật mật khẩu đăng nhập.');
  }catch(err){formError(err.message)}
  finally{delete form.dataset.sending;if($('submitRecord'))$('submitRecord').disabled=false}
 };
}
function input(key,label,value='',type='text',attrs=''){
 return '<label>'+safe(label)+'<input name="'+key+'" type="'+type+'" value="'+safe(value??'')+'" '+attrs+'></label>';
}
function selectField(key,label,options,value='',attrs=''){
 return '<label>'+safe(label)+'<select name="'+key+'" '+attrs+'>'+selection(options,value)+'</select></label>';
}
function area(key,label,value='',required=false){return '<label class="wide">'+safe(label)+'<textarea name="'+key+'" maxlength="3000" '+(required?'required':'')+'>'+safe(value)+'</textarea></label>'}
function qty(key,label,value,attr=''){
 const step=['contacts','months','elapsed'].includes(key)?'1':'any';
 return input(key,label,value,'number','min="0" max="1000000000000" step="'+step+'" '+attr);
}
function customerPicker(id,fixed){
 return input('code','Mã khách hàng',id,'text','inputmode="numeric" list="customerChoices" required pattern="[0-9]{10}" maxlength="10" '+(fixed?'readonly':''))+'<datalist id="customerChoices">'+customerRecords().map(r=>opt(r.id,r.data.name)).join('')+'</datalist>';
}
function repPicker(rep){
 return input('rep','Mã Sale phụ trách',rep,'text','required maxlength="40" pattern="[A-Za-z0-9_\\-]{1,40}" list="repChoices" autocomplete="off"')+'<datalist id="repChoices">'+repOptions().map(([code,name])=>opt(code,name)).join('')+'</datalist>';
}
function cameraPanel(d){
 return '<div class="wide photo-area" id="cameraArea" '+(d.type==='Ghé thăm'?'':'hidden')+'><h3>Ảnh ghé thăm tại điểm</h3>'+(d.photo?'<p>Ảnh đã gắn với lượt ghé này.</p>':'<p class="hint">Chụp ảnh tại điểm trước khi lưu lượt ghé.</p><video id="video" playsinline autoplay muted hidden></video><img id="still" alt="Ảnh vừa chụp" hidden><div class="tools"><button type="button" id="startCam">Mở camera</button><button type="button" id="snap" hidden>Chụp ảnh</button></div>')+'</div>';
}
function stopCamera(){formSession++;if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}captured=null}
function formError(text){const el=$('formError');if(el)el.textContent=text}
function wireCamera(){
 const start=$('startCam');if(!start)return;
 start.onclick=async()=>{
  stopCamera();const session=formSession;formError('');
  const video=$('video');$('still').hidden=true;start.disabled=true;
  try{
   if(!navigator.mediaDevices?.getUserMedia)throw Error('unavailable');
   const cam=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280}}});
   if(session!==formSession){cam.getTracks().forEach(t=>t.stop());return}
   stream=cam;video.srcObject=cam;video.hidden=false;await video.play();
   $('snap').hidden=false;
  }catch(e){if(session===formSession)formError('Chưa mở được camera. Kiểm tra quyền Camera của trình duyệt rồi thử lại.')}
  finally{start.disabled=false}
 };
 $('snap').onclick=async()=>{
  const v=$('video');if(!v.videoWidth){formError('Camera đang khởi động. Vui lòng chụp lại.');return}
  const session=formSession,canvas=document.createElement('canvas');
  const scale=Math.min(1,1280/v.videoWidth,1280/v.videoHeight);canvas.width=Math.round(v.videoWidth*scale);canvas.height=Math.round(v.videoHeight*scale);
  canvas.getContext('2d').drawImage(v,0,0,canvas.width,canvas.height);
  const photo=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.82));
  if(session!==formSession)return;
  stopCamera();captured=photo;
  if(!photo){formError('Chưa chụp được ảnh. Vui lòng thử lại.');return}
  v.srcObject=null;v.hidden=true;$('still').src=canvas.toDataURL('image/jpeg',0.82);$('still').hidden=false;$('snap').hidden=true;start.textContent='Chụp lại';formError('');
 };
}
const numberKeys=new Set(['contacts','target','actual','liters','garages','points','parts','amount','monthly','months','elapsed']);
function editorShell(title,fields,cta='Lưu'){
 $('editor').innerHTML='<form id="recordForm"><div class="form-head"><h2 id="editor-title">'+safe(title)+'</h2><button type="button" data-close aria-label="Đóng">Đóng</button></div><div class="form-grid">'+fields+'</div><p class="form-error" role="alert" id="formError"></p><div class="form-actions"><button type="button" data-close>Hủy</button><button class="act" id="submitRecord">'+safe(cta)+'</button></div></form>';
 if(!$('editor').open)$('editor').showModal();return $('recordForm');
}
function editRecord(kind,id,create,preset){
 if(!liveReady){syncMessage('Chưa tải được dữ liệu. Hãy tải lại để tiếp tục.',true);return}
 if(!adminWorkspace||!isAdmin)return;
 const list=kind==='customer'?customerRecords():kind==='pco'?pcoRecords():kind==='investment'?investments():group(kind);
 const r=create?null:list.find(x=>x.id===id);if(!create&&!r)return;
 if(kind==='proposal'&&r&&!isPending(r))return;
 const d=r?.data||{},version=r?.version||0;
 const recordId=create?crypto.randomUUID():id;
 const customerId=d.code||preset||'';
 const defaultRep=d.rep||byCode.get(customerId)?.[0][2]||'';
 let fields='',matrix;
 switch(kind){
 case 'customer':fields=input('code','Mã khách hàng',create?'':id,'text','required pattern="[0-9]{10}" maxlength="10" inputmode="numeric" '+(create?'':'readonly'))+input('name','Tên khách hàng',d.name,'text','required maxlength="180"')+repPicker(d.rep)+input('area','Khu vực',d.area)+input('segment','Loại hình kinh doanh',d.segment)+selectField('status','Trạng thái mua',[['','Chưa phân loại'],'Đã mua','Chưa mua'],d.status)+input('lastBuy','Ngày mua gần nhất',d.lastBuy,'date')+input('lastContact','Ngày liên hệ trong hồ sơ',d.lastContact,'date')+qty('contacts','Lượt liên hệ trong hồ sơ',d.contacts??0,'required')+qty('target','Chỉ tiêu (L)',d.target)+qty('actual','Thực đạt (L)',d.actual)+area('feedback','Phản hồi của khách',d.feedback);break;
 case 'care':{
 const when=d.at?new Date(d.at):new Date();
 const time=new Date(when.getTime()+7*3600000).toISOString().slice(0,16);
 fields=customerPicker(customerId,!!r||!!preset)+repPicker(defaultRep)+selectField('type','Hoạt động',kinds,d.type||kinds[0],r?'disabled':'')+input('at','Thời điểm (giờ Việt Nam)',time,'datetime-local','required')+cameraPanel(d)+commerceAdmin.outcomeFields(d,create)+area('summary','Nội dung trao đổi và kết quả',d.summary,true)+input('next','Việc tiếp theo',d.next)+input('due','Hạn theo dõi',d.due,'date')+selectField('done','Tiến độ việc tiếp theo',[['false','Đang theo dõi'],['true','Đã xong']],String(d.done||false));break;
 }
 case 'proposal':fields=input('name','Tên điểm đề xuất',d.name,'text','required')+input('area','Địa chỉ / khu vực',d.area,'text','required')+repPicker(d.rep)+input('contact','Người / số liên hệ',d.contact)+area('reason','Lý do đề xuất và nhu cầu của điểm',d.reason,true)+(create?proposalFileFields():'');break;
 case 'pco':fields=input('month','Tháng báo cáo',d.month||month||localDay().slice(0,7),'month','required')+input('name','Tên dòng báo cáo',d.name,'text','required')+input('groupName','Tên nhóm (nếu có)',d.groupName,'text','maxlength="180"')+selectField('isGroupTotal','Loại dòng',[['false','Nhân viên'],['true','Tổng nhóm']],String(d.isGroupTotal||false))+qty('liters','Chỉ tiêu sản lượng (L)',d.liters)+qty('actual','Sản lượng đạt (L)',d.actual)+qty('garages','Chỉ tiêu gara',d.garages)+qty('points','Gara đạt',d.points)+qty('parts','Phụ tùng (chiếc)',d.parts);break;
 case 'investment':
 matrix=JSON.parse(JSON.stringify(d.matrix||{}));
 fields=customerPicker(customerId,!!r)+input('start','Ngày bắt đầu',d.start,'date','required')+input('end','Ngày kết thúc',d.end,'date','required')+input('asOf','Ngày chốt báo cáo',d.asOf||localDay(),'date','required')+qty('amount','Đầu tư (đồng)',d.amount)+qty('monthly','Cam kết mỗi tháng (L)',d.monthly,'required')+qty('months','Số tháng hợp đồng',d.months,'required')+qty('elapsed','Số tháng đến kỳ',d.elapsed??0,'required')+'<div class="wide"><h3>Sản lượng theo nhóm (L)</h3><div class="tools"><label>Năm <input id="matrixYear" type="number" min="1900" max="2200" value="'+(Object.keys(matrix).sort().at(-1)||localDay().slice(0,4))+'"></label><button type="button" id="openYear">Mở bảng năm</button></div><div id="matrixEdit" class="matrix-edit"></div></div>';break;
 }
 const form=editorShell((create?'Thêm ':'Chỉnh sửa ')+labels[kind].toLowerCase(),fields);
 if(kind==='proposal'&&create)mountProposalFiles(0);
 if(kind==='care'){
  commerceAdmin.bindOutcome(form,d);
  const toggle=()=>{const visit=form.elements.type.value==='Ghé thăm';$('cameraArea').hidden=!visit;form.elements.at.readOnly=visit;if(!visit)stopCamera()};
  toggle();form.elements.type.onchange=toggle;
  form.elements.code.onchange=()=>{const row=byCode.get(form.elements.code.value)?.[0];if(row)form.elements.rep.value=row[2]};
  wireCamera();
 }
 if(kind==='investment'){
  function openYear(){
   const y=$('matrixYear').value;if(!/^\d{4}$/.test(y))return;
   if(!matrix[y])matrix[y]=Array.from({length:3},()=>Array(12).fill(null));
   $('matrixEdit').innerHTML='<table><thead><tr><th>Nhóm</th>'+Array.from({length:12},(_,i)=>'<th>T'+(i+1)+'</th>').join('')+'</tr></thead><tbody>'+matrix[y].map((row,i)=>'<tr><th>'+['CC','TC','K'][i]+'</th>'+row.map((v,j)=>'<td><input aria-label="'+['CC','TC','K'][i]+' T'+(j+1)+'" type="number" min="0" step="any" data-cell="'+i+','+j+'" value="'+(v??'')+'"></td>').join('')+'</tr>').join('')+'</tbody></table>';
   $('matrixEdit').oninput=e=>{if(!e.target.dataset.cell)return;const [i,j]=e.target.dataset.cell.split(',');matrix[y][i][j]=e.target.value===''?null:e.target.valueAsNumber};
  }
  $('openYear').onclick=openYear;openYear();
 }
 let sending=false;
 form.onsubmit=async event=>{
  event.preventDefault();if(sending)return;
  const data=Object.fromEntries(new FormData(form));
  for(const key of Object.keys(data))if(numberKeys.has(key))data[key]=data[key]===''?null:Number(data[key]);
  let key=recordId;
  if(kind==='customer'){key=data.code;delete data.code}
  if(kind==='care'){if(!data.buyStatus)delete data.buyStatus;if(data.buyStatus==='Đã mua')data.reasonId=''}
  if(kind==='investment'){data.matrix=matrix;key=data.code}
  if(kind==='proposal'){
   if(proposalFiles?.busy){formError('Chờ ảnh chuẩn bị xong trước khi lưu.');return}
   data.status=statuses[0];
  }
  if(kind==='pco'){
   data.isGroupTotal=data.isGroupTotal==='true';data.groupName=data.groupName.trim();
   if(data.isGroupTotal&&!data.groupName){formError('Nhập tên nhóm cho dòng tổng nhóm.');return}
  }
  if(kind==='care'){
   data.type=form.elements.type.value;data.done=data.done==='true';
   data.at=data.type==='Ghé thăm'?(d.at||new Date().toISOString()):new Date(data.at+':00+07:00').toISOString();
   if(data.type==='Ghé thăm'&&!d.photo&&!captured){formError('Vui lòng mở camera và chụp ảnh tại điểm trước khi lưu.');return}
   if(data.due&&!data.next.trim()){formError('Nhập việc tiếp theo cho ngày hẹn đã chọn.');return}
  }
  sending=true;$('submitRecord').disabled=true;formError('');
  try{
   const payload={id:key,kind,version,create,data};let options;
   if(kind==='care'&&captured){const fd=new FormData();fd.set('record',JSON.stringify(payload));fd.set('photo',captured,'visit.jpg');options={method:'POST',body:fd}}
   else if(kind==='proposal'&&create&&proposalFiles?.items.length){
    const fd=new FormData();fd.set('record',JSON.stringify(payload));for(const p of proposalFiles.items)fd.append('photo',p.blob,'diem-kinh-doanh.jpg');options={method:'POST',body:fd};
   }else options={method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)};
   const result=await api('/api/save',options);
   records=records.filter(r=>r.kind!==kind||r.id!==key);records.push(result.row);
   if(kind==='pco'){month=data.month;dsr=data.isGroupTotal?'group:'+data.groupName:key}
   if(kind==='care'){careTab='care';kindFilter='all';repFilter='all';textFilter=''}
   if(kind===adminTab){adminSearch=kind==='customer'?key:'';adminPageNo=0}
   if(kind==='proposal'){proposalStatus='all';proposalRep='all';proposalQuery='';proposalPageNo=0;clearProposalFiles()}
   $('editor').close();updateDirectory();dashboard();route();syncMessage('Đã lưu '+labels[kind].toLowerCase()+'.');
  }catch(error){if(kind==='proposal'&&!create)showProposalError(error,key);else formError(error.message)}
  finally{sending=false;if($('submitRecord'))$('submitRecord').disabled=false}
 };
}
async function api(url,opts={}){
 let res;try{res=await fetch(url,{...opts,cache:'no-store'})}catch{throw Error('Chưa kết nối được máy chủ. Kiểm tra mạng rồi thử lại.')}
 if(res.status===401&&!document.documentElement.dataset.demo){location.replace('../login/');throw Error('Phiên đăng nhập đã hết hạn.');}
 let result;try{result=await res.json()}catch{throw Error('Phiên đăng nhập hoặc kết nối đã gián đoạn. Vui lòng tải lại trang.')}
 if(!res.ok){const error=Error(result.error||'Chưa hoàn tất yêu cầu.');error.status=res.status;error.result=result;throw error}return result;
}
function syncMessage(message,retry=false){$('sync').innerHTML=safe(message)+(retry?' '+action('reload','Tải lại dữ liệu'):'')}
async function loadState(){
 try{
  const result=await api('/api/state');
  records=result.rows;isAdmin=result.admin;workspaceRole=result.role;authSource=result.authSource||'';
  canReviewProposals=!!result.canReview;liveReady=true;stateFailed=false;
  if($('startup'))$('startup').hidden=true;
  if(typeof syncWorkspaceNavigation==='function')syncWorkspaceNavigation(result);
  updateDirectory();dashboard();route();syncMessage('');
 }catch(error){
  liveReady=false;stateFailed=true;isAdmin=false;canReviewProposals=false;records=[];
  if($('startup'))$('startup').hidden=true;
  dashboard();route();syncMessage(error.message,true);
 }
}
function parseCsv(text){
 const raw=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');const sep=raw.split('\n')[0].includes(';')?';':',';
 const out=[];let row=[],cell='',quoted=false;
 for(let i=0;i<raw.length;i++){const c=raw[i];if(c==='"'){if(quoted&&raw[i+1]==='"'){cell+='"';i++}else quoted=!quoted}
 else if(c===sep&&!quoted){row.push(cell.trim());cell=''}else if(c==='\n'&&!quoted){row.push(cell.trim());if(row.some(Boolean))out.push(row);row=[];cell=''}else cell+=c}
 if(quoted)throw Error('Tệp CSV có dấu ngoặc kép chưa đóng.');row.push(cell.trim());if(row.some(Boolean))out.push(row);return out;
}
function importCustomers(){
 if(!adminWorkspace||!isAdmin||!liveReady)return;
 const header='ma_khach,ten_khach,ma_sale,khu_vuc,loai_hinh';
 const form=editorShell('Nhập khách hàng từ CSV','<div class="wide"><p>Thêm tối đa 200 khách mới mỗi lần. Dùng mã khách 10 chữ số. Mã Sale gồm tối đa 40 ký tự chữ không dấu, số, dấu gạch ngang hoặc gạch dưới.</p><a download="IDS_khach_hang_mau.csv" href="data:text/csv;charset=utf-8,'+encodeURIComponent('\uFEFF'+header+'\r\n')+'">Tải mẫu CSV</a></div><label class="wide">Tệp CSV (UTF-8)<input required name="csv" type="file" accept=".csv,text/csv"></label><p class="wide hint">Mã Sale hiện có · '+safe(repOptions().map(x=>x[0]).join(', ')||'Chưa có mã')+'</p>','Nhập danh sách');
 form.onsubmit=async e=>{e.preventDefault();$('submitRecord').disabled=true;formError('');
 try{
 const data=parseCsv(await form.elements.csv.files[0].text());
 if(data.shift()?.join(',')!==header)throw Error('Hàng tiêu đề chưa khớp mẫu CSV.');
 if(!data.length||data.length>200)throw Error('Mỗi lần cần từ 1 đến 200 khách.');
 const ids=new Set(customerRecords().map(r=>r.id));
 const rows=data.map((row,i)=>{const [id,name,rep,area,segment]=row;
 if(row.length!==5||!/^\d{10}$/.test(id)||!name||!repPattern.test(rep)||ids.has(id))throw Error('Dòng '+(i+2)+' có mã trùng, thiếu tên hoặc sai mã khách / mã Sale.');ids.add(id);return {id,data:{name,rep,area,segment,status:'',feedback:'',lastBuy:'',lastContact:'',contacts:0,target:null,actual:null}}});
 await api('/api/import',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(rows)});
 records.push(...rows.map(r=>({...r,kind:'customer',version:1})));$('editor').close();updateDirectory();dashboard();adminPage();syncMessage('Đã nhập '+rows.length+' khách hàng.');
 }catch(err){formError(err.message)}finally{if($('submitRecord'))$('submitRecord').disabled=false}};
}
$('editor').addEventListener('close',()=>{stopCamera();if(!$('editor').open)clearProposalFiles()});
$('editor').addEventListener('cancel',e=>{if($('editor').dataset.sending||$('recordForm')?.dataset.sending)e.preventDefault()});
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;
 if(t.hasAttribute('data-close')){if(!$('editor').dataset.sending&&!$('recordForm')?.dataset.sending)$('editor').close();return}
 if(t.hasAttribute('data-export-pco')){exportPcoCsv();return}
 if(t.id==='changePwdBtn'){openChangePassword();return}
 if(t.dataset.proposalStatus){proposalStatus=t.dataset.proposalStatus;proposalPageNo=0;renderProposals();return}
 if(t.dataset.proposalPage){proposalPageNo+=Number(t.dataset.proposalPage);renderProposals();return}
 if(t.dataset.scope==='admin'&&adminWorkspace){navigate('#data/'+t.dataset.tab);return}
 if(t.dataset.scope==='care'){careTab=t.dataset.tab;carePage();return}
 if(t.dataset.page){adminPageNo+=Number(t.dataset.page);adminList();return}
 const a=t.dataset.action;if(!a)return;
 if(a==='open-care'){repFilter=t.dataset.id||'all';textFilter='';careTab='care';kindFilter='all';navigate('#care')}
 else if(a==='open-proposals'){proposalRep=t.dataset.id||'all';proposalQuery='';proposalStatus=statuses[0];proposalPageNo=0;navigate('#proposals')}
 else if(a==='view-proposal')viewProposal(t.dataset.id);
 else if(a==='review-reject'||a==='review-approve')submitDecision(t.dataset.id,a==='review-approve'?statuses[1]:statuses[2]);
 else if(a==='append-photo')appendProposalPhotos(t.dataset.id);
 else if(a==='refresh-proposal'){const id=t.dataset.id;loadState().then(()=>{if(liveReady)viewProposal(id)})}
 else if(a==='reload')loadState();else if(a==='import')importCustomers();
 else if(a==='sync-pco')openSyncPco();
 else if(a==='bootstrap-sample')runBootstrapSample();
 else if(a.startsWith('new-'))editRecord(a.slice(4),'',true,t.dataset.id);else if(a.startsWith('edit-'))editRecord(a.slice(5),t.dataset.id,false);
});

function reportedPurchaseOutcomes(rows) {
 const latest = new Map();
 for (const row of rows) {
  if (row.kind !== 'care' || !row.data.buyStatus) continue;
  const {code, at} = row.data;
  const previous = latest.get(code);
  if (!previous || at > previous.at || (at === previous.at && row.id > previous.id)) {
   latest.set(code, {...row.data, id:row.id});
  }
 }
 return latest;
}

let bodSummaryTicket = 0;
async function loadBodCommerceSummary(rep, host) {
 if (!host) return;
 const ticket = ++bodSummaryTicket;
 try {
  const params = new URLSearchParams();
  if (rep && rep !== 'all') params.set('rep', rep);
  if (month) params.set('month', month);
  const query = params.toString() ? '?' + params.toString() : '';
  const summary = await api('/api/commerce/summary' + query);
  if (!host.isConnected || ticket !== bodSummaryTicket) return;
  const money = value => new Intl.NumberFormat('vi-VN', {style:'currency', currency:'VND'}).format(value);
  const volume = new Intl.NumberFormat('vi-VN', {maximumFractionDigits:6});
  const monthLabel = summary.month ? summary.month.slice(5) + '/' + summary.month.slice(0,4) : 'kỳ hiện tại';
  let body = line('Sản lượng hóa đơn (' + monthLabel + ')', safe(volume.format(summary.monthlyLiters)) + ' L' + (summary.monthlyParts ? ' · ' + safe(f(summary.monthlyParts)) + ' phụ tùng' : '')) +
   line('Khách mua trong kỳ / Đạt ≥ 18 L', safe(f(summary.buyingCustomers)) + ' khách / ' + safe(f(summary.qualifiedGarages18L)) + ' gara') +
   line('Tổng dư nợ phải thu (' + summary.invoiceCount + ' HĐ)', safe(money(summary.totalOutstanding))) +
   line('Nợ quá hạn (' + summary.overdueInvoiceCount + ' HĐ)', '<span class="'+(summary.overdueInvoiceCount?'warn':'')+'">'+safe(money(summary.overdueOutstanding))+'</span>') +
   line('Tuổi nợ · Còn hạn / 1–30 ngày / >30 ngày',
    safe(f(summary.aging.current.count)) + ' / ' + safe(f(summary.aging.overdue1To30.count)) + ' / ' + safe(f(summary.aging.overdueOver30.count)) + ' HĐ');

  if (summary.topOverdue?.length) {
   body += '<details><summary>Khách có công nợ quá hạn cần lưu ý (' + summary.topOverdue.length + ')</summary>' +
    summary.topOverdue.map(item =>
     '<div class="statline">' + codeLink(item.code, item.name + ' · ' + item.code) +
     '<b class="warn">' + safe(money(item.overdueAmount)) + ' · ' + safe(f(item.maxDaysOverdue)) + ' ngày</b></div>'
    ).join('') + '</details>';
  }
  if (summary.topReasons?.length) {
   body += '<details><summary>Lý do chưa mua phổ biến</summary>' +
    summary.topReasons.slice(0, 4).map(r => line(r.label, safe(f(r.count)) + ' khách')).join('') + '</details>';
  }
  body += '<p class="hint" style="margin-top:10px"><a class="back-bod" href="#customer">Tra cứu chi tiết theo mã khách hàng</a></p>';
  host.innerHTML = box('Mua hàng và tuổi nợ phải thu', 'Tổng hợp chứng từ tính đến ' + safe(vnDate(summary.asOf)) + '.', body);
 } catch {
  if (!host.isConnected || ticket !== bodSummaryTicket) return;
  host.innerHTML = box('Mua hàng và công nợ', 'Tra cứu theo mã khách hàng.',
   '<p>Xem ngày mua gần nhất, sản lượng từng tháng theo sản phẩm và dư nợ từng chứng từ.</p><a class="back-bod" href="#customer">Tra cứu khách hàng</a>');
 }
}

async function loadCustomerCommerceReport(code, host) {
 if (!host) return;
 try {
  const report = await api('/api/commerce/customer/' + encodeURIComponent(code));
  if (!host.isConnected) return;
  const volume = new Intl.NumberFormat('vi-VN', {maximumFractionDigits:6});
  const months = report.months;
  const debts = report.debts;
  const money = value => new Intl.NumberFormat('vi-VN', {style:'currency', currency:'VND'}).format(value);
  let purchases = '';
  if (report.lastImportedDate) {
   purchases += line('Ngày mua gần nhất theo chứng từ', safe(vnDate(report.lastImportedDate)));
  } else {
   purchases += '<p class="hint">Chưa có giao dịch mua hàng được nhập cho mã khách này.</p>';
   if (report.legacyPurchaseDate) {
    purchases += line('Ngày mua trong hồ sơ CRM cũ', safe(vnDate(report.legacyPurchaseDate)));
   }
  }
  if (months.length) {
   purchases += '<label class="control">Tháng mua hàng <select data-report-month></select></label><div data-report-products></div>';
  }
  let balances = '<p class="hint">Chưa có chứng từ công nợ cho mã khách này.</p>';
  if (debts.length) {
   balances = line('Tổng dư nợ', safe(money(report.totalOutstanding))) +
    line('Trong đó quá hạn', safe(money(report.overdueOutstanding))) +
    '<div class="scroll"><table class="table"><thead><tr><th>Chứng từ</th><th>Đến hạn</th><th class="n">Còn phải thu</th><th>Tình trạng</th><th>Ghi chú</th></tr></thead><tbody>' +
    debts.map(d => '<tr><td>'+safe(d.invoice)+'</td><td>'+safe(vnDate(d.dueDate))+'</td><td class="n">'+
     safe(money(d.outstanding))+'</td><td>'+safe(d.status)+(d.daysOverdue>0?' · '+safe(f(d.daysOverdue))+' ngày':'')+
     '</td><td class="wrap">'+safe(d.note || '—')+'</td></tr>').join('')+'</tbody></table></div>';
  }
  host.innerHTML = box('Lịch sử mua hàng', 'Sản lượng theo tháng, sản phẩm (lít) và phụ tùng (chiếc).', purchases) +
   box('Công nợ', 'Số ngày quá hạn tính đến '+safe(vnDate(report.asOf))+'.', balances);
  const selector = host.querySelector('[data-report-month]');
  if (!selector) return;
  const byMonth = new Map(months.map(m=>[m.month,m]));
  selector.innerHTML = [...byMonth.keys()].sort().reverse().map(m=>opt(m,m.slice(5)+'/'+m.slice(0,4))).join('');
  function productsForMonth() {
   const current = byMonth.get(selector.value);
   const hasParts = current.products.some(p => (p.parts || 0) > 0);
   host.querySelector('[data-report-products]').innerHTML =
    line('Sản lượng tháng', safe(volume.format(current.liters))+' L' + (current.parts ? ' · ' + safe(f(current.parts)) + ' chiếc phụ tùng' : '')) +
    '<div class="scroll"><table class="table"><thead><tr><th>SKU</th><th>Sản phẩm</th><th class="n">Lít</th>'+(hasParts?'<th class="n">Phụ tùng</th>':'')+'</tr></thead><tbody>' +
    current.products.map(p=>'<tr><td>'+safe(p.sku)+'</td><td class="wrap">'+safe(p.product)+'</td><td class="n">'+
     safe(volume.format(p.liters))+'</td>'+(hasParts?'<td class="n">'+safe(f(p.parts||0))+'</td>':'')+'</tr>').join('')+'</tbody></table></div>';
  }
  selector.onchange = productsForMonth;
  productsForMonth();
 } catch {
  if (!host.isConnected) return;
  host.innerHTML = '<div class="box"><p role="status">Chưa tải được dữ liệu mua hàng và công nợ của khách này.</p><button type="button">Thử lại</button></div>';
  host.querySelector('button').onclick = () => {
   host.textContent = 'Đang tải lại…';
   loadCustomerCommerceReport(code, host);
  };
 }
}

/* Read the specific OOXML fields needed by the CRM without uploading the workbook. */
window.IDSCommerceExcel = (() => {
  const maxFileBytes = 12 * 1024 * 1024;
  const maxPartBytes = 16 * 1024 * 1024;
  const maxReadBytes = 40 * 1024 * 1024;
  const fields = {
    code: ['Mã khách hàng', 'Mã khách', 'Mã KH', 'code'],
    invoice: ['Số hóa đơn', 'Mã hóa đơn', 'Số HĐ', 'Số chứng từ', 'invoice'],
    line: ['Dòng hóa đơn', 'Số dòng hóa đơn', 'STT dòng', 'line'],
    date: ['Ngày mua', 'Ngày hóa đơn', 'Ngày mua hàng', 'date'],
    sku: ['Mã sản phẩm', 'SKU', 'Mã hàng'],
    product: ['Tên sản phẩm', 'Tên hàng', 'Sản phẩm', 'product'],
    liters: ['Số lít', 'Sản lượng lít', 'Thể tích lít', 'liters'],
    parts: ['Phụ tùng (chiếc)', 'Phụ tùng', 'Số chiếc', 'SL phụ tùng', 'parts'],
    dueDate: ['Hạn thanh toán', 'Ngày đến hạn', 'Hạn thanh toán hóa đơn', 'dueDate'],
    outstanding: ['Số tiền còn nợ', 'Số tiền còn nợ (VND)', 'Số tiền còn nợ (đ)', 'Số dư công nợ', 'Dư nợ', 'Còn phải thu', 'outstanding'],
    note: ['Ghi chú', 'Ghi chú công nợ', 'Diễn giải', 'note']
  };
  const optionalKeys = new Set(['note', 'parts']);
  const specifications = {
    purchases: { sheet: 'Mua hàng', keys: ['code', 'invoice', 'line', 'date', 'sku', 'product', 'liters', 'parts'] },
    debts: { sheet: 'Công nợ', keys: ['code', 'invoice', 'dueDate', 'outstanding', 'note'] }
  };
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]/g, '');
  const byTag = (parent, name) => Array.from(parent.getElementsByTagNameNS('*', name));
  const fail = message => { throw new Error(message); };

  function zipParts(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const u16 = p => view.getUint16(p, true);
    const u32 = p => view.getUint32(p, true);
    let end = bytes.length - 22;
    const minEnd = Math.max(0, end - 65535);
    while (end >= minEnd && (u32(end) !== 0x06054b50 || end + 22 + u16(end + 20) !== bytes.length)) end--;
    if (end < minEnd || u16(end + 4) || u16(end + 6) || u16(end + 8) !== u16(end + 10)) fail('Tệp chưa đúng định dạng .xlsx. Hãy lưu lại bằng Excel.');
    const count = u16(end + 10), central = u32(end + 16);
    if (!count || count > 1200 || central + u32(end + 12) !== end) fail('Cấu trúc tệp Excel không được hỗ trợ.');
    const entries = new Map();
    const decoder = new TextDecoder();
    let pos = central, readBudget = 0;
    for (let i = 0; i < count; i++) {
      if (pos + 46 > end || u32(pos) !== 0x02014b50) fail('Danh mục tệp Excel không hợp lệ.');
      const flags = u16(pos + 8), method = u16(pos + 10), packed = u32(pos + 20), size = u32(pos + 24);
      const nameLen = u16(pos + 28), next = pos + 46 + nameLen + u16(pos + 30) + u16(pos + 32), offset = u32(pos + 42);
      if (next > end || offset + 30 > central || u32(offset) !== 0x04034b50) fail('Tệp Excel bị hỏng.');
      const name = decoder.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
      const start = offset + 30 + u16(offset + 26) + u16(offset + 28);
      if (entries.has(name) || start + packed > central) fail('Thành phần bên trong tệp Excel không hợp lệ.');
      entries.set(name, { flags, method, packed, size, start }); pos = next;
    }
    return async name => {
      const entry = entries.get(name);
      if (!entry) fail('Tệp Excel thiếu thành phần dữ liệu cần đọc.');
      const { flags, method, packed, size, start } = entry;
      if (flags & 1) fail('Hãy bỏ mật khẩu bảo vệ tệp Excel trước khi nhập.');
      readBudget += size;
      if (size > maxPartBytes || readBudget > maxReadBytes) fail('Tệp có quá nhiều dữ liệu. Hãy tách thành các tệp nhỏ hơn.');
      const input = bytes.subarray(start, start + packed);
      let content;
      if (method === 0) {
        if (packed !== size) fail('Kích thước thành phần Excel không đúng.');
        content = input;
      } else if (method === 8) {
        let stream;
        try { stream = new DecompressionStream('deflate-raw'); }
        catch { fail('Trình duyệt chưa hỗ trợ đọc .xlsx. Hãy mở CRM bằng Safari, Chrome hoặc Edge phiên bản mới.'); }
        const reader = new Blob([input]).stream().pipeThrough(stream).getReader();
        content = new Uint8Array(size);
        let index = 0;
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (index + value.byteLength > size) { await reader.cancel(); fail('Kích thước dữ liệu Excel không khớp.'); }
            content.set(value, index); index += value.byteLength;
          }
        } finally { reader.releaseLock(); }
        if (index !== size) fail('Dữ liệu Excel bị thiếu.');
      } else fail('Kiểu nén trong tệp Excel không được hỗ trợ.');
      const xml = decoder.decode(content);
      if (/<!DOCTYPE|<!ENTITY/i.test(xml)) fail('Nội dung XML trong tệp Excel không hợp lệ.');
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      if (doc.getElementsByTagName('parsererror').length) fail('Không đọc được nội dung XML của tệp Excel.');
      return doc;
    };
  }

  function relationshipPath(base, target) {
    if (!target || /[\\?#]|^[a-z][a-z\d+.-]*:/i.test(target)) fail('Đường dẫn nội bộ của tệp Excel không hợp lệ.');
    const parts = target.startsWith('/') ? [] : base.split('/').slice(0, -1);
    for (const piece of target.split('/')) {
      if (!piece || piece === '.') continue;
      if (piece === '..') { if (!parts.length) fail('Đường dẫn trang tính không hợp lệ.'); parts.pop(); }
      else parts.push(piece);
    }
    return parts.join('/');
  }
  function relation(doc, ending) {
    return byTag(doc, 'Relationship').find(el => el.getAttribute('Type')?.endsWith('/' + ending) && el.getAttribute('TargetMode') !== 'External');
  }
  function stringValue(el) {
    return byTag(el, 't').filter(t => t.parentNode.localName !== 'rPh').map(t => t.textContent).join('');
  }
  function cellValue(cell, strings) {
    const type = cell.getAttribute('t') || 'n';
    const raw = byTag(cell, 'v')[0]?.textContent ?? '';
    if (type === 'e') return { issue: 'ô đang chứa lỗi Excel' };
    if (byTag(cell, 'f').length && raw === '') return { issue: 'công thức chưa có kết quả đã lưu. Hãy tính lại rồi lưu tệp, hoặc dán giá trị' };
    if (type === 'inlineStr') return { value: stringValue(cell).trim() };
    if (type === 's') {
      if (!/^\d+$/.test(raw) || !Object.hasOwn(strings, raw)) return { issue: 'chuỗi văn bản Excel không hợp lệ' };
      return { value: strings[raw].trim() };
    }
    if (type === 'n' && raw !== '') return { value: raw, numeric: true, style: Number(cell.getAttribute('s') || 0) };
    if (type === 'b') return { issue: 'ô cần giá trị văn bản hoặc số' };
    return { value: raw.trim() };
  }
  function getColumn(reference) {
    const letters = reference?.match(/^([A-Z]{1,3})[1-9]\d*$/i)?.[1];
    if (!letters) return null;
    let n = 0;
    for (const ch of letters.toUpperCase()) n = n * 26 + ch.charCodeAt(0) - 64;
    return n;
  }
  function dateValue(value, epoch1904) {
    if (value.numeric) {
      const serial = Math.floor(Number(value.value));
      if (!Number.isFinite(serial) || serial < (epoch1904 ? 0 : 1) || serial > 2958465 || (!epoch1904 && serial === 60)) fail('ngày Excel không hợp lệ');
      const base = epoch1904 ? Date.UTC(1904, 0, 1) : Date.UTC(1899, 11, 31);
      const days = !epoch1904 && serial > 60 ? serial - 1 : serial;
      const iso = new Date(base + days * 86400000).toISOString().split('T')[0];
      if (iso.length !== 10) fail('ngày Excel nằm ngoài phạm vi sử dụng');
      return iso;
    }
    const raw = value.value;
    const vn = raw.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
    const iso = vn ? [vn[3], vn[2].padStart(2, '0'), vn[1].padStart(2, '0')].join('-') : raw.replace(/T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})?$/, '');
    const d = new Date(iso + 'T00:00:00Z');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || !Number.isFinite(+d) || d.toISOString().slice(0, 10) !== iso) fail('nhập ngày theo dd/mm/yyyy hoặc yyyy-mm-dd');
    return iso;
  }
  function quantity(cell, key) {
    let raw = cell.value;
    if (!cell.numeric) {
      if (/^[1-9]\d{0,2}[.,]\d{3}$/.test(raw)) fail('dấu phân cách có thể là dấu nghìn hoặc thập phân. Hãy nhập lại bằng ô kiểu Số trong Excel');
      if (/^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(raw) && !/^0\./.test(raw)) raw = raw.replaceAll('.', '').replace(',', '.');
      else if (/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(raw) && !/^0,/.test(raw)) raw = raw.replaceAll(',', '');
      else if (/^\d+(?:,\d+)?$/.test(raw)) raw = raw.replace(',', '.');
      else if (!/^\d+\.\d+$/.test(raw)) fail('nhập số dương hoặc số 0, dùng ô kiểu Số trong Excel');
    }
    const number = Number(raw);
    if (!Number.isFinite(number) || number < 0) fail('giá trị số không hợp lệ');
    if (key === 'outstanding') {
      const parts = raw.match(/^\+?(\d+)(?:\.(\d*))?(?:e([+-]?\d+))?$/i);
      if (!parts || !Number.isSafeInteger(number)) fail('nhập số nguyên VND từ 0 đến 9.007.199.254.740.991');
      const digits = parts[1] + (parts[2] || '');
      const integerDigits = Math.max(0, parts[1].length + Number(parts[3] || 0));
      if (/[1-9]/.test(digits.slice(integerDigits))) fail('số tiền VND phải là số nguyên');
    }
    if (key === 'line' && (!Number.isSafeInteger(number) || number < 1 || number > 10000000)) fail('số dòng hóa đơn phải là số nguyên từ 1 đến 10 triệu');
    if (key === 'parts' && (!Number.isSafeInteger(number) || number < 0 || number > 10000000)) fail('số chiếc phụ tùng phải là số nguyên từ 0 đến 10 triệu');
    if (key === 'liters' && (number < 0 || number > 1e9 || Number(number.toFixed(6)) !== number)) fail('số lít phải từ 0 trở lên, tối đa 1 tỷ lít và 6 chữ số thập phân');
    return number;
  }
  function typed(key, cell, formats, epoch1904, hasPartsColumn) {
    if (cell?.issue) fail(cell.issue);
    if (!cell || cell.value === '') {
      if (key === 'note') return '';
      if (key === 'parts') return 0;
      if (key === 'liters' && hasPartsColumn) return 0;
      fail('chưa điền');
    }
    if (key === 'date' || key === 'dueDate') return dateValue(cell, epoch1904);
    if (['liters', 'line', 'outstanding', 'parts'].includes(key)) return quantity(cell, key);
    if (cell.numeric && ['invoice', 'sku', 'code'].includes(key)) {
      const n = Number(cell.value);
      if (!Number.isSafeInteger(n) || n < 0 || String(n).length > 15) fail('hãy định dạng ô là Văn bản và nhập lại mã chính xác');
      const mask = formats[cell.style] || '';
      return String(n).padStart(/^0{2,32}$/.test(mask) ? mask.length : 0, '0');
    }
    return cell.value;
  }
  function worksheetRows(doc, strings) {
    const data = byTag(doc, 'sheetData')[0];
    if (!data) return [];
    let prev = 0;
    return byTag(data, 'row').map(row => {
      const index = Number(row.getAttribute('r')) || prev + 1; prev = index;
      const cells = new Map();
      let col = 0;
      for (const cell of byTag(row, 'c')) {
        col = getColumn(cell.getAttribute('r')) || col + 1;
        const value = cellValue(cell, strings);
        if (value.issue || value.value !== '') cells.set(col, value);
      }
      return { index, cells };
    }).filter(row => row.cells.size);
  }
  function matchHeader(row, keys) {
    const mapping = new Map();
    for (const [col, cell] of row.cells) {
      const text = normalize(cell.value || '');
      const key = keys.find(k => fields[k].some(h => normalize(h) === text));
      if (key) {
        if (mapping.has(key)) return null;
        mapping.set(key, col);
      }
    }
    return keys.every(k => optionalKeys.has(k) || mapping.has(k)) ? mapping : null;
  }
  async function readFile(file, spec) {
    if (!file || !/\.xlsx$/i.test(file.name || '')) fail('Chọn tệp Excel có đuôi .xlsx.');
    if (!file.size || file.size > maxFileBytes) fail('Tệp .xlsx phải có dữ liệu và dung lượng tối đa 12 MB.');
    const parts = zipParts(new Uint8Array(await file.arrayBuffer()));
    const rootRels = await parts('_rels/.rels');
    const bookPath = relationshipPath('', relation(rootRels, 'officeDocument')?.getAttribute('Target'));
    const book = await parts(bookPath);
    const relPath = bookPath.replace(/([^/]+)$/, '_rels/$1.rels');
    const rels = await parts(relPath);
    const shared = relation(rels, 'sharedStrings'), styles = relation(rels, 'styles');
    const strings = shared ? byTag(await parts(relationshipPath(bookPath, shared.getAttribute('Target'))), 'si').map(stringValue) : [];
    const formats = [];
    if (styles) {
      const doc = await parts(relationshipPath(bookPath, styles.getAttribute('Target')));
      const fmts = new Map(byTag(doc, 'numFmt').map(el => [el.getAttribute('numFmtId'), el.getAttribute('formatCode')]));
      const xfs = byTag(doc, 'cellXfs')[0];
      if (xfs) for (const el of byTag(xfs, 'xf')) formats.push(fmts.get(el.getAttribute('numFmtId')) || '');
    }
    const is1904 = ['1', 'true'].includes(byTag(book, 'workbookPr')[0]?.getAttribute('date1904'));
    const available = new Map(byTag(rels, 'Relationship').filter(r => r.getAttribute('Type')?.endsWith('/worksheet') && r.getAttribute('TargetMode') !== 'External').map(r => [r.getAttribute('Id'), r.getAttribute('Target')]));
    const sheets = byTag(book, 'sheet').filter(s => !['hidden', 'veryHidden'].includes(s.getAttribute('state')));
    sheets.sort((a, b) => Number(normalize(b.getAttribute('name')) === normalize(spec.sheet)) - Number(normalize(a.getAttribute('name')) === normalize(spec.sheet)));
    for (const sheet of sheets) {
      const rid = Array.from(sheet.attributes).find(a => a.localName === 'id')?.value;
      if (!available.has(rid)) continue;
      const entries = worksheetRows(await parts(relationshipPath(bookPath, available.get(rid))), strings);
      let mapping, header = -1;
      for (let i = 0; i < Math.min(entries.length, 30); i++) {
        mapping = matchHeader(entries[i], spec.keys);
        if (mapping) { header = i; break; }
      }
      if (header < 0) continue;
      const hasPartsColumn = mapping.has('parts');
      const rows = [], rowNumbers = [], issues = [];
      const data = entries.slice(header + 1);
      if (data.length > 1000) fail('Mỗi lần nhập tối đa 1.000 dòng. Hãy tách tệp trước khi nhập.');
      for (const { index, cells } of data) {
        const record = { rowNumber: index };
        let valid = true;
        for (const key of spec.keys) {
          const col = mapping.get(key);
          try { record[key] = typed(key, col ? cells.get(col) : undefined, formats, is1904, hasPartsColumn); }
          catch (error) { issues.push({ row: index, message: fields[key][0] + ' — ' + error.message }); valid = false; }
        }
        if (valid && spec === specifications.purchases && record.liters <= 0 && (record.parts || 0) <= 0) {
          issues.push({ row: index, message: 'Số lít / Phụ tùng (chiếc) — cần nhập Số lít > 0 hoặc Phụ tùng (chiếc) > 0' });
          valid = false;
        }
        if (valid) { rows.push(record); rowNumbers.push(index); }
      }
      return { rows, rowNumbers, issues, sheet: sheet.getAttribute('name') };
    }
    const requiredCols = spec.keys.filter(k => !optionalKeys.has(k)).map(k => fields[k][0]).join(', ');
    fail('Không tìm thấy dòng tiêu đề phù hợp. Hãy dùng tệp mẫu hoặc đặt đúng tên các cột: ' + requiredCols + '.');
  }
  async function read(file, spec) {
    try { return await readFile(file, spec); }
    catch (error) {
      if (error instanceof RangeError || error instanceof TypeError || error instanceof DOMException) fail('Tệp Excel bị hỏng hoặc không đọc được. Hãy mở và lưu lại dưới dạng .xlsx.');
      throw error;
    }
  }
  return {
    readPurchases: file => read(file, specifications.purchases),
    readDebts: file => read(file, specifications.debts)
  };
})();

const commerceAdmin = (() => {
  const apiBase = '/api/commerce/';
  const money = new Intl.NumberFormat('vi-VN', {maximumFractionDigits: 0});
  const volume = new Intl.NumberFormat('vi-VN', {maximumFractionDigits: 6});
  const descriptions = {
    purchases: 'Tra cứu từng dòng hóa đơn theo khách hàng, tháng mua, sản lượng lít và phụ tùng.',
    debts: 'Theo dõi số tiền còn nợ, hạn thanh toán, tuổi nợ và ghi chú của từng hóa đơn.',
    reasons: 'Quản lý danh sách lý do để Sale chọn khi ghi nhận khách chưa mua.'
  };
  const title = {purchases: 'Lịch sử mua hàng', debts: 'Công nợ khách hàng', reasons: 'Danh mục lý do chưa mua'};

  function request(route, data) {
    return api(apiBase + route, data === undefined ? {} : {
      method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)
    });
  }
  function blockLoading(node) {
    node.setAttribute('aria-busy', 'true');
    node.innerHTML = '<p class="hint">Đang tải dữ liệu…</p>';
  }
  function blockError(node, error, retry) {
    node.removeAttribute('aria-busy');
    node.innerHTML = '<div class="cm-message" role="alert">'+safe(error.message)+' <button type="button">Thử lại</button></div>';
    node.querySelector('button').onclick = retry;
  }
  function table(headers, cells, caption) {
    return '<div class="scroll cm-table" tabindex="0" role="region" aria-label="'+safe(caption)+'"><table class="table"><caption class="cm-caption">'+safe(caption)+'</caption><thead><tr>'+
      headers.map(h=>'<th scope="col">'+safe(h)+'</th>').join('')+'</tr></thead><tbody>'+
      cells.map(row=>'<tr>'+row.map(value=>'<td>'+value+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  }
  function choiceList() {
    return '<datalist id="cmChoices">'+customerRecords().map(r=>opt(r.id,r.data.name)).join('')+'</datalist>';
  }
  function customerCell(code) {
    return '<strong>'+safe(nameOf(code))+'</strong><small>'+safe(code)+'</small>';
  }
  function pageControls(node, page, total, size, move) {
    if (total <= size) return;
    const pages = Math.ceil(total/size);
    node.insertAdjacentHTML('beforeend','<div class="pager"><span>Trang '+page+' / '+pages+'</span><div><button type="button" class="cm-prev">Trước</button><button type="button" class="cm-next">Sau</button></div></div>');
    const prev = node.querySelector('.cm-prev'), next = node.querySelector('.cm-next');
    prev.disabled = page <= 1; next.disabled = page >= pages;
    prev.onclick = () => move(page-1); next.onclick = () => move(page+1);
  }
  function issueList(issues) {
    if (!issues?.length) return '';
    return '<div class="cm-issues" role="alert"><strong>Cần kiểm tra '+issues.length+' mục</strong><ul>'+
      issues.map(x=>'<li>'+(Number(x.row)>0?'Dòng '+safe(x.row)+' · ':'')+safe(x.message)+'</li>').join('')+'</ul></div>';
  }
  function csvDownload(filename, headerRow, rows) {
    const esc = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    const content = '\uFEFF' + [headerRow, ...rows].map(r => r.map(esc).join(',')).join('\r\n');
    const blob = new Blob([content], {type: 'text/csv;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function mount(tab) {
    $('admin').innerHTML = '<div class="bar"><div><p class="eyebrow">'+safe(roleNames[workspaceRole])+'</p><h1>'+title[tab]+'</h1><p class="sub">'+descriptions[tab]+'</p></div></div>'+
      tabs(Object.entries(labels),tab,'admin')+'<section class="box cm-panel" id="cmPanel"></section>';
    const node = $('cmPanel');
    if (tab==='purchases') showPurchases(node);
    if (tab==='debts') showDebts(node);
    if (tab==='reasons') showReasons(node);
  }
  function showPurchases(node) {
    node.innerHTML = '<div class="tools"><h2>Dòng hóa đơn</h2><div class="actions">'+templateLink('purchases')+'<button type="button" class="act" id="cmUpload">Nhập file Excel</button></div></div>'+
      '<form class="cm-controls"><label>Mã khách hàng<input name="code" type="text" list="cmChoices" inputmode="numeric" pattern="[0-9]{10}" maxlength="10" placeholder="Tất cả khách hàng"></label>'+
      '<label>Tháng mua<input type="month" name="month"></label><button type="submit">Lọc</button><button type="button" id="cmReset">Xóa bộ lọc</button>'+choiceList()+'</form>'+
      '<div class="cm-results" aria-live="polite"></div>';
    const form = node.querySelector('form'), output = node.querySelector('.cm-results');
    let page = 1, code = '', filterMonth = '', load = 0;
    async function refresh() {
      const token = ++load, query = new URLSearchParams({page});
      if(code) query.set('code',code);
      if(filterMonth) query.set('month',filterMonth);
      blockLoading(output);
      try {
        const data = await request('purchases?'+query);
        if(!node.isConnected || token!==load)return;
        output.removeAttribute('aria-busy');
        const lines = data.rows.map(r=>[
          safe(vnDate(r.date)),
          customerCell(r.code),
          safe(r.invoice),
          safe(r.line),
          '<strong>'+safe(r.product)+'</strong><small>'+safe(r.sku)+'</small>',
          safe(volume.format(r.liters)),
          safe(r.parts ? money.format(r.parts) : '—')
        ]);
        output.innerHTML = data.total ? '<p class="cm-count">'+safe(data.total)+' dòng hóa đơn phù hợp</p>'+table(['Ngày mua','Khách hàng','Số hóa đơn','Dòng','Sản phẩm / SKU','Số lít','Phụ tùng (chiếc)'],lines,'Lịch sử mua hàng') :
          noRows(code||filterMonth?'Không có giao dịch phù hợp với bộ lọc.':'Chưa có giao dịch mua hàng. Chọn “Nhập file Excel” để thêm lịch sử hóa đơn.');
        pageControls(output,data.page,data.total,data.pageSize,newPage=>{page=newPage;refresh()});
      } catch(error) { if(token===load&&node.isConnected)blockError(output,error,refresh); }
    }
    form.onsubmit = event=>{event.preventDefault();code=form.elements.code.value.trim();filterMonth=form.elements.month.value;page=1;refresh()};
    node.querySelector('#cmReset').onclick = ()=>{form.reset();code='';filterMonth='';page=1;refresh()};
    node.querySelector('#cmUpload').onclick = ()=>openImport('purchases',()=>{page=1;refresh()});
    refresh();
  }
  const imports = {
    purchases: {
      template:'../templates/mua-hang.xlsx', filename:'IDS_Mau_lich_su_mua_hang.xlsx', label:'mua hàng',
      heading:'Nhập lịch sử mua hàng từ Excel',
      hint:'Mỗi dòng là một sản phẩm trên hóa đơn của mã khách đã có trong CRM. Hỗ trợ cả Số lít và cột tùy chọn Phụ tùng (chiếc).',
      headers:['Dòng Excel','Mã khách','Hóa đơn / dòng','Ngày mua','Sản phẩm / SKU','Số lít','Phụ tùng'],
      read:file=>window.IDSCommerceExcel.readPurchases(file),
      cells:(r, rowNumber)=>[safe(rowNumber),safe(r.code),safe(r.invoice)+' / '+safe(r.line),safe(vnDate(r.date)),
        safe(r.product)+'<small>'+safe(r.sku)+'</small>',safe(volume.format(r.liters)),safe(r.parts ? money.format(r.parts) : '0')]
    },
    debts: {
      template:'../templates/cong-no.xlsx', filename:'IDS_Mau_cong_no.xlsx', label:'công nợ',
      heading:'Nhập công nợ từ Excel',
      hint:'Mỗi dòng là số dư hiện tại của một hóa đơn. Số tiền và hạn thanh toán trong file sẽ cập nhật hóa đơn đã có. Để trống ghi chú để giữ nội dung hiện tại. Số dư 0 đồng sẽ tất toán hóa đơn.',
      headers:['Dòng Excel','Xử lý','Mã khách','Số hóa đơn','Còn nợ (đ)','Đến hạn','Ghi chú'],
      read:file=>window.IDSCommerceExcel.readDebts(file),
      cells:(r, rowNumber, detail)=>{
        const prior=detail.previous;
        const actionText={insert:'Thêm mới',update:'Cập nhật',unchanged:'Đã có'};
        return [safe(rowNumber),safe(actionText[detail.action]),safe(r.code),safe(r.invoice),
          compared(r.outstanding,prior?.outstanding,value=>money.format(value)),
          compared(r.dueDate,prior?.dueDate,vnDate),
          compared(r.note||prior?.note||'',prior?.note,value=>value||'Trống')];
      }
    }
  };
  function compared(current, previous, format) {
    const oldValue=previous!==undefined && previous!==current
      ? '<small>Trước đây '+safe(format(previous))+'</small>' : '';
    return safe(format(current))+oldValue;
  }
  function templateLink(kind) {
    const spec=imports[kind];
    const href = typeof window.idsApiUrl === 'function' ? window.idsApiUrl(spec.template) : spec.template;
    return '<a class="cm-template" href="'+safe(href)+'" target="_top" download="'+spec.filename+'">Tải mẫu Excel '+spec.label+'</a>';
  }
  function previewCounts(kind, rows, result) {
    return '<p><b>'+safe(rows)+'</b> dòng trong tệp · <b>'+safe(result.inserted)+'</b> dòng mới'+
      (kind==='debts'?' · <b>'+safe(result.updated)+'</b> cập nhật':'')+
      ' · <b>'+safe(result.unchanged)+'</b> dòng đã có.</p>';
  }
  function openImport(kind, afterSave) {
    const spec=imports[kind];
    const form=editorShell(spec.heading,
      '<div class="wide"><p class="hint">'+spec.hint+' Mỗi file nhập tối đa 1.000 dòng và 12 MB.</p>'+templateLink(kind)+'</div>'+
      '<label class="wide">File Excel (.xlsx)<input type="file" id="cmWorkbook" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" required></label>'+
      '<div id="cmPreview" class="wide cm-preview" aria-live="polite"></div>', 'Xác nhận nhập');
    const chooser=form.querySelector('#cmWorkbook'), preview=form.querySelector('#cmPreview'), submit=form.querySelector('#submitRecord');
    let ready=null, revision=0;
    submit.disabled=true;
    async function checkFile(){
      const file=chooser.files[0], token=++revision;
      ready=null;submit.disabled=true;formError('');preview.textContent='';
      if(!file)return;
      preview.textContent='Đang đọc và đối chiếu tệp…';
      try {
        const parsed=await spec.read(file);
        if(!form.isConnected||token!==revision)return;
        if(parsed.issues.length){preview.innerHTML=issueList(parsed.issues);return}
        if(!parsed.rows.length){preview.textContent='Tệp chưa có dòng dữ liệu.';return}
        const result=await request(kind+'/preview',{rows:parsed.rows});
        if(!form.isConnected||token!==revision)return;
        if(!result.ok){preview.innerHTML=issueList(result.issues)||'<p>Chưa thể nhập tệp này.</p>';return}
        const counts=previewCounts(kind,parsed.rows.length,result), previewSize=8;
        function showPage(page){
          const first=(page-1)*previewSize;
          const cells=parsed.rows.slice(first,first+previewSize).map((r,i)=>spec.cells(r,parsed.rowNumbers[first+i],result.details?.[first+i]));
          preview.innerHTML=counts+table(spec.headers,cells,'Kiểm tra dữ liệu trước khi nhập');
          pageControls(preview,page,parsed.rows.length,previewSize,showPage);
        }
        showPage(1);
        if(!result.inserted&&!result.updated){
          preview.insertAdjacentHTML('beforeend','<p class="hint">Các dòng trong tệp đã có đủ trong hệ thống.</p>');
          return;
        }
        ready=kind==='debts'?{rows:parsed.rows,versions:result.versions}:{rows:parsed.rows};
        submit.disabled=false;
      }catch(error){if(form.isConnected&&token===revision){preview.replaceChildren();formError(error.message)}}
    }
    chooser.onchange=checkFile;
    form.onsubmit=async event=>{
      event.preventDefault();
      if(!ready||form.dataset.sending)return;
      form.dataset.sending='yes';submit.disabled=true;chooser.disabled=true;formError('');
      try{
        const result=await request(kind+'/import',ready);
        if(!result.ok){preview.innerHTML=issueList(result.issues);ready=null;return}
        if(form.isConnected)$('editor').close();
        afterSave();
        syncMessage(kind==='debts'
          ? 'Đã nhập công nợ. Thêm '+result.inserted+' hóa đơn, cập nhật '+result.updated+' hóa đơn. Có '+result.unchanged+' dòng trùng dữ liệu.'
          : 'Đã nhập '+result.inserted+' dòng mua hàng. Đã có trong hệ thống '+result.unchanged+' dòng.');
      }catch(error){
        if(!form.isConnected)return;
        if(error.status===409){
          ready=null;
          preview.innerHTML=issueList(error.result?.issues)||'<p>Dữ liệu vừa thay đổi.</p>';
          preview.insertAdjacentHTML('beforeend','<button type="button" id="cmRecheck">Đối chiếu lại file</button>');
          preview.querySelector('#cmRecheck').onclick=checkFile;
          formError('Hãy đối chiếu lại và kiểm tra các thay đổi trước khi xác nhận.');
        } else formError(error.message);
      }finally{delete form.dataset.sending;chooser.disabled=false;submit.disabled=!ready;}
    };
  }
  function showReasons(node) {
    node.innerHTML='<div class="tools"><h2>Danh mục lý do</h2><button type="button" class="act" id="cmAddReason">Thêm lý do</button></div>'+
      '<div class="cm-results" aria-live="polite"></div>';
    const output=node.querySelector('.cm-results');
    let items=[],suggestions=[],ticket=0;
    async function refresh(){
      const token=++ticket;blockLoading(output);
      try{
        const data=await request('reasons');
        if(token!==ticket||!node.isConnected)return;
        items=data.reasons;suggestions=data.suggestions||[];output.removeAttribute('aria-busy');
        output.innerHTML=items.length?table(['Lý do chưa mua','Trạng thái',''],items.map((r,i)=>[safe(r.label),r.active?'Đang sử dụng':'Ngừng sử dụng',
          '<button type="button" data-reason-index="'+i+'" aria-label="Chỉnh sửa lý do '+safe(r.label)+'">Chỉnh sửa</button>']),'Lý do cho Sale chọn'):noRows('Chưa có lý do chưa mua. Thêm lý do đầu tiên để Sale có thể chọn.');
        if(suggestions.length){
          output.insertAdjacentHTML('beforeend','<section class="cm-suggestions"><h3>Gợi ý từ hồ sơ CRM</h3><p class="hint">Chọn lý do muốn thêm vào danh sách cho Sale.</p><div class="actions">'+
            suggestions.map((label,i)=>'<button type="button" data-add-suggestion="'+i+'" aria-label="Thêm lý do '+safe(label)+'">'+safe(label)+'</button>').join('')+
            '</div><p class="form-error" role="alert" id="cmSuggestionError"></p></section>');
        }
      }catch(error){if(token===ticket&&node.isConnected)blockError(output,error,refresh)}
    }
    function edit(row){
      const form=editorShell(row?'Chỉnh sửa lý do chưa mua':'Thêm lý do chưa mua',
        input('label','Tên lý do',row?.label||'','text','required maxlength="160"')+
        selectField('active','Trạng thái',[['true','Đang sử dụng'],['false','Ngừng sử dụng']],String(row?.active??true))+
        '<p class="wide hint">Sale chỉ chọn được lý do đang sử dụng. Nhật ký đã ghi giữ tên lý do tại thời điểm liên hệ.</p>');
      form.onsubmit=event=>{
        event.preventDefault();
        const label=form.elements.label.value.trim();
        if(!label){formError('Nhập tên lý do chưa mua.');return}
        saveDialog(form,'reasons',{...(row?{id:row.id}:{}),label,active:form.elements.active.value==='true',version:row?.version||0},refresh,'Đã lưu lý do chưa mua.');
      };
    }
    output.onclick=async e=>{
      const editButton=e.target.closest('[data-reason-index]');
      if(editButton){edit(items[Number(editButton.dataset.reasonIndex)]);return}
      const add=e.target.closest('[data-add-suggestion]');
      if(!add||add.disabled)return;
      const label=suggestions[Number(add.dataset.addSuggestion)];
      add.disabled=true;
      try{
        await request('reasons',{label,active:true,version:0});
        if(!node.isConnected)return;
        await refresh();syncMessage('Đã thêm lý do “'+label+'” cho Sale chọn.');
      }catch(error){
        if(!add.isConnected)return;
        add.disabled=false;
        if(error.status===409){await refresh();syncMessage('Danh mục vừa thay đổi. Đã tải lại danh sách lý do.');}
        else output.querySelector('#cmSuggestionError').textContent=error.message;
      }
    };
    node.querySelector('#cmAddReason').onclick=()=>edit(null);refresh();
  }
  function showDebts(node) {
    node.innerHTML='<div class="tools"><h2>Công nợ theo hóa đơn</h2><div class="actions">'+templateLink('debts')+'<button type="button" id="cmExportDebt">Xuất CSV</button><button type="button" id="cmAddDebt">Thêm công nợ</button><button type="button" class="act" id="cmDebtUpload">Nhập công nợ từ Excel</button></div></div>'+
      '<div class="cm-controls"><label>Tìm khách hoặc hóa đơn<input type="search" id="cmDebtQuery" placeholder="Mã khách, tên hoặc số hóa đơn"></label><label>Trạng thái<select id="cmDebtState">'+selection([['','Tất cả'],'Còn hạn','Quá hạn','Đã tất toán'],'')+'</select></label></div>'+
      '<div class="cm-results" aria-live="polite"></div>';
    const output=node.querySelector('.cm-results'), query=node.querySelector('#cmDebtQuery'), status=node.querySelector('#cmDebtState');
    let debts=[],asOf='',page=1,loaded=false,ticket=0;
    function currentFiltered(){
      return debts.filter(d=>(!status.value||status.value===d.status)&&matches([d.code,nameOf(d.code),d.invoice,d.note].join(' '),query.value));
    }
    function render(){
      if(!loaded)return;
      const filtered=currentFiltered();
      const size=15;page=Math.max(1,Math.min(page,Math.ceil(filtered.length/size)));
      const first=(page-1)*size;
      const cells=filtered.slice(first,first+size).map((d,i)=>[customerCell(d.code),safe(d.invoice),safe(money.format(d.outstanding)),safe(vnDate(d.dueDate)),
        '<span class="cm-status '+(d.status==='Quá hạn'?'cm-late':'')+'">'+safe(d.status)+'</span>',
        safe(d.daysOverdue),safe(d.note||'—'),'<button type="button" data-debt-position="'+(first+i)+'">Cập nhật</button>']);
      output.innerHTML='<p class="cm-count">'+filtered.length+' hóa đơn · Tính đến '+safe(vnDate(asOf))+'</p>'+
        (filtered.length?table(['Khách hàng','Số hóa đơn','Còn nợ (đ)','Hạn thanh toán','Trạng thái','Ngày quá hạn','Ghi chú',''],cells,'Danh sách công nợ'):
        noRows(debts.length?'Không có khoản công nợ phù hợp với bộ lọc.':'Chưa có dữ liệu công nợ. Nhập file Excel hoặc thêm công nợ theo từng hóa đơn.'));
      pageControls(output,page,filtered.length,size,newPage=>{page=newPage;render()});
      output.querySelectorAll('[data-debt-position]').forEach(button=>button.onclick=()=>edit(filtered[Number(button.dataset.debtPosition)]));
    }
    async function refresh(){
      const token=++ticket;loaded=false;blockLoading(output);
      try{
        const data=await request('debts');
        if(token!==ticket||!node.isConnected)return;
        debts=data.debts;asOf=data.asOf;loaded=true;output.removeAttribute('aria-busy'); render();
      }catch(error){if(token===ticket&&node.isConnected)blockError(output,error,refresh)}
    }
    function edit(row){
      const form=editorShell(row?'Cập nhật công nợ':'Thêm công nợ theo hóa đơn',customerPicker(row?.code||'',!!row)+
        input('invoice','Số hóa đơn / chứng từ',row?.invoice||'','text','required maxlength="100"'+(row?' readonly':''))+
        input('dueDate','Hạn thanh toán',row?.dueDate||'','date','required')+
        input('outstanding','Số tiền còn nợ (đ)',row?.outstanding??'','number','required min="0" step="1"')+
        area('note','Ghi chú công nợ',row?.note||'')+
        '<p class="wide hint">Nhập số dư còn phải thu. Khi khách đã thanh toán hết, cập nhật số dư về 0 đồng.</p>');
      form.onsubmit=event=>{
        event.preventDefault();
        const fields=Object.fromEntries(new FormData(form));
        const body={code:fields.code.trim(),invoice:fields.invoice.trim(),dueDate:fields.dueDate,outstanding:Number(fields.outstanding),note:fields.note.trim(),version:row?.version||0};
        if(!body.invoice){formError('Nhập số hóa đơn hoặc số chứng từ.');return}
        saveDialog(form,'debts',body,refresh,'Đã cập nhật công nợ.');
      };
    }
    node.querySelector('#cmExportDebt').onclick=()=>{
      const rows=currentFiltered();
      if(!rows.length){syncMessage('Chưa có hóa đơn công nợ để xuất.');return}
      csvDownload(
        'IDS_cong_no_'+(asOf||'hien_tai')+'.csv',
        ['Mã khách hàng','Tên khách hàng','Số hóa đơn','Hạn thanh toán','Số tiền còn nợ (VND)','Trạng thái','Ngày quá hạn','Ghi chú'],
        rows.map(d=>[d.code,nameOf(d.code),d.invoice,d.dueDate,d.outstanding,d.status,d.daysOverdue,d.note||''])
      );
    };
    node.querySelector('#cmAddDebt').onclick=()=>edit(null);
    node.querySelector('#cmDebtUpload').onclick=()=>openImport('debts',()=>{page=1;refresh()});
    query.oninput=status.onchange=()=>{page=1;render()};refresh();
  }
  async function saveDialog(form, path, data, refresh, message){
    if(form.dataset.sending)return;
    const button=form.querySelector('#submitRecord');
    form.dataset.sending='yes';button.disabled=true;formError('');
    try{
      await request(path,data);$('editor').close();refresh();syncMessage(message);
    }catch(error){
      formError(error.message);
      if(error.status===409){
        const reload=document.createElement('button');reload.type='button';reload.textContent='Tải lại danh sách';
        reload.onclick=()=>{$('editor').close();refresh()};
        $('formError').append(' ',reload);
      }
    }finally{delete form.dataset.sending;button.disabled=false}
  }
  function outcomeFields(data, creating) {
    const choices = [['', creating?'Chọn kết quả':'Chưa ghi nhận'], 'Đã mua', 'Chưa mua'];
    return selectField('buyStatus','Kết quả mua hàng trong lần chăm sóc',choices,data.buyStatus||'',creating||data.buyStatus?'required':'')+
      '<div id="cmCareReason" hidden>'+selectField('reasonId','Lý do chưa mua', [['','Chọn lý do']], '', 'disabled')+
      '<p id="cmReasonNotice" role="status" class="hint"></p><button type="button" id="cmRetryReason">Tải lại lý do</button></div>';
  }
  function bindOutcome(form, data) {
    const status=form.elements.buyStatus, reason=form.elements.reasonId;
    const container=form.querySelector('#cmCareReason'), notice=form.querySelector('#cmReasonNotice');
    let ticket=0;
    async function update(){
      const token=++ticket;
      const needsReason=status.value==='Chưa mua';
      container.hidden=!needsReason;reason.disabled=!needsReason;reason.required=needsReason;
      if(!needsReason)return;
      const previous=reason.value||data.reasonId||'';
      reason.replaceChildren(new Option('Chọn lý do chưa mua',''));notice.textContent='Đang tải danh mục lý do…';
      if(data.reasonId)reason.add(new Option(data.reasonLabel||'Lý do đã ghi nhận',data.reasonId));
      if(data.reasonId===previous)reason.value=previous;
      try{
        const {reasons}=await request('reasons');
        if(token!==ticket||!form.isConnected)return;
        const active=reasons.filter(r=>r.active&&r.id!==data.reasonId);
        for(const r of active)reason.add(new Option(r.label,r.id));
        if([...reason.options].some(o=>o.value===previous))reason.value=previous;
        notice.textContent=reason.options.length>1?'':'Danh mục chưa có lý do đang sử dụng. Hãy thêm lý do trong mục Lý do chưa mua.';
      }catch(error){if(token===ticket&&form.isConnected)notice.textContent=error.message}
    }
    status.onchange=update;form.querySelector('#cmRetryReason').onclick=update;update();
  }
  return {mount,outcomeFields,bindOutcome,csvDownload};
})();

function syncWorkspaceNavigation(state){
 const names={root:'Admin Root',saleadmin:'Sale Admin',director:'Giám đốc',supervisor:'Giám sát'};
 const roleName=names[state.role]||'';
 const root=state.role==='root';
 $('sessionRole').textContent=roleName;
 $('sessionEmail').textContent=[state.fullName,state.username,cleanEmail(state.email)].filter(Boolean).join(' · ');
 $('brandName').textContent=adminWorkspace?'Quản trị dữ liệu':roleName;
 $('rootSaleLink').hidden=!root;
 $('accountsLink').hidden=!root;
 $('workLink').hidden=!adminWorkspace||!root;
 $('navAdmin').hidden=adminWorkspace||!root;
 const isDemo=Boolean(document.documentElement.dataset.demo);
 if($('changePwdBtn'))$('changePwdBtn').hidden=isDemo||state.authSource!=='standalone';
 const logoutForm=$('logoutForm');
 if(logoutForm&&!isDemo){
  if(state.authSource==='chatgpt')logoutForm.action='/signout-with-chatgpt?return_to=%2Flogin';
  else{
   logoutForm.action='/api/auth/logout';
   logoutForm.onsubmit=()=>{try{sessionStorage.removeItem('ids-crm-auth-token')}catch{}};
  }
 }
}
$('workNav').hidden=adminWorkspace;
$('brandName').textContent=adminWorkspace?'Quản trị dữ liệu':supervisorWorkspace?'Giám sát':'Điều hành kinh doanh';
if(adminWorkspace){
 $('lookup').remove();
 $('bod').remove();
 $('care').remove();
 $('customer').remove();
}else{
 $('admin').remove();
}
document.querySelector('.skip').addEventListener('click',event=>{
 event.preventDefault();
 $('main').focus();
});
window.addEventListener('hashchange',route);
loadState();

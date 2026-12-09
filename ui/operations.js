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
 if(res.status===401&&!document.documentElement.dataset.demo){location.replace('/login');throw Error('Phiên đăng nhập đã hết hạn.');}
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

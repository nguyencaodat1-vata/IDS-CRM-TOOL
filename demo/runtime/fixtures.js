import catalog from './seed.json' with {type:'json'};

const primary = 'DEMO01';
const secondary = 'DEMO02';
const demoRep = name => name === 'salerep.demo' || name === primary ? primary : secondary;
const codeOf = id => /^DEMO-00[1-4]$/.test(id) ? '990000000' + id.slice(-1) : String(id || '');
const activityTime = day => new Date(day + 'T00:00:00+07:00').toISOString();
const statuses = {pending:'Chờ xem xét', approved:'Đã duyệt', rejected:'Từ chối'};
const firstOf = (day,offset=0) => new Date(Date.UTC(+day.slice(0,4),+day.slice(5,7)-1+offset,1)).toISOString().slice(0,10);
const plusDays = (day,offset) => new Date(Date.parse(day+'T00:00:00Z')+offset*86400000).toISOString().slice(0,10);
const photoToken = '00000000-0000-4000-8000-000000000001';

function buildDefaults(today) {
  const first = firstOf(today), prev = firstOf(today,-1), earlier = firstOf(today,-2);
  const purchases = [
    ['9900000001','MH-M01',1,first,'GTX 15W-40',48], ['9900000001','MH-M01',2,first,'GTX 20W-50',24],
    ['9900000002','MH-M02',1,plusDays(first,-1),'GTX 15W-40',36], ['9900000004','MH-M04',1,today,'GTX 10W-40',60],
    ['9900000001','MH-M11',1,prev,'GTX 15W-40',72], ['9900000001','MH-M21',1,earlier,'GTX 15W-40',96],
    ['9900000004','MH-M14',1,prev,'GTX 10W-40',84], ['9900000004','MH-M24',1,earlier,'GTX 10W-40',48],
    ['9900000007','MH-M07',1,first,'GTX 20W-50',36], ['9900000007','MH-M17',1,prev,'GTX 20W-50',24]
  ].map(([customerId,invoice,line,date,sku,litres])=>({customerId,invoice,line,date,sku,litres}));
  const debts = [
    {customerId:'9900000001',invoice:'MH-M01',due:plusDays(today,10),balance:4200000,note:'Thanh toán theo lịch giao hàng.'},
    {customerId:'9900000002',invoice:'MH-M02',due:plusDays(today,-4),balance:1800000,note:'Hẹn đối chiếu số dư với cửa hàng.'},
    {customerId:'9900000004',invoice:'MH-M04',due:today,balance:0,note:'Đã thu đủ.'},
    {customerId:'9900000007',invoice:'MH-M07',due:plusDays(today,5),balance:2400000,note:''}
  ];
  const reasons = [
    {id:'R-TON',label:'Còn tồn kho',active:true}, {id:'R-CN',label:'Công nợ',active:true},
    {id:'R-CT',label:'Chờ chương trình',active:true}
  ];
  const activities = [
    {id:'A-01',customerId:'9900000001',date:first,outcome:'bought',note:'Đối chiếu hai dòng sản phẩm đã giao.'},
    {id:'A-02',customerId:'9900000002',date:plusDays(today,-2),outcome:'not_bought',reason:'Còn tồn kho',note:'Khách còn hàng trong kho.'},
    {id:'A-03',customerId:'9900000004',date:today,outcome:'bought',note:'Đã nhận đủ đơn hàng.'},
    {id:'A-04',customerId:'9900000003',date:plusDays(today,-1),outcome:'not_bought',reason:'Chờ chương trình',note:'Ghé xưởng kiểm tra kệ dầu. Ảnh minh họa cho lượt ghé mẫu.',type:'Ghé thăm',photo:'visits/sample-visit.jpg',next:'Gửi thông tin chương trình đã duyệt',due:plusDays(today,2)},
    {id:'A-05',customerId:'9900000006',date:plusDays(today,-5),outcome:'not_bought',reason:'Còn tồn kho',type:'Zalo / email',note:'Đã trao đổi số lượng tồn mẫu.',next:'Kiểm tra lại tồn kho',due:plusDays(today,-1)},
    {id:'A-06',customerId:'9900000007',date:first,outcome:'bought',type:'Gọi điện',note:'Xác nhận thời gian nhận đơn mẫu.',next:'Xác nhận giao hàng',due:today,done:true}
  ];
  const proposals = [
    {id:'DX-01',name:'Điểm dịch vụ Mẫu 05',address:'Lô M5, khu dịch vụ mẫu',note:'Khảo sát mặt bằng và khu vực trưng bày. Hình ảnh minh họa cho hồ sơ mẫu.',rep:primary,date:today,status:'pending'},
    {id:'DX-02',name:'Điểm bảo dưỡng vệ tinh Mẫu 02',address:'Tuyến B · khu khảo sát 2',note:'Có khu vực lưu hàng riêng và lịch nhập thử.',rep:secondary,date:plusDays(today,-5),status:'approved',decisionBy:'giamsat.demo',decisionDate:plusDays(today,-2),decisionNote:'Đã kiểm tra thông tin mở điểm.'},
    {id:'DX-03',name:'Quầy dịch vụ Mẫu 03',address:'Tuyến A · khu khảo sát 3',note:'Chưa hoàn tất mặt bằng.',rep:primary,date:plusDays(today,-6),status:'rejected',decisionBy:'giamdoc.demo',decisionDate:plusDays(today,-3),decisionNote:'Bổ sung mặt bằng trước khi đề xuất lại.'}
  ];
  return {purchases,debts,reasons,activities,proposals};
}

function overlay(base,updates,key) {
  const seen=new Map(base.map(item=>[key(item),item]));
  for(const item of updates || []) if(item && typeof item==='object') seen.set(key(item),item);
  return [...seen.values()];
}

function buildInvestment(purchases,code,today) {
  const start=firstOf(today,-2),end=plusDays(firstOf(start,12),-1),matrix={};
  for(let i=0;i<3;i++) {
    const month=firstOf(start,i),year=month.slice(0,4),index=Number(month.slice(5,7))-1;
    matrix[year] ||= Array.from({length:3},()=>Array(12).fill(null));
    // CC, TC and K are the three columns of the contract's product-group matrix.
    const groups=[0,0,0];
    for(const p of purchases.filter(r=>r.code===code && r.date.startsWith(month.slice(0,7)))) {
      const category=p.sku==='GTX 20W-50'?1:(p.sku.startsWith('GTX ')?0:2);
      groups[category]+=p.liters;
    }
    groups.forEach((value,g)=>{matrix[year][g][index]=Number(value.toFixed(6));});
  }
  return {code,start,end,asOf:today,amount:code.endsWith('1')?18000000:12000000,monthly:code.endsWith('1')?120:100,months:12,elapsed:3,matrix};
}

export function buildFixtures(legacyState=null,today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'}).format(new Date())) {
  const base=buildDefaults(today), old=legacyState || {}, rows=[], photos=[];
  const add=(kind,id,data)=>rows.push({kind,id,version:1,data});
  const byCode=new Map(catalog.directory.map(r=>[r[0],r]));
  const customers=new Map((old.customers||[]).map(c=>[codeOf(c.id),c]));
  const sales=new Map(catalog.directory.map(c=>[c[0],customers.has(c[0])?demoRep(customers.get(c[0]).rep):c[2]]));
  const reasons=overlay(base.reasons,old.reasons,r=>r.id);
  const reasonIds=new Map();
  for(const r of reasons) {
    const label=String(r.label || '').trim();
    if(!label || !r.id) continue;
    add('commerce_reason',r.id,{label,key:label.normalize('NFC').toLocaleLowerCase('vi'),active:!!r.active});
    reasonIds.set(label,r.id);
  }
  const purchases=overlay(base.purchases,old.purchases,p=>JSON.stringify([codeOf(p.customerId),p.invoice,Number(p.line)]))
    .filter(p=>byCode.has(codeOf(p.customerId)))
    .map(p=>({code:codeOf(p.customerId),invoice:p.invoice,line:Number(p.line),date:p.date,sku:p.sku,product:p.product||p.sku,liters:Number(p.litres)}));
  for(const p of purchases) add('commerce_purchase',p.code+'/'+JSON.stringify([p.invoice,p.line]),p);
  for(const r of overlay(base.debts,old.debts,d=>JSON.stringify([codeOf(d.customerId),d.invoice]))) {
    const code=codeOf(r.customerId);
    if(byCode.has(code)) add('commerce_debt',code+'/'+r.invoice,{code,invoice:r.invoice,dueDate:r.due,outstanding:r.balance,note:r.note||''});
  }
  const activities=overlay(base.activities,old.activities,r=>r.id);
  for(const item of activities){
    const code=codeOf(item.customerId);
    if(!byCode.has(code)) continue;
    const d={code,rep:sales.get(code),type:item.type||'Gọi điện',at:activityTime(item.date),
      summary:item.note || 'Ghi nhận kết quả mua hàng.',next:item.next||'',due:item.due||'',done:!!item.done,buyStatus:item.outcome==='bought'?'Đã mua':'Chưa mua'};
    if(d.buyStatus==='Chưa mua' && item.reason) {
      // The old demo retained the wording but no stable reference if a reason was later renamed.
      if(reasonIds.has(item.reason)) d.reasonId=reasonIds.get(item.reason);
      d.reasonLabel=item.reason;
    }
    if(item.photo) {
      d.photo=item.photo;
      photos.push({key:item.photo,url:new URL('./sample-visit.svg',import.meta.url).href});
    }
    add('care',item.id,d);
  }
  for(const item of overlay(base.proposals,old.proposals,p=>p.id)) {
    const rep=demoRep(item.rep),status=statuses[item.status]||statuses.pending;
    const created={at:activityTime(item.date),by:rep===primary?'salerep.demo':'Sale mẫu · Tuyến B',role:'sale'};
    const d={name:item.name,area:item.address,rep,reason:item.note||'Đề nghị khảo sát điểm bán.',contact:'',status,created,photos:[]};
    const upload=typeof item.image==='string' && /^data:image\/(jpeg|png|webp);base64,/i.test(item.image) ? item.image : '';
    if(upload || item.id==='DX-01') {
      const key='proposal-photos/'+item.id+'/'+photoToken+'.jpg';
      photos.push(upload?{key,dataUrl:upload}:{key,url:new URL('./sample-workshop.svg',import.meta.url).href});
      d.photos.push({id:photoToken,...created});
    }
    if(status!==statuses.pending) {
      d.review={status,at:activityTime(item.decisionDate||item.date),by:item.decisionBy||'Giám sát mẫu',
        role:item.decisionBy==='giamdoc.demo'?'director':'supervisor',note:item.decisionNote||''};
    }
    add('proposal',item.id,d);
  }
  const month=today.slice(0,7);
  for(const c of catalog.directory) {
    const [code,name,rep,segment,area]=c,override=customers.get(code);
    const salesRows=purchases.filter(r=>r.code===code);
    const calls=activities.filter(r=>codeOf(r.customerId)===code);
    const last=calls.toSorted((a,b)=>b.date.localeCompare(a.date))[0];
    add('customer',code,{name:override?.name||name,rep:sales.get(code)||rep,area:override?.area||area,segment,
      lastBuy:salesRows.map(r=>r.date).sort().at(-1)||'',lastContact:last?.date||'',contacts:calls.length,
      target:c[8],actual:Number(salesRows.filter(r=>r.date.startsWith(month)).reduce((n,r)=>n+r.liters,0).toFixed(6)),
      status:last?(last.outcome==='bought'?'Đã mua':'Chưa mua'):c[10],feedback:last?.reason||c[11]});
  }
  for(let i=2;i>=0;i--){
    const period=firstOf(today,-i).slice(0,7),members=[];
    for(const [rep,name] of Object.entries(catalog.sales)) {
      const monthly=purchases.filter(r=>sales.get(r.code)===rep && r.date.startsWith(period));
      const byBuyer=new Map();
      monthly.forEach(p=>byBuyer.set(p.code,(byBuyer.get(p.code)||0)+p.liters));
      const data={month:period,name,liters:catalog.directory.filter(c=>sales.get(c[0])===rep).reduce((n,c)=>n+c[8],0),
        garages:4,actual:Number(monthly.reduce((n,p)=>n+p.liters,0).toFixed(6)),points:[...byBuyer.values()].filter(q=>q>=18).length,parts:null,groupName:'Nhóm mẫu',isGroupTotal:false};
      add('pco',period+'-'+rep,data);members.push(data);
    }
    const total={month:period,name:'Tổng nhóm mẫu',liters:0,garages:0,actual:0,points:0,parts:null,groupName:'Nhóm mẫu',isGroupTotal:true};
    for(const r of members) for(const k of ['liters','garages','actual','points']) total[k]+=r[k];
    add('pco',period+'-group',total);
  }
  for(const code of ['9900000001','9900000004']) add('investment',code,buildInvestment(purchases,code,today));
  return {rows,photos};
}

const commerceAdmin = (() => {
  const apiBase = '/api/commerce/';
  const money = new Intl.NumberFormat('vi-VN', {maximumFractionDigits: 0});
  const volume = new Intl.NumberFormat('vi-VN', {maximumFractionDigits: 6});
  const descriptions = {
    purchases: 'Tra cứu từng dòng hóa đơn theo khách hàng, tháng mua và sản phẩm.',
    debts: 'Theo dõi số tiền còn nợ, hạn thanh toán và ghi chú của từng hóa đơn.',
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
  function mount(tab) {
    $('admin').innerHTML = '<div class="bar"><div><p class="eyebrow">'+safe(roleNames[workspaceRole])+'</p><h1>'+title[tab]+'</h1><p class="sub">'+descriptions[tab]+'</p></div></div>'+
      tabs(Object.entries(labels),tab,'admin')+'<section class="box cm-panel" id="cmPanel"></section>';
    const node = $('cmPanel');
    if (tab==='purchases') showPurchases(node);
    if (tab==='debts') showDebts(node);
    if (tab==='reasons') showReasons(node);
  }
  function showPurchases(node) {
    node.innerHTML = '<div class="tools"><h2>Dòng hóa đơn</h2><div class="actions"><button type="button" id="cmTemplate">Tải mẫu Excel</button><button type="button" class="act" id="cmUpload">Nhập file Excel</button></div></div>'+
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
        const lines = data.rows.map(r=>[safe(vnDate(r.date)),customerCell(r.code),safe(r.invoice),safe(r.line),'<strong>'+safe(r.product)+'</strong><small>'+safe(r.sku)+'</small>',safe(volume.format(r.liters))]);
        output.innerHTML = data.total ? '<p class="cm-count">'+safe(data.total)+' dòng hóa đơn phù hợp</p>'+table(['Ngày mua','Khách hàng','Số hóa đơn','Dòng','Sản phẩm / SKU','Số lít'],lines,'Lịch sử mua hàng') :
          noRows(code||filterMonth?'Không có giao dịch phù hợp với bộ lọc.':'Chưa có giao dịch mua hàng. Chọn “Nhập file Excel” để thêm lịch sử hóa đơn.');
        pageControls(output,data.page,data.total,data.pageSize,newPage=>{page=newPage;refresh()});
      } catch(error) { if(token===load&&node.isConnected)blockError(output,error,refresh); }
    }
    form.onsubmit = event=>{event.preventDefault();code=form.elements.code.value.trim();filterMonth=form.elements.month.value;page=1;refresh()};
    node.querySelector('#cmReset').onclick = ()=>{form.reset();code='';filterMonth='';page=1;refresh()};
    node.querySelector('#cmTemplate').onclick = ()=>window.IDSCommerceExcel.downloadTemplate('purchases');
    node.querySelector('#cmUpload').onclick = ()=>openImport(()=>{page=1;refresh()});
    refresh();
  }
  function openImport(afterSave) {
    const form = editorShell('Nhập lịch sử mua hàng từ Excel',
      '<div class="wide"><p class="hint">Mỗi dòng là một sản phẩm trên hóa đơn của mã khách đã có trong CRM. Mỗi file nhập tối đa 1.000 dòng và 12 MB.</p><button type="button" id="cmImportTemplate">Tải mẫu Excel</button></div>'+
      '<label class="wide">File Excel (.xlsx)<input type="file" id="cmWorkbook" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" required></label>'+
      '<div id="cmPreview" class="wide cm-preview" aria-live="polite"></div>', 'Xác nhận nhập');
    const chooser = form.querySelector('#cmWorkbook'), preview = form.querySelector('#cmPreview'), submit = form.querySelector('#submitRecord');
    let ready = null, revision = 0;
    submit.disabled = true;
    form.querySelector('#cmImportTemplate').onclick = ()=>window.IDSCommerceExcel.downloadTemplate('purchases');
    chooser.onchange = async ()=>{
      const file=chooser.files[0], token=++revision;
      ready=null;submit.disabled=true;formError('');preview.textContent='';
      if(!file)return;
      preview.textContent='Đang đọc và đối chiếu tệp…';
      try {
        const parsed=await window.IDSCommerceExcel.readPurchases(file);
        if(!form.isConnected||token!==revision)return;
        if(parsed.issues.length){preview.innerHTML=issueList(parsed.issues);return}
        if(!parsed.rows.length){preview.textContent='Tệp chưa có dòng mua hàng.';return}
        const result=await request('purchases/preview',{rows:parsed.rows});
        if(!form.isConnected||token!==revision)return;
        if(!result.ok){preview.innerHTML=issueList(result.issues)||'<p>Chưa thể nhập tệp này.</p>';return}
        const previewSize=8;
        const counts='<p><b>'+safe(parsed.rows.length)+'</b> dòng trong tệp · <b>'+safe(result.inserted)+'</b> dòng mới · <b>'+safe(result.unchanged)+'</b> dòng đã có.</p>';
        function showPage(page){
          const first=(page-1)*previewSize;
          const cells=parsed.rows.slice(first,first+previewSize).map((r,i)=>[safe(parsed.rowNumbers[first+i]),safe(r.code),safe(r.invoice)+' / '+safe(r.line),safe(vnDate(r.date)),safe(r.product)+'<small>'+safe(r.sku)+'</small>',safe(volume.format(r.liters))]);
          preview.innerHTML=counts+table(['Dòng Excel','Mã khách','Hóa đơn / dòng','Ngày mua','Sản phẩm','Số lít'],cells,'Kiểm tra dữ liệu trước khi nhập');
          pageControls(preview,page,parsed.rows.length,previewSize,showPage);
        }
        showPage(1);
        if(!result.inserted){preview.insertAdjacentHTML('beforeend','<p class="hint">Các dòng trong tệp đã có đủ trong hệ thống.</p>');return}
        ready=parsed;submit.disabled=false;
      }catch(error){if(form.isConnected&&token===revision){preview.replaceChildren();formError(error.message)}}
    };
    form.onsubmit=async event=>{
      event.preventDefault();
      if(!ready||form.dataset.sending)return;
      form.dataset.sending='yes';submit.disabled=true;chooser.disabled=true;formError('');
      try{
        const result=await request('purchases/import',{rows:ready.rows});
        if(!result.ok){preview.innerHTML=issueList(result.issues);ready=null;return}
        $('editor').close();afterSave();
        syncMessage('Đã nhập '+result.inserted+' dòng mua hàng. Đã có trong hệ thống '+result.unchanged+' dòng.');
      }catch(error){
        if(error.result?.issues?.length){preview.innerHTML=issueList(error.result.issues);ready=null;}
        formError(error.message);
      }finally{delete form.dataset.sending;chooser.disabled=false;submit.disabled=!ready;}
    };
  }
  function showReasons(node) {
    node.innerHTML='<div class="tools"><h2>Danh mục lý do</h2><button type="button" class="act" id="cmAddReason">Thêm lý do</button></div>'+
      '<div class="cm-results" aria-live="polite"></div>';
    const output=node.querySelector('.cm-results');
    let items=[],ticket=0;
    async function refresh(){
      const token=++ticket;blockLoading(output);
      try{
        const data=await request('reasons');
        if(token!==ticket||!node.isConnected)return;
        items=data.reasons;output.removeAttribute('aria-busy');
        output.innerHTML=items.length?table(['Lý do chưa mua','Trạng thái',''],items.map((r,i)=>[safe(r.label),r.active?'Đang sử dụng':'Ngừng sử dụng',
          '<button type="button" data-reason-index="'+i+'" aria-label="Chỉnh sửa lý do '+safe(r.label)+'">Chỉnh sửa</button>']),'Lý do cho Sale chọn'):noRows('Chưa có lý do chưa mua. Thêm lý do đầu tiên để Sale có thể chọn.');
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
    output.onclick=e=>{const target=e.target.closest('[data-reason-index]');if(target)edit(items[Number(target.dataset.reasonIndex)])};
    node.querySelector('#cmAddReason').onclick=()=>edit(null);refresh();
  }
  function showDebts(node) {
    node.innerHTML='<div class="tools"><h2>Công nợ theo hóa đơn</h2><button type="button" class="act" id="cmAddDebt">Thêm công nợ</button></div>'+
      '<div class="cm-controls"><label>Tìm khách hoặc hóa đơn<input type="search" id="cmDebtQuery" placeholder="Mã khách, tên hoặc số hóa đơn"></label><label>Trạng thái<select id="cmDebtState">'+selection([['','Tất cả'],'Còn hạn','Quá hạn','Đã tất toán'],'')+'</select></label></div>'+
      '<div class="cm-results" aria-live="polite"></div>';
    const output=node.querySelector('.cm-results'), query=node.querySelector('#cmDebtQuery'), status=node.querySelector('#cmDebtState');
    let debts=[],asOf='',page=1,loaded=false,ticket=0;
    function render(){
      if(!loaded)return;
      const filtered=debts.filter(d=>(!status.value||status.value===d.status)&&matches([d.code,nameOf(d.code),d.invoice,d.note].join(' '),query.value));
      const size=15;page=Math.max(1,Math.min(page,Math.ceil(filtered.length/size)));
      const first=(page-1)*size;
      const cells=filtered.slice(first,first+size).map((d,i)=>[customerCell(d.code),safe(d.invoice),safe(money.format(d.outstanding)),safe(vnDate(d.dueDate)),
        '<span class="cm-status '+(d.status==='Quá hạn'?'cm-late':'')+'">'+safe(d.status)+'</span>',
        safe(d.daysOverdue),safe(d.note||'—'),'<button type="button" data-debt-position="'+(first+i)+'">Cập nhật</button>']);
      output.innerHTML='<p class="cm-count">'+filtered.length+' hóa đơn · Tính đến '+safe(vnDate(asOf))+'</p>'+
        (filtered.length?table(['Khách hàng','Số hóa đơn','Còn nợ (đ)','Hạn thanh toán','Trạng thái','Ngày quá hạn','Ghi chú',''],cells,'Danh sách công nợ'):
        noRows(debts.length?'Không có khoản công nợ phù hợp với bộ lọc.':'Chưa có dữ liệu công nợ. Chọn “Thêm công nợ” để ghi nhận số dư của một hóa đơn.'));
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
    node.querySelector('#cmAddDebt').onclick=()=>edit(null);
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
  return {mount,outcomeFields,bindOutcome};
})();

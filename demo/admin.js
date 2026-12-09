import { excelReader } from './excel-reader.js';

const sections = {debts:'Công nợ', purchases:'Mua hàng', reasons:'Lý do chưa mua', photos:'Ảnh mở điểm'};
const actionNames = {insert:'Thêm mới',update:'Cập nhật',same:'Đã có'};
const uniqueId = () => crypto.randomUUID();
const dateText = value => value ? value.split('-').reverse().join('/') : '—';
const keyOf = (row, debts) => JSON.stringify(debts ? [row.customerId,row.invoice] : [row.customerId,row.invoice,String(row.line)]);
const signature = (row, debts) => !row ? '' : JSON.stringify(debts ? [row.balance,row.due,row.note || ''] : [row.sku,row.product || row.sku,row.litres,row.date]);

function table(headings, rows, empty) {
  if (!rows.length) return `<p>${empty}</p>`;
  return `<div class="table-wrap" tabindex="0"><table><thead><tr>${headings.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(cells=>`<tr>${cells.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function prepareImport(state, rows, kind) {
  const debts = kind === 'debts';
  const known = new Set(state.customers.map(row=>row.id));
  const existing = new Map(state[kind].map(row=>[keyOf(row,debts),row]));
  const seen = new Map(), entries = [], issues = [];
  for (const source of rows) {
    const {rowNumber,code:customerId,invoice} = source;
    if (!known.has(customerId)) {
      issues.push({row:rowNumber,message:`Mã khách ${customerId} chưa có trong bản demo.`});
      continue;
    }
    const record = debts
      ? {customerId,invoice,due:source.dueDate,balance:source.outstanding,note:source.note}
      : {customerId,invoice,line:source.line,date:source.date,sku:source.sku,product:source.product,litres:source.liters};
    const key = keyOf(record,debts), previous = existing.get(key);
    if (debts && !record.note) record.note = previous?.note || '';
    const target = signature(record,debts), prior = signature(previous,debts);
    const duplicate = seen.get(key);
    if (duplicate && duplicate.signature !== target) {
      issues.push({row:rowNumber,message:`Trùng chứng từ với dòng ${duplicate.number} nhưng dữ liệu khác nhau.`});
      continue;
    }
    if (!debts && previous && target !== prior) {
      issues.push({row:rowNumber,message:'Dòng hóa đơn đã có trong lịch sử mua hàng với nội dung khác.'});
      continue;
    }
    const action = duplicate || target === prior ? 'same' : previous ? 'update' : 'insert';
    entries.push({rowNumber,record,key,prior,previous,action});
    seen.set(key,{signature:target,number:rowNumber});
  }
  return {entries,issues};
}

function attachImport(container, ctx, kind, afterSave) {
  const {escapeHtml:e,money,litres,getState,updateState} = ctx;
  const debts = kind === 'debts', label = debts?'công nợ':'mua hàng';
  const template = debts?'cong-no':'mua-hang';
  const ids = getState().customers.map(c=>e(c.id)).join(', ');
  container.innerHTML = `<details><summary><strong>Nhập ${label} từ Excel</strong></summary>
    <div class="stack"><p>${debts?'Mỗi dòng ghi số dư còn lại của một hóa đơn. Để trống ghi chú để giữ nội dung cũ.':'Mỗi dòng ghi số lít của một sản phẩm trên hóa đơn. Dùng cột dòng hóa đơn để phân biệt các sản phẩm.'}</p>
    <p>Mã khách trong bản demo: ${ids}.</p>
    <div class="actions"><a class="btn secondary" href="./templates/${template}.xlsx" download="IDS_mau_${template}.xlsx">Tải mẫu Excel ${label}</a></div>
    <label class="field">Tệp Excel (.xlsx)<input type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" data-workbook></label>
    <div data-preview aria-live="polite"></div><div class="actions"><button class="btn" type="button" data-confirm disabled>Xác nhận nhập</button></div></div></details>`;
  const input = container.querySelector('[data-workbook]'), confirm = container.querySelector('[data-confirm]'), view = container.querySelector('[data-preview]');
  let current = null, selection = 0;
  input.addEventListener('change',async()=>{
    const token = ++selection, file = input.files[0];
    current = null;
    confirm.disabled = true;
    view.textContent = '';
    if (!file) return;
    view.textContent = 'Đang kiểm tra tệp…';
    try {
      const parsed = await (debts ? excelReader.readDebts(file) : excelReader.readPurchases(file));
      if (token !== selection || !container.isConnected) return;
      const preview = prepareImport(getState(),parsed.rows,kind);
      const issues = parsed.issues.concat(preview.issues);
      if (issues.length) {
        view.innerHTML = '<p>Kiểm tra lại các dòng sau rồi chọn lại tệp.</p><ul>'+issues.map(i=>`<li>Dòng ${e(i.row)}: ${e(i.message)}</li>`).join('')+'</ul>';
        return;
      }
      if (!preview.entries.length) { view.textContent = 'Tệp mẫu chưa có dòng dữ liệu.'; return; }
      const counts = {insert:0,update:0,same:0};
      preview.entries.forEach(v=>counts[v.action]++);
      view.innerHTML = `<p><strong>${counts.insert}</strong> dòng mới · <strong>${counts.update}</strong> cập nhật · <strong>${counts.same}</strong> đã có</p>`+table(
        ['Dòng','Mã khách','Chứng từ',debts?'Số dư mới':'Sản phẩm · Số lít','Kết quả'],
        preview.entries.map(({rowNumber,record,previous,action})=>[
          e(rowNumber),e(record.customerId),e(record.invoice)+(debts?'':` / ${e(record.line)}`),
          debts ? (previous && previous.balance !== record.balance ? `${e(money(previous.balance))} → ` : '')+e(money(record.balance)) : e(record.sku)+' · '+e(litres(record.litres)),
          actionNames[action]
        ]), '');
      current = {rows:parsed.rows, preview};
      confirm.disabled = !counts.insert && !counts.update;
    } catch (error) { if (token === selection) view.textContent = error.message; }
  });
  confirm.addEventListener('click',()=>{
    if (!current || confirm.disabled) return;
    try {
      updateState(state=>{
        const {entries,issues} = prepareImport(state,current.rows,kind);
        if (issues.length || entries.some((v,i)=>v.action !== 'same' && v.prior !== current.preview.entries[i].prior)) {
          throw new Error('Số liệu đã thay đổi kể từ khi xem trước. Chọn lại tệp để đối chiếu.');
        }
        for (const {action,record,previous} of entries) {
          if (action === 'insert') state[kind].push({...record,id:uniqueId()});
          if (action === 'update') Object.assign(previous,record);
        }
      });
      afterSave('Đã nhập dữ liệu '+label+'.');
    } catch (error) {
      view.textContent = error.message;
      confirm.disabled = true;
      input.value = '';
      current = null;
    }
  });
}

export function render(root,ctx) {
  const {escapeHtml:e,getState,updateState,money,litres,localDay} = ctx;
  let section = 'debts', editing = null;
  function draw(message='') {
    const state = getState();
    root.innerHTML = `<nav class="actions" aria-label="Nghiệp vụ Sale Admin">${Object.entries(sections).map(([key,label])=>`<button class="btn ${key===section?'':'secondary'}" type="button" data-section="${key}" aria-pressed="${key===section}">${label}</button>`).join('')}</nav>
    <p class="notice" aria-live="polite" data-message ${message?'':'hidden'}>${e(message)}</p><section class="card stack" data-panel></section>`;
    root.querySelectorAll('[data-section]').forEach(button=>button.onclick=()=>{section=button.dataset.section; editing=null; draw();});
    const panel = root.querySelector('[data-panel]');
    if (section === 'reasons') reasons(panel,state);
    if (section === 'photos') photos(panel,state);
    if (section === 'purchases' || section === 'debts') ledger(panel,state);
  }
  function warn(message) {
    const box = root.querySelector('[data-message]');
    box.textContent = message;
    box.hidden = false;
  }
  function change(mutator,message) {
    try {
      updateState(mutator);
      editing = null;
      draw(message);
    } catch (error) { warn(error.message); }
  }
  function reasons(panel,state) {
    const current = state.reasons.find(r=>r.id===editing);
    panel.innerHTML = `<h2>Danh mục lý do chưa mua</h2>
    <form class="stack" data-reason-form><label class="field">${current?'Sửa tên lý do':'Lý do mới'}<input required maxlength="120" name="label" value="${e(current?.label || '')}"></label><div class="actions"><button class="btn">${current?'Lưu lý do':'Thêm lý do'}</button>${current?'<button type="button" class="btn secondary" data-cancel>Hủy</button>':''}</div></form>`+
    table(['Lý do','Trạng thái','Thao tác'],state.reasons.map(r=>[e(r.label),r.active?'Đang áp dụng':'Tạm ngừng',
      `<div class="actions"><button type="button" class="btn secondary" data-edit="${e(r.id)}">Sửa</button><button type="button" class="btn secondary" data-toggle="${e(r.id)}">${r.active?'Tạm ngừng':'Áp dụng'}</button></div>`]),'Chưa tạo lý do.');
    panel.querySelector('form').onsubmit=event=>{
      event.preventDefault();
      const label = String(new FormData(event.currentTarget).get('label')).trim();
      if (!label) {warn('Nhập lý do trước khi lưu.');return;}
      change(s=>{
        if (s.reasons.some(r=>r.id!==editing && r.label.toLocaleLowerCase('vi')===label.toLocaleLowerCase('vi'))) throw new Error('Lý do này đã có trong danh mục.');
        if (!current) {s.reasons.push({id:uniqueId(),label,active:true}); return;}
        const target = s.reasons.find(r=>r.id===editing);
        if (!target || target.label!==current.label) throw new Error('Lý do đã thay đổi. Mở lại để chỉnh sửa.');
        target.label = label;
      },'Đã lưu lý do chưa mua.');
    };
    panel.querySelector('[data-cancel]')?.addEventListener('click',()=>{editing=null;draw();});
    panel.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{editing=b.dataset.edit;draw();root.querySelector('[name="label"]').focus();});
    panel.querySelectorAll('[data-toggle]').forEach(b=>b.onclick=()=>change(s=>{
      const target = s.reasons.find(r=>r.id===b.dataset.toggle);
      if (target) target.active = !state.reasons.find(r=>r.id===target.id).active;
    },'Đã cập nhật danh sách Sale được chọn.'));
  }
  function ledger(panel,state) {
    const debts = section === 'debts', today = localDay();
    const names = new Map(state.customers.map(c=>[c.id,c.name]));
    const codeCell = r=>`${e(names.get(r.customerId) || r.customerId)}<br><small>${e(r.customerId)}</small>`;
    const entries = state[section].slice().sort((a,b)=>debts?a.due.localeCompare(b.due):b.date.localeCompare(a.date));
    const selected = entries.find(row=>row.id===editing);
    const overdueDays = due=>Math.max(0,Math.round((Date.parse(today+'T00:00:00Z')-Date.parse(due+'T00:00:00Z')) / 86400000));
    panel.innerHTML = `<h2>${debts?'Công nợ theo hóa đơn':'Lịch sử mua hàng'}</h2><div data-import></div><div data-edit-panel></div>`+
      (debts ? table(['Khách hàng','Hóa đơn','Hạn thanh toán','Số dư','Trạng thái','Ghi chú',''],entries.map(r=>[
        codeCell(r),e(r.invoice),e(dateText(r.due)),e(money(r.balance)),!r.balance?'Đã tất toán':overdueDays(r.due)?`Quá hạn ${overdueDays(r.due)} ngày`:'Còn hạn',e(r.note||'—'),
        `<button type="button" class="btn secondary" data-edit="${e(r.id)}" aria-label="Sửa công nợ ${e(r.invoice)}">Sửa</button>`]),'Chưa có hóa đơn công nợ.')
      : table(['Khách hàng','Ngày mua','Hóa đơn','Sản phẩm','Số lít'],entries.map(r=>[codeCell(r),e(dateText(r.date)),e(r.invoice||'—'),e(r.product||r.sku),e(litres(r.litres))]),'Chưa có lịch sử mua hàng.'));
    attachImport(panel.querySelector('[data-import]'),ctx,section,draw);
    panel.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{editing=b.dataset.edit;draw();root.querySelector('[name="balance"]')?.focus();});
    if (!selected || !debts) return;
    const area = panel.querySelector('[data-edit-panel]');
    area.innerHTML=`<form class="stack"><h3>Cập nhật hóa đơn ${e(selected.invoice)}</h3>
      <label class="field">Số dư còn lại (đồng)<input type="number" name="balance" min="0" step="1" value="${e(selected.balance)}" required></label>
      <label class="field">Hạn thanh toán<input type="date" name="due" value="${e(selected.due)}" required></label>
      <label class="field">Ghi chú thu nợ<input name="note" maxlength="300" value="${e(selected.note||'')}"></label>
      <div class="actions"><button class="btn">Lưu công nợ</button><button class="btn secondary" type="button" data-cancel>Hủy</button></div></form>`;
    area.querySelector('[data-cancel]').onclick=()=>{editing=null;draw();};
    area.querySelector('form').onsubmit=event=>{
      event.preventDefault();
      const form = new FormData(event.currentTarget), balance = Number(form.get('balance')), due = String(form.get('due')), note = String(form.get('note')).trim();
      if (!Number.isSafeInteger(balance) || balance < 0) {warn('Nhập số dư là số nguyên từ 0 đồng.');return;}
      change(s=>{
        const target = s.debts.find(d=>d.id===selected.id);
        if (!target || signature(target,true)!==signature(selected,true)) throw new Error('Hóa đơn đã thay đổi. Mở lại để đối chiếu.');
        Object.assign(target,{balance,due,note});
      },'Đã cập nhật công nợ.');
    };
  }
  function photos(panel,state) {
    const pending = state.proposals.filter(p=>p.status==='pending');
    panel.innerHTML = `<h2>Ảnh đề xuất mở điểm</h2>`+(!pending.length?'<p>Chưa có hồ sơ chờ duyệt để bổ sung ảnh.</p>':
      `<form class="stack"><label class="field">Hồ sơ chờ duyệt<select name="proposal">${pending.map(p=>`<option value="${e(p.id)}">${e(p.name)} · ${e(p.address)}</option>`).join('')}</select></label>
      <label class="field">Ảnh điểm bán mẫu (JPEG, PNG hoặc WebP, tối đa 400 KB)<input type="file" accept="image/jpeg,image/png,image/webp" name="photo" required></label>
      <div class="actions"><button class="btn">Lưu ảnh vào hồ sơ</button></div></form>`);
    const form=panel.querySelector('form');
    if (!form) return;
    form.onsubmit=async event=>{
      event.preventDefault();
      const targetId = form.elements.proposal.value, file = form.elements.photo.files[0];
      if (!file || !['image/jpeg','image/png','image/webp'].includes(file.type) || file.size>400*1024) {warn('Chọn ảnh JPEG, PNG hoặc WebP tối đa 400 KB.');return;}
      const submit=form.querySelector('button');
      submit.disabled=true;
      try {
        const dataUrl=await new Promise((resolve,reject)=>{
          const reader=new FileReader();
          reader.onload=()=>resolve(reader.result);
          reader.onerror=()=>reject(new Error('Không thể đọc ảnh đã chọn.'));
          reader.readAsDataURL(file);
        });
        const image = new Image();
        image.src = dataUrl;
        await image.decode();
        if (!form.isConnected) return;
        change(s=>{
          const p=s.proposals.find(row=>row.id===targetId && row.status==='pending');
          if (!p) throw new Error('Hồ sơ đã duyệt hoặc đã đóng. Vui lòng chọn lại.');
          if (p.image !== pending.find(row=>row.id===targetId).image) throw new Error('Ảnh đã được chỉnh sửa. Hãy mở lại hồ sơ.');
          p.image=dataUrl;
        },'Đã lưu ảnh. Giám sát và Giám đốc có thể xem ảnh khi duyệt hồ sơ.');
      } catch {if (form.isConnected) warn('Không đọc được hình ảnh. Hãy chọn một tệp ảnh hợp lệ.');}
      finally {submit.disabled=false;}
    };
  }
  draw();
}

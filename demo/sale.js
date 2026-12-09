const views = new WeakMap();
const dateFormat = new Intl.DateTimeFormat('vi-VN', {day:'2-digit', month:'2-digit', year:'numeric', timeZone:'UTC'});

function isoDay(value) {
  const day = String(value || '').slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : '';
}

function dateLabel(value) {
  const day = isoDay(value);
  const timestamp = day && Date.parse(day + 'T00:00:00Z');
  return Number.isFinite(timestamp) ? dateFormat.format(timestamp) : '—';
}

function overdueDays(due, today) {
  if (!isoDay(due)) return 0;
  return Math.max(0, (Date.parse(today + 'T00:00:00Z') - Date.parse(due + 'T00:00:00Z')) / 86400000);
}

function table(headings, rows, empty) {
  if (!rows.length) return `<p class="empty">${empty}</p>`;
  return `<div class="table-wrap"><table><thead><tr>${headings.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(cells=>`<tr>${cells.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

const statusText = {pending:'Chờ duyệt', approved:'Đã duyệt', rejected:'Đã từ chối'};

function customerReport(ctx, profile, customer, state) {
  const e = ctx.escapeHtml;
  const purchases = state.purchases.filter(p=>p.customerId === customer.id);
  const debts = state.debts.filter(d=>d.customerId === customer.id);
  const lastBought = purchases.map(p=>isoDay(p.date)).sort().at(-1);
  const bySku = new Map();
  for (const item of purchases) {
    if (isoDay(item.date).slice(0, 7) !== profile.month) continue;
    bySku.set(item.sku, (bySku.get(item.sku) || 0) + Number(item.litres));
  }
  const totalLitres = [...bySku.values()].reduce((sum, item)=>sum + item, 0);
  const outstanding = debts.reduce((sum, debt)=>sum + Number(debt.balance), 0);
  const today = ctx.localDay();
  const debtRows = [...debts].sort((a,b)=>a.due.localeCompare(b.due)).map(d=>{
    const days = overdueDays(d.due, today);
    const status = !Number(d.balance) ? 'Đã tất toán' : !isoDay(d.due) ? 'Chưa có hạn' : days ? `Quá hạn ${days} ngày` : 'Còn hạn';
    return [e(d.invoice), dateLabel(d.due), e(ctx.money(d.balance)), `<span class="badge">${status}</span>`, e(d.note || '—')];
  });
  return `<section class="card stack" aria-labelledby="s-monthly"><h3 id="s-monthly">Lịch sử mua hàng</h3>
    <div class="actions"><label class="field">Tháng báo cáo<input id="s-month" type="month" value="${e(profile.month)}"></label></div>
    <p>Ngày mua gần nhất <strong>${dateLabel(lastBought)}</strong> · Sản lượng tháng <strong>${e(ctx.litres(totalLitres))}</strong></p>
    ${table(['Sản phẩm','Sản lượng'], [...bySku.entries()].sort(([a],[b])=>String(a).localeCompare(String(b),'vi')).map(([sku, q])=>[e(sku), e(ctx.litres(q))]), 'Chưa có giao dịch mua hàng trong tháng đã chọn.')}
    </section><section class="card stack" aria-labelledby="s-debt"><h3 id="s-debt">Công nợ của khách hàng</h3><p>Tổng còn nợ <strong>${e(ctx.money(outstanding))}</strong></p>
    ${table(['Hóa đơn','Hạn thanh toán','Còn nợ','Trạng thái','Ghi chú'],debtRows,'Chưa có hóa đơn công nợ.')}</section>`;
}

function customerWorkspace(ctx, profile, customers, state) {
  const e = ctx.escapeHtml;
  const current = customers.find(c=>c.id === profile.clientId) || customers[0];
  if (!current) return '<section class="card"><h2>Khách hàng phụ trách</h2><p class="empty">Chưa có khách hàng được phân công.</p></section>';
  profile.clientId = current.id;
  const reasons = state.reasons.filter(r=>r.active);
  return `<section class="card stack"><h2>Khách hàng phụ trách</h2>
    <label class="field">Chọn khách hàng<select id="s-client">${customers.map(c=>`<option value="${e(c.id)}" ${c.id === current.id ? 'selected' : ''}>${e(c.id)} · ${e(c.name)}</option>`).join('')}</select></label>
    <p>${e(current.name)}${current.area ? ' · ' + e(current.area) : ''}</p></section>
    <section class="card stack"><h3>Ghi nhận chăm sóc</h3><form id="s-care" class="stack">
    <div class="grid"><label class="field">Ngày liên hệ<input type="date" name="date" required value="${e(ctx.localDay())}" max="${e(ctx.localDay())}"></label>
    <label class="field">Kết quả mua hàng<select name="outcome" required><option value="">Chọn kết quả</option><option value="bought">Đã mua</option><option value="not_bought">Chưa mua</option></select></label></div>
    <div id="s-reason-row" hidden><label class="field">Lý do chưa mua<select name="reason" disabled><option value="">Chọn lý do</option>${reasons.map(r=>`<option value="${e(r.id)}">${e(r.label)}</option>`).join('')}</select></label>${reasons.length ? '' : '<p class="notice">Sale Admin cần thêm lý do trước khi ghi nhận kết quả chưa mua.</p>'}</div>
    <label class="field">Nội dung trao đổi<textarea rows="3" name="note" maxlength="1000" placeholder="Ghi lại phản hồi hoặc lịch hẹn với khách"></textarea></label>
    <div class="actions"><button class="btn" type="submit">Lưu hoạt động</button></div></form></section>
    ${customerReport(ctx, profile, current, state)}`;
}

function journal(ctx, customers, state) {
  const e = ctx.escapeHtml;
  const names = new Map(customers.map(c=>[c.id, c.name]));
  const rows = state.activities.filter(a=>a.rep === ctx.username && names.has(a.customerId)).sort((a,b)=>b.date.localeCompare(a.date)).map(a=>[dateLabel(a.date), e(names.get(a.customerId)), a.outcome === 'bought' ? 'Đã mua' : 'Chưa mua', e(a.reason || '—'), e(a.note || '—')]);
  return `<section class="card stack"><h2>Nhật ký hoạt động</h2>${table(['Ngày liên hệ','Khách hàng','Kết quả','Lý do chưa mua','Nội dung'],rows,'Chưa có hoạt động chăm sóc của bạn.')}</section>`;
}

function proposalWorkspace(ctx,state) {
  const e = ctx.escapeHtml;
  const rows = state.proposals.filter(p=>p.rep === ctx.username).sort((a,b)=>b.date.localeCompare(a.date)).map(p=>[dateLabel(p.date),e(p.name),e(p.address),`<span class="badge">${statusText[p.status] || 'Chờ duyệt'}</span>`,e(p.decisionNote || '—')]);
  return `<section class="card stack"><h2>Đề xuất mở điểm</h2><form id="s-proposal" class="stack">
    <div class="grid"><label class="field">Tên điểm bán<input type="text" name="name" required maxlength="120"></label><label class="field">Địa chỉ<input type="text" name="address" required maxlength="240"></label></div>
    <label class="field">Ghi chú khảo sát<textarea rows="2" name="note" maxlength="1000"></textarea></label>
    <label class="field">Ảnh điểm bán (tùy chọn)<input type="file" name="photo" accept="image/jpeg,image/png"><small>Chọn ảnh mẫu JPG hoặc PNG tối đa 350 KB.</small></label>
    <div class="actions"><button type="submit" class="btn">Gửi đề xuất</button></div></form></section>
    <section class="card stack"><h3>Đề xuất đã gửi</h3>${table(['Ngày gửi','Điểm bán','Địa chỉ','Trạng thái','Ý kiến duyệt'],rows,'Bạn chưa gửi đề xuất nào.')}</section>`;
}

async function readPhoto(file) {
  if (!file || !file.size) return '';
  if (file.size > 350 * 1024 || !['image/png','image/jpeg'].includes(file.type)) throw new Error('Chọn ảnh JPG hoặc PNG tối đa 350 KB.');
  const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const isPng = [137,80,78,71,13,10,26,10].every((n,i)=>bytes[i] === n);
  const isJpeg = bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  if (!(file.type === 'image/png' ? isPng : isJpeg)) throw new Error('Không đọc được định dạng ảnh. Chọn lại ảnh JPG hoặc PNG.');
  return new Promise((resolve,reject)=>{
    const reader = new FileReader();
    reader.onload = ()=>resolve(reader.result);
    reader.onerror = ()=>reject(new Error('Không đọc được ảnh đã chọn.'));
    reader.readAsDataURL(file);
  });
}

function bindForms(root,ctx,profile,draw,flash) {
  const care = root.querySelector('#s-care');
  if (care) {
    const result = care.elements.namedItem('outcome');
    const reason = care.elements.namedItem('reason');
    result.addEventListener('change',()=>{
      const required = result.value === 'not_bought';
      root.querySelector('#s-reason-row').hidden = !required;
      reason.required = required;
      reason.disabled = !required;
      if (!required) reason.value = '';
    });
    care.addEventListener('submit',event=>{
      event.preventDefault();
      if (!care.reportValidity()) return;
      const fields = new FormData(care);
      const date = String(fields.get('date'));
      const outcome = String(fields.get('outcome'));
      if (!isoDay(date) || date > ctx.localDay() || !['bought','not_bought'].includes(outcome)) return flash('Kiểm tra lại ngày liên hệ và kết quả mua hàng.',true);
      try {
        ctx.updateState(state=>{
          const customer = state.customers.find(c=>c.rep === ctx.username && c.id === profile.clientId);
          if (!customer) throw new Error('Khách hàng hiện không thuộc danh sách phụ trách của bạn.');
          const selected = state.reasons.find(r=>r.active && r.id === fields.get('reason'));
          if (outcome === 'not_bought' && !selected) throw new Error('Lý do chưa mua đã thay đổi. Hãy chọn lý do đang áp dụng.');
          state.activities.unshift({id:crypto.randomUUID(),customerId:customer.id,date,outcome,reason:outcome === 'not_bought' ? selected.label : '',note:String(fields.get('note') || '').trim(),rep:ctx.username});
        });
        profile.tab = 'journal';
        draw();
        flash('Đã lưu hoạt động chăm sóc.');
      } catch (error) { flash(error.message,true); }
    });
  }
  const proposal = root.querySelector('#s-proposal');
  if (!proposal) return;
  proposal.addEventListener('submit',async event=>{
    event.preventDefault();
    if (!proposal.reportValidity()) return;
    const submit = proposal.querySelector('[type="submit"]');
    if (submit.disabled) return;
    const fields = new FormData(proposal);
    const name = String(fields.get('name') || '').trim();
    const address = String(fields.get('address') || '').trim();
    if (!name || !address) return flash('Nhập tên và địa chỉ của điểm bán.',true);
    submit.disabled = true;
    try {
      const image = await readPhoto(fields.get('photo'));
      if (!proposal.isConnected) return;
      ctx.updateState(state=>{state.proposals.unshift({id:crypto.randomUUID(),name,address,note:String(fields.get('note') || '').trim(),rep:ctx.username,date:ctx.localDay(),status:'pending',image,decisionBy:'',decisionNote:''});});
      draw();
      flash('Đã gửi đề xuất cho Giám sát và Giám đốc duyệt.');
    } catch (error) { flash(error.message,true); }
    finally {submit.disabled = false;}
  });
}

export function render(root,ctx) {
  if (ctx.role !== 'sale') { root.replaceChildren(); return; }
  let profile = views.get(root);
  if (!profile || profile.username !== ctx.username) {
    profile = {username:ctx.username, tab:'customers', clientId:'', month:ctx.localDay().slice(0,7)};
    views.set(root,profile);
  }
  function flash(message,isError=false) {
    const box = root.querySelector('#s-feedback');
    if (!box) return;
    box.hidden = false;
    box.className = 'notice' + (isError ? ' error' : '');
    box.setAttribute('role',isError ? 'alert' : 'status');
    box.textContent = message;
  }
  function draw() {
    const state = ctx.getState();
    const customers = state.customers.filter(c=>c.rep === ctx.username);
    const tabs = [['customers','Khách hàng'],['journal','Nhật ký hoạt động'],['proposals','Đề xuất mở điểm']];
    root.innerHTML = `<div class="stack"><nav class="actions" aria-label="Nghiệp vụ Sale Rep">${tabs.map(([id,label])=>`<button type="button" class="btn ${id === profile.tab ? '' : 'secondary'}" data-sale-tab="${id}" aria-pressed="${id === profile.tab}">${label}</button>`).join('')}</nav>
      <div id="s-feedback" aria-live="polite" hidden></div>
      ${profile.tab === 'journal' ? journal(ctx,customers,state) : profile.tab === 'proposals' ? proposalWorkspace(ctx,state) : customerWorkspace(ctx,profile,customers,state)}</div>`;
    for (const button of root.querySelectorAll('[data-sale-tab]')) button.addEventListener('click',()=>{profile.tab = button.dataset.saleTab; draw(); root.querySelector('[aria-pressed="true"]').focus();});
    root.querySelector('#s-client')?.addEventListener('change',event=>{profile.clientId = event.target.value; draw(); root.querySelector('#s-client').focus();});
    root.querySelector('#s-month')?.addEventListener('change',event=>{if (event.target.value) {profile.month = event.target.value; draw(); root.querySelector('#s-month').focus();}});
    bindForms(root,ctx,profile,draw,flash);
  }
  draw();
}

const reviewerNames = {
  'giamdoc.demo': 'Giám đốc',
  'giamsat.demo': 'Giám sát'
};

const statusLabels = {
  pending: 'Chờ duyệt',
  approved: 'Đã duyệt',
  rejected: 'Đã từ chối'
};

function displayDate(value) {
  const date = String(value || '').slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date.split('-').reverse().join('/') : '—';
}

function validPhoto(image) {
  if (typeof image !== 'string') return false;
  if (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(image)) return true;
  return /^(?:\.\/)?(?:assets|images)\/[A-Za-z0-9/_-]+\.(?:jpeg|jpg|png|webp|svg)$/i.test(image);
}

function metric(title, value, ctx) {
  const e = ctx.escapeHtml;
  return `<div class="metric"><span>${e(title)}</span><strong>${e(String(value))}</strong></div>`;
}

function table(title, headers, rows, empty, ctx) {
  const e = ctx.escapeHtml;
  const heading = `<h3>${e(title)}</h3>`;
  if (!rows.length) return `<section class="card stack">${heading}<p>${e(empty)}</p></section>`;
  const labels = headers.map(header => `<th scope="col">${e(header)}</th>`).join('');
  const body = rows.map(row => '<tr>' + row.map(cell => `<td>${e(String(cell ?? ''))}</td>`).join('') + '</tr>').join('');
  return `<section class="card stack">${heading}<div class="table-wrap"><table aria-label="${e(title)}"><thead><tr>${labels}</tr></thead><tbody>${body}</tbody></table></div></section>`;
}

function totalBy(records, key, quantity) {
  const values = new Map();
  for (const record of records) {
    const label = key(record);
    values.set(label, (values.get(label) || 0) + quantity(record));
  }
  return [...values].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0]), 'vi'));
}

function directorReport(state, ctx, month) {
  const customers = new Map(state.customers.map(c => [c.id, c.name]));
  const bought = state.purchases.filter(p => p.date?.startsWith(month));
  const overall = bought.reduce((sum, p) => sum + Number(p.litres || 0), 0);
  const products = totalBy(bought, p => p.sku, p => Number(p.litres || 0));
  const buyers = totalBy(bought, p => p.customerId, p => Number(p.litres || 0));
  const balances = state.debts.filter(d => d.balance > 0);
  const overdue = balances.filter(d => d.due && d.due < ctx.localDay());
  const sumBalance = list => list.reduce((sum, d) => sum + Number(d.balance), 0);
  const qty = n => String(ctx.litres(n));
  return `<div class="metrics">
    ${metric('Sản lượng trong tháng', qty(overall), ctx)}
    ${metric('Khách đã mua trong tháng', buyers.length, ctx)}
    ${metric('Tổng dư nợ hiện tại', ctx.money(sumBalance(balances)), ctx)}
    ${metric('Dư nợ đã quá hạn', ctx.money(sumBalance(overdue)), ctx)}
  </div>
  <div class="grid">
  ${table('Sản lượng theo sản phẩm', ['Mã sản phẩm', 'Sản lượng'], products.map(([sku, n]) => [sku, qty(n)]), 'Chưa ghi nhận sản lượng trong tháng đã chọn.', ctx)}
  ${table('Sản lượng theo khách hàng', ['Mã khách', 'Khách hàng', 'Sản lượng'], buyers.map(([id, n]) => [id, customers.get(id) || id, qty(n)]), 'Chưa có khách hàng phát sinh mua hàng trong tháng đã chọn.', ctx)}
  </div>
  ${table('Công nợ đang theo dõi', ['Khách hàng', 'Hóa đơn', 'Hạn thanh toán', 'Số dư', 'Tình trạng'],
    [...balances].sort((a,b) => String(a.due).localeCompare(String(b.due))).map(d => {
      const days = d.due ? Math.round((Date.parse(ctx.localDay() + 'T00:00:00Z') - Date.parse(d.due + 'T00:00:00Z')) / 86400000) : NaN;
      return [customers.get(d.customerId) || d.customerId, d.invoice, displayDate(d.due), ctx.money(d.balance), !Number.isFinite(days) ? 'Chưa có hạn' : days > 0 ? `Quá hạn ${days} ngày` : 'Còn hạn'];
    }), 'Các hóa đơn đã được tất toán.', ctx)}`;
}

function supervisorReport(state, ctx, month) {
  const customers = new Map(state.customers.map(c => [c.id, c.name]));
  const reasons = new Map(state.reasons.map(r => [r.id, r.label]));
  const visits = state.activities.filter(v => v.date?.startsWith(month));
  const bought = visits.filter(r => r.outcome === 'bought').length;
  const notBought = visits.filter(r => r.outcome === 'not_bought');
  const reason = r => reasons.get(r.reason) || r.reason || 'Chưa ghi nhận';
  const byReason = totalBy(notBought, reason, () => 1);
  const byRep = totalBy(visits, r => r.rep, () => 1);
  const recent = [...visits].reverse().sort((a,b) => String(b.date).localeCompare(String(a.date)));
  return `<div class="metrics">
    ${metric('Lượt chăm sóc trong tháng', visits.length, ctx)}
    ${metric('Lượt ghi nhận đã mua', bought, ctx)}
    ${metric('Lượt ghi nhận chưa mua', notBought.length, ctx)}
  </div>
  <div class="grid">
  ${table('Hoạt động theo Sale', ['Sale phụ trách', 'Lượt chăm sóc'], byRep, 'Chưa có lượt chăm sóc trong tháng.', ctx)}
  ${table('Lý do chưa mua', ['Lý do đã ghi nhận', 'Số lượt'], byReason, 'Tháng này chưa ghi nhận lý do chưa mua.', ctx)}
  </div>
  ${table('Nhật ký chăm sóc của đội', ['Ngày', 'Sale', 'Khách hàng', 'Kết quả', 'Lý do', 'Ghi chú'], recent.map(r => [
    displayDate(r.date), r.rep, customers.get(r.customerId) || r.customerId,
    r.outcome === 'bought' ? 'Đã mua' : 'Chưa mua', r.outcome === 'not_bought' ? reason(r) : '—', r.note || '—'
  ]), 'Chưa có hoạt động trong tháng đã chọn.', ctx)}`;
}

function proposalCard(p, ctx) {
  const e = ctx.escapeHtml;
  const pending = p.status === 'pending';
  const badge = e(statusLabels[p.status] || 'Chưa xác định');
  const photo = validPhoto(p.image)
    ? `<figure style="margin:0"><img style="max-width:100%;width:22rem;max-height:16rem;object-fit:contain;border-radius:.5rem" src="${e(p.image)}" alt="Ảnh điểm bán trong hồ sơ ${e(p.name)}" loading="lazy"></figure>`
    : '<p>Chưa có ảnh điểm bán.</p>';
  const decision = pending ? `<form class="stack" novalidate data-proposal="${e(p.id)}">
    <label class="field">Ghi chú xét duyệt
      <textarea name="decisionNote" rows="2" maxlength="500" placeholder="Ghi rõ lý do khi từ chối"></textarea>
    </label>
    <div class="actions"><button class="btn" type="submit" name="decision" value="approved">Duyệt đề xuất</button>
    <button class="btn secondary" type="submit" name="decision" value="rejected">Từ chối</button></div>
  </form>` : `<p>${p.decisionBy ? 'Người xét duyệt: <strong>' + e(reviewerNames[p.decisionBy] || p.decisionBy) + '</strong>' : 'Đã xử lý'}${p.decisionDate ? ' · '+e(displayDate(p.decisionDate)) : ''}</p>${p.decisionNote ? '<p><strong>Ghi chú xét duyệt</strong> · '+e(p.decisionNote)+'</p>' : ''}`;
  return `<article class="card stack">
    <div><span class="badge">${badge}</span><h3>${e(p.name)}</h3></div>
    <p>${e(p.address || 'Chưa có địa chỉ')}</p>
    <p>Sale phụ trách · ${e(p.rep || '—')}<br>Ngày đề xuất · ${e(displayDate(p.date))}</p>
    ${p.note ? '<p><strong>Ghi nhận của Sale</strong> · '+e(p.note)+'</p>' : ''}
    ${photo}${decision}
  </article>`;
}

export function render(root, ctx) {
  if (!['director','supervisor'].includes(ctx.role)) return;
  const e = ctx.escapeHtml;
  let month = ctx.localDay().slice(0,7);
  let section = 'report';
  let filter = 'pending';
  let notice = '';

  function draw() {
    const state = ctx.getState();
    const director = ctx.role === 'director';
    const pendingCount = state.proposals.filter(p => p.status === 'pending').length;
    const proposals = [...state.proposals].reverse().filter(p => filter === 'all' || p.status === filter)
      .sort((a,b) => String(b.date).localeCompare(String(a.date)));
    const reportName = director ? 'Báo cáo kinh doanh' : 'Hoạt động đội Sale';
    const report = section === 'report';
    root.innerHTML = `<div class="stack">
      <nav class="actions" aria-label="Nghiệp vụ">
        <button type="button" class="btn${report ? '' : ' secondary'}" aria-pressed="${report}" data-section="report">${reportName}</button>
        <button type="button" class="btn${report ? ' secondary' : ''}" aria-pressed="${!report}" data-section="proposals">Duyệt mở điểm (${pendingCount})</button>
      </nav>
      <p role="status" class="notice"${notice ? '' : ' hidden'}>${e(notice)}</p>
      ${report ? `<section class="card stack"><div class="actions"><h2>${reportName}</h2><label class="field">Tháng báo cáo <input name="reportMonth" type="month" value="${e(month)}"></label></div></section>
        ${director ? directorReport(state, ctx, month) : supervisorReport(state, ctx, month)}` :
        `<section class="card stack"><div class="actions"><h2>Đề xuất mở điểm</h2><label class="field">Trạng thái
          <select name="statusFilter">${[['pending','Chờ duyệt'],['approved','Đã duyệt'],['rejected','Đã từ chối'],['all','Tất cả']].map(([value,label])=>`<option value="${value}"${filter === value ? ' selected' : ''}>${label}</option>`).join('')}</select></label></div></section>
        <div class="stack">${proposals.length ? proposals.map(p => proposalCard(p,ctx)).join('') : '<p class="card">Không có đề xuất ở trạng thái đã chọn.</p>'}</div>`}
    </div>`;
    for (const button of root.querySelectorAll('[data-section]')) {
      button.addEventListener('click', () => {
        section = button.dataset.section;
        notice = '';
        draw();
        root.querySelector(`[data-section="${section}"]`).focus();
      });
    }
    const monthInput = root.querySelector('[name="reportMonth"]');
    monthInput?.addEventListener('change', () => {
      if (!/^\d{4}-(?:0[1-9]|1[0-2])$/.test(monthInput.value)) {
        monthInput.value = month;
        return;
      }
      month = monthInput.value;
      draw();
      root.querySelector('[name="reportMonth"]').focus();
    });
    const statusFilter = root.querySelector('[name="statusFilter"]');
    statusFilter?.addEventListener('change', () => {
      filter = statusFilter.value;
      notice = '';
      draw();
      root.querySelector('[name="statusFilter"]').focus();
    });
    for (const form of root.querySelectorAll('[data-proposal]')) {
      const noteField = form.elements.namedItem('decisionNote');
      noteField.addEventListener('input', () => noteField.setCustomValidity(''));
      form.addEventListener('submit', event => {
        event.preventDefault();
        const status = event.submitter?.value;
        if (!['approved','rejected'].includes(status)) return;
        const note = noteField.value.trim();
        if (status === 'rejected' && !note) {
          noteField.setCustomValidity('Vui lòng nhập lý do từ chối.');
          noteField.reportValidity();
          return;
        }
        let changed = false;
        try {
          ctx.updateState(s => {
            const p = s.proposals.find(row => row.id === form.dataset.proposal);
            if (p?.status === 'pending') {
              Object.assign(p,{status,decisionBy:ctx.username,decisionNote:note,decisionDate:ctx.localDay()});
              changed = true;
            }
          });
          notice = changed ? (status === 'approved' ? 'Đã duyệt đề xuất.' : 'Đã từ chối đề xuất và lưu lý do.') : 'Hồ sơ đã được người khác xử lý. Danh sách đã được cập nhật.';
        } catch {
          const message = root.querySelector('[role="status"]');
          message.hidden = false;
          message.textContent = 'Chưa lưu được quyết định trên thiết bị này. Vui lòng thử lại.';
          return;
        }
        draw();
        root.querySelector('[name="statusFilter"]').focus();
      });
    }
  }
  draw();
}

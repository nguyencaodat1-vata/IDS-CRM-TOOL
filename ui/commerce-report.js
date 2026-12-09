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

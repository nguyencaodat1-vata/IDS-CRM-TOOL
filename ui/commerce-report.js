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
  host.innerHTML = box('Lịch sử mua hàng', 'Sản lượng theo tháng và sản phẩm (lít).', purchases) +
   box('Công nợ', 'Số ngày quá hạn tính đến '+safe(vnDate(report.asOf))+'.', balances);
  const selector = host.querySelector('[data-report-month]');
  if (!selector) return;
  const byMonth = new Map(months.map(m=>[m.month,m]));
  selector.innerHTML = [...byMonth.keys()].sort().reverse().map(m=>opt(m,m.slice(5)+'/'+m.slice(0,4))).join('');
  function productsForMonth() {
   const current = byMonth.get(selector.value);
   host.querySelector('[data-report-products]').innerHTML = line('Sản lượng tháng', safe(volume.format(current.liters))+' L') +
    '<div class="scroll"><table class="table"><thead><tr><th>SKU</th><th>Sản phẩm</th><th class="n">Lít</th></tr></thead><tbody>' +
    current.products.map(p=>'<tr><td>'+safe(p.sku)+'</td><td class="wrap">'+safe(p.product)+'</td><td class="n">'+
     safe(volume.format(p.liters))+'</td></tr>').join('')+'</tbody></table></div>';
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

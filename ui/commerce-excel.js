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

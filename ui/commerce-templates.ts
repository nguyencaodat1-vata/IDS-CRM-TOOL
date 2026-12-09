// Deterministic pure-TypeScript OOXML (.xlsx) workbook generator for server & static demo templates.
const SCHEMAS = ['http:', '', 'schemas.openxmlformats.org'].join('/');
const NS_MAIN = `${SCHEMAS}/spreadsheetml/2006/main`;
const NS_REL_DOC = `${SCHEMAS}/officeDocument/2006/relationships`;
const NS_REL_PKG = `${SCHEMAS}/package/2006/relationships`;
const NS_CT = `${SCHEMAS}/package/2006/content-types`;

function esc(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function colRef(colIndex1: number): string {
  let n = colIndex1;
  let out = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    out = String.fromCharCode(65 + rem) + out;
    n = Math.floor((n - 1) / 26);
  }
  return out;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function toBase64(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function zipStoreBase64(files: Array<[string, string]>): string {
  const enc = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const [name, content] of files) {
    const nameBytes = enc.encode(name);
    const dataBytes = enc.encode(content);
    const sum = crc32(dataBytes);
    const size = dataBytes.length;

    const local = new Uint8Array(30 + nameBytes.length + size);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0x5929, true);
    lv.setUint32(14, sum, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    local.set(nameBytes, 30);
    local.set(dataBytes, 30 + nameBytes.length);
    localParts.push(local);

    const central = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0x5929, true);
    cv.setUint32(16, sum, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    central.set(nameBytes, 46);
    centralParts.push(central);

    offset += local.length;
  }

  const centralSize = centralParts.reduce((n, p) => n + p.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);

  const out = new Uint8Array(offset + centralSize + 22);
  let pos = 0;
  for (const p of [...localParts, ...centralParts, end]) {
    out.set(p, pos);
    pos += p.length;
  }
  return toBase64(out);
}

const STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="${NS_MAIN}">
  <numFmts count="3">
    <numFmt numFmtId="164" formatCode="yyyy-mm-dd"/>
    <numFmt numFmtId="165" formatCode="#,##0.##"/>
    <numFmt numFmtId="166" formatCode="#,##0"/>
  </numFmts>
  <fonts count="4">
    <font><sz val="11"/><color rgb="FF1C2420"/><name val="Calibri"/></font>
    <font><b/><sz val="14"/><color rgb="FF1F4D3A"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><i/><sz val="10"/><color rgb="FF4F5D55"/><name val="Calibri"/></font>
  </fonts>
  <fills count="4">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1F4D3A"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF3F7F4"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFD0DDD5"/></left>
      <right style="thin"><color rgb="FFD0DDD5"/></right>
      <top style="thin"><color rgb="FFD0DDD5"/></top>
      <bottom style="thin"><color rgb="FFD0DDD5"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="9">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>
    <xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
    <xf numFmtId="49" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
    <xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
    <xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
    <xf numFmtId="166" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1"/></xf>
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;

type ColSpec = { header: string; width: number; style: number };

function buildWorkbook(opts: {
  sheetName: string;
  title: string;
  subtitle: string;
  columns: ColSpec[];
  guide: Array<[string, string]>;
}): string {
  const colsXml = [
    '<col min="1" max="1" width="3" customWidth="1"/>',
    ...opts.columns.map((c, idx) => `<col min="${idx + 2}" max="${idx + 2}" width="${c.width}" customWidth="1"/>`)
  ].join('');

  const headerCells = opts.columns
    .map((c, idx) => `<c r="${colRef(idx + 2)}6" s="3" t="inlineStr"><is><t>${esc(c.header)}</t></is></c>`)
    .join('');

  const blankRows: string[] = [];
  for (let r = 7; r <= 56; r++) {
    const cells = opts.columns.map((c, idx) => `<c r="${colRef(idx + 2)}${r}" s="${c.style}"/>`).join('');
    blankRows.push(`<row r="${r}" ht="20" customHeight="1">${cells}</row>`);
  }

  const lastCol = colRef(opts.columns.length + 1);
  const sheet1 = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="${NS_MAIN}">
  <dimension ref="B2:${lastCol}56"/>
  <sheetViews><sheetView workbookViewId="0"><pane ySplit="6" topLeftCell="A7" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
  <sheetFormatPr defaultRowHeight="18"/>
  <cols>${colsXml}</cols>
  <sheetData>
    <row r="2" ht="24" customHeight="1"><c r="B2" s="1" t="inlineStr"><is><t>${esc(opts.title)}</t></is></c></row>
    <row r="4" ht="20" customHeight="1"><c r="B4" s="2" t="inlineStr"><is><t>${esc(opts.subtitle)}</t></is></c></row>
    <row r="6" ht="26" customHeight="1">${headerCells}</row>
    ${blankRows.join('')}
  </sheetData>
</worksheet>`;

  const guideRows = opts.guide.map(([field, desc], i) => {
    const r = i + 4;
    return `<row r="${r}" ht="22" customHeight="1"><c r="B${r}" s="8" t="inlineStr"><is><t>${esc(field)}</t></is></c><c r="C${r}" s="4" t="inlineStr"><is><t>${esc(desc)}</t></is></c></row>`;
  }).join('');

  const sheet2 = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="${NS_MAIN}">
  <dimension ref="B2:C${opts.guide.length + 3}"/>
  <sheetViews><sheetView workbookViewId="0"/></sheetViews>
  <sheetFormatPr defaultRowHeight="18"/>
  <cols><col min="1" max="1" width="3" customWidth="1"/><col min="2" max="2" width="26" customWidth="1"/><col min="3" max="3" width="68" customWidth="1"/></cols>
  <sheetData>
    <row r="2" ht="24" customHeight="1"><c r="B2" s="1" t="inlineStr"><is><t>Hướng dẫn nhập liệu Excel IDS CRM</t></is></c></row>
    ${guideRows}
  </sheetData>
</worksheet>`;

  const workbook = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="${NS_MAIN}" xmlns:r="${NS_REL_DOC}">
  <sheets>
    <sheet name="${esc(opts.sheetName)}" sheetId="1" r:id="rId1"/>
    <sheet name="Hướng dẫn" sheetId="2" r:id="rId2"/>
  </sheets>
</workbook>`;

  const wbRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="${NS_REL_PKG}">
  <Relationship Id="rId1" Type="${NS_REL_DOC}/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="${NS_REL_DOC}/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="${NS_REL_DOC}/styles" Target="styles.xml"/>
</Relationships>`;

  const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="${NS_REL_PKG}">
  <Relationship Id="rId1" Type="${NS_REL_DOC}/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="${NS_CT}">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

  return zipStoreBase64([
    ['[Content_Types].xml', contentTypes],
    ['_rels/.rels', rootRels],
    ['xl/workbook.xml', workbook],
    ['xl/_rels/workbook.xml.rels', wbRels],
    ['xl/styles.xml', STYLES_XML],
    ['xl/worksheets/sheet1.xml', sheet1],
    ['xl/worksheets/sheet2.xml', sheet2]
  ]);
}

export const purchaseTemplate = buildWorkbook({
  sheetName: 'Mua hàng',
  title: 'IDS CRM — Biểu mẫu nhập lịch sử mua hàng (Dầu nhờn & Phụ tùng)',
  subtitle: 'Điền dữ liệu từ dòng 7 trở đi. Cột Mã khách hàng đã định dạng Văn bản (@) để giữ số 0 ở đầu.',
  columns: [
    { header: 'Mã khách hàng', width: 18, style: 4 },
    { header: 'Số hóa đơn', width: 16, style: 4 },
    { header: 'Dòng hóa đơn', width: 14, style: 7 },
    { header: 'Ngày mua', width: 15, style: 5 },
    { header: 'Mã sản phẩm', width: 18, style: 4 },
    { header: 'Tên sản phẩm', width: 30, style: 4 },
    { header: 'Số lít', width: 14, style: 6 },
    { header: 'Phụ tùng (chiếc)', width: 18, style: 7 }
  ],
  guide: [
    ['Mã khách hàng', '10 chữ số (ví dụ: 0100260001). Giữ nguyên số 0 ở đầu.'],
    ['Số hóa đơn', 'Mã hoặc số chứng từ hóa đơn (ví dụ: HD-202612-01).'],
    ['Dòng hóa đơn', 'Số thứ tự dòng hàng trong hóa đơn (1, 2, 3…).'],
    ['Ngày mua', 'Định dạng YYYY-MM-DD hoặc ngày Excel hợp lệ.'],
    ['Mã sản phẩm', 'Mã SKU sản phẩm dầu nhờn hoặc phụ tùng.'],
    ['Tên sản phẩm', 'Tên thương mại sản phẩm.'],
    ['Số lít', 'Sản lượng dầu nhờn (L). Ghi 0 nếu dòng hàng là phụ tùng.'],
    ['Phụ tùng (chiếc)', 'Tùy chọn: số lượng phụ tùng (chiếc) để cộng vào chỉ tiêu PCO.']
  ]
});

export const debtTemplate = buildWorkbook({
  sheetName: 'Công nợ',
  title: 'IDS CRM — Biểu mẫu cập nhật công nợ phải thu theo hóa đơn',
  subtitle: 'Mỗi dòng ghi số dư còn phải thu hiện tại của hóa đơn (ghi 0 nếu khách đã tất toán).',
  columns: [
    { header: 'Mã khách hàng', width: 18, style: 4 },
    { header: 'Số hóa đơn', width: 18, style: 4 },
    { header: 'Hạn thanh toán', width: 16, style: 5 },
    { header: 'Số tiền còn nợ (VND)', width: 22, style: 7 },
    { header: 'Ghi chú', width: 34, style: 4 }
  ],
  guide: [
    ['Mã khách hàng', '10 chữ số đã có trong danh mục khách hàng CRM.'],
    ['Số hóa đơn', 'Số hóa đơn hoặc chứng từ công nợ cần cập nhật.'],
    ['Hạn thanh toán', 'Ngày đến hạn thanh toán (YYYY-MM-DD hoặc ngày Excel).'],
    ['Số tiền còn nợ (VND)', 'Số dư nợ hiện tại (VND). Nhập 0 khi hóa đơn đã thu đủ.'],
    ['Ghi chú', 'Tùy chọn: để trống khi nhập hàng loạt sẽ giữ nguyên ghi chú cũ trên hệ thống.']
  ]
});

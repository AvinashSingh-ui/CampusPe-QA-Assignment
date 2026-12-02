const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = path.resolve(__dirname, '..', '..');
const DOCS_DIR = path.join(ROOT, 'Documentation');
const EVIDENCE_SCREENSHOTS = path.join(ROOT, 'Evidence', 'Screenshots');
const EVIDENCE_VIDEOS = path.join(ROOT, 'Evidence', 'Videos');
const EVIDENCE_TRACES = path.join(ROOT, 'Evidence', 'Traces');
const BRAIN_EXPLORER_DIR = 'C:\\Users\\as600\\.gemini\\antigravity\\brain\\d3e4d0c1-ca27-482b-ad4d-96ecccfb66fc';

// --- CSV Parser (RFC 4180 compliant) ---
function parseCsv(csvText) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell !== ''));
}

// --- Minimal Pure-Node ZIP & OOXML (.xlsx) Builder ---
const crcTable = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function buildZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8');
    const dataBuf = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data, 'utf8');
    const compressed = zlib.deflateRawSync(dataBuf);
    const crc = crc32(dataBuf);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(dataBuf.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);

    localParts.push(local, nameBuf, compressed);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(compressed.length, 20);
    central.writeUInt32LE(dataBuf.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);

    centralParts.push(central, nameBuf);
    offset += local.length + nameBuf.length + compressed.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralBuf, eocd]);
}

function escapeXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function colLetter(idx) {
  let s = '';
  let n = idx + 1;
  while (n > 0) {
    const rem = (n - 1) % 26;
    s = String.fromCharCode(65 + rem) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function buildSheetXml(rows) {
  const maxCols = rows.reduce((m, r) => Math.max(m, r.length), 1);
  const colWidths = Array.from({ length: maxCols }, (_, colIdx) => {
    let maxLen = 12;
    for (const r of rows) {
      const val = String(r[colIdx] ?? '');
      maxLen = Math.max(maxLen, Math.min(val.length + 3, 48));
    }
    return `<col min="${colIdx + 1}" max="${colIdx + 1}" width="${maxLen}" customWidth="1"/>`;
  }).join('');

  const sheetRows = rows
    .map((r, rIdx) => {
      const style = rIdx === 0 ? '1' : '0';
      const cells = r
        .map((val, cIdx) => {
          const ref = `${colLetter(cIdx)}${rIdx + 1}`;
          return `<c r="${ref}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${escapeXml(val)}</t></is></c>`;
        })
        .join('');
      return `<row r="${rIdx + 1}">${cells}</row>`;
    })
    .join('');

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
  <cols>${colWidths}</cols>
  <sheetData>${sheetRows}</sheetData>
</worksheet>`;
}

function writeXlsx(outputPath, sheets) {
  const sheetOverrides = sheets
    .map(
      (_, idx) =>
        `<Override PartName="/xl/worksheets/sheet${idx + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`
    )
    .join('');

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
  ${sheetOverrides}
</Types>`;

  const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const sheetTags = sheets
    .map(
      (s, idx) =>
        `<sheet name="${escapeXml(s.name)}" sheetId="${idx + 1}" r:id="rId${idx + 1}"/>`
    )
    .join('');

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>${sheetTags}</sheets>
</workbook>`;

  const wbRels = sheets
    .map(
      (_, idx) =>
        `<Relationship Id="rId${idx + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${idx + 1}.xml"/>`
    )
    .join('') +
    `<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`;

  const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${wbRels}</Relationships>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/package/2006/main">
  <fonts count="2">
    <font><sz val="10"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF0F172A"/><name val="Calibri"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE2E8F0"/></patternFill></fill>
  </fills>
  <borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="2">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
  </cellXfs>
</styleSheet>`;

  const entries = [
    { name: '[Content_Types].xml', data: contentTypes },
    { name: '_rels/.rels', data: rootRels },
    { name: 'xl/workbook.xml', data: workbookXml },
    { name: 'xl/_rels/workbook.xml.rels', data: workbookRelsXml },
    { name: 'xl/styles.xml', data: stylesXml },
    ...sheets.map((s, idx) => ({
      name: `xl/worksheets/sheet${idx + 1}.xml`,
      data: buildSheetXml(s.rows),
    })),
  ];

  fs.writeFileSync(outputPath, buildZip(entries));
  console.log(`Generated Excel workbook: ${outputPath}`);
}

async function generatePdf() {
  const { chromium } = require('@playwright/test');
  const htmlPath = path.join(DOCS_DIR, 'Final-QA-Summary.html');
  const pdfPath = path.join(DOCS_DIR, 'Final-QA-Summary.pdf');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(`file:///${htmlPath.replace(/\\/g, '/')}`, { waitUntil: 'networkidle' });
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      margin: { top: '16mm', right: '14mm', bottom: '16mm', left: '14mm' },
    });
    console.log(`Generated PDF summary: ${pdfPath}`);
  } finally {
    await browser.close();
  }
}

function copyEvidenceFiles() {
  fs.mkdirSync(EVIDENCE_SCREENSHOTS, { recursive: true });
  fs.mkdirSync(EVIDENCE_VIDEOS, { recursive: true });
  fs.mkdirSync(EVIDENCE_TRACES, { recursive: true });

  const screenshotMap = [
    ['steps\\181\\media_0.png', '01-overview-dashboard.png'],
    ['steps\\209\\media_0.png', '02-jobs-discover.png'],
    ['steps\\260\\media_0.png', '03-job-details-category-bug.png'],
    ['steps\\298\\media_0.png', '04-applications-empty.png'],
    ['steps\\312\\media_0.png', '05-tracker-inbox.png'],
    ['steps\\332\\media_0.png', '06-profile-personal-details.png'],
    ['steps\\349\\media_0.png', '07-help-support.png'],
    ['steps\\377\\media_0.png', '08-coming-soon-404-bug.png'],
    ['steps\\384\\media_0.png', '09-responsive-mobile-390x844.png'],
    ['steps\\389\\media_0.png', '10-responsive-tablet-768x1024.png'],
    ['steps\\420\\media_0.png', '11-user-menu-no-dropdown.png'],
    ['steps\\438\\media_0.png', '12-jobs-worldwide-1920x1080.png'],
  ];

  for (const [relSrc, destName] of screenshotMap) {
    const src = path.join(BRAIN_EXPLORER_DIR, '.system_generated', relSrc);
    const dest = path.join(EVIDENCE_SCREENSHOTS, destName);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
      console.log(`Copied screenshot: ${dest}`);
    }
  }

  const videoMap = [
    ['recording.mp4', '01-phase1-exploration.mp4'],
    ['recording_2.mp4', '02-functional-and-responsive-audit.mp4'],
    ['recording_3.mp4', '03-followup-api-and-usermenu.mp4'],
    ['recording_4.mp4', '04-desktop-1920x1080-and-edge-cases.mp4'],
  ];

  for (const [srcName, destName] of videoMap) {
    const src = path.join(BRAIN_EXPLORER_DIR, srcName);
    const dest = path.join(EVIDENCE_VIDEOS, destName);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
      console.log(`Copied video: ${dest}`);
    }
  }
}

async function main() {
  const tcRows = parseCsv(fs.readFileSync(path.join(DOCS_DIR, 'Test-Cases.csv'), 'utf8'));
  writeXlsx(path.join(DOCS_DIR, 'Test-Cases.xlsx'), [{ name: 'Test Cases', rows: tcRows }]);

  const bugRows = parseCsv(fs.readFileSync(path.join(DOCS_DIR, 'Bug-Report.csv'), 'utf8'));
  writeXlsx(path.join(DOCS_DIR, 'Bug-Report.xlsx'), [{ name: 'Bug Report', rows: bugRows }]);

  const summaryRows = [
    ['Metric', 'Count', 'Percentage / Notes'],
    ['Total Planned Test Cases', '45', '100.00%'],
    ['Executed Test Cases (Pass + Fail)', '36', '80.00% (Live Chrome DevTools verification)'],
    ['Passed', '25', '69.44% of executed (55.56% of total)'],
    ['Failed', '11', '30.56% of executed (24.44% of total)'],
    ['Blocked', '7', '15.56% (No-apply rule, empty data, pre-auth preservation)'],
    ['Not Run', '2', '4.44% (Pending local Playwright CLI execution)'],
    ['Confirmed Defects', '10', '0 Critical, 3 High, 5 Medium, 2 Low'],
  ];

  const moduleRows = [
    ['Module', 'Total', 'Passed', 'Failed', 'Blocked', 'Not Run'],
    ['Authentication & Security', '5', '2', '1', '1', '1'],
    ['Overview & CampusPe AI', '6', '4', '1', '1', '0'],
    ['Jobs Discovery', '9', '6', '2', '1', '0'],
    ['Applications Tracker', '3', '2', '0', '1', '0'],
    ['Tracker Inbox', '3', '2', '0', '1', '0'],
    ['Resume & Profile', '6', '4', '0', '2', '0'],
    ['Help, Extension & Coming Soon', '5', '4', '1', '0', '0'],
    ['UI/UX & Responsive', '4', '0', '4', '0', '0'],
    ['API Testing', '4', '1', '2', '0', '1'],
    ['Total', '45', '25', '11', '7', '2'],
  ];

  const severityRows = [
    ['Severity', 'Count', 'Bug IDs'],
    ['Critical', '0', 'None'],
    ['High', '3', 'BUG-01, BUG-02, BUG-03'],
    ['Medium', '5', 'BUG-04, BUG-05, BUG-06, BUG-07, BUG-08'],
    ['Low', '2', 'BUG-09, BUG-10'],
  ];

  writeXlsx(path.join(DOCS_DIR, 'Test-Execution-Report.xlsx'), [
    { name: 'Summary', rows: summaryRows },
    { name: 'Module Breakdown', rows: moduleRows },
    { name: 'Severity Distribution', rows: severityRows },
  ]);

  copyEvidenceFiles();
  await generatePdf();
  console.log('All deliverables built successfully!');
}

main().catch((err) => {
  console.error('Error building deliverables:', err);
  process.exit(1);
});

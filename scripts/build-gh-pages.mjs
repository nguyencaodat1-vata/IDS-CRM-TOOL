import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.resolve(rootDir, process.argv[2] || 'dist-pages');
const staticDir = path.join(rootDir, 'demo-static');
const uiDir = path.join(rootDir, 'ui');

// Use esbuild installed in node_modules (via vite/wrangler)
const esbuild = await import('esbuild');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(path.join(outDir, 'demo/assets'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'demo/runtime'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'demo/templates'), { recursive: true });

function readStaticAsset(relStatic, ghPagesRel) {
  const localFile = path.join(staticDir, relStatic);
  if (fs.existsSync(localFile)) return fs.readFileSync(localFile);
  return execFileSync('git', ['show', `origin/gh-pages:${ghPagesRel}`], {
    cwd: rootDir,
    maxBuffer: 16 * 1024 * 1024
  });
}

// 1. Root files
fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
let configuredServer = (process.env.IDS_CRM_SERVER_URL || '').trim().replace(/\/+$/, '');
if (!configuredServer) {
  try {
    const prevLanding = execFileSync('git', ['show', 'origin/gh-pages:index.html'], { cwd: rootDir, encoding: 'utf8' });
    const m = /const BUILTIN_SERVER = '(https?:\/\/[^']+)'/.exec(prevLanding);
    if (m && !m[1].includes('chatgpt.site')) configuredServer = m[1].replace(/\/+$/, '');
  } catch {}
}
const landingHtml = readStaticAsset('index.html', 'index.html')
  .toString('utf8')
  .replace('__IDS_DEFAULT_SERVER__', configuredServer);
fs.writeFileSync(path.join(outDir, 'index.html'), landingHtml);
fs.writeFileSync(path.join(outDir, 'demo/index.html'), readStaticAsset('demo-login.html', 'demo/index.html'));
fs.writeFileSync(path.join(outDir, 'demo/demo.css'), readStaticAsset('demo.css', 'demo/demo.css'));
fs.writeFileSync(path.join(outDir, 'demo/app.js'), readStaticAsset('app.js', 'demo/app.js'));
fs.writeFileSync(path.join(outDir, 'demo/assets/login.js'), readStaticAsset('assets/login.js', 'demo/assets/login.js'));

// 2. Static runtime files (changed overrides in demo-static/runtime, unchanged assets from origin/gh-pages)
const runtimeAssets = [
  'client.js',
  'database.js',
  'fixtures.js',
  'team.js',
  'seed.json',
  'sql-wasm.js',
  'sql-wasm.wasm',
  'sql-js-LICENSE.txt',
  'zod-LICENSE.txt',
  'sample-visit.svg',
  'sample-workshop.svg'
];
for (const file of runtimeAssets) {
  let content = readStaticAsset(`runtime/${file}`, `demo/runtime/${file}`);
  if (file === 'database.js') {
    content = Buffer.from(content.toString('utf8').replace('ids-crm-public-demo-v2', 'ids-crm-public-demo-v3'), 'utf8');
  }
  fs.writeFileSync(path.join(outDir, 'demo/runtime', file), content);
}

// 3. Bundle real TypeScript backend into demo/runtime/backend.js
await esbuild.build({
  entryPoints: [path.join(rootDir, 'app/demo-backend-entry.ts')],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  outfile: path.join(outDir, 'demo/runtime/backend.js'),
  banner: {
    js: '/* IDS CRM demo: compiled directly from production TypeScript business operations. Includes Zod (MIT; see zod-LICENSE.txt). */'
  }
});

// 4. Write Excel templates (.xlsx) compiled directly from ui/commerce-templates.ts
const tplBundle = await esbuild.build({
  entryPoints: [path.join(uiDir, 'commerce-templates.ts')],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  write: false
});
const tplModuleUrl = 'data:text/javascript;base64,' + Buffer.from(tplBundle.outputFiles[0].text, 'utf8').toString('base64');
const { purchaseTemplate, debtTemplate } = await import(tplModuleUrl);
fs.writeFileSync(path.join(outDir, 'demo/templates/mua-hang.xlsx'), Buffer.from(purchaseTemplate, 'base64'));
fs.writeFileSync(path.join(outDir, 'demo/templates/cong-no.xlsx'), Buffer.from(debtTemplate, 'base64'));

// Demo scope banner shared across all 5 workspaces
const demoScopeCss = `
.demo-scope{display:flex;align-items:center;flex-wrap:wrap;gap:.35rem .9rem;padding:.42rem clamp(1rem,3vw,2.5rem);background:#e6f2eb;color:#285343;border-bottom:1px solid #c9ddd3;font:600 .88rem/1.4 system-ui,sans-serif;letter-spacing:.01em}
.demo-scope button{appearance:none;background:transparent;border:0;min-height:0;padding:.28rem .05rem;font:inherit;color:#205641;cursor:pointer;text-decoration:underline;text-underline-offset:.17em}
.demo-scope button:focus-visible{outline:2px solid #276746}
.demo-scope [hidden]{display:none!important}
.demo-scope input[data-invite]{width:min(100%,34rem);padding:.45rem;font-size:1rem}
.demo-scope [data-team-status]:empty{display:none}
@media print{.demo-scope{padding:.25rem 0;background:none;border:0}.demo-scope button,.demo-scope input,.demo-scope [data-team-status]{display:none}}
`;
const demoScopeBar = `<div class="demo-scope" data-demo-scope aria-label="Phạm vi dữ liệu">
<span data-mode>Dữ liệu CRM mẫu</span>
<button type="button" data-share hidden>Sao chép liên kết mời riêng</button>
<button type="button" data-local hidden>Chuyển sang demo cá nhân</button>
<span data-team-status role="status"></span>
</div>`;

const demoSeedRaw = readStaticAsset('runtime/seed.json', 'demo/runtime/seed.json').toString('utf8').trim();
const proposalPhotos = fs.readFileSync(path.join(uiDir, 'proposal-photos.js'), 'utf8');
const operationsCss = fs.readFileSync(path.join(uiDir, 'operations.css'), 'utf8');
const operationsJs = fs.readFileSync(path.join(uiDir, 'operations.js'), 'utf8');
const commerceReportJs = fs.readFileSync(path.join(uiDir, 'commerce-report.js'), 'utf8');
const commerceExcelJs = fs.readFileSync(path.join(uiDir, 'commerce-excel.js'), 'utf8');
const commerceAdminJs = fs.readFileSync(path.join(uiDir, 'commerce-admin.js'), 'utf8')
  .replaceAll("'/templates/mua-hang.xlsx'", "'../templates/mua-hang.xlsx'")
  .replaceAll("'/templates/cong-no.xlsx'", "'../templates/cong-no.xlsx'");

function rewriteDemoLinks(html) {
  return html
    .replaceAll('href="/"', 'href="../?choose=1"')
    .replaceAll('href="/login"', 'href="../?choose=1"')
    .replaceAll('href="/accounts"', 'href="../accounts/"')
    .replaceAll('href="/sale"', 'href="../sale/"')
    .replaceAll('href="/director#proposals"', 'href="../director/#proposals"')
    .replaceAll('href="/director"', 'href="../director/"')
    .replaceAll('href="/supervisor"', 'href="../supervisor/"')
    .replaceAll('href="/admin"', 'href="../admin/"')
    .replace(
      /<form[^>]*id="logoutForm"[^>]*>[\s\S]*?<\/form>/,
      '<form id="logoutForm" method="get" action="../" target="_self"><input type="hidden" name="logout" value="1"><button type="submit">Đăng xuất</button></form>'
    );
}

// 5. Build Dashboard workspaces (director, supervisor, admin) from ui/index.html
const indexHtml = fs.readFileSync(path.join(uiDir, 'index.html'), 'utf8');
const styleMatch = /<style>([\s\S]*?)<\/style>/.exec(indexHtml);
const scriptMatch = /<script id="data"[\s\S]*?<\/script><script>([\s\S]*?)<\/script>/.exec(indexHtml);
if (!styleMatch || !scriptMatch) throw new Error('Could not extract style/script from ui/index.html');

const dashboardCss = styleMatch[1].replace('/* IDS_CSS */', () => operationsCss) + '\n' + demoScopeCss;
fs.writeFileSync(path.join(outDir, 'demo/assets/dashboard.css'), dashboardCss);

const dashboardJs = scriptMatch[1]
  .replace('/* IDS_PROPOSAL_PHOTOS */', () => proposalPhotos)
  .replace('/* IDS_OPERATIONS */', () => operationsJs)
  .replace('/* IDS_COMMERCE_REPORT */', () => commerceReportJs)
  .replace('/* IDS_EXCEL */', () => commerceExcelJs)
  .replace('/* IDS_COMMERCE_ADMIN */', () => commerceAdminJs)
  .replace("location.replace('/admin')", "location.replace('../admin/')");
fs.writeFileSync(path.join(outDir, 'demo/assets/dashboard.js'), dashboardJs);

const titles = {
  director: 'IDS | Báo cáo điều hành · Giám đốc',
  supervisor: 'IDS | Báo cáo giám sát',
  admin: 'IDS | Quản trị dữ liệu · Sale Admin'
};

for (const ws of ['director', 'supervisor', 'admin']) {
  fs.mkdirSync(path.join(outDir, 'demo', ws), { recursive: true });
  let doc = indexHtml
    .replace('<html lang="vi">', `<html lang="vi" data-workspace="${ws}" data-demo="true">`)
    .replace(/<title>.*?<\/title>/, `<title>${titles[ws]}</title>`)
    .replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="../assets/dashboard.css"><meta name="referrer" content="no-referrer"><script src="../runtime/team.js"></script><script src="../runtime/client.js"></script>')
    .replace('</header>', '</header>' + demoScopeBar)
    .replace('__IDS_SEED__', () => JSON.stringify(JSON.parse(demoSeedRaw)))
    .replace(/<script>'use strict';[\s\S]*?<\/script>/, '<script src="../assets/dashboard.js"></script>');
  doc = rewriteDemoLinks(doc);
  fs.writeFileSync(path.join(outDir, 'demo', ws, 'index.html'), doc);
}

// 6. Build Sale workspace (demo/sale/) from ui/sale.html
const saleHtml = fs.readFileSync(path.join(uiDir, 'sale.html'), 'utf8');
const saleStyle = /<style>([\s\S]*?)<\/style>/.exec(saleHtml);
const saleScript = /<script>\s*'use strict';([\s\S]*?)<\/script>/.exec(saleHtml);
if (!saleStyle || !saleScript) throw new Error('Could not extract style/script from ui/sale.html');

fs.writeFileSync(path.join(outDir, 'demo/assets/sale.css'), saleStyle[1] + '\n' + demoScopeCss);
fs.writeFileSync(
  path.join(outDir, 'demo/assets/sale.js'),
  "'use strict';\n" + saleScript[1].replace('/* IDS_PROPOSAL_PHOTOS */', () => proposalPhotos)
);

fs.mkdirSync(path.join(outDir, 'demo/sale'), { recursive: true });
let saleDoc = saleHtml
  .replace('<html lang="vi">', '<html lang="vi" data-workspace="sale" data-demo="true">')
  .replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="../assets/sale.css"><meta name="referrer" content="no-referrer"><script src="../runtime/team.js"></script><script src="../runtime/client.js"></script>')
  .replace('</header>', '</header>' + demoScopeBar)
  .replace(/<script>\s*'use strict';[\s\S]*?<\/script>/, '<script src="../assets/sale.js"></script>');
saleDoc = rewriteDemoLinks(saleDoc);
fs.writeFileSync(path.join(outDir, 'demo/sale/index.html'), saleDoc);

// 7. Build Admin Root workspace (demo/accounts/) from ui/accounts.html
const accHtml = fs.readFileSync(path.join(uiDir, 'accounts.html'), 'utf8');
const accStyle = /<style>([\s\S]*?)<\/style>/.exec(accHtml);
const accScript = /<script>\s*'use strict';([\s\S]*?)<\/script>/.exec(accHtml);
if (!accStyle || !accScript) throw new Error('Could not extract style/script from ui/accounts.html');

fs.writeFileSync(path.join(outDir, 'demo/assets/accounts.css'), accStyle[1] + '\n' + demoScopeCss);
fs.writeFileSync(path.join(outDir, 'demo/assets/accounts.js'), "'use strict';\n" + accScript[1]);

fs.mkdirSync(path.join(outDir, 'demo/accounts'), { recursive: true });
let accDoc = accHtml
  .replace('<html lang="vi">', '<html lang="vi" data-workspace="accounts" data-demo="true">')
  .replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="../assets/accounts.css"><meta name="referrer" content="no-referrer"><script src="../runtime/team.js"></script><script src="../runtime/client.js"></script>')
  .replace('</header>', '</header>' + demoScopeBar)
  .replace(/<script>\s*'use strict';[\s\S]*?<\/script>/, '<script src="../assets/accounts.js"></script>');
accDoc = rewriteDemoLinks(accDoc);
fs.writeFileSync(path.join(outDir, 'demo/accounts/index.html'), accDoc);

console.log(`Built GitHub Pages bundle (5 demo roles + landing page) into ${outDir}`);

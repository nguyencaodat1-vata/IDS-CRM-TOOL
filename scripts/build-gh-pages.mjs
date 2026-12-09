import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.resolve(rootDir, process.argv[2] || 'dist-pages');
const staticDir = path.join(rootDir, 'demo-static');
const uiDir = path.join(rootDir, 'ui');

const esbuild = await import('esbuild');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(path.join(outDir, 'demo/assets'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'demo/runtime'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'demo/templates'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'app/assets'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'app/runtime'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'app/templates'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'app/login'), { recursive: true });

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

// 2. Static runtime files for /demo/ and /app/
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

for (const sharedFile of ['sql-wasm.js', 'sql-wasm.wasm', 'sql-js-LICENSE.txt', 'zod-LICENSE.txt']) {
  fs.copyFileSync(path.join(outDir, 'demo/runtime', sharedFile), path.join(outDir, 'app/runtime', sharedFile));
}
fs.writeFileSync(
  path.join(outDir, 'app/runtime/app-client.js'),
  fs.readFileSync(path.join(staticDir, 'runtime/app-client.js'))
);

// Pre-hashed PBKDF2-SHA256 (100,000 iterations) starter accounts for production /app/
const STARTER_ACCOUNTS = [
  {
    id: 'adminroot',
    data: {
      role: 'root',
      rep: '',
      fullName: 'Quản trị hệ thống · Admin Root',
      active: true,
      userId: 'local:adminroot',
      passwordHash: '9df549458aeae658cc5e97dbee5d5bf970fda899aa6fae51fbd95172479adb5b',
      passwordSalt: 'a8cbaa534649d09f1121982e0dee73c3',
      passwordIterations: 100000,
      sessionEpoch: 1
    }
  },
  {
    id: 'salerep01',
    data: {
      role: 'sale',
      rep: 'SALE01',
      seedRep: 'SALE01',
      fullName: 'Nhân viên Sale 01 (TP.HCM)',
      active: true,
      userId: 'local:salerep01',
      passwordHash: 'affc2820de8a117457eddff95a5b56e8457b1f20eb0347e37b8698752fc4c9ae',
      passwordSalt: 'b0b5a08daf60e18bc8f4892de28bd91a',
      passwordIterations: 100000,
      sessionEpoch: 1
    }
  },
  {
    id: 'salerep02',
    data: {
      role: 'sale',
      rep: 'SALE02',
      seedRep: 'SALE02',
      fullName: 'Nhân viên Sale 02 (Đông Nam Bộ)',
      active: true,
      userId: 'local:salerep02',
      passwordHash: 'd7bfa66639375e0b0e1499d33d8bc25b2a8589cb1a68248d4b2c103888fd4ac6',
      passwordSalt: 'd634c6116ecebe03fc7d74bfc4b4fe85',
      passwordIterations: 100000,
      sessionEpoch: 1
    }
  },
  {
    id: 'saleadmin01',
    data: {
      role: 'saleadmin',
      rep: '',
      fullName: 'Quản trị Dữ liệu · Sale Admin',
      active: true,
      userId: 'local:saleadmin01',
      passwordHash: '6126b9d9782dfd6d1a58495fa1794881ccd48a58466c8f3ecbb6283caca4d578',
      passwordSalt: 'e959892eb61b988b52078f6e194032db',
      passwordIterations: 100000,
      sessionEpoch: 1
    }
  },
  {
    id: 'giamsat01',
    data: {
      role: 'supervisor',
      rep: '',
      fullName: 'Giám sát Kinh doanh',
      active: true,
      userId: 'local:giamsat01',
      passwordHash: '3a76b97dc34cc682975cdc300ab8c95d1a53f8870cb43a6e1e5652335e98a6a1',
      passwordSalt: '8122b7e6610d539e22360f77a9266101',
      passwordIterations: 100000,
      sessionEpoch: 1
    }
  },
  {
    id: 'giamdoc01',
    data: {
      role: 'director',
      rep: '',
      fullName: 'Ban Giám đốc · BOD',
      active: true,
      userId: 'local:giamdoc01',
      passwordHash: 'bd27a3dcaf8ca943a6efa6d0105a0f54627823cb243e5a317a513da147ee3066',
      passwordSalt: '219c9ea32daeac60b7facb6c2a80d49f',
      passwordIterations: 100000,
      sessionEpoch: 1
    }
  }
];

// Build dedicated IndexedDB SQLite storage module for production /app/ (isolated from demo)
const rawDemoDbJs = fs.readFileSync(path.join(outDir, 'demo/runtime/database.js'), 'utf8');
const prodDbJs =
  rawDemoDbJs
    .replace("'ids-crm-public-demo-v3'", "'ids-crm-production-v2'")
    .replace(
      "const schema = 'CREATE TABLE crm_records(kind TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, version INTEGER NOT NULL, PRIMARY KEY(kind,id))';",
      "const schema = 'CREATE TABLE IF NOT EXISTS crm_records(kind TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, version INTEGER NOT NULL, PRIMARY KEY(kind,id)); CREATE TABLE IF NOT EXISTS crm_blobs(key TEXT PRIMARY KEY NOT NULL, body TEXT NOT NULL, updated_at TEXT NOT NULL);';"
    )
    .replace('if (!snapshot) sql.run(schema);', 'sql.run(schema);')
    .replace('export function withDemoDatabase(', 'export function withProductionDatabase(') +
  `
const STARTER_ACCOUNTS = ${JSON.stringify(STARTER_ACCOUNTS)};

export async function initializeStarterAccounts({ DB }) {
  const stmts = [
    DB.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES('role_schema','account_roles_v2','{}',1)"),
    ...STARTER_ACCOUNTS.map(acc =>
      DB.prepare("INSERT OR IGNORE INTO crm_records(kind,id,data,version) VALUES('role_named',?,?,1)")
        .bind(acc.id, JSON.stringify(acc.data))
    )
  ];
  await DB.batch(stmts);
  const { seedInitialCrmSample } = await import('./standalone.js');
  if (typeof seedInitialCrmSample === 'function') {
    await seedInitialCrmSample(DB);
  }
}

export async function exportProductionSnapshot() {
  if (!enginePromise) {
    enginePromise = initSqlJs({ locateFile: name => new URL(name, import.meta.url).href });
  }
  const [SQL, store] = await Promise.all([enginePromise, repository()]);
  const prior = await readItem(store, 'database', key);
  if (prior?.snapshot) return prior.snapshot;
  const sql = new SQL.Database();
  try {
    sql.run(schema);
    return sql.export();
  } finally {
    sql.close();
  }
}

export async function importProductionSnapshot(bytes) {
  const store = await repository();
  const prior = await readItem(store, 'database', key);
  await persist(store, prior?.revision || 0, bytes, new Map());
}
`;
fs.writeFileSync(path.join(outDir, 'app/runtime/app-database.js'), prodDbJs);

// 3. Bundle real TypeScript backend into demo/runtime/backend.js AND app/runtime/standalone.js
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

const browserCfPlugin = {
  name: 'browser-cf-workers-shim',
  setup(build) {
    build.onResolve({ filter: /^cloudflare:workers$/ }, () => ({
      path: 'cloudflare:workers',
      namespace: 'cf-browser'
    }));
    build.onLoad({ filter: /.*/, namespace: 'cf-browser' }, () => ({
      contents: `
        let activeEnv = {};
        export function __setActiveEnv(next) { activeEnv = next || {}; }
        export const env = new Proxy({}, {
          get(_, prop) { return activeEnv?.[prop]; },
          set(_, prop, val) { if (activeEnv) activeEnv[prop] = val; return true; }
        });
      `,
      loader: 'js'
    }));
    build.onResolve({ filter: /\?raw$/ }, args => ({
      path: path.resolve(args.resolveDir, args.path.slice(0, -4)),
      namespace: 'raw-text'
    }));
    build.onLoad({ filter: /.*/, namespace: 'raw-text' }, args => ({
      contents: `export default ${JSON.stringify(fs.readFileSync(args.path, 'utf8'))};`,
      loader: 'js'
    }));
  }
};

await esbuild.build({
  stdin: {
    contents: `
      import { __setActiveEnv } from 'cloudflare:workers';
      import worker from './worker/standalone';
      import { bootstrapIdsSampleData } from './app/sample-data';
      export async function dispatchStandalone(request, runtimeEnv) {
        __setActiveEnv(runtimeEnv);
        return worker.fetch(request, runtimeEnv);
      }
      export async function seedInitialCrmSample(db) {
        try {
          await bootstrapIdsSampleData(db, { kind: 'root', id: 'local:adminroot' }, 'adminroot');
        } catch {}
      }
    `,
    resolveDir: rootDir,
    sourcefile: 'standalone-browser-entry.ts',
    loader: 'ts'
  },
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  define: { 'import.meta.env.DEV': 'false' },
  plugins: [browserCfPlugin],
  outfile: path.join(outDir, 'app/runtime/standalone.js'),
  banner: {
    js: '/* IDS CRM standalone production engine compiled from worker/standalone.ts */'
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
for (const sub of ['demo/templates', 'app/templates']) {
  fs.writeFileSync(path.join(outDir, sub, 'mua-hang.xlsx'), Buffer.from(purchaseTemplate, 'base64'));
  fs.writeFileSync(path.join(outDir, sub, 'cong-no.xlsx'), Buffer.from(debtTemplate, 'base64'));
}

// Scope banners for /demo/ and /app/
const demoScopeCss = `
.demo-scope{display:flex;align-items:center;flex-wrap:wrap;gap:.35rem .9rem;padding:.42rem clamp(1rem,3vw,2.5rem);background:#e6f2eb;color:#285343;border-bottom:1px solid #c9ddd3;font:600 .88rem/1.4 system-ui,sans-serif;letter-spacing:.01em}
.demo-scope button,.demo-scope a.scope-link{appearance:none;background:transparent;border:0;min-height:0;padding:.28rem .05rem;font:inherit;color:#205641;cursor:pointer;text-decoration:underline;text-underline-offset:.17em}
.demo-scope button:focus-visible,.demo-scope a.scope-link:focus-visible{outline:2px solid #276746}
.demo-scope [hidden]{display:none!important}
.demo-scope input[data-invite]{width:min(100%,34rem);padding:.45rem;font-size:1rem}
.demo-scope [data-team-status]:empty,.demo-scope [data-storage-status]:empty{display:none}
@media print{.demo-scope{padding:.25rem 0;background:none;border:0}.demo-scope button,.demo-scope a.scope-link,.demo-scope input,.demo-scope [data-team-status],.demo-scope [data-storage-status]{display:none}}
`;
const demoScopeBar = `<div class="demo-scope" data-demo-scope aria-label="Phạm vi dữ liệu">
<span data-mode>Dữ liệu CRM mẫu</span>
<button type="button" data-share hidden>Sao chép liên kết mời riêng</button>
<button type="button" data-local hidden>Chuyển sang demo cá nhân</button>
<span data-team-status role="status"></span>
</div>`;

const appStorageBar = `<div class="demo-scope" data-app-storage-bar aria-label="Máy chủ dữ liệu IDS CRM">
<span data-storage-label>Máy chủ IDS CRM chính thức · Cơ sở dữ liệu SQLite bền vững</span>
<button type="button" data-export-sqlite>Sao lưu (.sqlite)</button>
<button type="button" data-import-sqlite>Khôi phục (.sqlite)</button>
<input type="file" data-sqlite-input accept=".sqlite,.db,application/vnd.sqlite3,application/octet-stream" hidden>
<a class="scope-link" href="../../#ket-noi-may-chu">Cấu hình máy chủ</a>
<span data-storage-status role="status"></span>
</div>`;

const demoSeedRaw = readStaticAsset('runtime/seed.json', 'demo/runtime/seed.json').toString('utf8').trim();
const prodSeedRaw = fs.readFileSync(path.join(uiDir, 'seed.json'), 'utf8').trim();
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

function rewriteAppLinks(html) {
  return html
    .replaceAll('href="/"', 'href="../../"')
    .replaceAll('href="/login"', 'href="../login/"')
    .replaceAll('href="/accounts"', 'href="../accounts/"')
    .replaceAll('href="/sale"', 'href="../sale/"')
    .replaceAll('href="/director#proposals"', 'href="../director/#proposals"')
    .replaceAll('href="/director"', 'href="../director/"')
    .replaceAll('href="/supervisor"', 'href="../supervisor/"')
    .replaceAll('href="/admin"', 'href="../admin/"');
}

// 5. Build Dashboard workspaces (director, supervisor, admin) from ui/index.html
const indexHtml = fs.readFileSync(path.join(uiDir, 'index.html'), 'utf8');
const styleMatch = /<style>([\s\S]*?)<\/style>/.exec(indexHtml);
const scriptMatch = /<script id="data"[\s\S]*?<\/script><script>([\s\S]*?)<\/script>/.exec(indexHtml);
if (!styleMatch || !scriptMatch) throw new Error('Could not extract style/script from ui/index.html');

const dashboardCss = styleMatch[1].replace('/* IDS_CSS */', () => operationsCss) + '\n' + demoScopeCss;
fs.writeFileSync(path.join(outDir, 'demo/assets/dashboard.css'), dashboardCss);
fs.writeFileSync(path.join(outDir, 'app/assets/dashboard.css'), dashboardCss);

const dashboardJs = scriptMatch[1]
  .replace('/* IDS_PROPOSAL_PHOTOS */', () => proposalPhotos)
  .replace('/* IDS_OPERATIONS */', () => operationsJs)
  .replace('/* IDS_COMMERCE_REPORT */', () => commerceReportJs)
  .replace('/* IDS_EXCEL */', () => commerceExcelJs)
  .replace('/* IDS_COMMERCE_ADMIN */', () => commerceAdminJs)
  .replaceAll("location.replace('/admin')", "location.replace('../admin/')")
  .replaceAll("location.replace('/login')", "location.replace('../login/')");
fs.writeFileSync(path.join(outDir, 'demo/assets/dashboard.js'), dashboardJs);
fs.writeFileSync(path.join(outDir, 'app/assets/dashboard.js'), dashboardJs);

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

  fs.mkdirSync(path.join(outDir, 'app', ws), { recursive: true });
  let appDoc = indexHtml
    .replace('<html lang="vi">', `<html lang="vi" data-workspace="${ws}">`)
    .replace(/<title>.*?<\/title>/, `<title>${titles[ws]}</title>`)
    .replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="../assets/dashboard.css"><meta name="referrer" content="no-referrer"><script src="../runtime/app-client.js"></script>')
    .replace('</header>', '</header>' + appStorageBar)
    .replace('__IDS_SEED__', () => JSON.stringify(JSON.parse(prodSeedRaw)))
    .replace(/<script>'use strict';[\s\S]*?<\/script>/, '<script src="../assets/dashboard.js"></script>');
  appDoc = rewriteAppLinks(appDoc);
  fs.writeFileSync(path.join(outDir, 'app', ws, 'index.html'), appDoc);
}

// 6. Build Sale workspace (demo/sale/ and app/sale/) from ui/sale.html
const saleHtml = fs.readFileSync(path.join(uiDir, 'sale.html'), 'utf8');
const saleStyle = /<style>([\s\S]*?)<\/style>/.exec(saleHtml);
const saleScript = /<script>\s*'use strict';([\s\S]*?)<\/script>/.exec(saleHtml);
if (!saleStyle || !saleScript) throw new Error('Could not extract style/script from ui/sale.html');

const saleCssCombined = saleStyle[1] + '\n' + demoScopeCss;
const saleJsCombined =
  "'use strict';\n" +
  saleScript[1]
    .replace('/* IDS_PROPOSAL_PHOTOS */', () => proposalPhotos)
    .replaceAll("location.replace('/login')", "location.replace('../login/')");
fs.writeFileSync(path.join(outDir, 'demo/assets/sale.css'), saleCssCombined);
fs.writeFileSync(path.join(outDir, 'demo/assets/sale.js'), saleJsCombined);
fs.writeFileSync(path.join(outDir, 'app/assets/sale.css'), saleCssCombined);
fs.writeFileSync(path.join(outDir, 'app/assets/sale.js'), saleJsCombined);

fs.mkdirSync(path.join(outDir, 'demo/sale'), { recursive: true });
let saleDoc = saleHtml
  .replace('<html lang="vi">', '<html lang="vi" data-workspace="sale" data-demo="true">')
  .replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="../assets/sale.css"><meta name="referrer" content="no-referrer"><script src="../runtime/team.js"></script><script src="../runtime/client.js"></script>')
  .replace('</header>', '</header>' + demoScopeBar)
  .replace(/<script>\s*'use strict';[\s\S]*?<\/script>/, '<script src="../assets/sale.js"></script>');
saleDoc = rewriteDemoLinks(saleDoc);
fs.writeFileSync(path.join(outDir, 'demo/sale/index.html'), saleDoc);

fs.mkdirSync(path.join(outDir, 'app/sale'), { recursive: true });
let appSaleDoc = saleHtml
  .replace('<html lang="vi">', '<html lang="vi" data-workspace="sale">')
  .replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="../assets/sale.css"><meta name="referrer" content="no-referrer"><script src="../runtime/app-client.js"></script>')
  .replace('</header>', '</header>' + appStorageBar)
  .replace(/<script>\s*'use strict';[\s\S]*?<\/script>/, '<script src="../assets/sale.js"></script>');
appSaleDoc = rewriteAppLinks(appSaleDoc);
fs.writeFileSync(path.join(outDir, 'app/sale/index.html'), appSaleDoc);

// 7. Build Admin Root workspace (demo/accounts/ and app/accounts/) from ui/accounts.html
const accHtml = fs.readFileSync(path.join(uiDir, 'accounts.html'), 'utf8');
const accStyle = /<style>([\s\S]*?)<\/style>/.exec(accHtml);
const accScript = /<script>\s*'use strict';([\s\S]*?)<\/script>/.exec(accHtml);
if (!accStyle || !accScript) throw new Error('Could not extract style/script from ui/accounts.html');

const accCssCombined = accStyle[1] + '\n' + demoScopeCss;
const accJsCombined = "'use strict';\n" + accScript[1].replaceAll("location.replace('/login')", "location.replace('../login/')");
fs.writeFileSync(path.join(outDir, 'demo/assets/accounts.css'), accCssCombined);
fs.writeFileSync(path.join(outDir, 'demo/assets/accounts.js'), accJsCombined);
fs.writeFileSync(path.join(outDir, 'app/assets/accounts.css'), accCssCombined);
fs.writeFileSync(path.join(outDir, 'app/assets/accounts.js'), accJsCombined);

fs.mkdirSync(path.join(outDir, 'demo/accounts'), { recursive: true });
let accDoc = accHtml
  .replace('<html lang="vi">', '<html lang="vi" data-workspace="accounts" data-demo="true">')
  .replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="../assets/accounts.css"><meta name="referrer" content="no-referrer"><script src="../runtime/team.js"></script><script src="../runtime/client.js"></script>')
  .replace('</header>', '</header>' + demoScopeBar)
  .replace(/<script>\s*'use strict';[\s\S]*?<\/script>/, '<script src="../assets/accounts.js"></script>');
accDoc = rewriteDemoLinks(accDoc);
fs.writeFileSync(path.join(outDir, 'demo/accounts/index.html'), accDoc);

fs.mkdirSync(path.join(outDir, 'app/accounts'), { recursive: true });
let appAccDoc = accHtml
  .replace('<html lang="vi">', '<html lang="vi" data-workspace="accounts">')
  .replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="../assets/accounts.css"><meta name="referrer" content="no-referrer"><script src="../runtime/app-client.js"></script>')
  .replace('</header>', '</header>' + appStorageBar)
  .replace(/<script>\s*'use strict';[\s\S]*?<\/script>/, '<script src="../assets/accounts.js"></script>');
appAccDoc = rewriteAppLinks(appAccDoc);
fs.writeFileSync(path.join(outDir, 'app/accounts/index.html'), appAccDoc);

// 8. Build Production Login & Bootstrap page (app/login/index.html and app/index.html) from ui/login.html
const rawLoginHtml = fs.readFileSync(path.join(uiDir, 'login.html'), 'utf8');
let appLoginDoc = rewriteAppLinks(rawLoginHtml)
  .replace('</style>', demoScopeCss + '\n</style>')
  .replace('</head>', '<script src="../runtime/app-client.js"></script></head>')
  .replace('</header>', '</header>' + appStorageBar)
  .replace(
    "const paths={sale:'/sale',supervisor:'/supervisor',director:'/director',saleadmin:'/admin',root:'/accounts'};",
    "const paths={sale:'../sale/',supervisor:'../supervisor/',director:'../director/',saleadmin:'../admin/',root:'../accounts/'};"
  )
  .replace(
    "let preferredReturn=params.get('return_to')||'';",
    "const rawRet=params.get('return_to')||''; const retMap={'/sale':'../sale/','/supervisor':'../supervisor/','/director':'../director/','/admin':'../admin/','/accounts':'../accounts/'}; let preferredReturn=retMap[rawRet]||rawRet;"
  )
  .replace(
    "location.replace(paths[role]||'/login');",
    "location.replace(paths[role]||'../login/');"
  )
  .replace(
    ": (paths[role]||'/login');",
    ": (paths[role]||'../login/');"
  );
fs.writeFileSync(path.join(outDir, 'app/login/index.html'), appLoginDoc);
fs.writeFileSync(
  path.join(outDir, 'app/index.html'),
  '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=./login/"><title>IDS CRM</title><script>location.replace("./login/" + location.search + location.hash);</script></head><body></body></html>'
);

console.log(`Built GitHub Pages bundle (production /app/ with 6 starter accounts + 5 demo roles + landing page) into ${outDir}`);

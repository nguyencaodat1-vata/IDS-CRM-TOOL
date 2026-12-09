import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.resolve(rootDir, 'dist-netlify');
const esbuild = await import('esbuild');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(path.join(outDir, 'public'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'functions'), { recursive: true });
fs.writeFileSync(path.join(outDir, 'public/.keep'), '');

function ensureGhPagesRef() {
  try {
    execFileSync('git', ['rev-parse', '--verify', 'origin/gh-pages'], { cwd: rootDir, stdio: 'ignore' });
    return;
  } catch {}
  try {
    execFileSync('git', ['fetch', 'origin', 'gh-pages:refs/remotes/origin/gh-pages'], {
      cwd: rootDir,
      stdio: 'inherit'
    });
  } catch {
    const pubRepo = ['https:', '', 'github.com', 'nguyencaodat1-vata', 'IDS-CRM-TOOL.git'].join('/');
    execFileSync('git', ['fetch', pubRepo, 'gh-pages:refs/remotes/origin/gh-pages'], {
      cwd: rootDir,
      stdio: 'inherit'
    });
  }
}

ensureGhPagesRef();

const sqlWasmJs = execFileSync('git', ['show', 'origin/gh-pages:demo/runtime/sql-wasm.js'], {
  cwd: rootDir,
  encoding: 'utf8',
  maxBuffer: 16 * 1024 * 1024
});
const sqlWasmBin = execFileSync('git', ['show', 'origin/gh-pages:demo/runtime/sql-wasm.wasm'], {
  cwd: rootDir,
  maxBuffer: 16 * 1024 * 1024
});

const virtualPlugin = {
  name: 'netlify-crm-virtuals',
  setup(build) {
    build.onResolve({ filter: /^cloudflare:workers$/ }, () => ({
      path: 'cloudflare:workers',
      namespace: 'cf-shim'
    }));
    build.onLoad({ filter: /.*/, namespace: 'cf-shim' }, () => ({
      contents: `
        import { AsyncLocalStorage } from 'node:async_hooks';
        export const envStorage = new AsyncLocalStorage();
        export const env = new Proxy({}, {
          get(_, prop) { return envStorage.getStore()?.[prop]; },
          set(_, prop, val) { const s = envStorage.getStore(); if (s) s[prop] = val; return true; }
        });
      `,
      loader: 'js'
    }));

    build.onResolve({ filter: /^virtual:sql-wasm-js$/ }, () => ({
      path: 'virtual:sql-wasm-js',
      namespace: 'sql-wasm-js'
    }));
    build.onLoad({ filter: /.*/, namespace: 'sql-wasm-js' }, () => ({
      contents: sqlWasmJs.replace(/if\s*\(typeof exports === 'object'[\s\S]*?export default initSqlJs;/, 'export default initSqlJs;'),
      loader: 'js'
    }));

    build.onResolve({ filter: /^virtual:sql-runtime$/ }, () => ({
      path: 'virtual:sql-runtime',
      namespace: 'sql-runtime'
    }));
    build.onLoad({ filter: /.*/, namespace: 'sql-runtime' }, () => ({
      contents: `
        import initSqlJs from 'virtual:sql-wasm-js';
        const WASM_B64 = ${JSON.stringify(sqlWasmBin.toString('base64'))};
        let enginePromise = null;
        export function getSqlEngine() {
          if (!enginePromise) {
            const wasmBinary = Buffer.from(WASM_B64, 'base64');
            enginePromise = initSqlJs({ wasmBinary });
          }
          return enginePromise;
        }
        const SCHEMA = 'CREATE TABLE IF NOT EXISTS crm_records (kind TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, version INTEGER NOT NULL, PRIMARY KEY (kind, id)); CREATE TABLE IF NOT EXISTS crm_blobs (key TEXT PRIMARY KEY NOT NULL, body TEXT NOT NULL, updated_at TEXT NOT NULL);';
        export function openDatabaseBindings(SQL, initialBytes) {
          const sql = initialBytes && initialBytes.byteLength > 0 ? new SQL.Database(initialBytes) : new SQL.Database();
          sql.run(SCHEMA);
          let writeCount = 0;
          function statement(text, params = []) {
            return {
              bind(...values) { return statement(text, values); },
              async all() {
                const stmt = sql.prepare(text);
                try {
                  stmt.bind(params);
                  const results = [];
                  while (stmt.step()) results.push(stmt.getAsObject());
                  return { results, success: true, meta: { changes: 0 } };
                } finally { stmt.free(); }
              },
              async first(column) {
                const { results } = await this.all();
                if (!results.length) return null;
                return column ? results[0][column] : results[0];
              },
              async run() {
                sql.run(text, params);
                const changes = sql.getRowsModified();
                if (changes > 0) writeCount += changes;
                return { results: [], success: true, meta: { changes } };
              }
            };
          }
          const DB = {
            prepare: text => statement(text),
            async batch(items) {
              sql.run('SAVEPOINT crm_batch');
              try {
                const out = [];
                for (const item of items) out.push(await item.run());
                sql.run('RELEASE crm_batch');
                return out;
              } catch (error) {
                sql.run('ROLLBACK TO crm_batch');
                sql.run('RELEASE crm_batch');
                throw error;
              }
            }
          };
          return { DB, sql, getWriteCount: () => writeCount };
        }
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
  entryPoints: [path.join(rootDir, 'netlify/crm-entry.mjs')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node18',
  minify: true,
  banner: {
    js: "import { createRequire as __idsCreateRequire } from 'node:module'; import { dirname as __idsDirname } from 'node:path'; import { fileURLToPath as __idsUrlToPath } from 'node:url'; const require = __idsCreateRequire(import.meta.url); const __filename = __idsUrlToPath(import.meta.url); import { webcrypto as __idsWebCrypto } from 'node:crypto'; import { File as __idsFile } from 'node:buffer'; globalThis.crypto ??= __idsWebCrypto; globalThis.File ??= __idsFile; const __dirname = __idsDirname(__filename);"
  },
  define: {
    'import.meta.env.DEV': 'false'
  },
  plugins: [virtualPlugin],
  outfile: path.join(outDir, 'functions/crm.mjs')
});

const stat = fs.statSync(path.join(outDir, 'functions/crm.mjs'));
console.log(`Built single-file Netlify CRM backend into dist-netlify/functions/crm.mjs (${(stat.size / 1024).toFixed(1)} KB)`);

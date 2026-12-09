import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.resolve(rootDir, 'dist-worker');
const esbuild = await import('esbuild');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const rawPlugin = {
  name: 'vite-raw-loader',
  setup(build) {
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
  entryPoints: [path.join(rootDir, 'worker/standalone.ts')],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  external: ['cloudflare:workers'],
  define: {
    'import.meta.env.DEV': 'false'
  },
  plugins: [rawPlugin],
  outfile: path.join(outDir, 'index.js')
});

const stat = fs.statSync(path.join(outDir, 'index.js'));
console.log(`Built standalone Cloudflare Worker into dist-worker/index.js (${(stat.size / 1024).toFixed(1)} KB)`);

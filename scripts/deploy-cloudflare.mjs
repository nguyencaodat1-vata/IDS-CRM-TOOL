import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const wranglerBin = path.join(rootDir, 'node_modules/wrangler/bin/wrangler.js');
const PLACEHOLDER_ID = '00000000-0000-0000-0000-000000000000';

function runWrangler(args, { capture = false, allowFail = false } = {}) {
  const res = spawnSync(process.execPath, [wranglerBin, ...args], {
    cwd: rootDir,
    encoding: 'utf8',
    stdio: capture ? ['ignore', 'pipe', 'pipe'] : 'inherit',
    env: { ...process.env, CI: 'true' }
  });
  if (res.status !== 0 && !allowFail) {
    if (capture) {
      process.stderr.write(res.stdout || '');
      process.stderr.write(res.stderr || '');
    }
    throw new Error(`Wrangler command failed: wrangler ${args.join(' ')}`);
  }
  return res;
}

// 1. Build standalone Worker bundle
execFileSync(process.execPath, [path.join(__dirname, 'build-worker.mjs')], {
  cwd: rootDir,
  stdio: 'inherit'
});

const rawConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'wrangler.jsonc'), 'utf8'));
const dbEntry = rawConfig.d1_databases?.[0];
const dbName = dbEntry?.database_name || 'ids-crm-db';
let dbId = (process.env.IDS_D1_DATABASE_ID || dbEntry?.database_id || '').trim();

// 2. Auto-discover or auto-create D1 database when database_id is still placeholder
if (!dbId || dbId === PLACEHOLDER_ID) {
  console.log(`Đang kiểm tra cơ sở dữ liệu Cloudflare D1 "${dbName}"...`);
  const listRes = runWrangler(['d1', 'list', '--json'], { capture: true });
  const list = JSON.parse(listRes.stdout || '[]');
  const existing = Array.isArray(list) ? list.find(d => d.name === dbName) : null;
  if (existing?.uuid) {
    dbId = existing.uuid;
    console.log(`Đã tìm thấy D1 "${dbName}" (${dbId}).`);
  } else {
    console.log(`Chưa có D1 "${dbName}", đang tự động khởi tạo trên Cloudflare...`);
    const createRes = runWrangler(['d1', 'create', dbName], { capture: true });
    const combined = `${createRes.stdout || ''}\n${createRes.stderr || ''}`;
    const match = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i.exec(combined);
    if (!match) {
      process.stderr.write(combined);
      throw new Error('Không đọc được database_id sau khi tạo D1.');
    }
    dbId = match[0];
    console.log(`Đã tạo mới D1 "${dbName}" (${dbId}).`);
  }
}

// 3. Auto-detect R2 availability; bind R2 bucket if enabled, else fall back cleanly to D1 photo storage
const bucketName = process.env.IDS_R2_BUCKET_NAME || 'ids-crm-photos';
let r2Enabled = false;
const r2List = runWrangler(['r2', 'bucket', 'list'], { capture: true, allowFail: true });
if (r2List.status === 0) {
  const out = `${r2List.stdout || ''}\n${r2List.stderr || ''}`;
  if (!out.includes(bucketName)) {
    const created = runWrangler(['r2', 'bucket', 'create', bucketName], { capture: true, allowFail: true });
    r2Enabled = created.status === 0;
  } else {
    r2Enabled = true;
  }
}
if (r2Enabled) {
  console.log(`Đã bật lưu trữ ảnh Cloudflare R2 (${bucketName}).`);
} else {
  console.log('Tài khoản chưa bật R2 — Worker sẽ tự động lưu ảnh nén JPEG trực tiếp trong bảng D1 crm_blobs.');
}

// 4. Write ephemeral deploy config (cleaned up in finally)
const tempConfigPath = path.join(rootDir, '.wrangler.deploy.json');
const deployConfig = {
  ...rawConfig,
  build: undefined,
  d1_databases: [
    {
      binding: 'DB',
      database_name: dbName,
      database_id: dbId,
      migrations_dir: 'drizzle'
    }
  ],
  ...(r2Enabled
    ? {
        r2_buckets: [
          {
            binding: 'BUCKET',
            bucket_name: bucketName
          }
        ]
      }
    : {})
};

fs.writeFileSync(tempConfigPath, JSON.stringify(deployConfig, null, 2));
try {
  console.log('Đang áp dụng cấu trúc bảng D1...');
  runWrangler(['d1', 'migrations', 'apply', dbName, '--remote', '--config', tempConfigPath], { allowFail: true });

  console.log('Đang triển khai Worker ids-crm-tool lên Cloudflare...');
  const deployRes = runWrangler(['deploy', '--config', tempConfigPath], { capture: true });
  const output = `${deployRes.stdout || ''}\n${deployRes.stderr || ''}`;
  process.stdout.write(output);

  const urlMatch = /https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev/i.exec(output);
  if (urlMatch && process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `worker_url=${urlMatch[0]}\n`);
  }
} finally {
  fs.rmSync(tempConfigPath, { force: true });
}

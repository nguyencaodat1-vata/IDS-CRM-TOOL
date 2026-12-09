// Browser storage for the public demo. The business routes use the same SQL as the CRM.
import initSqlJs from './sql-wasm.js';

const key = 'workspace';
const repositoryName = 'ids-crm-production-v1';
const schema = 'CREATE TABLE IF NOT EXISTS crm_records(kind TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, version INTEGER NOT NULL, PRIMARY KEY(kind,id)); CREATE TABLE IF NOT EXISTS crm_blobs(key TEXT PRIMARY KEY NOT NULL, body TEXT NOT NULL, updated_at TEXT NOT NULL);';
let repositoryPromise;
let enginePromise;
let queue = Promise.resolve();

function repository() {
  if (!repositoryPromise) {
    repositoryPromise = new Promise((resolve, reject) => {
      const opening = indexedDB.open(repositoryName, 1);
      opening.onupgradeneeded = () => {
        opening.result.createObjectStore('database');
        opening.result.createObjectStore('attachments');
      };
      opening.onsuccess = () => {
        const store = opening.result;
        store.onversionchange = () => {
          store.close();
          repositoryPromise = undefined;
        };
        resolve(store);
      };
      opening.onerror = () => reject(opening.error);
      opening.onblocked = () => reject(new Error('Đóng các thẻ demo cũ rồi thử lại.'));
    }).catch(error => {
      repositoryPromise = undefined;
      throw error;
    });
  }
  return repositoryPromise;
}

function readItem(store, table, id) {
  return new Promise((resolve, reject) => {
    const request = store.transaction(table, 'readonly').objectStore(table).get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function persist(store, version, snapshot, files) {
  return new Promise((resolve, reject) => {
    const tx = store.transaction(['database', 'attachments'], 'readwrite');
    const database = tx.objectStore('database');
    const attachments = tx.objectStore('attachments');
    const prior = database.get(key);
    let conflict;
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(conflict || tx.error || new Error('Trình duyệt chưa lưu được thay đổi.'));
    prior.onsuccess = () => {
      if ((prior.result?.revision || 0) !== version) {
        conflict = Object.assign(new Error('Dữ liệu demo đã đổi ở thẻ khác. Hãy tải lại rồi lưu lại.'), { status: 409 });
        tx.abort();
        return;
      }
      database.put({ revision: version + 1, snapshot }, key);
      for (const [name, file] of files) {
        if (file === null) attachments.delete(name);
        else attachments.put(file, name);
      }
    };
  });
}

function totalChanges(sql) {
  return sql.exec('SELECT total_changes()')[0].values[0][0];
}

class Statement {
  constructor(sql, text, values = []) {
    this.sql = sql;
    this.text = text;
    this.values = values;
  }
  bind(...values) {
    return new Statement(this.sql, this.text, values);
  }
  execute() {
    const before = totalChanges(this.sql);
    const prepared = this.sql.prepare(this.text);
    const results = [];
    try {
      prepared.bind(this.values);
      while (prepared.step()) results.push(prepared.getAsObject());
    } finally {
      prepared.free();
    }
    return { success: true, results, meta: { changes: totalChanges(this.sql) - before } };
  }
  async first(column) {
    const row = this.execute().results[0];
    if (!row) return null;
    return column === undefined ? row : row[column];
  }
  async all() { return this.execute(); }
  async run() { return this.execute(); }
}

function d1(sql) {
  return {
    prepare(text) { return new Statement(sql, text); },
    async batch(statements) {
      sql.run('BEGIN');
      try {
        const results = statements.map(statement => statement.execute());
        sql.run('COMMIT');
        return results;
      } catch (error) {
        sql.run('ROLLBACK');
        throw error;
      }
    }
  };
}

function bucket(get, files) {
  return {
    async put(name, body, options) {
      const blob = body instanceof Blob ? body : await new Response(body).blob();
      const contentType = options?.httpMetadata?.contentType || blob.type;
      files.set(name, { blob, contentType });
      return { key: name, size: blob.size };
    },
    async get(name) {
      const file = files.has(name) ? files.get(name) : await get(name);
      if (!file) return null;
      return { body: file.blob, size: file.blob.size, httpMetadata: { contentType: file.contentType } };
    },
    async delete(names) {
      for (const name of Array.isArray(names) ? names : [names]) files.set(name, null);
    }
  };
}

export function createMemoryBindings(SQL, snapshot, readAttachment = async () => null) {
  const sql = snapshot ? new SQL.Database(snapshot) : new SQL.Database();
  sql.run(schema);
  const attachments = new Map();
  return { DB: d1(sql), BUCKET: bucket(readAttachment, attachments), sql, attachments };
}

async function run(work, initialize) {
  if (!enginePromise) {
    enginePromise = initSqlJs({ locateFile: name => new URL(name, import.meta.url).href })
      .catch(error => { enginePromise = undefined; throw error; });
  }
  const [SQL, store] = await Promise.all([enginePromise, repository()]);
  const prior = await readItem(store, 'database', key);
  const scope = createMemoryBindings(SQL, prior?.snapshot, name => readItem(store, 'attachments', name));
  const { DB, BUCKET, sql, attachments } = scope;
  try {
    if (!prior && initialize) await initialize({ DB, BUCKET });
    const result = await work({ DB, BUCKET });
    if (!prior || totalChanges(sql) || attachments.size) {
      await persist(store, prior?.revision || 0, sql.export(), attachments);
    }
    return result;
  } finally {
    sql.close();
  }
}

// Web Locks serialize whole requests across tabs. The revision check also protects
// browsers that only serialize within one tab. Writes and photos commit together.
export function withProductionDatabase(work, initialize) {
  if (globalThis.navigator?.locks?.request) {
    return navigator.locks.request(repositoryName, () => run(work, initialize));
  }
  const next = queue.then(() => run(work, initialize));
  queue = next.catch(() => {});
  return next;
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

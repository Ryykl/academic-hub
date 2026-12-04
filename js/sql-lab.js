/* Academic Hub SQL lab: menjalankan latihan SQL di browser dengan sql.js (SQLite) dan
 * menerjemahkan perintah MySQL/MariaDB yang dipakai di kelas (create database, use, show tables,
 * desc, rename table, alter table ... change/add/drop primary key, auto_increment).
 * Satu "database MySQL" = satu database SQLite in-memory. Semua berjalan lokal; tidak ada server.
 * Keterbatasan: simulator, bukan MariaDB asli. Tipe data tidak diubah oleh ALTER ... CHANGE/MODIFY.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AH_SQL_LAB = api;
})(typeof window !== 'undefined' ? window : globalThis, function (root) {
  'use strict';

  const ENGINE_URL = 'js/vendor/sql-wasm-inline.js';
  const BUILTIN_DBS = ['information_schema', 'mysql', 'performance_schema'];
  const MAX_ROWS = 100;
  const TEXT_TYPES = /^(char|varchar|text|tinytext|mediumtext|longtext)$/i;
  let enginePromise = null;
  let engineFactory = null;

  function setEngine(factory) { engineFactory = factory; enginePromise = null; }

  function loadEngine() {
    if (enginePromise) return enginePromise;
    enginePromise = new Promise((resolve, reject) => {
      const start = () => Promise.resolve(root.initSqlJs()).then(resolve, reject);
      if (engineFactory) { Promise.resolve(engineFactory()).then(resolve, reject); return; }
      if (typeof root.initSqlJs === 'function') { start(); return; }
      if (typeof document === 'undefined') { reject(new Error('Mesin SQL belum diatur.')); return; }
      const script = document.createElement('script');
      script.src = ENGINE_URL;
      script.onload = start;
      script.onerror = () => reject(new Error('Mesin SQL (js/vendor/sql-wasm-inline.js) tidak dapat dimuat.'));
      document.head.appendChild(script);
    }).catch(error => { enginePromise = null; throw error; });
    return enginePromise;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function normalizeQuotes(text) {
    return String(text || '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
  }

  /* Pecah skrip menjadi perintah, menghormati kutip dan komentar (-- , #, bintang-garis-miring). */
  function splitStatements(text) {
    const source = normalizeQuotes(text);
    const out = [];
    let buffer = '';
    let quote = null;
    const flush = () => { const s = buffer.trim(); if (s) out.push(s); buffer = ''; };
    for (let i = 0; i < source.length; i++) {
      const ch = source[i];
      const next = source[i + 1];
      if (quote) {
        buffer += ch;
        if (ch === '\\' && quote !== '`' && next !== undefined) { buffer += next; i++; continue; }
        if (ch === quote) {
          if (source[i + 1] === quote) { buffer += quote; i++; continue; }
          quote = null;
        }
        continue;
      }
      if (ch === "'" || ch === '"' || ch === '`') { quote = ch; buffer += ch; continue; }
      if ((ch === '-' && next === '-' && /\s|^$/.test(source[i + 2] || ' ')) || ch === '#') {
        while (i < source.length && source[i] !== '\n') i++;
        buffer += '\n';
        continue;
      }
      if (ch === '/' && next === '*') {
        const end = source.indexOf('*/', i + 2);
        i = end < 0 ? source.length : end + 1;
        buffer += ' ';
        continue;
      }
      if (ch === ';') { flush(); continue; }
      buffer += ch;
    }
    flush();
    return out;
  }

  /* Pecah pada koma tingkat atas (di luar kurung dan kutip). */
  function splitTop(text) {
    const parts = [];
    let depth = 0, quote = null, cur = '';
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (quote) { cur += ch; if (ch === quote) quote = null; continue; }
      if (ch === "'" || ch === '"' || ch === '`') { quote = ch; cur += ch; continue; }
      if (ch === '(') depth++;
      if (ch === ')') depth--;
      if (ch === ',' && depth === 0) { parts.push(cur.trim()); cur = ''; continue; }
      cur += ch;
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }

  const unq = name => String(name).replace(/^`|`$/g, '');
  const q = name => '`' + unq(name) + '`';

  /* ---- Pesan galat bergaya MySQL ---- */
  function mysqlError(message, ctx) {
    const m = String(message || '');
    let r;
    if ((r = m.match(/no such table: (?:\w+\.)?(.+)/))) return `ERROR 1146 (42S02): Table '${ctx.db}.${r[1]}' doesn't exist`;
    if ((r = m.match(/no such column: (?:\w+\.)?(.+)/))) return `ERROR 1054 (42S22): Unknown column '${r[1]}' in 'field list'`;
    if ((r = m.match(/table (.+) already exists/))) return `ERROR 1050 (42S01): Table '${unq(r[1])}' already exists`;
    if ((r = m.match(/UNIQUE constraint failed: (.+)/))) return `ERROR 1062 (23000): Duplicate entry for key '${r[1].split('.').pop()}'`;
    if ((r = m.match(/NOT NULL constraint failed: (.+)/))) return `ERROR 1048 (23000): Column '${r[1].split('.').pop()}' cannot be null`;
    if ((r = m.match(/has (\d+) columns but (\d+) values were supplied/))) return `ERROR 1136 (21S01): Column count doesn't match value count at row 1`;
    if ((r = m.match(/(\d+) values for (\d+) columns/))) return `ERROR 1136 (21S01): Column count doesn't match value count at row 1`;
    if ((r = m.match(/near "([^"]*)": syntax error/))) return `ERROR 1064 (42000): You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near '${r[1]}'`;
    if (/Multiple primary key/.test(m)) return 'ERROR 1068 (42000): Multiple primary key defined';
    if (/syntax error/.test(m)) return 'ERROR 1064 (42000): You have an error in your SQL syntax';
    return 'ERROR: ' + m;
  }

  /* ---- Terjemahan definisi kolom MySQL -> SQLite ---- */
  function translateColumn(def) {
    let text = def.trim();
    let autoinc = false;
    if (/\bauto_increment\b/i.test(text)) { autoinc = true; text = text.replace(/\bauto_increment\b/ig, ''); }
    text = text.replace(/\bunsigned\b/ig, '').replace(/\bzerofill\b/ig, '')
      .replace(/\bcomment\s+'(?:[^'\\]|\\.)*'/ig, '')
      .replace(/\bon\s+update\s+current_timestamp(\(\))?/ig, '')
      .replace(/\bcharacter\s+set\s+\w+/ig, '')
      .replace(/\s+/g, ' ').trim();
    const m = text.match(/^(`[^`]+`|[\w$]+)\s*(.*)$/);
    if (!m) return { sql: text, name: null, autoinc };
    const name = unq(m[1]);
    let rest = m[2];
    const t = rest.match(/^(enum|set)\s*\((?:[^)]*)\)/i);
    let typeWord;
    if (t) { rest = 'TEXT' + rest.slice(t[0].length); typeWord = 'text'; }
    else { const tw = rest.match(/^(\w+)/); typeWord = tw ? tw[1] : ''; }
    if (autoinc) {
      rest = rest.replace(/^\w+\s*(\([^)]*\))?/, '').replace(/\bprimary\s+key\b/i, '').trim();
      return { sql: `${q(name)} INTEGER PRIMARY KEY AUTOINCREMENT ${rest}`.trim(), name, autoinc: true };
    }
    if (TEXT_TYPES.test(typeWord) && !/\bcollate\b/i.test(rest)) rest += ' COLLATE NOCASE';
    return { sql: `${q(name)} ${rest}`.trim(), name, autoinc: false };
  }

  function translateCreateTable(stmt) {
    const head = stmt.match(/^create\s+(?:temporary\s+)?table\s+(if\s+not\s+exists\s+)?(`[^`]+`|[\w$]+)\s*\(/i);
    if (!head) return null;
    const open = stmt.indexOf('(', head[0].length - 1);
    const close = stmt.lastIndexOf(')');
    if (close <= open) return null;
    const parts = splitTop(stmt.slice(open + 1, close));
    const cols = [];
    let pk = null;
    let autoCol = null;
    const extras = [];
    for (const part of parts) {
      if (/^primary\s+key\b/i.test(part)) {
        const cs = part.match(/\(([^)]*)\)/);
        pk = cs ? cs[1].split(',').map(s => unq(s.trim().split(/\s+/)[0])) : [];
      } else if (/^((unique\s+)?(key|index)|fulltext|constraint\s+\S+\s+(?!foreign))/i.test(part)) {
        continue;
      } else if (/^(foreign\s+key|constraint)/i.test(part)) {
        extras.push(part);
      } else {
        const col = translateColumn(part);
        if (col.autoinc) autoCol = col.name;
        if (/\bprimary\s+key\b/i.test(part) && !col.autoinc) {
          pk = [col.name];
          col.sql = col.sql.replace(/\bprimary\s+key\b/i, '').trim();
        }
        cols.push(col.sql);
      }
    }
    const lines = cols.slice();
    if (pk && !(autoCol && pk.length === 1 && pk[0] === autoCol)) lines.push(`PRIMARY KEY (${pk.map(q).join(', ')})`);
    lines.push(...extras);
    return `CREATE TABLE ${head[1] || ''}${q(head[2])} (\n  ${lines.join(',\n  ')}\n)`;
  }

  /* Bangun ulang tabel dengan primary key baru (SQLite tidak punya ALTER ... PRIMARY KEY). */
  function rebuildTable(db, table, pkCols) {
    const res = db.exec(`SELECT sql FROM sqlite_master WHERE type='table' AND name=${sqlString(unq(table))}`);
    if (!res.length) throw new Error('no such table: ' + unq(table));
    const sql = res[0].values[0][0];
    const open = sql.indexOf('(');
    const close = sql.lastIndexOf(')');
    const parts = splitTop(sql.slice(open + 1, close))
      .filter(p => !/^primary\s+key\b/i.test(p))
      .map(p => p.replace(/\bprimary\s+key\b/ig, '').replace(/\bautoincrement\b/ig, '').replace(/\s+/g, ' ').trim());
    if (pkCols && pkCols.length) parts.push(`PRIMARY KEY (${pkCols.map(q).join(', ')})`);
    const tmp = q(unq(table) + '__rebuild');
    db.exec(`CREATE TABLE ${tmp} (${parts.join(', ')})`);
    db.exec(`INSERT INTO ${tmp} SELECT * FROM ${q(table)}`);
    db.exec(`DROP TABLE ${q(table)}`);
    db.exec(`ALTER TABLE ${tmp} RENAME TO ${q(table)}`);
  }

  function sqlString(s) { return "'" + String(s).replace(/'/g, "''") + "'"; }

  function currentPk(db, table) {
    const info = db.exec(`PRAGMA table_info(${q(table)})`);
    if (!info.length) throw new Error('no such table: ' + unq(table));
    return info[0].values.filter(r => r[5] > 0).sort((a, b) => a[5] - b[5]).map(r => r[1]);
  }

  function tableResult(columns, rows) {
    const truncated = rows.length > MAX_ROWS;
    return { type: 'table', columns, rows: truncated ? rows.slice(0, MAX_ROWS) : rows, total: rows.length, truncated };
  }

  /* ---- Sesi: banyak "database MySQL", masing-masing satu database SQLite ---- */
  class Session {
    constructor(SQL) { this.SQL = SQL; this.dbs = new Map(); this.current = null; }

    db() {
      if (!this.current) throw new Error('NODB');
      return this.dbs.get(this.current);
    }

    close() { for (const d of this.dbs.values()) d.close(); this.dbs.clear(); this.current = null; }

    runStatement(stmt) {
      const s = stmt.trim().replace(/\s+/g, ' ');
      let m;
      try {
        if ((m = s.match(/^create\s+(?:database|schema)\s+(if\s+not\s+exists\s+)?(`[^`]+`|[\w$]+)$/i))) {
          const name = unq(m[2]);
          if (this.dbs.has(name) || BUILTIN_DBS.includes(name.toLowerCase())) {
            if (m[1]) return { type: 'ok', message: 'Query OK, 0 rows affected, 1 warning' };
            return { type: 'error', message: `ERROR 1007 (HY000): Can't create database '${name}'; database exists` };
          }
          this.dbs.set(name, new this.SQL.Database());
          return { type: 'ok', message: 'Query OK, 1 row affected' };
        }
        if ((m = s.match(/^drop\s+(?:database|schema)\s+(if\s+exists\s+)?(`[^`]+`|[\w$]+)$/i))) {
          const name = unq(m[2]);
          if (!this.dbs.has(name)) {
            if (m[1]) return { type: 'ok', message: 'Query OK, 0 rows affected, 1 warning' };
            return { type: 'error', message: `ERROR 1008 (HY000): Can't drop database '${name}'; database doesn't exist` };
          }
          this.dbs.get(name).close(); this.dbs.delete(name);
          if (this.current === name) this.current = null;
          return { type: 'ok', message: 'Query OK, 0 rows affected' };
        }
        if ((m = s.match(/^use\s+(`[^`]+`|[\w$]+)$/i))) {
          const name = unq(m[1]);
          if (!this.dbs.has(name)) return { type: 'error', message: `ERROR 1049 (42000): Unknown database '${name}'` };
          this.current = name;
          return { type: 'ok', message: 'Database changed' };
        }
        if (/^show\s+(databases|schemas)$/i.test(s)) {
          const names = [...BUILTIN_DBS.slice(0, 1), ...[...this.dbs.keys()], ...BUILTIN_DBS.slice(1)].sort((a, b) => a.toLowerCase() < b.toLowerCase() ? -1 : 1);
          return tableResult(['Database'], names.map(n => [n]));
        }
        if (/^select\s+database\s*\(\s*\)$/i.test(s)) return tableResult(['database()'], [[this.current === null ? 'NULL' : this.current]]);
        if (/^select\s+version\s*\(\s*\)$/i.test(s)) return tableResult(['version()'], [['10.4.32-MariaDB (simulasi)']]);

        const db = this.db();

        if (/^show\s+tables$/i.test(s)) {
          const r = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '%__rebuild' ORDER BY name");
          return tableResult([`Tables_in_${this.current}`], r.length ? r[0].values : []);
        }
        if ((m = s.match(/^(?:desc|describe|show\s+(?:full\s+)?columns\s+from|show\s+fields\s+from)\s+(`[^`]+`|[\w$]+)$/i))) {
          const t = unq(m[1]);
          const r = db.exec(`PRAGMA table_info(${q(t)})`);
          if (!r.length) return { type: 'error', message: `ERROR 1146 (42S02): Table '${this.current}.${t}' doesn't exist` };
          const full = db.exec(`SELECT sql FROM sqlite_master WHERE name=${sqlString(t)}`)[0].values[0][0] || '';
          const rows = r[0].values.map(c => {
            const isAuto = c[5] === 1 && /autoincrement/i.test(full);
            return [c[1], String(c[2] || '').replace(/\s+/g, '').toLowerCase().replace(/^integer$/, 'int(11)'),
              c[3] || c[5] ? 'NO' : 'YES', c[5] ? 'PRI' : '', c[4] === null ? 'NULL' : String(c[4]), isAuto ? 'auto_increment' : ''];
          });
          return tableResult(['Field', 'Type', 'Null', 'Key', 'Default', 'Extra'], rows);
        }
        if ((m = s.match(/^show\s+create\s+table\s+(`[^`]+`|[\w$]+)$/i))) {
          const r = db.exec(`SELECT sql FROM sqlite_master WHERE type='table' AND name=${sqlString(unq(m[1]))}`);
          if (!r.length) return { type: 'error', message: `ERROR 1146 (42S02): Table '${this.current}.${unq(m[1])}' doesn't exist` };
          return tableResult(['Table', 'Create Table'], [[unq(m[1]), r[0].values[0][0]]]);
        }
        if ((m = s.match(/^rename\s+table\s+(`[^`]+`|[\w$]+)\s+to\s+(`[^`]+`|[\w$]+)$/i))) {
          db.exec(`ALTER TABLE ${q(m[1])} RENAME TO ${q(m[2])}`);
          return { type: 'ok', message: 'Query OK, 0 rows affected' };
        }
        if ((m = s.match(/^drop\s+table\s+(if\s+exists\s+)?(.+)$/i))) {
          for (const t of m[2].split(',')) db.exec(`DROP TABLE ${m[1] || ''}${q(t.trim())}`);
          return { type: 'ok', message: 'Query OK, 0 rows affected' };
        }
        if (/^create\s+(?:temporary\s+)?table\b/i.test(s)) {
          const sql = translateCreateTable(stmt.trim());
          if (!sql) return { type: 'error', message: 'ERROR 1064 (42000): You have an error in your SQL syntax' };
          db.exec(sql);
          return { type: 'ok', message: 'Query OK, 0 rows affected' };
        }
        if ((m = s.match(/^alter\s+table\s+(`[^`]+`|[\w$]+)\s+(.+)$/i))) return this.alterTable(db, m[1], m[2]);
        if (/^truncate(\s+table)?\s+/i.test(s)) {
          const t = s.replace(/^truncate(\s+table)?\s+/i, '');
          db.exec(`DELETE FROM ${q(t)}`);
          try { db.exec(`DELETE FROM sqlite_sequence WHERE name=${sqlString(unq(t))}`); } catch (e) { /* tidak ada sequence */ }
          return { type: 'ok', message: 'Query OK, 0 rows affected' };
        }

        // Perintah umum: select, insert, update, delete, dst.
        const results = db.exec(stmt.trim());
        const first = s.split(' ')[0].toLowerCase();
        if (['select', 'with', 'pragma', 'explain'].includes(first)) {
          if (!results.length) return { type: 'empty', message: 'Empty set' };
          const last = results[results.length - 1];
          return tableResult(last.columns, last.values.map(row => row.map(v => v === null ? 'NULL' : v)));
        }
        const n = db.getRowsModified();
        return { type: 'ok', message: `Query OK, ${n} row${n === 1 ? '' : 's'} affected` };
      } catch (error) {
        if (error && error.message === 'NODB') return { type: 'error', message: 'ERROR 1046 (3D000): No database selected' };
        return { type: 'error', message: mysqlError(error && error.message, { db: this.current }) };
      }
    }

    alterTable(db, table, actions) {
      const t = unq(table);
      for (const action of splitTop(actions)) {
        let m;
        if ((m = action.match(/^add\s+(?:column\s+)?(.+)$/i)) && !/^(primary|unique|constraint|key|index|foreign|fulltext)\b/i.test(m[1])) {
          const body = m[1].replace(/\s+(first|after\s+\S+)\s*$/i, '');
          const col = translateColumn(body);
          db.exec(`ALTER TABLE ${q(t)} ADD COLUMN ${col.sql.replace(/\bPRIMARY KEY AUTOINCREMENT\b/i, '')}`);
        } else if ((m = action.match(/^add\s+primary\s+key\s*\(([^)]*)\)$/i))) {
          if (currentPk(db, t).length) throw new Error('Multiple primary key defined');
          rebuildTable(db, t, m[1].split(',').map(x => unq(x.trim())));
        } else if (/^drop\s+primary\s+key$/i.test(action)) {
          rebuildTable(db, t, []);
        } else if ((m = action.match(/^drop\s+(?:column\s+)?(`[^`]+`|[\w$]+)$/i))) {
          db.exec(`ALTER TABLE ${q(t)} DROP COLUMN ${q(m[1])}`);
        } else if ((m = action.match(/^change\s+(?:column\s+)?(`[^`]+`|[\w$]+)\s+(`[^`]+`|[\w$]+)\s*(.*)$/i))) {
          if (unq(m[1]) !== unq(m[2])) db.exec(`ALTER TABLE ${q(t)} RENAME COLUMN ${q(m[1])} TO ${q(m[2])}`);
        } else if (/^modify\s+/i.test(action) || /^(add\s+)?(unique|key|index|constraint|fulltext)/i.test(action) || /^engine\s*=/i.test(action)) {
          continue; // tidak berpengaruh di simulator
        } else if ((m = action.match(/^rename\s+(?:to\s+|as\s+)?(`[^`]+`|[\w$]+)$/i))) {
          db.exec(`ALTER TABLE ${q(t)} RENAME TO ${q(m[1])}`);
        } else {
          throw new Error('near "' + action.split(' ')[0] + '": syntax error');
        }
      }
      return { type: 'ok', message: 'Query OK, 0 rows affected' };
    }

    runScript(script) {
      const results = splitStatements(script).map(stmt => Object.assign({ sql: stmt }, this.runStatement(stmt)));
      this.lastResults = results;
      return results;
    }

    /* Pemeriksaan otomatis untuk latihan. checks: [{type, ...}] */
    check(checks) {
      return (checks || []).map(c => {
        try {
          if (c.type === 'output') {
            const outs = (this.lastResults || []).filter(r => r.type === 'table' || r.type === 'empty');
            const out = outs[outs.length - 1];
            if (!out) return { ok: false, label: c.label || 'Hasil SELECT sesuai', detail: 'Belum ada kueri SELECT yang menghasilkan tabel.' };
            const rows = out.type === 'empty' ? [] : out.rows.map(row => row.map(String));
            const cols = out.type === 'empty' ? [] : out.columns.map(x => String(x).toLowerCase());
            const problems = [];
            if (c.columns && out.type !== 'empty' && JSON.stringify(cols) !== JSON.stringify(c.columns.map(x => x.toLowerCase()))) problems.push('kolom berbeda (' + out.columns.join(', ') + ')');
            if (c.count !== undefined && rows.length !== c.count) problems.push(`${rows.length} baris, diharapkan ${c.count}`);
            if (c.rows) {
              let g = rows, w = c.rows.map(row => row.map(String));
              if (c.ordered === false) { const key = x => JSON.stringify(x); g = rows.slice().sort((x, y) => key(x) < key(y) ? -1 : 1); w = w.slice().sort((x, y) => key(x) < key(y) ? -1 : 1); }
              if (JSON.stringify(g) !== JSON.stringify(w)) problems.push(rows.length === w.length ? 'isi atau urutan baris berbeda' : `${rows.length} baris, diharapkan ${w.length}`);
            }
            return { ok: !problems.length, label: c.label || 'Hasil SELECT sesuai', detail: problems.join('; ') };
          }
          if (c.type === 'db') {
            const ok = this.dbs.has(c.name);
            return { ok, label: c.label || `Database ${c.name} sudah dibuat`, detail: ok ? '' : 'Database belum ada.' };
          }
          const db = c.db ? this.dbs.get(c.db) : (this.current ? this.dbs.get(this.current) : null);
          if (!db) return { ok: false, label: c.label || 'Database dipilih', detail: 'Belum ada database yang dipakai (use ...).' };
          if (c.type === 'table') {
            const r = db.exec(`PRAGMA table_info(${q(c.name)})`);
            if (!r.length) return { ok: false, label: c.label || `Tabel ${c.name} ada`, detail: 'Tabel belum ada.' };
            const have = r[0].values.map(v => String(v[1]).toLowerCase());
            const missing = (c.columns || []).filter(x => !have.includes(x.toLowerCase()));
            return { ok: !missing.length, label: c.label || `Tabel ${c.name} memiliki kolom yang diminta`, detail: missing.length ? 'Kolom belum ada: ' + missing.join(', ') : '' };
          }
          if (c.type === 'rows') {
            const n = db.exec(`SELECT COUNT(*) FROM ${q(c.table)}`)[0].values[0][0];
            return { ok: n === c.count, label: c.label || `Tabel ${c.table} berisi ${c.count} baris`, detail: n === c.count ? '' : `Sekarang ${n} baris.` };
          }
          if (c.type === 'query') {
            const r = db.exec(c.sql);
            const got = r.length ? r[0].values.map(row => row.map(String)) : [];
            let want = (c.rows || []).map(row => row.map(String));
            let g = got;
            if (c.ordered === false) { const key = x => JSON.stringify(x); g = got.slice().sort((a, b) => key(a) < key(b) ? -1 : 1); want = want.slice().sort((a, b) => key(a) < key(b) ? -1 : 1); }
            const ok = JSON.stringify(g) === JSON.stringify(want);
            return { ok, label: c.label || 'Hasil kueri sesuai', detail: ok ? '' : `Diharapkan ${want.length} baris, didapat ${g.length} baris atau isinya berbeda.` };
          }
          return { ok: false, label: c.label || c.type, detail: 'Jenis pemeriksaan tidak dikenal.' };
        } catch (error) {
          return { ok: false, label: c.label || c.type, detail: mysqlError(error.message, { db: this.current }) };
        }
      });
    }
  }

  async function createSession() {
    const SQL = await loadEngine();
    return new Session(SQL);
  }

  /* Jalankan satu skrip pada sesi baru (atau sesi yang diberikan) lalu kembalikan hasil dan pemeriksaan. */
  async function runLab(script, options) {
    const opts = options || {};
    const session = opts.session || await createSession();
    const results = session.runScript(script);
    const checks = session.check(opts.checks);
    return { session, results, checks, passed: checks.length > 0 && checks.every(c => c.ok) };
  }

  /* ---- Tampilan ---- */
  function renderResults(results) {
    return (results || []).map(r => {
      const cmd = `<div class="sql-cmd"><code>${escapeHtml(r.sql || '')}</code></div>`;
      if (r.type === 'table') {
        const head = r.columns.map(c => `<th>${escapeHtml(c)}</th>`).join('');
        const body = r.rows.map(row => `<tr>${row.map(v => `<td>${escapeHtml(v)}</td>`).join('')}</tr>`).join('');
        const foot = `${r.total} row${r.total === 1 ? '' : 's'} in set${r.truncated ? ` (ditampilkan ${MAX_ROWS} pertama)` : ''}`;
        return `<div class="sql-result">${cmd}<div class="sql-table-wrap"><table class="sql-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div><p class="sql-note">${escapeHtml(foot)}</p></div>`;
      }
      const cls = r.type === 'error' ? 'sql-error' : 'sql-ok';
      return `<div class="sql-result">${cmd}<p class="${cls}">${escapeHtml(r.message)}</p></div>`;
    }).join('');
  }

  function renderChecks(checks) {
    if (!checks || !checks.length) return '';
    return `<ul class="sql-checks">${checks.map(c => `<li class="${c.ok ? 'pass' : 'fail'}">${c.ok ? '✓' : '✗'} ${escapeHtml(c.label)}${c.ok || !c.detail ? '' : ` <small>(${escapeHtml(c.detail)})</small>`}</li>`).join('')}</ul>`;
  }

  return { setEngine, loadEngine, createSession, runLab, splitStatements, renderResults, renderChecks, escapeHtml, translateCreateTable };
});

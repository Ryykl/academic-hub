// Workspace proyek: berkas .sql dijalankan lewat mesin SQL, berkas html/css/jsp tetap didukung, impor file.
// Jalankan: node tests/verify-sql-workspace.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..');
const mfp = fs.readFileSync(path.join(root, 'js/multi-file-playground.js'), 'utf8');
const lms = fs.readFileSync(path.join(root, 'js/lms.js'), 'utf8');
assert(/data-mfp-run-sql/.test(mfp) && /async function runSql/.test(mfp), 'tombol dan fungsi Jalankan SQL');
assert(/data-mfp-import-input/.test(mfp) && /function importFiles/.test(mfp), 'impor file');
assert(/'jsp'/.test(mfp) && /'css'/.test(mfp) && /'html'/.test(mfp) && /'sql'/.test(mfp), 'ekstensi didukung');
assert(/JWL_MULTI_FILE_PLAYGROUND\?\.bind\(container\)/.test(lms), 'playground di-bind pada halaman LMS');
assert(/projectWorkspace\(assignment\)/.test(lms), 'workspace dipasang di halaman tugas');
const lab = require('../js/sql-lab.js');
lab.setEngine(() => require('../js/vendor/sql-wasm-inline.js')());
(async () => {
  const run = async sql => (await (await lab.createSession()).runScript(sql));
  const good = await run("create database sik; use sik; create table obat (kode char(10) not null, nama varchar(50), primary key (kode)) engine=InnoDB; insert into obat values ('O1','Paracetamol'); select * from obat;");
  assert(!good.some(r => r.type === 'error'), 'skrip MySQL valid berjalan');
  assert(good[good.length - 1].type === 'table' && good[good.length - 1].total === 1);
  const typo = await run('create database sik; use sik; create table t (a int, PRIMARY KEY3 (a));');
  assert(typo.some(r => r.type === 'error'), 'salah ketik PRIMARY KEY3 dilaporkan sebagai error');
  console.log('OK');
})().catch(e => { console.error(e.message); process.exit(1); });

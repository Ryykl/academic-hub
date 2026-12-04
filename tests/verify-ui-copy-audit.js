'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const role = read('js/role-portal.js');
const academic = read('js/academic-hub.js');
const app = read('js/app.js');
const html = read('index.html');
const intelligence = read('intelligence.html');
const checks = [
  ['Duplicate account-created alert copy removed', !role.includes('Akun berhasil dibuat. Akun berhasil dibuat.')],
  ['Admin storage message describes SQLite backend', role.includes('database SQLite lokal melalui server aplikasi')],
  ['Learning history copy refers to the account, not only the browser', role.includes('Riwayat halaman dan aktivitas belajar yang tercatat pada akun ini.')],
  ['Progress notice distinguishes local and account persistence', html.includes('id="learningSyncStatus"') && app.includes('Progres tersimpan di perangkat.') && app.includes("announce('Progres tersimpan.')")],
  ['Role matrix is described as a summary, not a configurable editor', role.includes('bukan editor izin yang dapat dikonfigurasi')],
  ['Dashboard semester label is data-driven', academic.includes('SEMESTER ${D.semester}') && !academic.includes('SEMESTER III · SISTEM INFORMASI')],
  ['Dashboard no longer hardcodes seven courses', !academic.includes('mengelola tujuh mata kuliah') && !academic.includes('Terdaftar dari tujuh RPS')],
  ['Hero visual year is dynamic', role.includes('RINGKASAN AKADEMIK / ${new Date().getFullYear()}') && !role.includes('YOUR ACADEMIC SPACE / 2026')],
  ['Program analytics label is corrected', intelligence.includes('Analitik Program Studi.') && !intelligence.includes('Program Study Analytics.')],
  ['Role restriction empty state is localized', role.includes("empty('Pembatasan akses aktif'")],
  ['Login copy explains access and demo states', role.includes('Gunakan email dan kata sandi akun Anda.') && role.includes('Pilih peran untuk langsung masuk ke portal demo.') && !role.includes('Course, semester, assessment, dan aktivitas akademik terhubung')],
  ['Administrator dashboard shortcut labels are localized', role.includes('Pusat administrasi akademik.') && role.includes('Buka modul →') && !role.includes('System control center.')]
];
let failed = 0;
for (const [name, ok] of checks) { console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`); if (!ok) failed++; }
console.log(`UI copy cleanup verification: ${checks.length - failed}/${checks.length} PASS`);
if (failed) process.exit(1);

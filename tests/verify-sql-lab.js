// Memastikan setiap latihan SQL di pelajaran PBD 2: jawaban contoh lolos semua pemeriksaan,
// kode awal tidak lolos, dan tidak ada galat. Jalankan: node tests/verify-sql-lab.js
const fs = require('fs');
const path = require('path');
const lab = require('../js/sql-lab.js');
lab.setEngine(() => require('../js/vendor/sql-wasm-inline.js')());
const dir = path.join(__dirname, '..', 'sources', 'course_lessons');
let total = 0, failed = 0;
(async () => {
  for (const file of fs.readdirSync(dir).filter(f => /^pbd2-.*\.json$/.test(f)).sort()) {
    const lesson = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    for (const [i, item] of (lesson.labs || []).entries()) {
      total++;
      const solved = await lab.createSession();
      if (item.setup) solved.runScript(item.setup);
      const errors = solved.runScript(item.solution).filter(r => r.type === 'error');
      const checks = solved.check(item.checks);
      const started = await lab.createSession();
      if (item.setup) started.runScript(item.setup);
      started.runScript(item.starter);
      const starterPasses = started.check(item.checks).every(c => c.ok);
      const problems = [];
      if (errors.length) problems.push('galat: ' + errors.map(e => e.message).join('; '));
      if (!checks.length || !checks.every(c => c.ok)) problems.push('jawaban contoh tidak lolos: ' + checks.filter(c => !c.ok).map(c => c.label).join('; '));
      if (starterPasses) problems.push('kode awal sudah lolos');
      if (/—/.test(JSON.stringify(item))) problems.push('mengandung em dash');
      if (problems.length) { failed++; console.error(`GAGAL ${file} lab ${i + 1}: ${problems.join(' | ')}`); }
      solved.close(); started.close();
    }
  }
  if (!total) { console.error('Tidak ada lab ditemukan'); process.exit(1); }
  console.log(`${total - failed}/${total} latihan SQL lolos`);
  process.exit(failed ? 1 : 0);
})();

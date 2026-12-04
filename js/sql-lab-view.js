/* Tampilan latihan SQL untuk modul belajar: editor, tombol Jalankan, hasil, dan pemeriksaan otomatis.
 * Blok data: { type: 'sql-lab', title, task, setup, starter, solution, checks, hint, note }
 * Mesin dan terjemahan MySQL ada di js/sql-lab.js. */
(function () {
  'use strict';
  const registry = new Map();
  const lab = () => window.AH_SQL_LAB;
  const esc = value => (lab() ? lab().escapeHtml(value) : String(value));

  function render(block, key, index) {
    const id = `${key}:sql-lab:${index}`;
    registry.set(id, block);
    const note = block.note ? `<p class="sql-lab-note">${esc(block.note)}</p>` : '';
    const hint = block.hint ? `<details class="sql-lab-details"><summary>Petunjuk</summary><p>${esc(block.hint)}</p></details>` : '';
    const solution = block.solution ? `<details class="sql-lab-details"><summary>Contoh jawaban</summary><pre><code>${esc(block.solution)}</code></pre></details>` : '';
    return `<section class="sql-lab" data-sql-lab="${esc(id)}" aria-label="${esc(block.title || 'Latihan SQL')}">
      <header><span class="sql-lab-tag">Latihan SQL</span><h3>${esc(block.title || 'Latihan SQL')}</h3></header>
      ${block.task ? `<p class="sql-lab-task">${esc(block.task)}</p>` : ''}
      ${note}
      <label class="sql-lab-label" for="${esc(id)}-editor">Perintah SQL</label>
      <textarea class="sql-lab-editor" id="${esc(id)}-editor" data-sql-editor="${esc(id)}" rows="${Math.min(16, Math.max(6, String(block.starter || '').split('\n').length + 2))}" spellcheck="false" autocomplete="off" autocapitalize="off">${esc(block.starter || '')}</textarea>
      <div class="sql-lab-actions">
        <button class="run-button" type="button" data-sql-run="${esc(id)}">▶ Jalankan SQL</button>
        <button class="secondary-button" type="button" data-sql-reset="${esc(id)}">Kembalikan awal</button>
      </div>
      <div class="sql-lab-checks" data-sql-checks="${esc(id)}" aria-live="polite"></div>
      <div class="sql-lab-output" data-sql-output="${esc(id)}"></div>
      ${hint}${solution}
    </section>`;
  }

  async function run(root, id) {
    const block = registry.get(id);
    const editor = root.querySelector(`[data-sql-editor="${CSS.escape(id)}"]`);
    const out = root.querySelector(`[data-sql-output="${CSS.escape(id)}"]`);
    const checksBox = root.querySelector(`[data-sql-checks="${CSS.escape(id)}"]`);
    if (!block || !editor || !out || !lab()) return;
    out.innerHTML = '<p class="sql-note">Menjalankan…</p>';
    try {
      const session = await lab().createSession();
      if (block.setup) session.runScript(block.setup);
      const results = session.runScript(editor.value);
      const checks = session.check(block.checks);
      session.close();
      out.innerHTML = lab().renderResults(results) || '<p class="sql-note">Tidak ada perintah untuk dijalankan.</p>';
      const passed = checks.length > 0 && checks.every(c => c.ok);
      checksBox.innerHTML = checks.length
        ? `<p class="sql-lab-verdict ${passed ? 'pass' : 'fail'}">${passed ? 'Semua pemeriksaan lolos.' : 'Belum semua pemeriksaan lolos.'}</p>${lab().renderChecks(checks)}`
        : '';
    } catch (error) {
      out.innerHTML = `<p class="sql-error">${esc(error.message || error)}</p>`;
      checksBox.innerHTML = '';
    }
  }

  function bind(root) {
    if (!root) return;
    root.querySelectorAll('[data-sql-run]').forEach(button => button.addEventListener('click', () => run(root, button.dataset.sqlRun)));
    root.querySelectorAll('[data-sql-reset]').forEach(button => button.addEventListener('click', () => {
      const id = button.dataset.sqlReset;
      const block = registry.get(id);
      const editor = root.querySelector(`[data-sql-editor="${CSS.escape(id)}"]`);
      if (block && editor) editor.value = block.starter || '';
    }));
    root.querySelectorAll('[data-sql-editor]').forEach(editor => editor.addEventListener('keydown', event => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { event.preventDefault(); run(root, editor.dataset.sqlEditor); }
    }));
  }

  window.AH_SQL_LAB_VIEW = { render, bind };
})();

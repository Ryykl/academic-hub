/* JWL Multi-File Playground v1.1
 * Reusable client-side HTML/CSS/JavaScript workspace for Java Web Lab lessons.
 * User code runs inside an opaque-origin sandboxed iframe. No same-origin access,
 * network requests, top navigation, popups, downloads, or persistent app access.
 */
(() => {
  'use strict';

  const STORAGE_VERSION = 1; // Existing v1 local drafts remain compatible.
  const MAX_FILES = 48;
  const MAX_FILE_BYTES = 250000;
  const MAX_TOTAL_BYTES = 800000;
  const ALLOWED_EXTENSIONS = new Set(['jspf', 'html', 'htm', 'js', 'css', 'json', 'txt', 'svg', 'xml', 'java', 'jsp', 'properties', 'sql', 'md', 'gradle']);
  const states = new Map();

  const safe = window.AH_ESCAPE_HTML;

  function identity() {
    const user = window.JWL_ROLE_PORTAL?.getUser?.();
    return { userId: String(user?.id || 'guest'), role: String(user?.role || 'guest') };
  }

  function storageKey(exerciseKey) {
    const user = identity();
    return `jwl.playground.v1:${encodeURIComponent(user.userId)}:${encodeURIComponent(user.role)}:${encodeURIComponent(exerciseKey)}`;
  }

  function cloneFiles(files) {
    const copy = {};
    Object.entries(files || {}).forEach(([name, content]) => {
      copy[name] = String(content ?? '');
    });
    return copy;
  }

  function extensionOf(name) {
    const match = String(name).toLowerCase().match(/\.([a-z0-9]+)$/);
    return match ? match[1] : '';
  }

  function validFileName(name) {
    return /^(?:WEB-INF\/)?[A-Za-z0-9][A-Za-z0-9._-]{0,63}\.[A-Za-z0-9]{1,8}$/.test(name)
      && ALLOWED_EXTENSIONS.has(extensionOf(name))
      && !name.includes('..');
  }

  function validateFiles(files, entry) {
    const names = Object.keys(files || {});
    if (!names.length || names.length > MAX_FILES || !Object.prototype.hasOwnProperty.call(files, entry)) return false;
    let total = 0;
    for (const name of names) {
      if (!validFileName(name)) return false;
      const content = String(files[name] ?? '');
      if (content.length > MAX_FILE_BYTES) return false;
      total += content.length;
    }
    return total <= MAX_TOTAL_BYTES;
  }

  function getState(exerciseKey, block) {
    if (states.has(exerciseKey)) return states.get(exerciseKey);

    const starterFiles = cloneFiles(block.files || {});
    const starterEntry = String(block.entry || 'index.html');
    let entry = starterEntry;
    let files = cloneFiles(starterFiles);
    let activeFile = entry;
    let persistStatus = 'Autosave aktif; perubahan disimpan di perangkat ini.';

    try {
      const saved = JSON.parse(localStorage.getItem(storageKey(exerciseKey)) || 'null');
      const savedEntry = typeof saved?.entry === 'string' ? saved.entry : starterEntry;
      if (saved && saved.version === STORAGE_VERSION && validateFiles(saved.files, savedEntry)) {
        entry = savedEntry;
        files = cloneFiles(saved.files);
        activeFile = Object.prototype.hasOwnProperty.call(files, saved.activeFile) ? saved.activeFile : entry;
      }
    } catch (error) {
      persistStatus = 'Draf lokal tidak dapat dibaca; kode awal tetap tersedia.';
    }

    const state = {
      exerciseKey,
      entry,
      starterEntry,
      starterFiles,
      files,
      activeFile,
      runCount: 0,
      lastRunSignature: null,
      persistStatus,
      sourceOnly: block.mode === 'external' || block.execution === 'external',
      runtimeNote: String(block.runtimeNote || ''),
      lastFrame: null
    };
    states.set(exerciseKey, state);
    return state;
  }

  function persist(state) {
    if (!validateFiles(state.files, state.entry)) {
      state.persistStatus = 'Draf terlalu besar atau jumlah file melewati batas penyimpanan.';
      return false;
    }
    try {
      localStorage.setItem(storageKey(state.exerciseKey), JSON.stringify({
        version: STORAGE_VERSION,
        entry: state.entry,
        files: state.files,
        activeFile: state.activeFile,
        updatedAt: new Date().toISOString()
      }));
      state.persistStatus = 'Draf tersimpan otomatis di perangkat ini.';
      return true;
    } catch (error) {
      state.persistStatus = 'Penyimpanan lokal penuh atau tidak tersedia. Salin kode penting secara manual.';
      return false;
    }
  }

  function renderTabs(state) {
    return Object.keys(state.files).map(name => {
      const active = name === state.activeFile;
      const ext = extensionOf(name).toUpperCase();
      return `<button class="mfp-file-tab ${active ? 'active' : ''}" type="button" role="tab" data-mfp-file="${safe(name)}" aria-selected="${active}" title="Buka ${safe(name)}"><span class="mfp-file-dot mfp-ext-${safe(extensionOf(name))}"></span><span>${safe(name)}</span><small>${safe(ext)}</small></button>`;
    }).join('');
  }

  function render(block, exerciseKey) {
    const state = getState(exerciseKey, block);
    const runStatus = state.runCount ? `Preview terakhir · ${state.runCount} kali dijalankan` : 'Preview belum dijalankan';
    const initial = state.files[state.activeFile] || '';
    const sourceOnlyPanel = state.sourceOnly
      ? `<div class="mfp-source-only-panel"><strong>Runtime eksternal diperlukan</strong><p>${safe(state.runtimeNote || 'File proyek ini diedit di Academic Hub, lalu dijalankan melalui IDE dan server yang sesuai.')}</p><p>File aktif: <strong data-mfp-source-file>${safe(state.activeFile)}</strong>. Gunakan tombol Salin file aktif untuk memindahkan kode ke project NetBeans.</p><p class="mfp-preview-footnote">Academic Hub tidak mengeksekusi Java/JSP di browser. Jangan menganggap tombol preview sebagai pengganti JDK, Servlet API, atau Tomcat.</p></div>`
      : `<div class="pane-heading"><strong>Live Preview</strong><span class="pane-status" data-mfp-run-status>${safe(runStatus)}</span></div><div class="result-frame-wrap mfp-preview-wrap" data-mfp-preview-state="not-run"><div class="result-empty">Hasil halaman akan tampil di sini setelah kamu menekan Jalankan.</div></div><p class="mfp-preview-footnote">Kode berjalan di ruang terisolasi. Akses jaringan dan akses ke data Academic Hub tidak diberikan.</p>`;
    return `<section class="code-exercise mfp-playground ${state.sourceOnly ? 'mfp-source-workspace' : ''}" data-mfp-key="${safe(exerciseKey)}" data-mfp-entry="${safe(state.entry)}" data-mfp-mode="${state.sourceOnly ? 'external' : 'browser'}">
      <p class="code-task">${safe(block.task || (state.sourceOnly ? 'Edit file proyek, lalu salin ke IDE Java untuk dijalankan.' : 'Edit file HTML dan JavaScript, lalu jalankan untuk melihat hasilnya.'))}</p>
      ${block.note ? `<p class="mfp-source-note">${safe(block.note)}</p>` : ''}
      <div class="mfp-workspace-toolbar">
        <div class="mfp-file-tabs" role="tablist" aria-label="File latihan">${renderTabs(state)}</div>
        <div class="mfp-file-actions">
          <button class="mfp-tool-button" type="button" data-mfp-add-file>＋ Tambah file</button>
          ${block.sql ? '<button class="mfp-tool-button" type="button" data-mfp-import>⬆ Impor file</button><input type="file" data-mfp-import-input multiple hidden accept=".sql,.html,.htm,.css,.js,.json,.txt,.svg,.xml,.java,.jsp,.jspf,.properties,.md,.gradle">' : ''}
          <button class="mfp-tool-button" type="button" data-mfp-set-entry ${!state.sourceOnly && (extensionOf(state.activeFile) === 'html' || extensionOf(state.activeFile) === 'htm') ? (state.activeFile === state.entry ? 'hidden' : '') : 'hidden'}>Jadikan halaman utama</button>
          <button class="mfp-tool-button mfp-danger" type="button" data-mfp-remove-file ${state.activeFile === state.entry ? 'hidden' : ''}>Hapus file</button>
        </div>
      </div>
      <div class="code-exercise-grid mfp-workspace-grid ${state.sourceOnly ? 'mfp-source-grid' : ''}">
        <div class="code-pane">
          <div class="pane-heading"><strong>Editor kode</strong><span class="pane-status" data-mfp-active-label>${safe(state.activeFile)}</span></div>
          <div class="code-editor-shell mfp-editor-shell">
            <div class="line-number-gutter" aria-hidden="true"><div class="line-number-track" data-mfp-gutter></div></div>
            <textarea class="code-editor mfp-editor" data-mfp-editor spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Editor file ${safe(state.activeFile)}">${safe(initial)}</textarea>
          </div>
          <div class="mfp-editor-footer"><span data-mfp-save-status>${safe(state.persistStatus)}</span><span data-mfp-dirty-status>Belum ada perubahan.</span></div>
          <div class="code-actions mfp-run-actions">
            <span class="code-task">File aktif: <strong data-mfp-active-file>${safe(state.activeFile)}</strong></span>
            <div class="mfp-run-buttons">
              <button class="mfp-tool-button" type="button" data-mfp-reset>Reset</button>
              ${state.sourceOnly ? '<button class="mfp-tool-button" type="button" data-mfp-copy>Salin file aktif</button>' : `${block.sql ? `<button class="run-button" type="button" data-mfp-run-sql ${extensionOf(state.activeFile) === 'sql' ? '' : 'hidden'}>▶ Jalankan SQL</button>` : ''}<button class="run-button" type="button" data-mfp-run>▶ Jalankan preview</button>`}
            </div>
          </div>
        </div>
        <div class="result-pane ${state.sourceOnly ? 'mfp-external-runtime' : ''}">
          ${sourceOnlyPanel}
        </div>
      </div>
      ${block.sql ? '<div class="mfp-sql-panel"><div class="pane-heading"><strong>Hasil SQL</strong><span class="pane-status" data-mfp-sql-status>Pilih file .sql, lalu tekan Jalankan SQL.</span></div><div class="sql-lab-output" data-mfp-sql-output aria-live="polite"></div><p class="mfp-preview-footnote">Simulator SQLite di browser yang menerjemahkan perintah MySQL (create database, use, show tables, desc, auto_increment). Bukan MariaDB asli. Tidak ada data yang dikirim ke server.</p></div>' : ''}
    </section>`;
  }

  function updateGutter(container, value) {
    const gutter = container.querySelector('[data-mfp-gutter]');
    const editor = container.querySelector('[data-mfp-editor]');
    if (!gutter || !editor) return;
    const count = Math.max(1, String(value ?? '').split('\n').length);
    const fragment = document.createDocumentFragment();
    for (let i = 1; i <= count; i += 1) {
      const line = document.createElement('span');
      line.className = 'line-number';
      line.textContent = String(i).padStart(2, '0');
      fragment.appendChild(line);
    }
    gutter.replaceChildren(fragment);
    gutter.style.transform = `translate3d(0, ${-editor.scrollTop}px, 0)`;
  }

  function renderWorkspace(container, state) {
    const tabs = container.querySelector('.mfp-file-tabs');
    const editor = container.querySelector('[data-mfp-editor]');
    const activeLabel = container.querySelector('[data-mfp-active-label]');
    const activeFile = container.querySelector('[data-mfp-active-file]');
    const sourceFile = container.querySelector('[data-mfp-source-file]');
    const remove = container.querySelector('[data-mfp-remove-file]');
    const setEntry = container.querySelector('[data-mfp-set-entry]');
    const saveStatus = container.querySelector('[data-mfp-save-status]');
    const dirtyStatus = container.querySelector('[data-mfp-dirty-status]');
    const runSql = container.querySelector('[data-mfp-run-sql]');
    if (runSql) runSql.hidden = extensionOf(state.activeFile) !== 'sql';
    if (tabs) tabs.innerHTML = renderTabs(state);
    if (editor) {
      editor.value = state.files[state.activeFile] || '';
      editor.setAttribute('aria-label', `Editor file ${state.activeFile}`);
      updateGutter(container, editor.value);
    }
    if (activeLabel) activeLabel.textContent = state.activeFile;
    if (activeFile) activeFile.textContent = state.activeFile;
    if (sourceFile) sourceFile.textContent = state.activeFile;
    if (remove) remove.hidden = state.activeFile === state.entry;
    if (setEntry) setEntry.hidden = state.sourceOnly || !(['html', 'htm'].includes(extensionOf(state.activeFile))) || state.activeFile === state.entry;
    container.dataset.mfpEntry = state.entry;
    if (saveStatus) saveStatus.textContent = state.persistStatus;
    if (dirtyStatus) dirtyStatus.textContent = 'File siap diedit.';
  }

  function saveActiveEditor(container, state) {
    const editor = container.querySelector('[data-mfp-editor]');
    if (!editor) return;
    state.files[state.activeFile] = editor.value;
    const ok = persist(state);
    const saveStatus = container.querySelector('[data-mfp-save-status]');
    const dirtyStatus = container.querySelector('[data-mfp-dirty-status]');
    if (saveStatus) saveStatus.textContent = state.persistStatus;
    if (dirtyStatus) dirtyStatus.textContent = 'Perubahan tersimpan.';
    updateGutter(container, editor.value);
    return ok;
  }

  function normalizeReference(reference) {
    let value = String(reference || '').trim().split(/[?#]/)[0];
    try { value = decodeURIComponent(value); } catch (error) { /* keep original */ }
    value = value.replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\//, '');
    return value.split('/').pop();
  }

  function safeScript(source) {
    return String(source || '').replace(/<\/script/gi, '<\\/script');
  }

  function buildLocalFileBridge(files) {
    const localFiles = {};
    Object.entries(files).forEach(([name, content]) => {
      if (['json', 'txt', 'xml'].includes(extensionOf(name))) {
        localFiles[name] = { content: String(content), type: ({ json: 'application/json', txt: 'text/plain', xml: 'application/xml' })[extensionOf(name)] };
      }
    });
    const literal = JSON.stringify(localFiles).replace(/</g, '\\u003c');
    const source = `(function(){\n  const localFiles = ${literal};\n  window.__JWL_FILES__ = Object.freeze(localFiles);\n  window.fetch = function(resource){\n    const raw = typeof resource === 'string' ? resource : (resource && resource.url) || '';\n    const key = String(raw).split(/[?#]/)[0].replace(/^\\.\\//, '').replace(/^\\//, '').split('/').pop();\n    if (Object.prototype.hasOwnProperty.call(localFiles, key)) {\n      const file = localFiles[key];\n      return Promise.resolve(new Response(file.content, {status:200, headers:{'Content-Type':file.type}}));\n    }\n    return Promise.reject(new TypeError('Network access is disabled in this learning preview.'));\n  };\n})();`;
    return `<script>${safeScript(source)}</script>`;
  }

  function inlineLocalStyles(html, files) {
    return html.replace(/<link\b[^>]*>/gi, tag => {
      const rel = (tag.match(/\brel\s*=\s*(["'])(.*?)\1/i) || [])[2] || '';
      const href = (tag.match(/\bhref\s*=\s*(["'])(.*?)\1/i) || [])[2] || '';
      if (!/stylesheet/i.test(rel)) return tag;
      const name = normalizeReference(href);
      if (extensionOf(name) !== 'css' || !Object.prototype.hasOwnProperty.call(files, name)) return tag;
      const css = String(files[name]).replace(/<\/style/gi, '<\\/style');
      return `<style data-jwl-file="${safe(name)}">${css}</style>`;
    });
  }

  function inlineLocalSvgAssets(html, files) {
    return html.replace(/<img\b[^>]*>/gi, tag => {
      const src = (tag.match(/\bsrc\s*=\s*(["'])(.*?)\1/i) || [])[2];
      if (!src) return tag;
      const name = normalizeReference(src);
      if (extensionOf(name) !== 'svg' || !Object.prototype.hasOwnProperty.call(files, name)) return tag;
      const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(String(files[name]))}`;
      return tag.replace(/\bsrc\s*=\s*(["']).*?\1/i, `src="${dataUrl}"`);
    });
  }

  function inlineLocalScripts(html, files) {
    return html.replace(/<script\b([^>]*)>\s*<\/script>/gi, (tag, attributes) => {
      const src = (attributes.match(/\bsrc\s*=\s*(["'])(.*?)\1/i) || [])[2];
      if (!src) return tag;
      const name = normalizeReference(src);
      if (extensionOf(name) !== 'js' || !Object.prototype.hasOwnProperty.call(files, name)) return tag;
      const deferred = /\bdefer\b/i.test(attributes);
      const cleanAttributes = attributes.replace(/\s*src\s*=\s*(["']).*?\1/i, '').replace(/\s*defer\b/i, '');
      const scriptBody = deferred
        ? `document.addEventListener('DOMContentLoaded', function(){\n${safeScript(files[name])}\n});`
        : safeScript(files[name]);
      return `<script${cleanAttributes}>${scriptBody}</script>`;
    });
  }

  function createPreviewDocument(state) {
    let html = String(state.files[state.entry] || '');
    const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'; frame-src 'none'; worker-src 'none'">`;
    const bridge = buildLocalFileBridge(state.files);
    html = inlineLocalStyles(html, state.files);
    html = inlineLocalSvgAssets(html, state.files);
    html = inlineLocalScripts(html, state.files);

    if (/<head\b[^>]*>/i.test(html)) {
      html = html.replace(/<head\b[^>]*>/i, match => `${match}${csp}${bridge}`);
    } else if (/<html\b[^>]*>/i.test(html)) {
      html = html.replace(/<html\b[^>]*>/i, match => `${match}<head>${csp}${bridge}</head>`);
    } else {
      html = `<!doctype html><html lang="id"><head><meta charset="utf-8">${csp}${bridge}<title>JavaScript Playground</title></head><body>${html}</body></html>`;
    }
    return html;
  }

  function run(container, state) {
    if (state.sourceOnly) return;
    saveActiveEditor(container, state);
    if (!Object.prototype.hasOwnProperty.call(state.files, state.entry)) {
      const status = container.querySelector('[data-mfp-run-status]');
      if (status) status.textContent = `File utama ${state.entry} tidak ditemukan.`;
      return;
    }
    state.runCount += 1;
    state.lastRunSignature = JSON.stringify(state.files);
    const wrap = container.querySelector('.mfp-preview-wrap');
    const status = container.querySelector('[data-mfp-run-status]');
    if (!wrap) return;
    wrap.dataset.mfpPreviewState = 'pending';
    wrap.dataset.resultState = 'pending';
    wrap.replaceChildren();
    const frame = document.createElement('iframe');
    frame.className = 'result-frame mfp-preview-frame';
    frame.title = `Live Preview ${state.runCount}`;
    frame.setAttribute('sandbox', 'allow-scripts allow-forms allow-modals');
    frame.setAttribute('referrerpolicy', 'no-referrer');
    frame.addEventListener('load', () => {
      if (!frame.isConnected) return;
      wrap.dataset.mfpPreviewState = 'ready';
      wrap.dataset.resultState = 'actual';
      if (status) status.textContent = `Preview ${state.runCount} berhasil dimuat`;
    }, { once: true });
    wrap.appendChild(frame);
    frame.srcdoc = createPreviewDocument(state);
    if (status) status.textContent = `Menyiapkan preview ${state.runCount}…`;
  }

  function addFile(container, state) {
    if (Object.keys(state.files).length >= MAX_FILES) {
      window.alert(`Maksimal ${MAX_FILES} file untuk satu latihan.`);
      return;
    }
    const raw = window.prompt('Nama file baru (contoh: style.css, helper.js, atau data.json):', 'style.css');
    if (raw === null) return;
    const name = raw.trim();
    if (!validFileName(name)) {
      window.alert('Nama file tidak valid. Gunakan huruf/angka, titik, garis bawah, atau tanda hubung; ekstensi yang didukung: HTML, JS, CSS, JSON, TXT, SVG, XML, JAVA, JSP, PROPERTIES, SQL, MD, GRADLE.');
      return;
    }
    if (Object.prototype.hasOwnProperty.call(state.files, name)) {
      window.alert('Nama file tersebut sudah digunakan.');
      return;
    }
    const ext = extensionOf(name);
    const starter = {
      js: '// Tulis kode JavaScript di sini.\n',
      css: '/* Tulis aturan CSS di sini. */\n',
      json: '{\n  \n}\n',
      html: '<!doctype html>\n<html lang="id">\n<head>\n  <meta charset="utf-8">\n  <title>Halaman Baru</title>\n</head>\n<body>\n  <h1>Halaman Baru</h1>\n</body>\n</html>\n',
      java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Halo Java");\n    }\n}\n',
      jsp: '<%@ page contentType="text/html;charset=UTF-8" language="java" %>\n<!DOCTYPE html><html lang="id"><body><h1>Halaman JSP</h1></body></html>\n',
      properties: '# Konfigurasi aplikasi\n',
      sql: '-- Tulis query SQL di sini.\n',
      md: '# Catatan project\n',
      gradle: '// Konfigurasi Gradle\n',
      txt: '', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"></svg>\n', xml: '<?xml version="1.0" encoding="UTF-8"?>\n<root />\n'
    };
    state.files[name] = starter[ext] || '';
    state.activeFile = name;
    persist(state);
    renderWorkspace(container, state);
    container.querySelector('[data-mfp-editor]')?.focus();
  }

  function setEntryFile(container, state) {
    if (!['html', 'htm'].includes(extensionOf(state.activeFile))) return;
    state.entry = state.activeFile;
    persist(state);
    renderWorkspace(container, state);
  }

  function removeFile(container, state) {
    const name = state.activeFile;
    if (name === state.entry) return;
    if (!window.confirm(`Hapus file ${name} dari latihan ini?`)) return;
    delete state.files[name];
    state.activeFile = state.entry;
    persist(state);
    renderWorkspace(container, state);
  }

  function copyActiveFile(container, state) {
    saveActiveEditor(container, state);
    const content = String(state.files[state.activeFile] || '');
    const status = container.querySelector('[data-mfp-save-status]');
    const finish = () => { if (status) status.textContent = `File ${state.activeFile} disalin ke clipboard.`; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(content).then(finish).catch(() => {
        const editor = container.querySelector('[data-mfp-editor]');
        if (editor) { editor.focus(); editor.select(); try { document.execCommand('copy'); finish(); } catch (error) { if (status) status.textContent = 'Clipboard tidak tersedia; pilih dan salin kode secara manual.'; } }
      });
      return;
    }
    const editor = container.querySelector('[data-mfp-editor]');
    if (editor) {
      editor.focus(); editor.select();
      try { document.execCommand('copy'); finish(); }
      catch (error) { if (status) status.textContent = 'Clipboard tidak tersedia; pilih dan salin kode secara manual.'; }
    }
  }

  function reset(container, state) {
    if (!window.confirm('Kembalikan seluruh file ke kode awal latihan? Perubahan lokal akan diganti.')) return;
    state.files = cloneFiles(state.starterFiles);
    state.entry = state.starterEntry;
    state.activeFile = state.entry;
    state.runCount = 0;
    state.lastRunSignature = null;
    persist(state);
    const wrap = container.querySelector('.mfp-preview-wrap');
    if (wrap) {
      wrap.dataset.mfpPreviewState = 'not-run';
      wrap.dataset.resultState = 'not-run';
      wrap.innerHTML = '<div class="result-empty">Hasil halaman akan tampil di sini setelah kamu menekan Jalankan.</div>';
    }
    const status = container.querySelector('[data-mfp-run-status]');
    if (status) status.textContent = 'Preview belum dijalankan';
    renderWorkspace(container, state);
  }

  async function runSql(container, state) {
    saveActiveEditor(container, state);
    const out = container.querySelector('[data-mfp-sql-output]');
    const status = container.querySelector('[data-mfp-sql-status]');
    const lab = window.AH_SQL_LAB;
    if (!out || !status) return;
    const name = extensionOf(state.activeFile) === 'sql' ? state.activeFile : Object.keys(state.files).find(n => extensionOf(n) === 'sql');
    if (!name) { status.textContent = 'Belum ada file .sql.'; return; }
    if (!lab) { out.innerHTML = '<p class="sql-error">Mesin SQL belum tersedia pada build ini.</p>'; return; }
    status.textContent = `Menjalankan ${name}…`;
    try {
      const session = await lab.createSession();
      const results = session.runScript(state.files[name]);
      session.close();
      const errors = results.filter(r => r.type === 'error').length;
      out.innerHTML = lab.renderResults(results) || '<p class="sql-note">Tidak ada perintah untuk dijalankan.</p>';
      status.textContent = `${name}: ${results.length} perintah dijalankan${errors ? `, ${errors} error` : ', tanpa error'}`;
    } catch (error) {
      out.innerHTML = `<p class="sql-error">${safe(error.message || error)}</p>`;
      status.textContent = `${name}: gagal dijalankan`;
    }
  }

  function importFiles(container, state, fileList) {
    const files = Array.from(fileList || []);
    const status = container.querySelector('[data-mfp-save-status]');
    const problems = [];
    let pending = files.length;
    if (!pending) return;
    files.forEach(file => {
      const name = file.name;
      if (!validFileName(name)) { problems.push(`${name}: nama atau ekstensi tidak didukung`); if (!--pending) finish(); return; }
      if (file.size > MAX_FILE_BYTES) { problems.push(`${name}: lebih dari ${Math.round(MAX_FILE_BYTES / 1000)} KB`); if (!--pending) finish(); return; }
      if (!Object.prototype.hasOwnProperty.call(state.files, name) && Object.keys(state.files).length >= MAX_FILES) { problems.push(`${name}: batas ${MAX_FILES} file tercapai`); if (!--pending) finish(); return; }
      const reader = new FileReader();
      reader.onload = () => { state.files[name] = String(reader.result || ''); state.activeFile = name; if (!--pending) finish(); };
      reader.onerror = () => { problems.push(`${name}: gagal dibaca`); if (!--pending) finish(); };
      reader.readAsText(file);
    });
    function finish() {
      persist(state);
      renderWorkspace(container, state);
      if (problems.length) window.alert('Sebagian file tidak diimpor:\n' + problems.join('\n'));
      else if (status) status.textContent = 'File diimpor dan disimpan di perangkat ini.';
    }
  }

  function bind(root) {
    if (!root || root.dataset.mfpBound === 'true') return;
    root.dataset.mfpBound = 'true';

    root.addEventListener('keydown', event => {
      if (!(event.ctrlKey || event.metaKey) || event.key !== 'Enter') return;
      const editor = event.target.closest('[data-mfp-editor]');
      const container = editor && editor.closest('[data-mfp-key]');
      const state = container && states.get(container.dataset.mfpKey);
      if (!state || extensionOf(state.activeFile) !== 'sql' || !container.querySelector('[data-mfp-run-sql]')) return;
      event.preventDefault();
      runSql(container, state);
    });

    root.addEventListener('input', event => {
      const editor = event.target.closest('[data-mfp-editor]');
      if (!editor) return;
      const container = editor.closest('[data-mfp-key]');
      const state = container && states.get(container.dataset.mfpKey);
      if (!state) return;
      state.files[state.activeFile] = editor.value;
      const ok = persist(state);
      const saveStatus = container.querySelector('[data-mfp-save-status]');
      const dirtyStatus = container.querySelector('[data-mfp-dirty-status]');
      if (saveStatus) saveStatus.textContent = state.persistStatus;
      if (dirtyStatus) dirtyStatus.textContent = ok ? 'Perubahan tersimpan.' : 'Perubahan belum tersimpan.';
      updateGutter(container, editor.value);
    });

    root.addEventListener('change', event => {
      const input = event.target.closest('[data-mfp-import-input]');
      if (!input) return;
      const container = input.closest('[data-mfp-key]');
      const state = container && states.get(container.dataset.mfpKey);
      if (state) importFiles(container, state, input.files);
      input.value = '';
    });

    root.addEventListener('scroll', event => {
      const editor = event.target.closest('[data-mfp-editor]');
      if (!editor) return;
      const gutter = editor.closest('.code-editor-shell')?.querySelector('[data-mfp-gutter]');
      if (gutter) gutter.style.transform = `translate3d(0, ${-editor.scrollTop}px, 0)`;
    }, true);

    root.addEventListener('click', event => {
      const button = event.target.closest('[data-mfp-file], [data-mfp-add-file], [data-mfp-set-entry], [data-mfp-remove-file], [data-mfp-reset], [data-mfp-run], [data-mfp-run-sql], [data-mfp-import], [data-mfp-copy]');
      if (!button) return;
      const container = button.closest('[data-mfp-key]');
      const state = container && states.get(container.dataset.mfpKey);
      if (!container || !state) return;

      if (button.hasAttribute('data-mfp-file')) {
        const nextFile = button.dataset.mfpFile;
        if (!Object.prototype.hasOwnProperty.call(state.files, nextFile)) return;
        saveActiveEditor(container, state);
        state.activeFile = nextFile;
        renderWorkspace(container, state);
        container.querySelector('[data-mfp-editor]')?.focus();
      } else if (button.hasAttribute('data-mfp-add-file')) {
        addFile(container, state);
      } else if (button.hasAttribute('data-mfp-set-entry')) {
        setEntryFile(container, state);
      } else if (button.hasAttribute('data-mfp-remove-file')) {
        removeFile(container, state);
      } else if (button.hasAttribute('data-mfp-reset')) {
        reset(container, state);
      } else if (button.hasAttribute('data-mfp-run-sql')) {
        runSql(container, state);
      } else if (button.hasAttribute('data-mfp-import')) {
        container.querySelector('[data-mfp-import-input]')?.click();
      } else if (button.hasAttribute('data-mfp-run')) {
        run(container, state);
      } else if (button.hasAttribute('data-mfp-copy')) {
        copyActiveFile(container, state);
      }
    });
  }

  window.JWL_MULTI_FILE_PLAYGROUND = Object.freeze({
    version: '1.1.0',
    render,
    bind,
    clearDraft(exerciseKey) {
      try { localStorage.removeItem(storageKey(exerciseKey)); } catch (error) { /* no-op */ }
      states.delete(exerciseKey);
    }
  });
})();

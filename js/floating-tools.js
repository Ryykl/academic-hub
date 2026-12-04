/* Academic Hub v0.9.16 — global floating actions, AI tutor and preferences. */
(() => {
  'use strict';
  const root = document.getElementById('ahFloatingToolsRoot');
  if (!root) return;

  const I = name => (window.AH_ICON ? window.AH_ICON.named(name) : '');

  root.innerHTML = `
    <div class="ah-floating-tools" id="ahFloatingTools">
      <div class="ah-floating-actions" id="ahFloatingActions" aria-label="Aksi cepat">
        <button class="ah-floating-action" id="ahOpenAssistant" type="button" aria-label="Buka AI Tutor"><span class="ah-action-icon" aria-hidden="true">${I('sparkle')}</span><span>AI Tutor</span></button>
        <button class="ah-floating-action" id="ahOpenSettings" type="button" aria-label="Buka preferensi"><span class="ah-action-icon" aria-hidden="true">${I('sliders')}</span><span>Preferensi</span></button>
        <button class="ah-floating-action" id="ahOpenAccessibility" type="button" aria-label="Buka aksesibilitas"><span class="ah-action-icon" aria-hidden="true">${I('access')}</span><span>Aksesibilitas</span></button>
        <button class="ah-floating-action" id="ahOpenMusic" type="button" aria-label="Buka pemutar musik"><span class="ah-action-icon" aria-hidden="true">${I('music')}</span><span>Musik</span></button>
        <button class="ah-floating-action" id="ahScrollTop" type="button" aria-label="Kembali ke atas"><span class="ah-action-icon" aria-hidden="true">${I('up')}</span><span>Kembali ke atas</span></button>
      </div>
      <button class="ah-floating-trigger" id="ahFloatingTrigger" type="button" aria-label="Buka menu cepat" aria-controls="ahFloatingActions" aria-expanded="false">
        <span class="ah-trigger-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      </button>
      <section class="ah-floating-panel ah-ai-panel" id="ahAiPanel" role="dialog" aria-modal="false" aria-labelledby="ahAiTitle" hidden>
        <header class="ah-panel-header"><span class="ah-ai-avatar" aria-hidden="true">${I('sparkle')}</span><div><h2 id="ahAiTitle" tabindex="-1">AI Tutor</h2><p id="ahAiStatus" class="ah-ai-status" role="status">Memeriksa Ollama…</p></div><button class="ah-panel-close" type="button" data-ah-close aria-label="Tutup AI Tutor">×</button></header>
        <div class="ah-ai-context">
          <label>Mata kuliah<select id="ahAiCourse" disabled><option value="">Memuat mata kuliah…</option></select></label>
          <label>Modul Java Web<select id="ahAiModule" disabled><option value="">Semua modul Java Web</option></select></label>
          <label class="ah-ai-step-field" id="ahAiStepLabel" hidden>Langkah belajar<select id="ahAiStep" disabled></select></label>
        </div>
        <div class="ah-ai-log" id="ahAiLog" role="log" aria-label="Percakapan dan hasil pencarian"><p class="ah-ai-welcome">Cari rujukan dari materi kuliah atau minta penjelasan dari AI Tutor.</p></div>
        <div class="ah-ai-chips" role="group" aria-label="Awali pertanyaan"><button type="button" data-ai-prompt="Jelaskan konsep ">Jelaskan konsep</button><button type="button" data-ai-prompt="Beri contoh sederhana untuk ">Beri contoh</button><button type="button" data-ai-prompt="Buatkan latihan soal tentang ">Latihan soal</button></div>
        <div class="ah-ai-composer">
          <label class="ah-ai-sr" for="ahAiQuestion">Pertanyaan atau kata kunci</label>
          <textarea id="ahAiQuestion" rows="2" maxlength="2000" placeholder="Tanya sesuatu, misalnya: apa fungsi servlet?"></textarea>
          <div class="ah-ai-composer-actions">
            <button class="ah-ai-search" id="ahAiSearch" type="button" disabled>Cari sumber</button>
            <button class="ah-ai-send" id="ahAiSend" type="button" aria-label="Kirim pertanyaan" title="Kirim pertanyaan" disabled>${I('up')}</button>
          </div>
        </div>
        <footer class="ah-panel-footer"><button class="ah-ai-new" id="ahAiNew" type="button">Percakapan baru</button><a id="ahAiFull" href="intelligence.html#assistant">Buka AI Tutor lengkap</a></footer>
      </section>
      <section class="ah-floating-panel ah-settings-panel" id="ahSettingsPanel" role="dialog" aria-modal="false" aria-labelledby="ahSettingsTitle" hidden>
        <header class="ah-panel-header"><div><span class="ah-panel-eyebrow">ACADEMIC HUB</span><h2 id="ahSettingsTitle">Preferensi</h2><p>Atur tampilan dan perilaku antarmuka.</p></div><button class="ah-panel-close" type="button" data-ah-close aria-label="Tutup preferensi">×</button></header>
        <div class="ah-setting-group"><h3>Tema tampilan</h3><div class="ah-theme-grid" role="group" aria-label="Pilih tema tampilan">
          <button type="button" data-theme-choice="light"><span class="ah-theme-swatch ah-theme-light"></span><span>Light</span></button>
          <button type="button" data-theme-choice="ember"><span class="ah-theme-swatch ah-theme-ember"></span><span>Ember Night</span></button>
          <button type="button" data-theme-choice="mint"><span class="ah-theme-swatch ah-theme-mint"></span><span>Midnight Mint</span></button>
          <button type="button" data-theme-choice="forest"><span class="ah-theme-swatch ah-theme-forest"></span><span>Deep Forest</span></button>
        </div></div>
        <div class="ah-setting-group"><h3>Gerakan antarmuka</h3><div class="ah-motion-options" role="group" aria-label="Preferensi animasi">
          <button type="button" data-editorial-motion="force"><strong>Selalu aktif</strong><small>Animasi tetap dijalankan.</small></button>
          <button type="button" data-editorial-motion="device"><strong>Ikuti perangkat</strong><small>Mengikuti pengaturan gerakan sistem.</small></button>
        </div><p id="settingsMotionSummary" class="ah-setting-summary" aria-live="polite"></p></div>
        <div class="ah-panel-footer"><span>Preferensi tersimpan di perangkat ini.</span></div>
      </section>
    </div>`;

  const $ = id => document.getElementById(id);
  const tutor = window.AH_TUTOR_VIEW;
  const dock = $('ahFloatingTools');
  const trigger = $('ahFloatingTrigger');
  const aiPanel = $('ahAiPanel');
  const settingsPanel = $('ahSettingsPanel');
  const log = $('ahAiLog');
  const courseSelect = $('ahAiCourse');
  const moduleSelect = $('ahAiModule');
  const questionInput = $('ahAiQuestion');
  const sendButton = $('ahAiSend');
  const searchButton = $('ahAiSearch');
  const scope = tutor.createScope(courseSelect, moduleSelect, $('ahAiStep'), $('ahAiStepLabel'));
  let activeConversation = '';
  let courseLoad;
  let liveModel = null;
  let lastPageScope = null;
  let requestVersion = 0;
  let sending = false;
  let scopeReady = false;

  function setMenuOpen(open) {
    dock.classList.toggle('is-open', Boolean(open));
    trigger.setAttribute('aria-expanded', String(Boolean(open)));
  }
  function closePanels(restoreFocus = false) {
    aiPanel.hidden = true;
    settingsPanel.hidden = true;
    dock.classList.remove('panel-open');
    if (restoreFocus) trigger.focus();
  }
  function openPanel(which) {
    const opening = which === 'ai' ? aiPanel : settingsPanel;
    const wasOpen = !opening.hidden;
    closePanels(wasOpen);
    document.querySelectorAll('.a11y-toggle[aria-expanded="true"], .mp-toggle[aria-expanded="true"]').forEach(button => button.click());
    if (!wasOpen) {
      opening.hidden = false;
      dock.classList.add('panel-open');
      setMenuOpen(false);
      if (which === 'ai') {
        void activateTutor();
      } else {
        opening.querySelector('[data-ah-close]').focus();
      }
    }
  }
  function status(text, kind='neutral') {
    const node = $('ahAiStatus');
    node.textContent = text;
    node.dataset.state = kind;
  }
  function appendMessage(role, text, name = role === 'user' ? 'Kamu' : 'AI Tutor') {
    const item = document.createElement('article');
    item.className = `ah-ai-message ${role}`;
    const label = document.createElement('span');
    label.className = 'ah-ai-message-label';
    label.textContent = name;
    const body = document.createElement('p');
    body.className = 'tutor-chat-text';
    body.textContent = text;
    item.append(label, body);
    log.appendChild(item);
    log.scrollTop = log.scrollHeight;
    return item;
  }
  async function api(path, options={}) {
    if (window.AH_API?.request) return window.AH_API.request(path, options);
    const {body, ...rest} = options;
    const response = await fetch(path, {credentials:'same-origin', ...rest, body:body === undefined ? undefined : JSON.stringify(body), headers:{'Content-Type':'application/json', ...(options.headers||{})}});
    const data = await response.json().catch(()=>({}));
    if (!response.ok) throw new Error(data.error || `Request gagal (${response.status})`);
    return data;
  }
  function ensureInitialized() {
    if (!courseLoad) courseLoad = (async () => {
      const bootstrap = await (window.AH_BACKEND_READY || api('/api/bootstrap'));
      if (!bootstrap?.authenticated) throw new Error('Login diperlukan untuk menggunakan AI Tutor.');
      const overview = await api('/api/intelligence/overview');
      scope.setCourses(overview.courses || []);
      courseSelect.disabled = false;
      scopeReady = true;
    })().catch(error => {
      courseLoad = null;
      throw error;
    });
    return courseLoad;
  }
  function updateScopeLink() {
    $('ahAiFull').href = tutor.fullPageHref(scope.read());
  }
  function clearConversation(message) {
    activeConversation = '';
    requestVersion += 1;
    sending = false;
    log.replaceChildren(tutor.element('p', message, 'ah-ai-welcome'));
    updateScopeLink();
    updateActions();
  }
  function updateActions() {
    aiPanel.dataset.modelState = liveModel === false ? 'offline' : '';
    sendButton.disabled = sending || !scopeReady || liveModel === false;
    searchButton.disabled = sending || !scopeReady;
  }
  async function refreshModel() {
    try {
      const ai = await api('/api/ai/status');
      liveModel = Boolean(ai.available && ai.modelInstalled);
      status(liveModel ? tutor.modelStatus(ai) : 'Ollama belum siap. Gunakan Cari sumber.', liveModel ? 'ok' : 'warn');
    } catch {
      liveModel = null;
      status('Status Ollama belum dapat diperiksa. Pencarian sumber tetap tersedia.', 'warn');
    }
    updateActions();
  }
  async function activateTutor() {
    $('ahAiTitle').focus({preventScroll:true});
    try {
      await ensureInitialized();
      if (aiPanel.hidden) return;
      const pageScope = window.JWL_APP_API?.getTutorContext?.() || tutor.fromUrl();
      const contextKey = JSON.stringify([pageScope.courseId, pageScope.moduleId, pageScope.stepId, pageScope.stepIndex]);
      if (contextKey !== lastPageScope) {
        lastPageScope = contextKey;
        const applied = scope.assign(pageScope);
        clearConversation(applied.courseId
          ? `Konteks halaman dipilih: ${scope.label()}. Pilihan dapat diubah.`
          : 'Cari rujukan dari materi kuliah atau minta penjelasan dari AI Tutor.');
      }
      void refreshModel();
    } catch (error) {
      status(error.message, 'warn');
    }
  }
  async function sendQuestion(evidenceOnly = false) {
    const question = questionInput.value.trim();
    if (!question) {
      status('Isi pertanyaan atau kata kunci terlebih dahulu.', 'warn');
      questionInput.focus();
      return;
    }
    if (sending || !scopeReady) return;
    const version = ++requestVersion;
    sending = true;
    updateActions();
    appendMessage('user', question);
    const search = evidenceOnly || liveModel === false;
    const waiting = appendMessage('assistant', search ? 'Mencari rujukan…' : 'Menyiapkan jawaban dengan Ollama…', search ? 'Pencarian sumber' : 'AI Tutor');
    waiting.classList.add('is-pending');
    try {
      await ensureInitialized();
      if (version !== requestVersion) return;
      const body = {...scope.read(), question};
      const result = search ? await api('/api/ai/search', {method:'POST', body})
        : await api('/api/ai/chat', {method:'POST', body:{...body, conversationId:activeConversation}});
      if (version !== requestVersion) return;
      if (result.conversationId) activeConversation = result.conversationId;
      if (result.modelAvailable === false) {
        liveModel = false;
        status('Ollama belum siap. Gunakan Cari sumber.', 'warn');
      }
      if (result.mode === 'evidence') waiting.querySelector('.ah-ai-message-label').textContent = 'Pencarian sumber';
      waiting.querySelector('p').textContent = result.answer || (result.mode === 'evidence'
        ? 'Hasil pencarian dari indeks materi.' : 'AI tidak mengembalikan jawaban.');
      const evidence = tutor.resultStatus(result);
      if (evidence) waiting.append(tutor.element('div', evidence, 'tutor-source-note'));
      tutor.appendSources(waiting, result, api);
      if (!search && questionInput.value.trim() === question) questionInput.value = '';
    } catch (error) {
      if (version === requestVersion) {
        waiting.classList.add('is-error');
        waiting.querySelector('p').textContent = `Permintaan belum berhasil: ${error.message}`;
      }
    } finally {
      if (version === requestVersion) {
        sending = false;
        waiting.classList.remove('is-pending');
        updateActions();
        waiting.scrollIntoView?.({block:'nearest'});
        if (!aiPanel.hidden && [sendButton, searchButton, document.body].includes(document.activeElement)) questionInput.focus();
      }
    }
  }

  // Hover sudah membuka menu; klik pertama sesudahnya tidak boleh langsung menutupnya.
  let openedByHover = false;
  trigger.addEventListener('click', event => {
    if (openedByHover) { openedByHover = false; setMenuOpen(true); return; }
    const next = !dock.classList.contains('is-open');
    setMenuOpen(next);
    if (!next) trigger.blur();
    if (event.detail === 0) setMenuOpen(true);
  });
  dock.addEventListener('mouseenter', () => {
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    openedByHover = !dock.classList.contains('is-open');
    setMenuOpen(true);
  });
  dock.addEventListener('mouseleave', () => { if (!dock.contains(document.activeElement)) setMenuOpen(false); });
  dock.addEventListener('focusin', event => {
    if (dock.classList.contains('panel-open')) return;
    if (event.target === trigger) trigger.setAttribute('aria-expanded', 'true');
    else setMenuOpen(true);
  });
  dock.addEventListener('focusout', event => {
    if (!dock.contains(event.relatedTarget)) setMenuOpen(false);
  });
  $('ahOpenAssistant').addEventListener('click', () => openPanel('ai'));
  $('ahOpenSettings').addEventListener('click', () => openPanel('settings'));
  for (const type of ['mouseleave', 'focusin']) dock.addEventListener(type, () => dock.classList.remove('just-picked'));
  trigger.addEventListener('click', () => dock.classList.remove('just-picked'));
  // Panel aksesibilitas dan musik dimiliki skripnya sendiri; menu cepat hanya membukanya.
  const external = { ahOpenAccessibility: '.a11y-toggle', ahOpenMusic: '.mp-toggle' };
  for (const [id, selector] of Object.entries(external)) {
    $(id).addEventListener('click', event => {
      closePanels();
      setMenuOpen(false);
      event.currentTarget.blur();
      dock.classList.add('just-picked');
      for (const other of Object.values(external)) {
        const button = document.querySelector(other);
        if (button && (button.getAttribute('aria-expanded') === 'true') !== (other === selector)) button.click();
      }
    });
  }
  $('ahScrollTop').addEventListener('click', () => { window.scrollTo({top:0,behavior:document.documentElement.dataset.motionEffective === 'off' ? 'auto' : 'smooth'}); setMenuOpen(false); });
  root.querySelectorAll('[data-ah-close]').forEach(button => button.addEventListener('click', () => closePanels(true)));
  sendButton.addEventListener('click', () => sendQuestion());
  searchButton.addEventListener('click', () => sendQuestion(true));
  questionInput.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      void sendQuestion();
    }
  });
  aiPanel.querySelectorAll('[data-ai-prompt]').forEach(button => button.addEventListener('click', () => {
    questionInput.value = button.dataset.aiPrompt;
    questionInput.focus();
  }));
  $('ahAiNew').addEventListener('click', () => { clearConversation('Percakapan baru siap.'); questionInput.focus(); });
  const selectionChanged = () => clearConversation(`Percakapan baru · ${scope.label()}`);
  courseSelect.addEventListener('change', () => { scope.courseChanged(); selectionChanged(); });
  moduleSelect.addEventListener('change', () => { scope.moduleChanged(); selectionChanged(); });
  $('ahAiStep').addEventListener('change', selectionChanged);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!aiPanel.hidden || !settingsPanel.hidden) { event.preventDefault(); closePanels(true); }
    else { setMenuOpen(false); trigger.blur(); }
  });

  // Keep the quick menu hidden for signed-out visitors; it becomes available after login.
  (async () => {
    try {
      if (window.AH_BACKEND_READY) {
        const bootstrap = await window.AH_BACKEND_READY;
        if (bootstrap?.authenticated) root.hidden = false;
        else root.hidden = true;
      } else {
        const bootstrap = await api('/api/bootstrap');
        root.hidden = !bootstrap?.authenticated;
      }
    } catch (_) { root.hidden = true; }
  })();
})();

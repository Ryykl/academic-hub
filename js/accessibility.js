/* Kursor titik, pengaturan baca, dan pembaca teks bawaan browser. */
(() => {
  'use strict';
  const KEY = 'academicHub.accessibility.v1';
  const defaults = { dot: true, dyslexic: false, spacing: false, size: '0', contrast: false, links: false, calm: false, rate: '1' };
  const root = document.documentElement;
  let prefs = { ...defaults };
  try { prefs = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (_) {}

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const dot = document.createElement('div');
  dot.className = 'a11y-dot';
  dot.setAttribute('aria-hidden', 'true');

  function apply() {
    for (const name of ['dyslexic', 'spacing', 'contrast', 'links', 'calm']) root.classList.toggle(`a11y-${name}`, prefs[name] === true);
    root.classList.toggle('a11y-size-1', prefs.size === '1');
    root.classList.toggle('a11y-size-2', prefs.size === '2');
    const useDot = prefs.dot === true && finePointer.matches;
    root.classList.toggle('a11y-dot-on', useDot);
    dot.hidden = !useDot;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (_) {}
    apply();
  }

  document.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') { dot.classList.remove('is-visible'); return; }
    const target = event.target instanceof Element ? event.target : null;
    // Dialog modal berada di lapisan teratas, jadi titik ikut dipindahkan ke dalamnya.
    const host = target?.closest('dialog[open]') || document.body;
    if (dot.parentNode !== host) host.appendChild(dot);
    dot.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    dot.classList.toggle('is-visible', !target?.closest('input, textarea, select, [contenteditable="true"], iframe'));
    dot.classList.toggle('is-link', Boolean(target?.closest('a[href], button:not(:disabled), summary, [role="button"], label[for]')));
  }, { passive: true });
  document.addEventListener('pointerdown', () => dot.classList.add('is-down'));
  document.addEventListener('pointerup', () => dot.classList.remove('is-down'));
  root.addEventListener('mouseleave', () => dot.classList.remove('is-visible'));
  finePointer.addEventListener?.('change', apply);

  const speech = window.speechSynthesis;
  let status;
  function chunks(text) {
    const parts = [];
    for (const sentence of text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]*/g) || []) {
      for (let rest = sentence.trim(); rest; rest = rest.slice(200).trim()) parts.push(rest.slice(0, 200));
    }
    return parts;
  }
  function stop(message = '') { speech?.cancel(); if (status) status.textContent = message; }
  function read() {
    if (!speech) return;
    const selected = String(window.getSelection() || '').trim();
    const text = selected || document.querySelector('main')?.innerText || '';
    const queue = chunks(text);
    stop(queue.length ? (selected ? 'Membaca teks yang dipilih.' : 'Membaca isi halaman.') : 'Tidak ada teks untuk dibaca.');
    const voice = speech.getVoices().find(item => item.lang.toLowerCase().startsWith('id'));
    queue.forEach((part, index) => {
      const utterance = new SpeechSynthesisUtterance(part);
      utterance.lang = 'id-ID';
      if (voice) utterance.voice = voice;
      utterance.rate = Number(prefs.rate) || 1;
      if (index === queue.length - 1) utterance.onend = () => { status.textContent = 'Selesai dibaca.'; };
      speech.speak(utterance);
    });
  }

  function build() {
    const check = (name, label) => `<label>${label}<input type="checkbox" data-a11y="${name}"></label>`;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'a11y-toggle';
    toggle.innerHTML = window.AH_ICON ? window.AH_ICON.named('access') : 'Aa';
    toggle.setAttribute('aria-label', 'Pengaturan aksesibilitas');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'a11yPanel');
    const panel = document.createElement('section');
    panel.className = 'a11y-panel';
    panel.id = 'a11yPanel';
    panel.hidden = true;
    panel.setAttribute('aria-label', 'Pengaturan aksesibilitas');
    const choice = (name, label, options) => `<div class="a11y-field"><span>${label}</span><div class="a11y-seg" role="group" aria-label="${label}">${options.map(([value, text]) => `<button type="button" data-set="${name}" data-value="${value}">${text}</button>`).join('')}</div></div>`;
    panel.innerHTML = `<header class="a11y-head"><h2>Aksesibilitas</h2><button type="button" class="a11y-close" data-act="close" aria-label="Tutup aksesibilitas">&times;</button></header>
      <div class="a11y-group">
      ${check('dot', 'Kursor titik')}
      ${check('dyslexic', 'Font ramah disleksia')}
      ${check('spacing', 'Jarak baca longgar')}
      ${check('contrast', 'Kontras lebih tinggi')}
      ${check('links', 'Garis bawahi tautan')}
      ${check('calm', 'Kurangi gerak')}
      </div>
      ${choice('size', 'Ukuran isi', [['0', 'Normal'], ['1', 'Besar'], ['2', 'Ekstra']])}
      ${choice('rate', 'Kecepatan suara', [['0.8', 'Pelan'], ['1', 'Normal'], ['1.25', 'Cepat']])}
      <div class="a11y-actions"><button type="button" data-act="read">Bacakan</button><button type="button" data-act="stop">Berhenti</button><button type="button" data-act="reset">Atur ulang</button></div>
      <p class="a11y-status" role="status"></p>`;
    document.body.append(panel, toggle, dot);
    status = panel.querySelector('.a11y-status');
    if (!speech) {
      panel.querySelector('[data-act="read"]').disabled = true;
      status.textContent = 'Browser ini tidak mendukung pembaca teks.';
    }
    const sync = () => {
      panel.querySelectorAll('[data-a11y]').forEach(input => { input.checked = prefs[input.dataset.a11y] === true; });
      panel.querySelectorAll('[data-set]').forEach(button => button.setAttribute('aria-pressed', String(prefs[button.dataset.set] === button.dataset.value)));
    };
    const focusOpener = () => (getComputedStyle(toggle).display === 'none' ? document.getElementById('ahFloatingTrigger') : toggle)?.focus();
    const open = value => { panel.hidden = !value; toggle.setAttribute('aria-expanded', String(value)); };
    toggle.addEventListener('click', () => open(panel.hidden));
    // Mencegah klik tombol Bacakan menghapus teks yang sedang dipilih.
    panel.addEventListener('mousedown', event => { if (event.target.closest('button')) event.preventDefault(); });
    panel.addEventListener('change', event => {
      const name = event.target.dataset.a11y;
      if (!name) return;
      prefs[name] = event.target.checked;
      save();
    });
    panel.addEventListener('click', event => {
      const act = event.target.closest('[data-act]')?.dataset.act;
      const option = event.target.closest('[data-set]');
      if (option) { prefs[option.dataset.set] = option.dataset.value; save(); sync(); }
      if (act === 'close') { open(false); focusOpener(); }
      if (act === 'read') read();
      if (act === 'stop') stop('Dihentikan.');
      if (act === 'reset') { stop(); prefs = { ...defaults }; save(); sync(); }
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) { open(false); focusOpener(); } });
    // Klik atau ketuk di luar panel menutupnya. Tombol pembuka mengatur sendiri.
    document.addEventListener('pointerdown', event => {
      if (!panel.hidden && !event.target.closest?.('.a11y-panel, .a11y-toggle, #ahOpenAccessibility')) open(false);
    });
    window.addEventListener('hashchange', () => stop());
    window.addEventListener('pagehide', () => stop());
    sync();
    apply();
  }

  apply();
  build();
})();

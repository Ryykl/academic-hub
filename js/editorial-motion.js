/* Academic Hub — shared theme and motion preferences, presented in Settings. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const themes = ['light','ember','mint','forest'];
  const defaultTheme = 'ember';
  const themeLabels = { light:'Light', ember:'Ember Night', mint:'Midnight Mint', forest:'Deep Forest' };
  const themeKey = 'academicHub.editorialTheme.v1';
  const motionApi = window.AH_MOTION;
  const motionToggle = $('editorialMotionToggle'); // legacy optional hook
  const motionMenu = $('editorialMotionMenu');     // legacy optional hook
  const motionLabel = $('editorialMotionLabel');   // legacy optional hook
  const themeToggle = $('editorialThemeToggle');   // legacy optional hook
  const progress = $('editorialScrollProgress');
  const getTheme = () => document.body.dataset.theme || defaultTheme;

  function syncThemeUI() {
    const current = getTheme();
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      const active = button.dataset.themeChoice === current;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', `Theme: ${themeLabels[current]}. Click to change theme.`);
      themeToggle.title = `Theme: ${themeLabels[current]}`;
    }
  }

  function setTheme(theme, persist=true) {
    const next = themes.includes(theme) ? theme : defaultTheme;
    document.body.dataset.theme = next;
    document.documentElement.dataset.theme = next;
    if (persist) {
      try { localStorage.setItem(themeKey, next); } catch (_) {}
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = next === 'light' ? '#f5f6f3' : next === 'ember' ? '#111316' : next === 'mint' ? '#101a19' : '#101714';
    syncThemeUI();
  }

  function currentMotion() {
    return motionApi?.getMode?.() === 'device' ? 'device' : 'force';
  }

  function syncMotionUI() {
    const mode = currentMotion();
    const enabled = motionApi?.isEnabled?.() !== false;
    const summary = $('settingsMotionSummary');
    if (motionToggle) {
      motionToggle.dataset.mode = mode;
      motionToggle.dataset.effective = enabled ? 'on' : 'off';
      motionToggle.setAttribute('aria-expanded', String(Boolean(motionMenu && !motionMenu.hidden)));
      motionToggle.setAttribute('aria-label', mode === 'force' ? 'Animasi selalu aktif.' : enabled ? 'Animasi mengikuti preferensi perangkat; animasi aktif.' : 'Animasi mengikuti preferensi perangkat; perangkat membatasi animasi.');
      motionToggle.title = mode === 'force' ? 'Animasi selalu aktif' : enabled ? 'Ikuti preferensi perangkat' : 'Preferensi perangkat membatasi animasi';
    }
    if (motionLabel) motionLabel.textContent = mode === 'force' ? 'Motion · Force' : 'Motion · Device';
    document.querySelectorAll('[data-editorial-motion]').forEach(button => {
      const active = button.dataset.editorialMotion === mode;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (summary) summary.textContent = mode === 'force'
      ? 'Animasi selalu aktif.'
      : enabled ? 'Mengikuti pengaturan gerakan perangkat. Animasi saat ini aktif.'
      : 'Mengikuti pengaturan perangkat yang membatasi animasi.';
  }

  function closeMotionMenu() {
    if (motionMenu) motionMenu.hidden = true;
    motionToggle?.setAttribute('aria-expanded', 'false');
  }

  let savedTheme;
  try { savedTheme = localStorage.getItem(themeKey); } catch (_) {}
  setTheme(savedTheme, false);
  syncMotionUI();

  themeToggle?.addEventListener('click', () => {
    const current = getTheme();
    setTheme(themes[(themes.indexOf(current) + 1) % themes.length]);
  });

  // Delegated controls work from the floating Settings panel on every workspace.
  document.addEventListener('click', event => {
    const themeButton = event.target.closest('[data-theme-choice]');
    if (themeButton) setTheme(themeButton.dataset.themeChoice);
    const motionButton = event.target.closest('[data-editorial-motion]');
    if (motionButton) {
      motionApi?.setMode?.(motionButton.dataset.editorialMotion);
      syncMotionUI();
      closeMotionMenu();
    }
    if (motionMenu && !motionMenu.hidden && !motionMenu.contains(event.target) && !motionToggle?.contains(event.target)) closeMotionMenu();
  });
  motionToggle?.addEventListener('click', () => {
    if (!motionMenu) return;
    motionMenu.hidden = !motionMenu.hidden;
    motionToggle.setAttribute('aria-expanded', String(!motionMenu.hidden));
    syncMotionUI();
  });
  document.addEventListener('academic-hub:motionchange', syncMotionUI);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && motionMenu && !motionMenu.hidden) {
      closeMotionMenu();
      motionToggle?.focus();
    }
  });

  window.AH_THEME = Object.freeze({ getTheme, setTheme, themes: [...themes], labels: {...themeLabels} });

  function updateScrollProgress() {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.max(0, Math.min(100, window.scrollY / max * 100)) : 0;
    progress.style.width = `${pct}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive:true });
  window.addEventListener('resize', updateScrollProgress);
  updateScrollProgress();
  window.addEventListener('storage', event => {
    if (event.key === themeKey) setTheme(event.newValue, false);
  });
})();

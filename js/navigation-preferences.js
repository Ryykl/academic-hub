/* User-scoped navigation preferences. This module stores presentation preferences only. */
(() => {
  'use strict';
  const PREFIX = 'ah.nav.v1';
  const clone = value => JSON.parse(JSON.stringify(value));
  const defaults = () => ({
    version: 1,
    pinned: [],
    recent: [],
    expandedGroups: {},
    sidebarMode: 'expanded',
    sidebarHidden: false,
    recentChapters: [],
    expandedChapterGroups: {}
  });
  const key = (userId, role, workspace = 'academic') => {
    const safeUser = encodeURIComponent(String(userId || 'guest'));
    const safeRole = encodeURIComponent(String(role || 'guest'));
    const safeWorkspace = workspace === 'jwl' ? 'jwl' : 'academic';
    return `${PREFIX}:${safeUser}:${safeRole}:${safeWorkspace}`;
  };
  function normalize(input) {
    const base = defaults();
    const source = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
    base.pinned = Array.isArray(source.pinned)
      ? [...new Set(source.pinned.filter(item => typeof item === 'string' && item.trim()))].slice(0, 5)
      : [];
    base.recent = Array.isArray(source.recent)
      ? source.recent.filter(item => item && typeof item.page === 'string' && typeof item.title === 'string')
          .slice(0, 5).map(item => ({ page: item.page, title: item.title, courseId: item.courseId || '', at: item.at || '' }))
      : [];
    base.expandedGroups = source.expandedGroups && typeof source.expandedGroups === 'object' && !Array.isArray(source.expandedGroups)
      ? Object.fromEntries(Object.entries(source.expandedGroups).filter(([, value]) => typeof value === 'boolean'))
      : {};
    base.sidebarMode = source.sidebarMode === 'compact' ? 'compact' : 'expanded';
    base.sidebarHidden = source.sidebarHidden === true;
    base.recentChapters = Array.isArray(source.recentChapters)
      ? [...new Set(source.recentChapters.map(Number).filter(Number.isInteger))].slice(0, 5)
      : [];
    base.expandedChapterGroups = source.expandedChapterGroups && typeof source.expandedChapterGroups === 'object' && !Array.isArray(source.expandedChapterGroups)
      ? Object.fromEntries(Object.entries(source.expandedChapterGroups).filter(([, value]) => typeof value === 'boolean'))
      : {};
    return base;
  }
  function read(userId, role, workspace = 'academic') {
    try {
      const raw = localStorage.getItem(key(userId, role, workspace));
      return normalize(raw ? JSON.parse(raw) : null);
    } catch (_) {
      return defaults();
    }
  }
  function write(userId, role, workspace = 'academic', value = {}) {
    const normalized = normalize(value);
    try {
      localStorage.setItem(key(userId, role, workspace), JSON.stringify(normalized));
      return true;
    } catch (_) {
      return false;
    }
  }
  function reset(userId, role, workspace = 'academic') {
    try { localStorage.removeItem(key(userId, role, workspace)); } catch (_) {}
    return defaults();
  }

  // One controller owns the shared sidebar's visual mode. Academic Hub and
  // Java Web Lab keep separate preference records, but never implement their
  // own competing DOM updates for the same physical sidebar.
  function resolveActiveWorkspace(shell = document.getElementById('appShell')) {
    const declared = shell?.dataset?.activeWorkspace;
    if (declared === 'academic' || declared === 'jwl') return declared;
    return shell?.classList?.contains('route-jwl') ? 'jwl' : 'academic';
  }

  function applySidebarMode(mode, shell = document.getElementById('appShell')) {
    const compact = mode === 'compact';
    if (!compact) window.JWL_ROLE_PORTAL?.closeCompactNavFlyout?.();
    shell?.classList?.toggle('nav-compact', compact);
    const toggle = document.getElementById('sidebarModeToggle');
    if (toggle) {
      const label = compact ? 'Perluas sidebar' : 'Ciutkan sidebar';
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('data-nav-tooltip', label);
      toggle.removeAttribute?.('title');
      toggle.setAttribute('aria-pressed', String(compact));
      toggle.dataset.sidebarMode = compact ? 'compact' : 'expanded';
      const glyph = toggle.querySelector('.sidebar-mode-glyph');
      if (glyph) glyph.textContent = compact ? '›' : '‹';
    }
    return compact ? 'compact' : 'expanded';
  }

  function applySidebarVisibility(hidden, shell = document.getElementById('appShell')) {
    if (hidden) window.JWL_ROLE_PORTAL?.closeCompactNavFlyout?.();
    shell?.classList?.toggle('nav-sidebar-hidden', hidden);
    const toggle = document.getElementById('sidebarVisibilityToggle');
    if (toggle) {
      const label = hidden ? 'Tampilkan sidebar' : 'Sembunyikan sidebar';
      toggle.setAttribute('aria-expanded', String(!hidden));
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('title', label);
    }
  }

  function activate(workspace, userId, role) {
    const safeWorkspace = workspace === 'jwl' ? 'jwl' : 'academic';
    const shell = document.getElementById('appShell');
    if (shell) shell.dataset.activeWorkspace = safeWorkspace;
    const prefs = read(userId, role, safeWorkspace);
    applySidebarMode(prefs.sidebarMode, shell);
    applySidebarVisibility(safeWorkspace === 'academic' && role !== 'guest' && prefs.sidebarHidden, shell);
    return prefs;
  }

  function toggleSidebarMode(userId, role, workspace) {
    const safeWorkspace = workspace === 'jwl' ? 'jwl' : 'academic';
    const prefs = read(userId, role, safeWorkspace);
    prefs.sidebarMode = prefs.sidebarMode === 'compact' ? 'expanded' : 'compact';
    const saved = write(userId, role, safeWorkspace, prefs);
    applySidebarMode(prefs.sidebarMode);
    return { ...prefs, workspace: safeWorkspace, saved };
  }

  function toggleSidebarVisibility(userId, role) {
    const shell = document.getElementById('appShell');
    const prefs = read(userId, role, 'academic');
    prefs.sidebarHidden = !shell?.classList?.contains('nav-sidebar-hidden');
    const saved = write(userId, role, 'academic', prefs);
    applySidebarVisibility(prefs.sidebarHidden, shell);
    return { sidebarHidden: prefs.sidebarHidden, saved };
  }

  window.AH_NAV_PREFERENCES = Object.freeze({
    key, read, write, reset, normalize, defaults,
    resolveActiveWorkspace, applySidebarMode, activate, toggleSidebarMode, toggleSidebarVisibility
  });
})();

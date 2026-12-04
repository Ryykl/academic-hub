/* Academic Hub — single source of truth for all motion preferences. */
(() => {
  'use strict';

  const STORAGE_KEY = 'academicHub.motionControl.v2';
  const LEGACY_KEY = 'academicHub.motionMode.v1';
  const EVENT_NAME = 'academic-hub:motionchange';
  const VALID_MODES = new Set(['force', 'device']);
  const root = document.documentElement;
  let mediaQuery = null;
  try {
    if (typeof window.matchMedia === 'function') {
      mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    }
  } catch (_) {
    mediaQuery = null;
  }

  function readInitialMode() {
    try {
      const current = localStorage.getItem(STORAGE_KEY);
      if (VALID_MODES.has(current)) return current;

      const legacy = localStorage.getItem(LEGACY_KEY);
      if (legacy) {
        // Full remains Force; Auto remains Follow Device. The removed Reduced
        // choice migrates to Force so an old saved setting cannot silently hide motion.
        const migrated = legacy === 'auto' ? 'device' : 'force';
        localStorage.setItem(STORAGE_KEY, migrated);
        localStorage.removeItem(LEGACY_KEY);
        return migrated;
      }
    } catch (_) {
      // Private browsing / storage restrictions must not prevent the app from running.
    }
    return 'force';
  }

  let mode = readInitialMode();
  let enabled = true;

  function resolveEnabled() {
    if (mode === 'force') return true;
    // If matchMedia is unavailable, default to motion enabled rather than
    // unexpectedly disabling the experience.
    return mediaQuery ? mediaQuery.matches !== true : true;
  }

  function emit(reason, previousMode, previousEnabled) {
    const detail = Object.freeze({
      mode,
      enabled,
      reason,
      previousMode,
      previousEnabled
    });
    document.dispatchEvent(new CustomEvent(EVENT_NAME, { detail }));
  }

  function apply(reason = 'initialize', persist = false) {
    const previousMode = mode;
    const previousEnabled = enabled;
    enabled = resolveEnabled();

    // CSS reads only data-motion-effective. data-motion-mode is descriptive
    // state for controls; it never independently decides whether motion runs.
    root.dataset.motionMode = mode;
    root.dataset.motionEffective = enabled ? 'on' : 'off';

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, mode);
        localStorage.removeItem(LEGACY_KEY);
      } catch (_) {}
    }

    if (previousMode !== mode || previousEnabled !== enabled || reason === 'initialize') {
      emit(reason, previousMode, previousEnabled);
    }
    return enabled;
  }

  function setMode(nextMode) {
    if (!VALID_MODES.has(nextMode)) return false;
    mode = nextMode;
    apply('user', true);
    return true;
  }

  function getState() {
    return Object.freeze({ mode, enabled });
  }

  function subscribe(callback) {
    if (typeof callback !== 'function') return () => {};
    const handler = event => callback(event.detail || getState());
    document.addEventListener(EVENT_NAME, handler);
    return () => document.removeEventListener(EVENT_NAME, handler);
  }

  // Only this controller listens to the operating-system motion preference.
  if (mediaQuery) {
    const onDevicePreferenceChange = () => {
      if (mode === 'device') apply('device-preference', false);
    };
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', onDevicePreferenceChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(onDevicePreferenceChange);
    }
  }

  // Keep separate tabs on the same saved preference without adding another
  // storage owner or a second motion state.
  window.addEventListener('storage', event => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    mode = VALID_MODES.has(event.newValue) ? event.newValue : 'force';
    apply('storage', false);
  });

  apply('initialize', false);
  window.AH_MOTION = Object.freeze({
    getMode: () => mode,
    isEnabled: () => enabled,
    getState,
    setMode,
    subscribe
  });
})();

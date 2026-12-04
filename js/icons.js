/* Set ikon garis Academic Hub: grid 24px, garis 1.75, ujung membulat. */
(() => {
  'use strict';
  const P = {
    home: '<path d="M3.5 11 12 3.5l8.5 7.5"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5.5h4V20"/>',
    book: '<path d="M4.5 5A2.5 2.5 0 0 1 7 2.5h12.5V18H7a2.5 2.5 0 0 0-2.5 2.5z"/><path d="M4.5 5v15.5A1.5 1.5 0 0 0 6 22h13.5"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>',
    doc: '<path d="M6.5 3h8l4 4v14h-12z"/><path d="M14.5 3v4h4"/><path d="M9.5 12.5h6M9.5 16.5h6"/>',
    tasks: '<path d="M10 6.5h10.5M10 12h10.5M10 17.5h10.5"/><path d="m3.5 6.5 1.3 1.3L7 5.2M3.5 12l1.3 1.3L7 10.7M3.5 17.5l1.3 1.3L7 16.2"/>',
    chart: '<path d="M5.5 20v-8.5M12 20V4M18.5 20v-5.5"/>',
    shield: '<path d="M12 3 4.5 6v5.8c0 4.6 3.1 7.7 7.5 9.2 4.4-1.5 7.5-4.6 7.5-9.2V6z"/><path d="m9 12 2.2 2.2L15.2 10"/>',
    quiz: '<rect x="5" y="4.5" width="14" height="17" rx="2.2"/><path d="M9 4.5V3h6v1.5"/><path d="m9 13.5 2.2 2.2L15.2 11.5"/>',
    message: '<path d="M4 5.5h16v11.5H9.5L4.5 21v-4z"/>',
    clock: '<circle cx="12" cy="12" r="8.8"/><path d="M12 7v5.2l3.2 2"/>',
    trend: '<path d="m3.5 17 6-6 4 4 7-8"/><path d="M15 7h5.5v5.5"/>',
    award: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9-4.3-4.1 5.9-.8z"/>',
    bell: '<path d="M6 16.5v-5a6 6 0 0 1 12 0v5l1.8 2H4.2z"/><path d="M10 21h4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.4 2.7-5.8 6-5.8s6 2.4 6 5.8"/><path d="M16 4.7a3.5 3.5 0 0 1 0 6.6M18 14.4c1.9.8 3.2 2.6 3.2 5.1"/>',
    sliders: '<path d="M4 7h8M18 7h2M4 17h2M12 17h8"/><circle cx="15" cy="7" r="2.3"/><circle cx="9" cy="17" r="2.3"/>',
    help: '<circle cx="12" cy="12" r="8.8"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1.1 1-1.1 1.8"/><path d="M12 17h.01"/>',
    gear: '<circle cx="12" cy="12" r="3.3"/><path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M5.6 18.4l1.7-1.7M16.7 7.3l1.7-1.7"/>',
    folder: '<path d="M3.5 6.5A1.5 1.5 0 0 1 5 5h4.6l2 2.5H19a1.5 1.5 0 0 1 1.5 1.5v9.5A1.5 1.5 0 0 1 19 20H5a1.5 1.5 0 0 1-1.5-1.5z"/>',
    sparkle: '<path d="m11 3.5 1.9 5.6 5.6 1.9-5.6 1.9L11 18.5l-1.9-5.6L3.5 11l5.6-1.9z"/><path d="M19 15.5v4M17 17.5h4"/>',
    up: '<path d="M12 19.5v-14"/><path d="m6 11.5 6-6 6 6"/>',
    music: '<path d="M9 17.5V5.5l11-2v12"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="15.5" r="2.5"/>',
    access: '<circle cx="12" cy="12" r="8.8"/><path d="M7.8 10.2 12 11l4.2-.8M12 11v3.6M10.2 18.2 12 14.6l1.8 3.6"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
    prev: '<path d="M6.5 5.5v13M18 6v12l-9-6z"/>',
    next: '<path d="M17.5 5.5v13M6 6v12l9-6z"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    dot: '<circle cx="12" cy="12" r="2"/>'
  };
  const G = {
    '⌂': 'home', '▣': 'book', '▦': 'grid', '▤': 'doc', '☷': 'tasks', '◩': 'chart', '⚿': 'shield',
    '◈': 'quiz', '✉': 'message', '◷': 'clock', '⌁': 'trend', '✧': 'award', '♧': 'bell', '♙': 'users',
    '⌘': 'sliders', '◇': 'help', '⚙': 'gear', '▧': 'folder', '✳': 'sparkle', '✦': 'sparkle', '↑': 'up',
    '♪': 'music', 'Aa': 'access', '•': 'dot'
  };
  const svg = name => `<svg class="ah-ic" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name] || P.dot}</svg>`;
  const fromGlyph = glyph => svg(G[glyph] || 'dot');
  fromGlyph.named = svg;
  window.AH_ICON = fromGlyph;
})();

(() => {
  'use strict';

  const entities = { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' };
  window.AH_ESCAPE_HTML = value => String(value ?? '').replace(/[&<>"']/g, character => entities[character]);
})();

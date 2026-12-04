/* Tahan lalu geser untuk memilih: pil pilihan, tab, menu atas, dan sidebar. */
(() => {
  'use strict';
  const groups = [
    { root: '.a11y-seg', item: 'button', axis: 'x' },
    { root: '.mp-tabs', item: 'button', axis: 'x' },
    { root: '#editorialNav', item: '.editorial-nav-link', axis: 'x' },
    { root: '#appShell:not(.nav-compact) .academic-nav', item: '.academic-nav-link', axis: 'y' }
  ];
  const HOLD = 280;
  let drag = null;
  let swallowUntil = 0;

  const visible = element => element.getClientRects().length > 0 && !element.closest('[aria-hidden="true"], [inert]');

  function nearest(x, y) {
    const point = drag.axis === 'x' ? x : y;
    let best = null; let distance = Infinity;
    for (const item of drag.root.querySelectorAll(drag.item)) {
      if (!visible(item)) continue;
      const box = item.getBoundingClientRect();
      const [from, to] = drag.axis === 'x' ? [box.left, box.right] : [box.top, box.bottom];
      const gap = point < from ? from - point : point > to ? point - to : 0;
      if (gap < distance) { best = item; distance = gap; }
    }
    return best;
  }
  const stateOf = item => ({ active: item.classList.contains('active'), pressed: item.getAttribute('aria-pressed'), current: item.getAttribute('aria-current') });
  function restore(item, state) {
    item.classList.toggle('active', state.active);
    for (const [name, value] of [['aria-pressed', state.pressed], ['aria-current', state.current]]) {
      if (value === null) item.removeAttribute(name); else item.setAttribute(name, value);
    }
  }
  // Tampilan "terpilih" milik komponen dipindahkan ke butir yang sedang dilewati, jadi warnanya sama persis.
  function move(item) {
    if (!item) return;
    drag.target = item;
    for (const [other, state] of drag.saved) {
      const on = other === item;
      restore(other, {
        active: drag.look.active && on,
        pressed: state.pressed === null ? null : String(on),
        current: state.current === null && !(drag.look.current && on) ? null : on ? drag.look.current || 'false' : 'false'
      });
    }
  }
  function arm() {
    if (!drag || drag.saved) return;
    const items = [...drag.root.querySelectorAll(drag.item)].filter(visible);
    drag.saved = new Map(items.map(item => [item, stateOf(item)]));
    const states = [...drag.saved.values()];
    drag.look = { active: states.some(state => state.active), current: states.map(state => state.current).find(value => value && value !== 'false') };
    document.documentElement.classList.add('is-sliding');
    move(nearest(drag.x, drag.y));
  }
  function end(commit) {
    if (!drag) return;
    const { saved, target, timer } = drag;
    clearTimeout(timer);
    drag = null;
    if (!saved) return;
    for (const [item, state] of saved) restore(item, state);
    document.documentElement.classList.remove('is-sliding');
    // Klik bawaan browser setelah geseran diabaikan agar pilihan tidak terpicu dua kali.
    swallowUntil = performance.now() + 60;
    if (commit && target) target.click();
  }

  document.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    for (const group of groups) {
      const start = event.target.closest?.(`${group.root} ${group.item}`);
      if (!start) continue;
      const root = start.closest(group.root.split(' ').pop());
      drag = { ...group, root, start, target: start, id: event.pointerId, x: event.clientX, y: event.clientY, x0: event.clientX, y0: event.clientY, touch: event.pointerType === 'touch', saved: null };
      drag.timer = setTimeout(arm, HOLD);
      return;
    }
  }, true);
  document.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    drag.x = event.clientX; drag.y = event.clientY;
    if (!drag.saved) {
      const dx = Math.abs(drag.x - drag.x0); const dy = Math.abs(drag.y - drag.y0);
      if (Math.max(dx, dy) < 7) return;
      const along = drag.axis === 'x' ? dx > dy : dy > dx;
      // Di layar sentuh, geser vertikal tanpa ditahan tetap menggulir sidebar.
      if (!along || (drag.touch && drag.axis === 'y')) { end(false); return; }
      arm();
    } else move(nearest(drag.x, drag.y));
  }, true);
  document.addEventListener('pointerup', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const armed = Boolean(drag.saved);
    if (armed) event.preventDefault();
    end(true);
  }, true);
  document.addEventListener('pointercancel', () => end(false), true);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && drag?.saved) { event.stopImmediatePropagation(); end(false); } }, true);
  window.addEventListener('blur', () => end(false));
  document.addEventListener('touchmove', event => { if (drag?.saved) event.preventDefault(); }, { passive: false });
  document.addEventListener('contextmenu', event => { if (drag?.touch) event.preventDefault(); }, true);
  document.addEventListener('dragstart', event => { if (drag) event.preventDefault(); }, true);
  document.addEventListener('click', event => {
    if (event.isTrusted && performance.now() < swallowUntil) { event.preventDefault(); event.stopImmediatePropagation(); }
  }, true);
})();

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
  function move(item) {
    if (!item) return;
    drag.target = item;
    const box = item.getBoundingClientRect();
    Object.assign(drag.thumb.style, { width: `${box.width}px`, height: `${box.height}px`, transform: `translate(${box.left}px, ${box.top}px)` });
  }
  function arm() {
    if (!drag || drag.thumb) return;
    drag.thumb = document.createElement('div');
    drag.thumb.className = 'slide-thumb';
    drag.thumb.setAttribute('aria-hidden', 'true');
    document.body.appendChild(drag.thumb);
    document.documentElement.classList.add('is-sliding');
    move(drag.start);
    drag.thumb.getBoundingClientRect();
    drag.thumb.classList.add('is-ready');
    move(nearest(drag.x, drag.y));
  }
  function end(commit) {
    if (!drag) return;
    const { thumb, target, start, timer } = drag;
    clearTimeout(timer);
    drag = null;
    if (!thumb) return;
    thumb.remove();
    document.documentElement.classList.remove('is-sliding');
    if (commit && target) {
      if (target !== start) target.click();
      else start.click();
    }
    // Klik bawaan browser setelah geseran diabaikan agar pilihan tidak terpicu dua kali.
    swallowUntil = performance.now() + 60;
  }

  document.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    for (const group of groups) {
      const start = event.target.closest?.(`${group.root} ${group.item}`);
      if (!start) continue;
      const root = start.closest(group.root.split(' ').pop());
      drag = { ...group, root, start, target: start, id: event.pointerId, x: event.clientX, y: event.clientY, x0: event.clientX, y0: event.clientY, touch: event.pointerType === 'touch', thumb: null };
      drag.timer = setTimeout(arm, HOLD);
      return;
    }
  }, true);
  document.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    drag.x = event.clientX; drag.y = event.clientY;
    if (!drag.thumb) {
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
    const armed = Boolean(drag.thumb);
    if (armed) event.preventDefault();
    end(true);
  }, true);
  document.addEventListener('pointercancel', () => end(false), true);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && drag?.thumb) { event.stopImmediatePropagation(); end(false); } }, true);
  window.addEventListener('blur', () => end(false));
  document.addEventListener('touchmove', event => { if (drag?.thumb) event.preventDefault(); }, { passive: false });
  document.addEventListener('contextmenu', event => { if (drag?.touch) event.preventDefault(); }, true);
  document.addEventListener('dragstart', event => { if (drag) event.preventDefault(); }, true);
  document.addEventListener('click', event => {
    if (event.isTrusted && performance.now() < swallowUntil) { event.preventDefault(); event.stopImmediatePropagation(); }
  }, true);
})();

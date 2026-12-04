/* Tahan lalu geser untuk memilih: pil pilihan, tab, menu atas, dan sidebar. */
(() => {
  'use strict';
  const groups = [
    { root: '.a11y-seg', kind: 'solid', item: 'button', axis: 'x' },
    { root: '.mp-tabs', kind: 'solid', item: 'button', axis: 'x' },
    { root: '#editorialNav', kind: 'line', item: '.editorial-nav-link', axis: 'x' },
    { root: '#appShell:not(.nav-compact) .academic-nav', kind: 'soft', item: '.academic-nav-link', axis: 'y' }
  ];
  const HOLD = 280;
  let drag = null;
  let swallowUntil = 0;

  const visible = element => element.getClientRects().length > 0 && !element.closest('[aria-hidden="true"], [inert]');

  const html = document.documentElement;
  const calm = () => html.classList.contains('a11y-calm') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CHOSEN = '.active, [aria-pressed="true"]';
  let settling = null;

  // Posisi butir dalam koordinat isi wadah, sehingga tetap benar saat sidebar tergulir.
  function boxOf(root, item) {
    const outer = root.getBoundingClientRect(); const box = item.getBoundingClientRect();
    return { x: box.left - outer.left - root.clientLeft + root.scrollLeft, y: box.top - outer.top - root.clientTop + root.scrollTop, w: box.width, h: box.height };
  }
  // Tujuan indikator: berpusat di kursor, ukurannya melebur di antara dua butir yang diapit.
  function aim(state) {
    const { root, axis, items } = state;
    const outer = root.getBoundingClientRect();
    const along = axis === 'x' ? state.x - outer.left - root.clientLeft + root.scrollLeft : state.y - outer.top - root.clientTop + root.scrollTop;
    const boxes = items.map(item => boxOf(root, item));
    const mid = box => axis === 'x' ? box.x + box.w / 2 : box.y + box.h / 2;
    const point = Math.min(mid(boxes[boxes.length - 1]), Math.max(mid(boxes[0]), along));
    let i = 0;
    while (i < boxes.length - 2 && point > mid(boxes[i + 1])) i += 1;
    const a = boxes[i]; const b = boxes[i + 1] || a;
    const span = mid(b) - mid(a);
    const t = span ? Math.min(1, Math.max(0, (point - mid(a)) / span)) : 0;
    const mix = key => a[key] + (b[key] - a[key]) * t;
    const goal = { x: mix('x'), y: mix('y'), w: mix('w'), h: mix('h') };
    if (axis === 'x') goal.x = point - goal.w / 2; else goal.y = point - goal.h / 2;
    return { goal, item: items[Math.min(t > .5 ? i + 1 : i, items.length - 1)] };
  }
  function over(state, item) {
    if (state.target === item) return;
    state.target?.classList.remove('slide-over');
    state.target = item;
    item.classList.add('slide-over');
  }
  function paint(state) {
    const { x, y, w, h } = state.at;
    Object.assign(state.pill.style, { width: `${w}px`, height: `${h}px`, transform: `translate3d(${x}px, ${y}px, 0)` });
    if (state.labels) state.labels.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
  }
  // Satu loop gerak: indikator mengejar tujuan dengan peredaman.
  function tick(state, now) {
    const dt = Math.max(0, Math.min(48, now - (state.last || now - 16))); state.last = now;
    let goal = state.goal;
    if (!state.released) { const next = aim(state); goal = next.goal; over(state, next.item); }
    const k = calm() ? 1 : 1 - Math.exp(-dt / (state.released ? 55 : 38));
    let rest = 0;
    for (const key of ['x', 'y', 'w', 'h']) { state.at[key] += (goal[key] - state.at[key]) * k; rest = Math.max(rest, Math.abs(goal[key] - state.at[key])); }
    paint(state);
    if (state.released && rest < .6) { finish(state); return; }
    state.frame = requestAnimationFrame(time => tick(state, time));
  }
  function arm() {
    if (!drag || drag.pill) return;
    const state = drag; const root = state.root;
    state.items = [...root.querySelectorAll(state.item)].filter(visible);
    if (!state.items.length) return;
    const from = state.items.find(item => item.matches(CHOSEN)) || state.start;
    state.pill = document.createElement('span');
    state.pill.className = `slide-pill slide-pill-${state.kind}`;
    state.pill.setAttribute('aria-hidden', 'true');
    state.at = boxOf(root, from);
    if (getComputedStyle(root).position === 'static') root.classList.add('slide-static');
    root.classList.add('slide-root', `slide-root-${state.kind}`);
    root.appendChild(state.pill);
    // Pil pekat membawa salinan label berwarna gelap yang terpotong tepat di tepinya,
    // sehingga huruf tetap terbaca ketika pil berada di antara dua pilihan.
    if (state.kind === 'solid') {
      state.labels = document.createElement('span');
      state.labels.className = 'slide-labels';
      for (const item of state.items) {
        const box = boxOf(root, item);
        const style = getComputedStyle(item);
        const label = document.createElement('span');
        label.textContent = item.textContent;
        Object.assign(label.style, { left: `${box.x}px`, top: `${box.y}px`, width: `${box.w}px`, height: `${box.h}px`, font: style.font, letterSpacing: style.letterSpacing });
        state.labels.appendChild(label);
      }
      state.pill.appendChild(state.labels);
    }
    html.classList.add('is-sliding');
    paint(state);
    over(state, from);
    state.frame = requestAnimationFrame(time => tick(state, time));
  }
  // Serah terima ke tampilan asli terjadi dalam satu tugas dengan transisi dimatikan, jadi tidak berkedip.
  function finish(state) {
    if (state.done) return;
    state.done = true;
    cancelAnimationFrame(state.frame);
    clearTimeout(state.guard);
    if (settling === state) settling = null;
    html.classList.add('slide-handoff');
    state.pill.remove();
    state.target.classList.remove('slide-over');
    state.root.classList.remove('slide-root', `slide-root-${state.kind}`, 'slide-static');
    html.classList.remove('is-sliding');
    if (state.commit && state.target.isConnected) state.target.click();
    setTimeout(() => html.classList.remove('slide-handoff'), 90);
  }
  function end(commit) {
    if (!drag) return;
    const state = drag;
    clearTimeout(state.timer);
    drag = null;
    if (!state.pill) return;
    // Klik bawaan browser setelah geseran diabaikan agar pilihan tidak terpicu dua kali.
    swallowUntil = performance.now() + 60;
    state.commit = commit;
    over(state, commit ? aim(state).item : state.items.find(item => item.matches(CHOSEN)) || state.start);
    state.goal = boxOf(state.root, state.target);
    state.released = true;
    settling = state;
    // Cadangan bila bingkai animasi tertunda, misalnya tab berpindah ke latar.
    state.guard = setTimeout(() => finish(state), 600);
  }

  document.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    for (const group of groups) {
      const start = event.target.closest?.(`${group.root} ${group.item}`);
      if (!start) continue;
      const root = start.closest(group.root.split(' ').pop());
      if (settling) finish(settling);
      drag = { ...group, root, start, target: start, id: event.pointerId, x: event.clientX, y: event.clientY, x0: event.clientX, y0: event.clientY, touch: event.pointerType === 'touch', pill: null };
      drag.timer = setTimeout(arm, HOLD);
      return;
    }
  }, true);
  document.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    drag.x = event.clientX; drag.y = event.clientY;
    if (!drag.pill) {
      const dx = Math.abs(drag.x - drag.x0); const dy = Math.abs(drag.y - drag.y0);
      if (Math.max(dx, dy) < 7) return;
      const along = drag.axis === 'x' ? dx > dy : dy > dx;
      // Di layar sentuh, geser vertikal tanpa ditahan tetap menggulir sidebar.
      if (!along || (drag.touch && drag.axis === 'y')) { end(false); return; }
      arm();
    }
  }, true);
  document.addEventListener('pointerup', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const armed = Boolean(drag.pill);
    if (armed) event.preventDefault();
    end(true);
  }, true);
  document.addEventListener('pointercancel', () => end(false), true);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && drag?.pill) { event.stopImmediatePropagation(); end(false); } }, true);
  window.addEventListener('blur', () => end(false));
  document.addEventListener('touchmove', event => { if (drag?.pill) event.preventDefault(); }, { passive: false });
  document.addEventListener('contextmenu', event => { if (drag?.touch) event.preventDefault(); }, true);
  document.addEventListener('dragstart', event => { if (drag) event.preventDefault(); }, true);
  document.addEventListener('click', event => {
    if (event.isTrusted && performance.now() < swallowUntil) { event.preventDefault(); event.stopImmediatePropagation(); }
  }, true);
})();

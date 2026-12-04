/* Interaksi ringan yang mengikuti pengaturan gerak. */
(() => {
  'use strict';
  const root = document.documentElement;
  const moving = () => root.dataset.motionEffective !== 'off' && !root.classList.contains('a11y-calm');
  const CARD = 'main :is(.study-panel, .p1-activity-panel)';
  let hot = null;
  const cool = () => { hot?.classList.remove('ix-hot'); hot = null; };

  document.addEventListener('pointermove', event => {
    const card = event.pointerType !== 'touch' && moving() && event.target instanceof Element ? event.target.closest(CARD) : null;
    if (card !== hot) { cool(); hot = card; card?.classList.add('ix-hot'); }
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--ix-x', `${event.clientX - box.left}px`);
    card.style.setProperty('--ix-y', `${event.clientY - box.top}px`);
  }, { passive: true });
  root.addEventListener('mouseleave', cool);

  document.addEventListener('pointerdown', event => {
    if (!moving() || !(event.target instanceof Element) || !event.target.closest('button:not(:disabled), a[href]')) return;
    const ripple = document.createElement('span');
    ripple.className = 'ix-ripple';
    ripple.setAttribute('aria-hidden', 'true');
    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;
    (event.target.closest('dialog[open]') || document.body).appendChild(ripple);
    if (!ripple.animate) { ripple.remove(); return; }
    ripple.animate([{ transform: 'scale(1)', opacity: .9 }, { transform: 'scale(4.5)', opacity: 0 }], { duration: 450, easing: 'ease-out' })
      .finished.finally(() => ripple.remove());
  });

  window.addEventListener('hashchange', () => {
    cool();
    if (!moving()) return;
    requestAnimationFrame(() => document.getElementById('mainContent')?.animate?.(
      [{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { duration: 320, easing: 'ease-out' }));
  });
})();

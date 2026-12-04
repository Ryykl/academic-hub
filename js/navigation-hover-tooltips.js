/* Fast, accessible tooltips for compact Academic Hub / Java Web Lab navigation. */
(() => {
  'use strict';
  const sidebar = document.getElementById('sidebar');
  const shell = document.getElementById('appShell');
  if (!sidebar || !shell || document.getElementById('navHoverTooltip')) return;

  const tooltip = document.createElement('div');
  tooltip.id = 'navHoverTooltip';
  tooltip.className = 'nav-hover-tooltip';
  tooltip.setAttribute('role', 'tooltip');
  tooltip.setAttribute('aria-hidden', 'true');
  document.body.appendChild(tooltip);

  const selector = '[data-nav-tooltip]';
  let activeTarget = null;
  let showTimer = 0;
  let hideTimer = 0;

  function tooltipText(target) {
    return String(target?.getAttribute('data-nav-tooltip') || target?.getAttribute('aria-label') || '').trim();
  }

  function compactDesktop() {
    return shell.classList.contains('nav-compact') && window.matchMedia('(min-width: 781px)').matches;
  }

  function labelIsClipped(target) {
    const label = target?.querySelector?.('.nav-link-label, .nav-link-copy strong, .chapter-copy b');
    return Boolean(label && label.clientWidth > 0 && label.scrollWidth > label.clientWidth + 2);
  }

  function withinNavigation(target) {
    return Boolean(target && (sidebar.contains(target) || target.closest?.('#compactNavFlyout')));
  }

  function shouldShow(target) {
    if (!target || !tooltipText(target) || !target.isConnected || !withinNavigation(target)) return false;
    if (target.closest?.('#compactNavFlyout')) {
      if (target.matches('.nav-pin-toggle, .nav-pinned-actions button, .compact-nav-flyout-close')) return true;
      return labelIsClipped(target);
    }
    if (compactDesktop()) return true;
    if (target.matches('#sidebarModeToggle, .nav-pin-toggle, .nav-pinned-actions button')) return true;
    return labelIsClipped(target);
  }

  function place(target) {
    const rect = target.getBoundingClientRect();
    const gap = 10;
    const margin = 8;
    const tip = tooltip.getBoundingClientRect();
    let left = rect.right + gap;
    if (left + tip.width > window.innerWidth - margin) left = rect.left - tip.width - gap;
    left = Math.max(margin, Math.min(left, window.innerWidth - tip.width - margin));
    let top = rect.top + (rect.height - tip.height) / 2;
    top = Math.max(margin, Math.min(top, window.innerHeight - tip.height - margin));
    tooltip.style.left = `${Math.round(left)}px`;
    tooltip.style.top = `${Math.round(top)}px`;
  }

  function hide() {
    window.clearTimeout(showTimer);
    window.clearTimeout(hideTimer);
    activeTarget = null;
    tooltip.classList.remove('is-visible');
    tooltip.setAttribute('aria-hidden', 'true');
  }

  function scheduleShow(target, immediate = false) {
    if (!shouldShow(target)) { hide(); return; }
    window.clearTimeout(showTimer);
    window.clearTimeout(hideTimer);
    activeTarget = target;
    tooltip.textContent = tooltipText(target);
    tooltip.setAttribute('aria-hidden', 'false');
    // Measure while transparent, then reveal in the next paint.
    tooltip.classList.remove('is-visible');
    const delay = immediate || document.documentElement.dataset.motionEffective === 'off' ? 0 : 65;
    showTimer = window.setTimeout(() => {
      if (activeTarget !== target || !target.isConnected || !shouldShow(target)) return;
      place(target);
      requestAnimationFrame(() => {
        if (activeTarget === target) tooltip.classList.add('is-visible');
      });
    }, delay);
  }

  document.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    const target = event.target.closest?.(selector);
    if (!target || !withinNavigation(target)) return;
    if (event.relatedTarget && target.contains(event.relatedTarget)) return;
    if (target === activeTarget && tooltip.classList.contains('is-visible')) return;
    scheduleShow(target, false);
  });

  document.addEventListener('pointerout', event => {
    const target = event.target.closest?.(selector);
    if (!target || !withinNavigation(target) || target !== activeTarget) return;
    if (event.relatedTarget && target.contains(event.relatedTarget)) return;
    hide();
  });

  document.addEventListener('focusin', event => {
    const target = event.target.closest?.(selector);
    if (target && withinNavigation(target)) scheduleShow(target, true);
  });
  document.addEventListener('focusout', event => {
    const target = event.target.closest?.(selector);
    if (target && target === activeTarget && (!event.relatedTarget || !target.contains(event.relatedTarget))) hide();
  });
  document.addEventListener('click', hide, true);

  window.addEventListener('resize', hide, { passive: true });
  window.addEventListener('scroll', hide, { passive: true, capture: true });
  document.addEventListener('pointerdown', event => {
    if (!withinNavigation(event.target)) hide();
  }, { passive: true });
  const observer = new MutationObserver(() => {
    if (!compactDesktop() && activeTarget && !activeTarget.matches('#sidebarModeToggle, .nav-pin-toggle, .nav-pinned-actions button') && !labelIsClipped(activeTarget)) hide();
  });
  observer.observe(shell, { attributes: true, attributeFilter: ['class'] });
  observer.observe(sidebar, { childList: true, subtree: true });
  const flyout = document.getElementById('compactNavFlyout');
  if (flyout) observer.observe(flyout, { childList: true, subtree: true });
})();

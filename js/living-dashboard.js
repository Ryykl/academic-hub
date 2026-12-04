/* Academic Hub — dashboard motion consumer. Motion policy lives in motion-controller.js. */
(() => {
  'use strict';

  const isMotionEnabled = () => window.AH_MOTION?.isEnabled?.() !== false;
  const revealObservers = new WeakMap();

  function animateCounters(container) {
    container.querySelectorAll('[data-lh-count]').forEach(el => {
      const state = el.dataset.lhCountState || '';
      const target = Number(el.dataset.lhCount || 0);
      const suffix = el.dataset.lhSuffix || '';
      const writeValue = value => {
        if (el.tagName === 'PROGRESS') el.value = value;
        else el.textContent = `${value}${suffix}`;
      };

      if (!Number.isFinite(target)) {
        writeValue(el.tagName === 'PROGRESS' ? 0 : el.dataset.lhCount || 0);
        el.dataset.lhCountState = 'done';
        return;
      }
      if (!isMotionEnabled() || target === 0) {
        writeValue(target);
        el.dataset.lhCountState = 'static';
        return;
      }
      if (state === 'running' || state === 'done') return;

      el.dataset.lhCountState = 'running';
      writeValue(0);
      const duration = Math.min(1050, 480 + Math.abs(target) * 8);
      const start = performance.now();
      const tick = now => {
        if (!isMotionEnabled()) {
          writeValue(target);
          el.dataset.lhCountState = 'static';
          return;
        }
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        writeValue(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
        else el.dataset.lhCountState = 'done';
      };
      requestAnimationFrame(tick);
    });
  }

  function animateProgress(container) {
    container.querySelectorAll('[data-lh-progress]').forEach(el => {
      const target = Math.max(0, Math.min(100, Number(el.dataset.lhProgress || 0)));
      if (!isMotionEnabled()) {
        el.style.width = `${target}%`;
        el.dataset.lhProgressState = 'static';
        return;
      }
      if (el.dataset.lhProgressState === 'animated') return;
      el.style.width = '0%';
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!isMotionEnabled()) {
          el.style.width = `${target}%`;
          el.dataset.lhProgressState = 'static';
          return;
        }
        el.style.width = `${target}%`;
        el.dataset.lhProgressState = 'animated';
      }));
    });
  }

  function mountReveal(container) {
    revealObservers.get(container)?.disconnect();
    const elements = container.querySelectorAll('.lh-reveal');
    if (!isMotionEnabled() || !('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealObservers.set(container, observer);
    elements.forEach(el => {
      el.classList.remove('is-visible');
      observer.observe(el);
    });
  }

  function mountTilt(container) {
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    container.querySelectorAll('.lh-tilt').forEach(card => {
      if (card.dataset.tiltMounted === '1') return;
      card.dataset.tiltMounted = '1';
      card.addEventListener('pointermove', event => {
        if (!isMotionEnabled()) return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rx = (0.5 - y) * 5;
        const ry = (x - 0.5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
      }, { passive:true });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; }, { passive:true });
    });
  }

  function mountHeroParallax(container) {
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    container.querySelectorAll('.ed-hero-visual').forEach(visual => {
      if (visual.dataset.parallaxMounted === '1') return;
      visual.dataset.parallaxMounted = '1';
      visual.addEventListener('pointermove', event => {
        if (!isMotionEnabled()) return;
        const rect = visual.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        visual.style.setProperty('--hero-tilt-x', `${(x * 3.2).toFixed(2)}deg`);
        visual.style.setProperty('--hero-tilt-y', `${(-y * 2.4).toFixed(2)}deg`);
      }, { passive:true });
      visual.addEventListener('pointerleave', () => {
        visual.style.setProperty('--hero-tilt-x', '0deg');
        visual.style.setProperty('--hero-tilt-y', '0deg');
      }, { passive:true });
    });
  }

  function syncDashboard(dashboard) {
    if (!isMotionEnabled()) {
      dashboard.querySelectorAll('.lh-tilt').forEach(card => { card.style.transform = ''; });
      dashboard.querySelectorAll('.ed-hero-visual').forEach(visual => {
        visual.style.setProperty('--hero-tilt-x', '0deg');
        visual.style.setProperty('--hero-tilt-y', '0deg');
      });
    }
    animateCounters(dashboard);
    animateProgress(dashboard);
    mountReveal(dashboard);
  }

  function mount(container, role) {
    const dashboard = container.querySelector(`[data-lh-dashboard="${role}"]`);
    if (!dashboard) return;
    dashboard.classList.add('lh-motion-ready');
    mountTilt(dashboard);
    mountHeroParallax(dashboard);
    syncDashboard(dashboard);
  }

  document.addEventListener('academic-hub:motionchange', () => {
    document.querySelectorAll('.lh-dashboard').forEach(syncDashboard);
  });

  window.AH_LIVING_DASHBOARD = Object.freeze({ mount });
})();

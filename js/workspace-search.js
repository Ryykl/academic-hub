(() => {
  'use strict';

  const trigger = document.getElementById('workspaceSearchOpen');
  const dialog = document.getElementById('workspaceSearch');
  if (!trigger || !dialog) return;
  const input = document.getElementById('workspaceSearchInput');
  const status = document.getElementById('workspaceSearchStatus');
  const list = document.getElementById('workspaceSearchResults');
  const shortcut = document.getElementById('workspaceSearchShortcut');
  const limit = 12;
  let entries = [];
  let matches = [];

  shortcut.textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';

  function normalize(text) {
    return String(text ?? '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').trim();
  }

  function renderResults() {
    const query = normalize(input.value);
    const words = query.split(/\s+/).filter(Boolean);
    const found = entries.filter(entry => words.every(word => entry.searchText.includes(word)));
    if (query) found.sort((left, right) => Number(right.searchTitle.startsWith(query)) - Number(left.searchTitle.startsWith(query)));
    matches = found.slice(0, limit);
    status.textContent = !query ? 'Menu dan kelas yang bisa Anda buka.'
      : !found.length ? 'Tidak ada hasil. Coba kata kunci yang lebih pendek.'
        : found.length > limit ? `Menampilkan ${limit} dari ${found.length} hasil.`
          : `${found.length} hasil ditemukan.`;

    list.replaceChildren(...matches.map((entry, index) => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      const name = document.createElement('strong');
      const detail = document.createElement('small');
      button.type = 'button';
      button.className = 'workspace-search-result';
      button.dataset.result = String(index);
      name.textContent = entry.title;
      detail.textContent = entry.detail;
      button.append(name, detail);
      item.append(button);
      return item;
    }));
    list.scrollTop = 0;
  }

  function openSearch() {
    if (trigger.hidden || trigger.closest('[inert]')) return;
    if (dialog.open) {
      input.focus();
      return;
    }
    if (document.querySelector('dialog[open], [aria-modal="true"]')) return;
    entries = (window.JWL_ROLE_PORTAL?.getNavigationEntries() || []).map(entry => {
      const searchTitle = normalize(entry.title);
      return { ...entry, searchTitle, searchText:normalize([entry.title, entry.detail, entry.keywords, entry.page, entry.courseId].filter(Boolean).join(' ')) };
    });
    input.value = '';
    renderResults();
    dialog.showModal();
    input.focus();
  }

  function openResult(entry) {
    if (!entry) return;
    dialog.close();
    window.JWL_APP_API?.navigateAcademic(entry.page, { courseId:entry.courseId });
  }

  trigger.addEventListener('click', openSearch);
  dialog.querySelector('.workspace-search-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'k') return;
    openSearch();
    if (dialog.open) event.preventDefault();
  });
  input.addEventListener('input', renderResults);
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-result]');
    if (button) openResult(matches[Number(button.dataset.result)]);
  });
  dialog.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
      return;
    }
    if (event.key === 'Enter' && event.target === input && matches.length) {
      event.preventDefault();
      openResult(matches[0]);
      return;
    }
    const result = event.target.closest('[data-result]');
    if (!matches.length || (event.target !== input && !result)) return;
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const down = event.key === 'ArrowDown';
    const next = result ? Number(result.dataset.result) + (down ? 1 : -1) : down ? 0 : matches.length - 1;
    (list.querySelector(`[data-result="${next}"]`) || input).focus();
  });
})();

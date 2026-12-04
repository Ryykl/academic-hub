(() => {
  'use strict';

  const moduleList = () => Array.isArray(window.JWL_COURSE_DATA) ? window.JWL_COURSE_DATA : [];
  const labelModule = id => `Modul ${String(id).padStart(2, '0')}`;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function option(value, text) {
    const node = element('option', text);
    node.value = value;
    return node;
  }

  function createScope(course, module, step, stepLabel) {
    const available = new Set();
    const moduleFor = () => moduleList().find(item => String(item.id) === module.value);
    const stepIdentifier = (item, index, moduleId) => String(item.id || `${moduleId}:${index}`);
    let lastModules = null;

    function modules() {
      const isJwp = course.value === 'JWP';
      module.disabled = !isJwp;
      if (isJwp === lastModules) return;
      lastModules = isJwp;
      module.replaceChildren(option('', 'Semua modul Java Web'), ...(isJwp ? moduleList().map(item =>
        option(String(item.id), `${labelModule(item.id)} · ${item.title}`)) : []));
    }

    function steps() {
      const selected = moduleFor();
      const items = Array.isArray(selected?.steps) ? selected.steps : [];
      stepLabel.hidden = items.length === 0;
      step.disabled = items.length === 0;
      step.replaceChildren(option('', 'Semua langkah di modul ini'), ...items.map((item, index) =>
        option(stepIdentifier(item, index, selected.id), item.title)));
    }

    function setCourses(items) {
      const previous = course.value;
      available.clear();
      const options = items.map(item => {
        available.add(String(item.id));
        return option(item.id, item.name || item.code || item.id);
      });
      course.replaceChildren(option('', 'Semua mata kuliah yang dapat diakses'), ...options);
      course.value = available.has(previous) ? previous : '';
      modules();
      steps();
    }

    function assign(value) {
      course.value = available.has(String(value?.courseId)) ? value.courseId : '';
      modules();
      const requestedModule = String(value?.moduleId || '');
      module.value = course.value === 'JWP' && moduleList().some(item => String(item.id) === requestedModule)
        ? requestedModule : '';
      steps();
      const selected = moduleFor();
      const requestedStep = value?.stepId || (selected && Number.isInteger(value?.stepIndex)
        ? stepIdentifier(selected.steps?.[value.stepIndex] || {}, value.stepIndex, selected.id)
        : '');
      if (requestedStep && Array.from(step.options).some(item => item.value === requestedStep)) step.value = requestedStep;
      return read();
    }

    function read() {
      return {courseId: course.value, moduleId: module.value || null, stepId: step.value || null};
    }

    function label() {
      return [
        course.selectedOptions[0]?.textContent,
        module.value && labelModule(module.value),
        step.value && step.selectedOptions[0]?.textContent
      ].filter(Boolean).join(' · ');
    }

    return {setCourses, assign, read, label, courseChanged() { modules(); module.value = ''; steps(); }, moduleChanged:steps};
  }

  function fromUrl() {
    const params = new URLSearchParams(window.location.search);
    return {courseId:params.get('course'), moduleId:params.get('module'), stepId:params.get('step')};
  }

  function fullPageHref(context) {
    const params = new URLSearchParams();
    if (context.courseId) params.set('course', context.courseId);
    if (context.moduleId) params.set('module', context.moduleId);
    if (context.stepId) params.set('step', context.stepId);
    const query = params.toString();
    return `intelligence.html${query ? `?${query}` : ''}#assistant`;
  }

  function localLocator(value) {
    if (typeof value !== 'string') return '';
    return /^\/api\/ai\/sources\/(?:chunk|code|material)\.[A-Za-z0-9_.-]{1,181}$/.test(value) ? value : '';
  }

  function fileLink(value, label) {
    if (!value) return null;
    let url;
    try { url = new URL(value, window.location.href); }
    catch { return null; }
    if (!['http:', 'https:'].includes(url.protocol)) return null;
    const link = element('a', label, 'tutor-source-link');
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function modelStatus(result) {
    if (result?.available && result.modelInstalled) return `Ollama siap · ${result.model || 'Model lokal'}`;
    if (result?.available) return 'Model Ollama belum terpasang. Cari materi dari indeks.';
    return 'Ollama belum tersedia. Cari materi dari indeks.';
  }

  function resultStatus(result) {
    // Sapaan tidak punya sumber; jawaban cara belajar memakai referensi umum, bukan materi dosen.
    if (result.mode === 'smalltalk') return '';
    if (result.questionType === 'study') return result.mode === 'evidence' ? 'Referensi umum cara belajar' : 'Referensi umum cara belajar · bukan materi dosen';
    const evidenceStatus = {
      strong:'Relevansi sumber tinggi', partial:'Sumber hanya mendukung sebagian', retrieved:'Sumber ditemukan',
      insufficient:'Bukti belum cukup', none:'Belum ada bukti yang cocok'
    }[result.evidenceStatus];
    const cite = {valid_indices:'Nomor rujukan dapat dibuka', missing:'Penanda rujukan belum dicantumkan', invalid:'Ada penanda rujukan yang perlu diperiksa'}[result.citationStatus];
    return [evidenceStatus, result.mode !== 'evidence' && cite].filter(Boolean).join(' · ');
  }

  function attachSourceViewer(parent, item, request) {
    const locator = localLocator(item.sourceLink);
    const sourceType = item.sourceType || '';
    if (!locator) {
      const external = fileLink(item.sourceUrl, 'Buka dokumentasi resmi');
      if (external) parent.append(external);
      return external;
    }
    const panel = element('details', '', 'tutor-source-viewer');
    const summary = element('summary', 'Buka sumber');
    summary.setAttribute('aria-label', `Buka sumber ${item.reference || item.title || item.source || ''}`.trim());
    const body = element('div', '', 'tutor-source-body');
    const state = element('p');
    const retry = element('button', 'Coba muat sumber lagi', 'tutor-recheck');
    retry.type = 'button';
    retry.hidden = true;
    state.setAttribute('role', 'status');
    body.append(state, retry);
    panel.append(summary, body);
    let loading = false;
    let loaded = false;
    const load = async () => {
      if (!panel.open || loaded || loading) return;
      loading = true;
      retry.hidden = true;
      state.textContent = 'Memuat sumber…';
      try {
        const {source} = await request(locator);
        if (!source) throw new Error('Sumber tidak tersedia.');
        const reference = source.reference ? `${source.title} · ${source.reference}` : source.title;
        state.textContent = reference || 'Rincian sumber';
        if (source.sourceStatus === 'ocr_unverified' || /OCR/i.test(source.sourceType || sourceType)) {
          body.append(element('p', 'Teks diambil dari gambar slide. Cocokkan dengan slide asli sebelum dikutip.', 'tutor-source-note'));
        }
        if (source.text) body.append(element('div', source.text, 'tutor-source-excerpt'));
        const links = [
          fileLink(source.learningStepUrl, 'Buka langkah belajar'),
          fileLink(source.documentUrl, /\.pdf(?:[?#]|$)|#page=/.test(source.documentUrl || '') ? 'Buka halaman PDF' : 'Buka berkas sumber'),
          source.sourceUrl !== source.documentUrl && fileLink(source.sourceUrl, 'Buka dokumentasi resmi')
        ].filter(Boolean);
        body.append(...links);
        loaded = true;
      } catch (error) {
        state.textContent = error.status === 403 ? 'Akses ke sumber ini tidak tersedia.' : 'Sumber belum bisa dimuat.';
        if (error.status !== 403) retry.hidden = false;
      } finally {
        loading = false;
      }
    };
    panel.addEventListener('toggle', load);
    retry.addEventListener('click', load);
    parent.append(panel);
    return panel;
  }

  function linkCitations(parent, list, targets) {
    const paragraph = parent.querySelector('.tutor-chat-text');
    if (!paragraph) return;
    const content = paragraph.textContent;
    const nodes = [];
    let end = 0;
    for (const match of content.matchAll(/\[S(\d+)\]/gi)) {
      const target = targets[Number(match[1]) - 1];
      if (!target) continue;
      nodes.push(document.createTextNode(content.slice(end, match.index)));
      const button = element('button', match[0], 'tutor-citation');
      button.type = 'button';
      button.setAttribute('aria-label', `Lihat sumber ${match[1]}`);
      button.addEventListener('click', () => {
        list.open = true;
        if (target.tagName === 'DETAILS') {
          target.open = true;
          target.querySelector('summary').focus();
        } else {
          target.focus();
        }
      });
      nodes.push(button);
      end = match.index + match[0].length;
    }
    if (nodes.length) paragraph.replaceChildren(...nodes, document.createTextNode(content.slice(end)));
  }

  function appendSources(parent, result, request) {
    const sources = Array.isArray(result.sources) ? result.sources : [];
    const notices = Array.isArray(result.sourceNotices) ? result.sourceNotices : [];
    if (notices.length) {
      const box = element('section', '', 'tutor-source-notices');
      box.append(element('strong', 'Catatan sumber'));
      const list = element('ul');
      for (const notice of notices) {
        const item = element('li');
        if (notice.title) item.append(element('strong', notice.title));
        item.append(element('p', notice.text));
        attachSourceViewer(item, notice, request);
        list.append(item);
      }
      box.append(list);
      parent.append(box);
    }
    if (sources.length) {
      const details = element('details', '', 'tutor-source-list');
      details.open = result.mode === 'evidence';
      const summary = element('summary', `Sumber yang ditemukan (${sources.length})`);
      const list = element('ol');
      const targets = sources.map((source, index) => {
        const row = element('li');
        row.append(element('strong', `[S${index + 1}] ${source.source || 'Sumber akademik'}`));
        row.append(element('p', [source.sourceType, source.reference, source.versionLabel].filter(Boolean).join(' · ')));
        if (/OCR/i.test(source.sourceType || '')) row.append(element('p', 'Teks OCR, perlu diperiksa pada slide asli.'));
        if (result.mode === 'evidence' && source.excerpt) row.append(element('div', source.excerpt, 'tutor-source-excerpt tutor-search-excerpt'));
        const target = attachSourceViewer(row, source, request);
        list.append(row);
        return target;
      });
      details.append(summary, list);
      parent.append(details);
      if (result.mode !== 'evidence') linkCitations(parent, details, targets);
    } else if (result.mode === 'evidence' && !notices.length) {
      parent.append(element('p', 'Belum ada sumber yang cocok. Coba istilah yang lebih spesifik atau ganti mata kuliah.'));
    }
    const checks = [
      ['Kode pertanyaan', result.codeValidation],
      ['Kode jawaban', result.generatedCodeValidation]
    ].filter(([, payload]) => Array.isArray(payload?.checks));
    if (checks.length) {
      const details = element('details', '', 'tutor-source-list');
      const output = checks.map(([name, payload]) => `${name}\n${payload.checks.map(check =>
        `${check.language}: ${check.status} · ${check.method}\n${check.detail}`).join('\n')}`).join('\n\n');
      details.append(element('summary', 'Pemeriksaan sintaks kode'), element('pre', output, 'tutor-source-excerpt'));
      parent.append(details);
    }
  }

  window.AH_TUTOR_VIEW = Object.freeze({element, createScope, fromUrl, fullPageHref, modelStatus, resultStatus, appendSources});
})();

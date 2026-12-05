(async () => {
  'use strict';
  const bootstrap = await window.AH_BACKEND_READY;
  if (window.AH_ACADEMIC_READY) await window.AH_ACADEMIC_READY;
  if (window.AH_LMS_READY) await window.AH_LMS_READY;
  if (window.AH_COURSE_LESSONS_READY) await window.AH_COURSE_LESSONS_READY;

  const jwpChapters = Array.isArray(window.JWL_COURSE_DATA) ? window.JWL_COURSE_DATA : [];
  // Bab mata kuliah lain (Statistik II, ADS, JK, OS, PBD2, PBO2) hanya tampil untuk akun yang punya akses ke mata kuliahnya.
  // Urutan global mengikuti blok ID bab di konverter dan learning_progress.py.
  const extraCourseGlobals = ['STAT2_COURSE_DATA', 'ADS_COURSE_DATA', 'JK_COURSE_DATA', 'OS_COURSE_DATA', 'PBD2_COURSE_DATA', 'PBO2_COURSE_DATA'];
  const extraChapters = extraCourseGlobals
    .flatMap(name => Array.isArray(window[name]) ? window[name] : [])
    .filter(chapter => hasCourseAccess(chapter.courseId));
  const chapters = [...jwpChapters, ...extraChapters];
  const jwpChapterIds = new Set(jwpChapters.map(chapter => Number(chapter.id)));
  const availableSteps = chapters.flatMap(chapter =>
    (chapter.steps || []).map((step, stepIndex) => ({ chapterId: chapter.id, stepIndex, chapter, step }))
  );
  const $ = id => document.getElementById(id);
  const chapterFor = chapterId => chapters.find(item => Number(item.id) === Number(chapterId));
  const activityKey = (chapterId, stepIndex) => {
    const step = chapterFor(chapterId)?.steps?.[Number(stepIndex)];
    return `${chapterId}:${step?.id || stepIndex}`;
  };
  const currentIndexForLegacy = (chapterId, legacyIndex) => {
    const chapter = chapterFor(chapterId);
    if (!Array.isArray(chapter?.steps)) return -1;
    const mapped = chapter.steps.findIndex(step => Number.isInteger(step.legacyIndex) && step.legacyIndex === Number(legacyIndex));
    if (mapped >= 0) return mapped;
    return Number.isInteger(Number(legacyIndex)) && chapter.steps[Number(legacyIndex)] ? Number(legacyIndex) : -1;
  };
  const currentIndexForId = (chapterId, stepId) => {
    const chapter = chapterFor(chapterId);
    return chapter?.steps?.findIndex(step => step.id === String(stepId)) ?? -1;
  };
  const normalizeCompletedKey = storedKey => {
    const parts = String(storedKey).split(':');
    const chapterId = Number(parts.shift());
    const reference = parts.join(':');
    const chapter = chapterFor(chapterId);
    if (!chapter || !reference) return null;
    let index = /^\d+$/.test(reference)
      ? currentIndexForLegacy(chapterId, Number(reference))
      : currentIndexForId(chapterId, reference);
    return index >= 0 ? activityKey(chapterId, index) : null;
  };
  const stepLabel = (chapterId, stepIndex) => {
    const chapter = chapters.find(item => item.id === chapterId);
    const step = chapter?.steps?.[stepIndex];
    return step ? `${step.title}` : 'Aktivitas belajar';
  };
  const isAvailable = (chapterId, stepIndex) => Boolean(chapters.find(item => item.id === chapterId)?.steps?.[stepIndex]);
  const safe = window.AH_ESCAPE_HTML;

  function richText(value) {
    const parsed = new DOMParser().parseFromString(String(value ?? ''), 'text/html');
    const allowed = new Set(['STRONG', 'B', 'EM', 'I', 'CODE', 'KBD', 'BR', 'SUB', 'SUP']);
    function serialize(node) {
      if (node.nodeType === Node.TEXT_NODE) return safe(node.nodeValue);
      if (node.nodeType !== Node.ELEMENT_NODE) return '';
      const children = Array.from(node.childNodes).map(serialize).join('');
      if (!allowed.has(node.tagName)) return children;
      if (node.tagName === 'BR') return '<br>';
      const tag = node.tagName.toLowerCase();
      return `<${tag}>${children}</${tag}>`;
    }
    return Array.from(parsed.body.childNodes).map(serialize).join('');
  }

  function freshMeta() {
    return { version: 2, completed: [], lastActive: { chapterId: 1, stepIndex: 0 }, chapterLastStep: {} };
  }

  function loadMeta(parsed) {
    const meta = freshMeta();
    if (!parsed) return { meta, found: false, hasUsableDestination: false };
    if (Array.isArray(parsed.completed)) {
      meta.completed = [...new Set(parsed.completed.map(normalizeCompletedKey).filter(Boolean))];
    }

    const lastChapterId = Number(parsed.lastActive?.chapterId);
    const lastIndex = savedStepIndex(lastChapterId, parsed.lastActive?.stepIndex, parsed.lastActiveStepId);
    const hasUsableDestination = Number.isInteger(lastChapterId) && lastIndex >= 0 && isAvailable(lastChapterId, lastIndex);
    if (hasUsableDestination) {
      meta.lastActive = { chapterId: lastChapterId, stepIndex: lastIndex };
    }

    if (parsed.chapterLastStepIds && typeof parsed.chapterLastStepIds === 'object') {
      for (const [chapterId, stepId] of Object.entries(parsed.chapterLastStepIds)) {
        const id = Number(chapterId);
        const index = currentIndexForId(id, stepId);
        if (index >= 0) meta.chapterLastStep[id] = index;
      }
    }
    // The original eight modules still use numeric progress keys.
    if (parsed.chapterLastStep && typeof parsed.chapterLastStep === 'object') {
      for (const [chapterId, stepIndex] of Object.entries(parsed.chapterLastStep)) {
        const id = Number(chapterId);
        if (meta.chapterLastStep[id] !== undefined) continue;
        const index = currentIndexForLegacy(id, stepIndex);
        if (index >= 0) meta.chapterLastStep[id] = index;
      }
    }
    const found = hasUsableDestination || meta.completed.length > 0 || Object.keys(meta.chapterLastStep).length > 0;
    return { meta, found, hasUsableDestination };
  }

  function savedStepIndex(chapterId, stepIndex, stepId) {
    const stableIndex = stepId ? currentIndexForId(chapterId, stepId) : -1;
    return stableIndex >= 0 ? stableIndex : currentIndexForLegacy(chapterId, stepIndex);
  }

  const progressSync = bootstrap?.authenticated && bootstrap.user?.role === 'learner'
    ? window.AH_LEARNING_PROGRESS.create({
      userId: bootstrap.user.id,
      initialProgress: bootstrap.learningProgress,
      normalizeKey: normalizeCompletedKey,
      readProgress: window.AH_API.readLearningProgress,
      sendOperation: window.AH_API.saveLearningOperation,
      onChange: onProgressChange
    })
    : null;
  let syncState = progressSync?.getState();
  const loaded = loadMeta(syncState?.progress);
  let meta = loaded.meta;
  let hasUsableLastActive = Boolean(loaded.hasUsableDestination);
  let route = { type: 'lesson', chapterId: meta.lastActive.chapterId, stepIndex: meta.lastActive.stepIndex };
  let routeTrail = [];
  let sidebarSearch = '';
  let indexSearch = '';
  let selectedIndexChapter = route.chapterId;
  let drafts = Object.create(null);
  let runCounts = Object.create(null);
  let lastRunCodes = Object.create(null);
  let runHistory = Object.create(null);
  let historySelected = Object.create(null);
  let quizStates = Object.create(null);
  const knowledgeLearnerId = bootstrap?.user?.role === 'learner' ? bootstrap.user.id : null;
  let knowledgeHistoryRequest = null;
  let knowledgeHistoryStatus = '';
  let replayOrigin = null;
  let openingMode = null;
  let motionFallbackTimer = 0;
  let learningSyncToastTimer = 0;
  let draftSelections = Object.create(null);
  let phpDrafts = Object.create(null);
  let phpRuntimeStatusPromise = null;
  const motionEnabled = () => window.AH_MOTION?.isEnabled?.() !== false;

  function rememberPosition(chapterId, stepIndex) {
    if (hasUsableLastActive && meta.lastActive.chapterId === chapterId && meta.lastActive.stepIndex === stepIndex) return;
    if (progressSync) {
      const stepId = chapterFor(chapterId).steps[stepIndex].id || null;
      progressSync.setPosition(chapterId, stepIndex, stepId);
    } else {
      meta.lastActive = { chapterId, stepIndex };
      meta.chapterLastStep[chapterId] = stepIndex;
      hasUsableLastActive = true;
    }
  }

  function onProgressChange(state, savedCompletion) {
    syncState = state;
    const loaded = loadMeta(state.progress);
    meta = loaded.meta;
    hasUsableLastActive = loaded.hasUsableDestination;
    renderLearningSync();
    updateSidebarProgress();
    refreshLessonCompletion();
    refreshIndexProgress();
    if (savedCompletion && route.type === 'lesson') showLearningSyncToast();
  }

  function announce(message) {
    const region = $('liveStatus');
    if (region) region.textContent = message;
  }

  function countCompleted(chapterId) {
    return (chapters.find(item => item.id === chapterId)?.steps || []).reduce((count, _, index) =>
      count + (meta.completed.includes(activityKey(chapterId, index)) ? 1 : 0), 0);
  }

  function totalCompleted() { return meta.completed.length; }
  function percentage(done, total) { return total ? Math.round((done / total) * 100) : null; }
  function chapterById(id) { return chapters.find(item => item.id === Number(id)); }
  function chapterCourseId(id) { return chapterById(id)?.courseId || 'JWP'; }
  // Nomor yang dilihat mahasiswa. ID bab bersifat internal: Statistik II = ID - 21 (22 -> 1), mata kuliah lain = dua digit terakhir (111 -> 11).
  function chapterDisplayNumber(id) {
    const courseId = chapterCourseId(id);
    const n = Number(id);
    if (courseId === 'JWP') return n;
    return courseId === 'STAT2' ? n - 21 : n % 100;
  }
  function chapterDisplayLabel(id) {
    return chapterCourseId(id) === 'JWP' ? `Modul ${chapterDisplayNumber(id)}` : `Pertemuan ${chapterDisplayNumber(id)}`;
  }
  // Mata kuliah yang sedang dibuka. Pembaca belajar hanya menampilkan bab dari satu mata kuliah.
  function activeCourseId() {
    return chapterCourseId(route.type === 'lesson' ? route.chapterId : (route.selectedChapterId || selectedIndexChapter));
  }
  function courseChapters(courseId) { return chapters.filter(chapter => chapterCourseId(chapter.id) === courseId); }
  function courseSteps(courseId) { return availableSteps.filter(item => chapterCourseId(item.chapterId) === courseId); }
  function courseTitle(courseId) {
    if (courseId === 'JWP') return 'Java Web Lab';
    return (window.ACADEMIC_DATA?.courses || []).find(course => course.id === courseId)?.name || courseChapters(courseId)[0]?.group || courseId;
  }
  // Navigasi sebelumnya/berikutnya tidak berpindah ke mata kuliah lain.
  function sameCourseStep(candidate, chapterId) {
    return candidate && chapterCourseId(candidate.chapterId) === chapterCourseId(chapterId) ? candidate : null;
  }
  function flatIndex(chapterId, stepIndex) {
    return availableSteps.findIndex(item => item.chapterId === chapterId && item.stepIndex === stepIndex);
  }
  function currentStepContext() {
    if (route.type !== 'lesson') return null;
    const chapter = chapterById(route.chapterId);
    const step = chapter?.steps?.[route.stepIndex];
    return chapter && step ? { chapter, step, chapterId: chapter.id, stepIndex: route.stepIndex, key: activityKey(chapter.id, route.stepIndex) } : null;
  }

  function updateProgressUI() {
    const scope = courseSteps(activeCourseId());
    const total = scope.length;
    const done = scope.filter(item => meta.completed.includes(activityKey(item.chapterId, item.stepIndex))).length;
    const pct = percentage(done, total);
    if ($('courseProgressText')) $('courseProgressText').textContent = `${done}/${total} langkah tersedia selesai`;
    if ($('courseProgressPercent')) $('courseProgressPercent').textContent = pct === null ? '—' : `${pct}%`;
    if ($('courseProgressFill')) $('courseProgressFill').style.width = `${pct ?? 0}%`;
    if ($('courseProgressBar')) {
      $('courseProgressBar').setAttribute('aria-valuemax', String(total));
      $('courseProgressBar').setAttribute('aria-valuenow', String(done));
      $('courseProgressBar').setAttribute('aria-valuetext', total ? `${done} dari ${total} langkah tersedia selesai` : 'Belum ada langkah tersedia');
    }
    if ($('chapterTotal')) $('chapterTotal').textContent = `${courseChapters(activeCourseId()).length} CHAPTER`;
  }

  function jwlNavigationIdentity() {
    const user = window.JWL_ROLE_PORTAL?.getUser?.();
    return { userId:user?.id || 'guest', role:user?.role || 'guest' };
  }
  function readJwlNavigationPreferences() {
    const identity = jwlNavigationIdentity();
    return window.AH_NAV_PREFERENCES?.read(identity.userId, identity.role, 'jwl') || {
      recentChapters:[], expandedChapterGroups:{}, sidebarMode:'expanded'
    };
  }
  function writeJwlNavigationPreferences(prefs) {
    const identity = jwlNavigationIdentity();
    return window.AH_NAV_PREFERENCES?.write(identity.userId, identity.role, 'jwl', prefs) || false;
  }
  function recordRecentChapter(chapterId) {
    const chapter = chapterById(chapterId);
    if (!chapter) return;
    const prefs = readJwlNavigationPreferences();
    const recent = Array.isArray(prefs.recentChapters) ? prefs.recentChapters : [];
    if (recent[0] === chapter.id) return;
    prefs.recentChapters = [chapter.id, ...recent.filter(id => id !== chapter.id)].slice(0,5);
    writeJwlNavigationPreferences(prefs);
  }
  function renderRecentlyOpenedChapters() {
    const host = $('jwlRecentlyOpened');
    if (!host) return;
    const prefs = readJwlNavigationPreferences();
    const recent = (prefs.recentChapters || []).map(chapterById).filter(chapter => chapter && chapterCourseId(chapter.id) === activeCourseId()).slice(0,5);
    if (!recent.length) {
      host.innerHTML = '<div class="jwl-recent-heading">RECENTLY OPENED</div><p class="jwl-recent-empty">Chapter yang baru dibuka akan muncul di sini.</p>';
      return;
    }
    host.innerHTML = `<div class="jwl-recent-heading">RECENTLY OPENED</div><div class="jwl-recent-list">${recent.map(chapter => `<button type="button" class="jwl-recent-link" data-recent-chapter="${safe(chapter.id)}" data-nav-tooltip="${safe(chapter.title)}" aria-label="${safe(chapter.title)}"><span>${String(chapter.id).padStart(2,'0')}</span><strong>${safe(chapter.title)}</strong></button>`).join('')}</div>`;
    host.querySelectorAll('[data-recent-chapter]').forEach(button => button.addEventListener('click', () => selectChapter(Number(button.dataset.recentChapter))));
  }
  function syncWorkspaceChrome(isAcademic) {
    const shell = $('appShell');
    if (!shell) return;
    const user = window.JWL_ROLE_PORTAL?.getUser?.();
    const role = user?.role || 'guest';
    const workspace = isAcademic ? 'academic' : 'jwl';
    // The route renderer owns route classes; this function only activates the
    // corresponding preference record and updates the shared sidebar control.
    const prefs = window.AH_NAV_PREFERENCES?.activate?.(workspace, user?.id || 'guest', role)
      || window.AH_NAV_PREFERENCES?.read(user?.id || 'guest', role, workspace)
      || { sidebarMode:'expanded' };
    if (!window.AH_NAV_PREFERENCES?.activate) {
      shell.dataset.activeWorkspace = workspace;
      window.AH_NAV_PREFERENCES?.applySidebarMode?.(prefs.sidebarMode);
    }
    const aiEntry = $('academicIntelligenceEntry');
    if (aiEntry) aiEntry.hidden = !isAcademic || role === 'guest';
    const topNav = $('editorialNav');
    if (topNav) topNav.hidden = !isAcademic || role === 'guest';
    const search = $('workspaceSearchOpen');
    if (search) search.hidden = role === 'guest';
    const breadcrumb = $('workspaceBreadcrumb');
    if (breadcrumb) breadcrumb.hidden = true; // JWL identity is carried by the short brand subtitle; avoid duplicate breadcrumb.
    const returnButton = $('workspaceBackButton');
    if (returnButton) returnButton.hidden = true; // The Academic Hub brand link already returns to the parent workspace.
    const semester = $('headerSemester');
    if (semester) semester.hidden = !isAcademic || role === 'guest';
    const replay = $('replayButton');
    if (replay) replay.hidden = true; // Replay remains available in the JWL sidebar; avoid duplicate header action.
    const back = $('backButton');
    if (back) back.hidden = isAcademic;
    const brandTitle = document.querySelector('.brand-copy strong');
    const brandSub = document.querySelector('.brand-copy span');
    const brandMark = document.querySelector('.brand-symbol');
    const labTitle = courseTitle(activeCourseId());
    if (brandTitle) brandTitle.textContent = isAcademic ? 'Academic Hub' : labTitle;
    if (brandSub) brandSub.textContent = isAcademic ? ({learner:'Personal Learning Space',lecturer:'Teaching & Course Management',admin:'Academic Administration'}[role] || 'Ruang akademik') : 'Interactive Learning Workspace';
    if (brandMark) brandMark.textContent = isAcademic ? 'AH' : activeCourseId() === 'JWP' ? 'JWL' : activeCourseId().slice(0, 3);
    const context = $('mastheadContext');
    if (context) context.textContent = isAcademic ? (window.JWL_ACADEMIC_HUB?.contextLabel?.(route) || 'Academic Hub') : labTitle;
    const headerSub = document.querySelector('.editorial-brand-sub');
    if (headerSub) headerSub.textContent = isAcademic
      ? ({learner:'LEARNER WORKSPACE',lecturer:'LECTURER WORKSPACE',admin:'ADMINISTRATOR WORKSPACE'}[role] || 'ACADEMIC WORKSPACE')
      : activeCourseId() !== 'JWP' ? labTitle.toUpperCase() : 'JAVA WEB LAB';
    $('brandHome')?.setAttribute('aria-label', isAcademic ? 'Academic Hub home' : 'Kembali ke Academic Hub');
    $('openIndex')?.setAttribute('aria-label', isAcademic ? 'Buka navigasi Academic Hub' : `Buka navigasi ${labTitle}`);
  }

  function renderSidebar() {
    const nav = $('chapterNav');
    if (!nav) return;
    const prefs = readJwlNavigationPreferences();
    const scoped = courseChapters(activeCourseId());
    const groups = [...new Set(scoped.map(chapter => chapter.group))];
    const activeChapterId = route.type === 'lesson' ? route.chapterId : (route.selectedChapterId || selectedIndexChapter);
    const activeChapter = chapterById(activeChapterId);
    if (activeChapter?.group && prefs.expandedChapterGroups[activeChapter.group] === false) {
      prefs.expandedChapterGroups[activeChapter.group] = true;
      writeJwlNavigationPreferences(prefs);
    }
    let html = '';
    for (const group of groups) {
      const matches = scoped.filter(chapter => {
        const searchText = `${chapter.id} ${chapter.title} ${chapter.summary || ''} ${(chapter.topics || []).join(' ')}`.toLowerCase();
        return chapter.group === group && (!sidebarSearch || searchText.includes(sidebarSearch));
      });
      if (!matches.length) continue;
      const expanded = Boolean(sidebarSearch) || prefs.expandedChapterGroups[group] !== false;
      const short = String(group).replace(/^\d+\s*[·.-]?\s*/, '').trim().charAt(0).toUpperCase() || 'C';
      html += `<details class="nav-group jwl-chapter-group" data-jwl-group="${safe(group)}" ${expanded?'open':''}><summary class="group-title" data-nav-tooltip="${safe(group)}" aria-label="${safe(group)}"><span data-short="${safe(short)}">${safe(group)}</span><i aria-hidden="true">${expanded?'⌄':'›'}</i></summary><div class="jwl-chapter-group-items">`;
      for (const chapter of matches) {
        const available = Array.isArray(chapter.steps);
        const completed = available ? countCompleted(chapter.id) : 0;
        const allDone = available && chapter.steps.length > 0 && completed === chapter.steps.length;
        const active = chapter.id === activeChapterId;
        const status = !available ? 'Kerangka' : allDone ? 'Selesai' : active ? 'Aktif' : 'Tersedia';
        html += `<button class="chapter-link ${active ? 'active' : ''} ${allDone ? 'done' : ''}" type="button" data-chapter="${safe(chapter.id)}" data-nav-tooltip="${safe(chapter.title)}" aria-label="${safe(chapter.title)}" aria-current="${active ? 'page' : 'false'}">
          <span class="chapter-num">${allDone ? '✓' : String(chapterDisplayNumber(chapter.id)).padStart(2, '0')}</span>
          <span class="chapter-copy"><b>${safe(chapter.title)}</b><small>${available ? `${completed}/${chapter.steps.length} langkah` : 'Outline materi'}</small></span>
          <span class="chapter-state">${status}</span>
        </button>`;
      }
      html += '</div></details>';
    }
    nav.innerHTML = html || '<div class="empty-search">Chapter tidak ditemukan. <button class="text-link" id="clearSidebarSearch" type="button">Hapus pencarian</button></div>';
    nav.querySelectorAll('[data-chapter]').forEach(button => {
      button.addEventListener('click', () => selectChapter(Number(button.dataset.chapter)));
    });
    nav.querySelectorAll('details[data-jwl-group]').forEach(details => {
      details.addEventListener('toggle', () => {
        if (sidebarSearch) return;
        const current = readJwlNavigationPreferences();
        current.expandedChapterGroups[details.dataset.jwlGroup] = details.open;
        writeJwlNavigationPreferences(current);
        const icon = details.querySelector('summary i');
        if (icon) icon.textContent = details.open ? '⌄' : '›';
      });
    });
    $('clearSidebarSearch')?.addEventListener('click', () => {
      sidebarSearch = '';
      $('chapterSearch').value = '';
      renderSidebar();
    });
    renderRecentlyOpenedChapters();
    updateSidebarProgress();
  }

  function updateSidebarProgress() {
    $('chapterNav')?.querySelectorAll('[data-chapter]').forEach(button => {
      const chapter = chapterById(button.dataset.chapter);
      if (!chapter?.steps) return;
      const completed = countCompleted(chapter.id);
      const allDone = completed === chapter.steps.length && completed > 0;
      const active = button.classList.contains('active');
      button.classList.toggle('done', allDone);
      button.querySelector('.chapter-num').textContent = allDone ? '✓' : String(chapterDisplayNumber(chapter.id)).padStart(2, '0');
      button.querySelector('.chapter-copy small').textContent = `${completed}/${chapter.steps.length} langkah`;
      button.querySelector('.chapter-state').textContent = allDone ? 'Selesai' : active ? 'Aktif' : 'Tersedia';
    });
    const continueButton = $('sidebarContinueLearning');
    if (continueButton) {
      const hasIncompleteStep = courseSteps(activeCourseId()).some(item => !meta.completed.includes(activityKey(item.chapterId, item.stepIndex)));
      continueButton.disabled = !hasUsableLastActive && !hasIncompleteStep;
      const lessonScope = activeCourseId() === 'JWP' ? 'Java Web' : 'belajar';
      continueButton.textContent = hasUsableLastActive ? `Lanjutkan ${lessonScope}` : hasIncompleteStep ? `Mulai ${lessonScope}` : 'Materi selesai';
    }
    updateProgressUI();
  }

  function showLearningSyncToast() {
    const toast = $('learningSyncToast');
    if (!toast) return;
    clearTimeout(learningSyncToastTimer);
    toast.hidden = false;
    announce('Progres tersimpan.');
    learningSyncToastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
  }

  function renderLearningSync() {
    const panel = $('learningSync');
    if (!panel) return;
    const state = syncState?.status;
    const needsAttention = state === 'conflict' || state === 'error' || (state === 'local' && syncState.offline);
    if (!needsAttention && panel.contains(document.activeElement)) $('mainContent')?.focus({ preventScroll: true });
    panel.hidden = !needsAttention;
    if (panel.hidden) return;
    const status = $('learningSyncStatus');
    const retry = $('learningSyncRetry');
    const list = $('learningSyncConflicts');
    const messages = {
      local: syncState.storageAvailable
        ? 'Progres tersimpan di perangkat. Sinkronisasi dilanjutkan saat tersambung.'
        : 'Sinkronisasi dilanjutkan saat tersambung.',
      error: [401, 403].includes(syncState.errorStatus)
        ? 'Sesi akun berubah. Masuk kembali dengan akun ini untuk menyinkronkan.'
        : syncState.pending
        ? 'Gagal sinkron. Perubahan menunggu untuk dikirim ulang.'
        : 'Gagal memeriksa progres di akun.',
      conflict: 'Satu atau beberapa langkah berubah di perangkat lain. Pilih status yang akan dipakai.'
    };
    const message = !syncState.storageAvailable && syncState.pending
      ? `${messages[syncState.status]} Perubahan yang belum terkirim hanya ada di tab ini.`
      : messages[syncState.status];
    if (status.textContent !== message) status.textContent = message;
    if (document.activeElement === retry && !['error', 'local'].includes(syncState.status)) status.focus({ preventScroll: true });
    retry.hidden = !['error', 'local'].includes(syncState.status);
    const items = syncState.conflicts.map(conflict => {
      const [chapter, reference] = conflict.key.split(':');
      const chapterId = Number(chapter);
      const index = /^\d+$/.test(reference) ? currentIndexForLegacy(chapterId, reference) : currentIndexForId(chapterId, reference);
      const label = stepLabel(chapterId, index);
      return `<div class="learning-sync-conflict">
        <p><strong>${safe(label)}</strong><span>Di akun: ${conflict.currentCompleted ? 'selesai' : 'belum selesai'}. Di perangkat ini: ${conflict.completed ? 'selesai' : 'belum selesai'}.</span></p>
        <div class="learning-sync-options">
          <button class="learning-sync-action" type="button" data-sync-choice="account" data-sync-id="${safe(conflict.id)}" aria-label="Pakai status akun untuk ${safe(label)}">Pakai status akun</button>
          <button class="learning-sync-action learning-sync-apply" type="button" data-sync-choice="device" data-sync-id="${safe(conflict.id)}" aria-label="Terapkan perubahan saya untuk ${safe(label)}">Terapkan perubahan saya</button>
        </div>
      </div>`;
    }).join('');
    if (items !== (list.dataset.rendered || '')) {
      if (list.contains(document.activeElement)) status.focus({ preventScroll: true });
      list.innerHTML = items;
      list.dataset.rendered = items;
    }
  }

  function setRoute(nextRoute, options = {}) {
    const { push = false, activeLearning = false, focus = true, announceText = '' } = options;
    if (push) routeTrail.push({ ...route });
    route = { ...nextRoute };
    if (route.type === 'lesson' && activeLearning) rememberPosition(route.chapterId, route.stepIndex);
    render();
    // Release the compact drawer's inert/modal state before moving focus into the workspace.
    // Scheduling the heading focus only after this step avoids racing a focused inert sidebar.
    closeSidebar();
    if (focus) focusDestination();
    if (announceText) announce(announceText);
  }

  function focusDestination() {
    // The guest login screen is an access gateway, not a navigable workspace.
    // Do not programmatically focus its decorative hero heading after the opening handoff.
    if (document.documentElement.dataset.portalRole === 'guest' || document.body?.classList.contains('guest-login-active')) return;
    requestAnimationFrame(() => {
      // Recheck after the frame in case authentication state changed while focus was queued.
      if (document.documentElement.dataset.portalRole === 'guest' || document.body?.classList.contains('guest-login-active')) return;
      const target = $('mainContent')?.querySelector('h1');
      if (!target) return;
      target.setAttribute('tabindex', '-1');
      // Allow the browser to bring the new destination into view as it receives focus.
      target.focus();
      if (document.activeElement !== target) $('mainContent')?.focus();
    });
  }

  function selectChapter(chapterId) {
    const chapter = chapterById(chapterId);
    if (!chapter) return;
    if (!Array.isArray(chapter.steps)) {
      selectedIndexChapter = chapter.id;
      setRoute({ type: 'index', selectedChapterId: chapter.id }, { push: true, focus: true, announceText: `${chapter.title}, kerangka materi.` });
      return;
    }
    const savedStep = meta.chapterLastStep[chapter.id];
    const stepIndex = Number.isInteger(savedStep) && savedStep >= 0 && savedStep < chapter.steps.length ? savedStep : 0;
    setRoute({ type: 'lesson', chapterId: chapter.id, stepIndex }, {
      push: true, activeLearning: true, focus: true, announceText: `${chapter.title}, ${stepLabel(chapter.id, stepIndex)}.`
    });
  }

  function selectStep(chapterId, stepIndex, options = {}) {
    if (!isAvailable(chapterId, stepIndex)) return;
    setRoute({ type: 'lesson', chapterId, stepIndex }, {
      push: options.push ?? true,
      activeLearning: true,
      focus: options.focus ?? true,
      announceText: `${chapterById(chapterId).title}, ${stepLabel(chapterId, stepIndex)}.`
    });
  }

  function showIndex(selectedChapterId = selectedIndexChapter, push = true) {
    selectedIndexChapter = chapterById(selectedChapterId)?.id || meta.lastActive.chapterId;
    setRoute({ type: 'index', selectedChapterId: selectedIndexChapter }, { push, focus: true, announceText: 'Indeks kurikulum dibuka.' });
  }

  function continueLearning(requestedCourse) {
    // Dipakai juga sebagai event handler, jadi argumen non-string berarti mata kuliah yang sedang dibuka.
    const courseId = typeof requestedCourse === 'string' ? requestedCourse : activeCourseId();
    let destination = null;
    let isResume = false;
    if (hasUsableLastActive && isAvailable(meta.lastActive.chapterId, meta.lastActive.stepIndex)
        && chapterCourseId(meta.lastActive.chapterId) === courseId) {
      destination = meta.lastActive;
      isResume = true;
    } else {
      // First-time learners should enter the first unfinished available lesson,
      // not be sent to the index and asked to choose manually.
      const firstIncomplete = courseSteps(courseId).find(item => !meta.completed.includes(activityKey(item.chapterId, item.stepIndex)));
      if (firstIncomplete) destination = { chapterId: firstIncomplete.chapterId, stepIndex: firstIncomplete.stepIndex };
    }
    if (!destination || !isAvailable(destination.chapterId, destination.stepIndex)) {
      showCourseIndex(courseId);
      return;
    }
    setRoute(
      { type: 'lesson', chapterId: destination.chapterId, stepIndex: destination.stepIndex },
      {
        push: true,
        activeLearning: true,
        focus: true,
        announceText: isResume ? 'Melanjutkan aktivitas belajar terakhir.' : 'Memulai pembelajaran dari langkah pertama yang belum selesai.'
      }
    );
  }

  function showCourseIndex(courseId) {
    const remembered = [route.selectedChapterId, selectedIndexChapter, meta.lastActive.chapterId]
      .find(id => chapterById(id) && chapterCourseId(id) === courseId);
    showIndex(remembered || courseChapters(courseId)[0]?.id, true);
  }

  function goBack() {
    const previous = routeTrail.pop();
    if (!previous) return;
    route = previous;
    render();
    closeSidebar();
    focusDestination();
    announce('Kembali ke tampilan sebelumnya.');
  }

  function goRelativeStep(direction) {
    const context = currentStepContext();
    if (!context) return;
    const index = flatIndex(context.chapterId, context.stepIndex);
    const next = sameCourseStep(availableSteps[index + direction], context.chapterId);
    if (next) {
      selectStep(next.chapterId, next.stepIndex, { push: false, focus: true });
      window.scrollTo({ top: 0, behavior: motionEnabled() ? 'smooth' : 'auto' });
      return;
    }
    if (direction > 0) openEndOfAvailableContent();
  }

  function openEndOfAvailableContent() {
    const context = currentStepContext();
    const scopeSteps = context ? availableSteps.filter(item => chapterCourseId(item.chapterId) === chapterCourseId(context.chapterId)) : availableSteps;
    const allDone = scopeSteps.every(item => meta.completed.includes(activityKey(item.chapterId, item.stepIndex)));
    const nextOutline = context ? chapters.find(chapter => chapter.id > context.chapterId && !Array.isArray(chapter.steps)) : null;
    const selectedChapter = allDone ? (context?.chapterId || meta.lastActive.chapterId) : (nextOutline?.id || context?.chapterId || meta.lastActive.chapterId);
    showIndex(selectedChapter, true);
    announce(allDone ? 'Semua langkah yang tersedia selesai. Ringkasan progres dibuka di indeks.' : 'Lihat langkah yang masih tersedia di indeks kurikulum.');
  }

  function renderRichBlocks(blocks, key) {
    let quizQuestionNumber = 0;
    return (blocks || []).map((block, index) => {
      if (block.type === 'p') return `<p>${richText(block.text)}</p>`;
      if (block.type === 'h') return `<h2 id="lesson-heading-${index}">${safe(block.text)}</h2>`;
      if (block.type === 'list') return `<ul>${(block.items || []).map(item => `<li>${richText(item)}</li>`).join('')}</ul>`;
      if (block.type === 'callout') return `<aside class="callout"><strong>${safe(block.title)}</strong>${richText(block.text)}</aside>`;
      if (block.type === 'cards') {
        return `<div class="concept-list">${(block.items || []).map((item, itemIndex) => `<section class="concept-item"><span class="concept-index">${safe(item.icon || String(itemIndex + 1).padStart(2, '0'))}</span><div><h3>${safe(item.title)}</h3><p>${richText(item.text)}</p></div></section>`).join('')}</div>`;
      }
      if (block.type === 'snippet') return renderSnippetBlock(block, key, index);
      if (block.type === 'php-playground') return renderPhpPlaygroundBlock(block, key, index);
      if (block.type === 'code') return renderCodeBlock(block, key, index);
      if (block.type === 'sql-lab') return window.AH_SQL_LAB_VIEW?.render(block, key, index) || '<p class="callout">Latihan SQL belum tersedia pada build ini.</p>';
      if (block.type === 'multi-file') {
        const exerciseKey = `${key}:multi-file:${index}`;
        return window.JWL_MULTI_FILE_PLAYGROUND?.render(block, exerciseKey)
          || '<p class="callout">Multi-File Playground belum tersedia pada build ini.</p>';
      }
      if (block.type === 'quiz') {
        const questionCount = block.questions?.length || (block.question ? 1 : 0);
        const markup = renderQuizBlock(block, key, index, quizQuestionNumber);
        quizQuestionNumber += questionCount;
        return markup;
      }
      return '';
    }).join('');
  }

  function syncLineNumberGutterScroll(editor) {
    const track = editor.closest('.code-editor-shell')?.querySelector('.line-number-track');
    if (!track) return;
    track.style.transform = `translate3d(0, ${-editor.scrollTop}px, 0)`;
  }

  function updateLineNumberGutter(editor) {
    const shell = editor.closest('.code-editor-shell');
    const track = shell?.querySelector('.line-number-track');
    if (!shell || !track) return;

    const lineCount = editor.value.split('\n').length;
    const digitCount = Math.max(2, String(lineCount).length);
    shell.style.setProperty('--line-digit-count', String(digitCount));

    const fragment = document.createDocumentFragment();
    for (let index = 1; index <= lineCount; index += 1) {
      const row = document.createElement('span');
      row.className = 'line-number';
      row.textContent = String(index).padStart(2, '0');
      fragment.appendChild(row);
    }
    track.replaceChildren(fragment);
    syncLineNumberGutterScroll(editor);
  }

  function bindLineNumberGutter(editor) {
    updateLineNumberGutter(editor);
    editor.addEventListener('scroll', () => syncLineNumberGutterScroll(editor), { passive: true });
  }

  function renderSnippetBlock(block, key, blockIndex) {
    const language = String(block.language || 'text').trim().toUpperCase();
    const normalizedLanguage = language.toLowerCase();
    const inlineConfig = block.inlinePlayground && typeof block.inlinePlayground === 'object'
      ? block.inlinePlayground
      : null;
    const supportsPhp = normalizedLanguage === 'php';
    const supportsBrowser = ['html', 'css', 'javascript', 'js'].includes(normalizedLanguage);
    const hasInlinePlayground = supportsPhp || supportsBrowser;
    const runtimeNote = block.execution === 'display-only'
      ? (hasInlinePlayground
        ? `Cuplikan ${language} ini dipertahankan sebagai referensi. Salinan yang dapat diedit dan dijalankan tersedia tepat di bawahnya; perubahan tidak mengubah sumber.`
        : `Cuplikan ${language} ini ditampilkan sebagai referensi. Runtime untuk bahasa ini belum tersedia di Academic Hub.`)
      : '';
    const meta = [
      block.sourceStatus ? `<span class="source-snippet-status">${safe(block.sourceStatus)}</span>` : '',
      block.sourceRef ? `<span class="source-snippet-ref">Sumber: ${safe(block.sourceRef)}</span>` : ''
    ].filter(Boolean).join('');
    const note = block.note ? `<p class="source-snippet-note">${richText(block.note)}</p>` : '';
    const execution = runtimeNote ? `<p class="source-snippet-execution" role="note">${safe(runtimeNote)}</p>` : '';
    const snippetClass = hasInlinePlayground ? 'source-snippet source-snippet-with-playground' : 'source-snippet';
    const snippet = `<figure class="${snippetClass}">
      <figcaption class="source-snippet-heading">
        <span class="source-snippet-caption">${safe(block.caption || 'Contoh kode')}</span>
        <span class="source-snippet-language">${safe(language)}</span>
      </figcaption>
      <pre class="source-snippet-code"><code>${safe(block.code || '')}</code></pre>
      ${meta ? `<div class="source-snippet-meta">${meta}</div>` : ''}
      ${note}${execution}
    </figure>`;
    if (!hasInlinePlayground) return snippet;

    const starter = String(block.code || '');
    if (supportsPhp) {
      const requestKinds = Array.from(starter.matchAll(/\$_(GET|POST|REQUEST)\b/g), match => match[1]);
      const requestNames = [];
      const requestPattern = /\$_(?:GET|POST|REQUEST)\s*\[\s*(['"])([^'"]+)\1\s*\]/g;
      let requestMatch;
      while ((requestMatch = requestPattern.exec(starter))) {
        if (!requestNames.includes(requestMatch[2])) requestNames.push(requestMatch[2]);
      }
      const usesRequest = requestKinds.length > 0 || /\$_SERVER\s*\[\s*['"]REQUEST_METHOD['"]\s*\]/i.test(starter);
      const containsHtmlOutput = /<\s*\/?\s*(?:br|b|strong|p|div|h[1-6]|ul|ol|li|table|span)\b/i.test(starter);
      const inferredMode = usesRequest || containsHtmlOutput ? 'web' : 'console';
      const mode = ['console', 'web'].includes(inlineConfig?.mode) ? inlineConfig.mode : inferredMode;
      const inferredMethod = requestKinds.includes('POST') && !requestKinds.includes('GET') ? 'POST' : 'GET';
      const requestFields = requestNames.map(name => ({
        name,
        label: name.replace(/[_-]+/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase()),
        value: /^(nama|name)$/i.test(name) ? 'Budi' : (/^(nim|npm)$/i.test(name) ? '2026001' : '')
      }));
      const title = inlineConfig?.title || `Coba langsung: ${block.caption || 'contoh PHP'}`;
      const task = inlineConfig?.task || (usesRequest
        ? 'Kode awal disalin dari contoh di atas. Ubah nilai input, pilih metode GET atau POST, lalu jalankan untuk melihat cara PHP membaca data request.'
        : 'Kode awal disalin dari contoh di atas. Ubah kode, tekan Jalankan PHP, lalu amati hasilnya. Sumber dosen di atas tetap tidak berubah.');
      const inlinePlayground = renderPhpPlaygroundBlock({
        title,
        task,
        starter,
        mode,
        method: inlineConfig?.method || inferredMethod,
        requestFields,
        inline: true
      }, key, blockIndex);
      return `${snippet}${inlinePlayground}`;
    }

    const isFormSnippet = /<form\b/i.test(starter);
    const languageLabel = normalizedLanguage === 'js' ? 'javascript' : normalizedLanguage;
    const task = inlineConfig?.task || (isFormSnippet
      ? 'Ubah struktur form, lalu jalankan untuk melihat pratinjau. Saat tombol Proses ditekan, pengiriman GET/POST disimulasikan secara lokal; gunakan Playground PHP pada cuplikan pemroses untuk mencoba $_GET atau $_POST.'
      : `Kode awal disalin dari contoh ${language.toUpperCase()} di atas. Ubah kode, jalankan, lalu lihat hasilnya di pratinjau browser.`);
    const inlinePlayground = renderCodeBlock({
      type: 'code',
      language: languageLabel,
      starter,
      task
    }, key, blockIndex, {
      inline: true,
      exerciseKey: `${key}:snippet:${blockIndex}`
    });
    return `${snippet}${inlinePlayground}`;
  }

  function renderPhpPlaygroundBlock(block, key, blockIndex) {
    const exerciseKey = `${key}:php:${blockIndex}`;
    const starter = String(block.starter || '<?php\necho "Halo dari PHP" . PHP_EOL;\n?>');
    const value = Object.prototype.hasOwnProperty.call(phpDrafts, exerciseKey) ? phpDrafts[exerciseKey] : starter;
    const mode = block.mode === 'web' ? 'web' : 'console';
    const requestFields = mode === 'web' ? (block.requestFields || []).map(field => `
      <label class="php-request-field"><span>${safe(field.label || field.name)}</span><input type="text" data-php-field="${safe(field.name)}" value="${safe(field.value || '')}" maxlength="500" autocomplete="off"></label>`).join('') : '';
    const showRequestPanel = mode === 'web' && (Boolean(block.showRequestPanel) || (block.requestFields || []).length > 0);
    const requestControls = showRequestPanel ? `
      <div class="php-request-panel">
        <div class="php-request-heading"><strong>Simulasi request form</strong><span>GET / POST</span></div>
        <label class="php-request-method"><span>Metode pengiriman</span><select data-php-method><option value="GET" ${String(block.method || 'GET').toUpperCase() === 'GET' ? 'selected' : ''}>GET · Data melalui URL</option><option value="POST" ${String(block.method || 'GET').toUpperCase() === 'POST' ? 'selected' : ''}>POST · Data melalui request body</option></select></label>
        <div class="php-request-fields">${requestFields}</div>
        <p class="php-playground-hint">Nilai di atas dikirim sebagai simulasi request lokal ke skrip PHP. Ini bukan server Apache penuh.</p>
      </div>` : '';
    const playgroundClass = block.inline ? 'php-playground php-playground-inline' : 'php-playground';
    return `<section class="${playgroundClass}" data-php-exercise="${safe(exerciseKey)}" data-php-mode="${mode}">
      <header class="php-playground-header">
        <div><p class="php-playground-kicker">PHP PLAYGROUND · LOCAL RUNTIME</p><h3>${safe(block.title || 'Praktik PHP')}</h3></div>
        <span class="php-runtime-badge" data-php-runtime-status>Memeriksa PHP lokal…</span>
      </header>
      ${block.task ? `<p class="php-playground-task">${safe(block.task)}</p>` : ''}
      ${requestControls}
      <div class="php-editor-heading"><strong>Editor kode PHP</strong><span>PHP 8.2 compatible</span></div>
      <textarea class="code-editor php-code-editor" data-php-editor="${safe(exerciseKey)}" data-php-default="${safe(starter)}" aria-label="Editor kode PHP" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off">${safe(value)}</textarea>
      <div class="php-playground-actions">
        <button class="run-button php-run-button" type="button" data-php-run="${safe(exerciseKey)}">▶ Jalankan PHP</button>
        <button class="text-link" type="button" data-php-reset="${safe(exerciseKey)}">Reset kode</button>
        <button class="text-link" type="button" data-php-copy="${safe(exerciseKey)}">Salin kode</button>
      </div>
      <div class="php-result-panel">
        <div class="php-result-heading"><strong>Hasil eksekusi</strong><span data-php-result-status="${safe(exerciseKey)}" aria-live="polite">Belum ada eksekusi</span></div>
        <div class="php-result-output" data-php-output="${safe(exerciseKey)}"><div class="php-result-empty">Hasil PHP akan muncul di sini setelah kode dijalankan.</div></div>
      </div>
      <p class="php-playground-footnote">Eksekusi dibatasi waktu dan memori, fungsi sistem serta jaringan dinonaktifkan, dan akses file dibatasi ke direktori sementara.</p>
    </section>`;
  }

  function renderCodeBlock(block, key, blockIndex, options = {}) {
    const exerciseKey = options.exerciseKey || `${key}:code:${blockIndex}`;
    const language = String(block.language || 'html').toLowerCase();
    const languageLabel = language === 'js' ? 'JavaScript' : language.toUpperCase();
    const editorLabel = language === 'html' ? 'Editor HTML' : (language === 'css' ? 'Editor CSS' : (['js', 'javascript'].includes(language) ? 'Editor JavaScript' : `Editor ${languageLabel}`));
    const previewLabel = language === 'html' ? 'Pratinjau browser' : (language === 'css' ? 'Pratinjau CSS' : (['js', 'javascript'].includes(language) ? 'Output JavaScript' : 'Hasil eksekusi'));
    const starter = String(block.starter ?? block.code ?? '');
    const value = Object.prototype.hasOwnProperty.call(drafts, exerciseKey) ? drafts[exerciseKey] : starter;
    const runCount = runCounts[exerciseKey] || 0;
    const lastRunCode = lastRunCodes[exerciseKey];
    const differenceText = lastRunCode === undefined ? (runCount ? 'Hasil terakhir tidak dipulihkan pada tampilan ini.' : 'Belum ada eksekusi.') : (lastRunCode === value ? 'Draf sama dengan eksekusi terakhir.' : 'Draf berubah sejak eksekusi terakhir.');
    const isInline = Boolean(options.inline || block.inline);
    const hasForm = /<form\b/i.test(starter);
    return `<section class="code-exercise ${isInline ? 'code-exercise-inline' : ''}" data-exercise="${safe(exerciseKey)}" data-code-language="${safe(language)}" data-code-has-form="${hasForm ? 'true' : 'false'}">
      <p class="code-task">${safe(block.task || 'Ubah kode, lalu jalankan untuk melihat hasilnya.')}</p>
      <div class="code-exercise-grid">
        <div class="code-pane">
          <div class="pane-heading"><strong>${safe(editorLabel)}</strong><span class="pane-status" data-draft-status="${safe(exerciseKey)}">Draf belum tersimpan</span></div>
          <div class="code-editor-shell" data-code-editor-shell="${safe(exerciseKey)}">
            <div class="line-number-gutter" aria-hidden="true">
              <div class="line-number-track" data-line-number-track="${safe(exerciseKey)}"></div>
            </div>
            <textarea class="code-editor" data-code-editor="${safe(exerciseKey)}" data-code-default="${safe(starter)}" aria-label="${safe(editorLabel)}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off">${safe(value)}</textarea>
          </div>
          <div class="code-actions">
            <span class="code-task">${safe(isInline ? 'Edit salinan kode; contoh sumber di atas tetap utuh.' : 'Gunakan tombol Jalankan kode untuk membuat hasil.')}</span>
            <div class="code-action-buttons">
              <button class="run-button" type="button" data-run="${safe(exerciseKey)}">▶ Jalankan kode</button>
              <button class="text-link" type="button" data-code-reset="${safe(exerciseKey)}">Reset</button>
              <button class="text-link" type="button" data-code-copy="${safe(exerciseKey)}">Salin</button>
            </div>
          </div>
          <p class="draft-state unsaved" data-draft-note="${safe(exerciseKey)}">Draf belum tersimpan ke penyimpanan lintas sesi.</p>
        </div>
        <div class="result-pane">
          <div class="pane-heading"><strong data-result-title="${safe(exerciseKey)}">${runCount ? `Hasil eksekusi ${runCount}` : previewLabel}</strong><span class="pane-status" data-result-status="${safe(exerciseKey)}">${runCount ? 'Hasil belum dipulihkan' : 'Belum ada eksekusi'}</span></div>
          <div class="result-frame-wrap" data-result-wrap="${safe(exerciseKey)}" data-result-state="${runCount ? 'not-restored' : 'not-run'}"><div class="result-empty">${runCount ? 'Hasil terakhir tidak dipulihkan saat halaman dibuka ulang.' : 'Hasil akan muncul setelah kode dijalankan.'}</div></div>
          <div class="result-actions"><button class="text-link" type="button" data-result-jump="${safe(exerciseKey)}" hidden>Lihat hasil</button><button class="text-link" type="button" data-code-return="${safe(exerciseKey)}" hidden>Kembali ke kode</button></div>
        </div>
      </div>
      <div class="history-area"><button class="text-link history-disclosure" type="button" data-history-toggle="${safe(exerciseKey)}" aria-expanded="false" ${runHistory[exerciseKey]?.length ? '' : 'hidden'}>Riwayat eksekusi (${runHistory[exerciseKey]?.length || 0})</button><section class="run-history-panel" data-history-panel="${safe(exerciseKey)}" hidden></section></div>
      <p class="draft-state ${lastRunCode !== undefined && lastRunCode !== value ? 'changed' : ''}" data-run-difference="${safe(exerciseKey)}">${safe(differenceText)}</p>
    </section>`;
  }

  function quizStateFor(key, questionIndex) {
    const id = `${key}:q${questionIndex}`;
    if (!quizStates[id]) quizStates[id] = {
      selected: null, attempts: [], checkedEver: false, feedback: null, emptyPrompt: false,
      pending: false, error: '', attemptId: '', attemptChoice: null, retrying: false
    };
    return quizStates[id];
  }

  const knowledgeDate = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta'
  });

  function knowledgeAttemptTime(timestamp) {
    return knowledgeDate.format(new Date(timestamp));
  }

  function attemptExplanation(attempt) {
    return String(attempt.explanation || '').replace(/^(?:Benar|Tepat)\.\s*/i, '');
  }

  function renderQuizBlock(block, key, blockIndex, questionOffset = 0) {
    const quizKey = `${key}:quiz:${blockIndex}`;
    const questions = block.questions || (block.question ? [{ question: block.question, options: block.options, answer: block.answer, explanation: block.explanation }] : []);
    return `<section class="quiz-list" data-quiz="${safe(quizKey)}">${questions.map((question, index) => renderQuizQuestion(question, quizKey, index, questionOffset + index + 1)).join('')}</section>`;
  }

  function renderQuizQuestion(question, quizKey, index, displayNumber = index + 1) {
    const state = quizStateFor(quizKey, index);
    const questionId = `${quizKey}:q${index}`;
    const issue = state.emptyPrompt ? 'Pilih satu jawaban.' : state.error;
    const prompt = issue ? `<p class="quiz-helper" role="alert">${safe(issue)}</p>` : '';
    const options = (question.options || []).map((option, optionIndex) => `
      <label class="quiz-option"><input type="radio" name="${safe(questionId)}" value="${optionIndex}" ${state.selected === optionIndex ? 'checked' : ''} ${state.feedback || state.pending ? 'disabled' : ''}>
        <span>${String.fromCharCode(65 + optionIndex)}. ${safe(option)}</span></label>`).join('');
    // Source explanations occasionally begin with an affirmative (e.g. 'Benar.' or 'Tepat.').
    // Keep the instructional explanation intact while avoiding contradictory/duplicated status copy.
    const explanation = state.feedback ? attemptExplanation(state.feedback) : '';
    const feedback = state.feedback ? `<div class="quiz-feedback ${state.feedback.correct ? 'correct' : 'incorrect'}" role="status"><strong>${state.feedback.correct ? 'Benar' : 'Belum tepat'}</strong>${safe(explanation)}</div>` : '';
    const review = (state.feedback?.review || []).filter(item => normalizeCompletedKey(item.stepKey)).map(item => `
      <button class="text-link quiz-review" type="button" data-knowledge-review="${safe(item.stepKey)}">
        ${item.kind === 'practice' ? 'Buka latihan' : 'Tinjau materi'} · ${safe(item.title)}
      </button>`).join('');
    const attemptLine = state.attempts.length ? `<details class="quiz-attempts">
      <summary>Riwayat percobaan (${state.attempts.length})</summary>
      <ol>${state.attempts.map(attempt => `<li><b>${safe(attempt.choiceText || question.options?.[attempt.choice] || '')}</b> · ${attempt.correct ? 'Benar' : 'Belum tepat'}${attempt.createdAt ? ` <time datetime="${safe(attempt.createdAt)}">${safe(knowledgeAttemptTime(attempt.createdAt))} WIB</time>` : ''}${attemptExplanation(attempt) ? `<p>${safe(attemptExplanation(attempt))}</p>` : ''}</li>`).join('')}</ol>
    </details>` : '';
    return `<section class="quiz-question-block" data-question="${safe(questionId)}" data-quiz-number="${displayNumber}" aria-busy="${state.pending}">
      <p class="quiz-question">${displayNumber}. ${safe(question.question)}</p>
      <fieldset class="quiz-options" aria-label="Pilihan jawaban soal ${index + 1}"><legend class="live-region">Pilihan jawaban</legend>${options}</fieldset>
      ${prompt}
      <div class="quiz-actions">${state.feedback ? `<button class="text-link quiz-retry" type="button" data-retry-question="${safe(quizKey)}" data-question-index="${index}">Coba lagi</button>` : `<button class="quiz-check" type="button" data-check-question="${safe(quizKey)}" data-question-index="${index}" ${state.pending ? 'disabled' : ''}>${state.pending ? 'Memeriksa…' : 'Periksa jawaban'}</button>`}</div>
      ${feedback}${review}${attemptLine}
    </section>`;
  }

  function allQuestionsCheckedForStep(step, key) {
    const quizBlocks = (step.blocks || []).filter(block => block.type === 'quiz');
    if (!quizBlocks.length) return true;
    return quizBlocks.every((block, blockIndex) => {
      const quizKey = `${key}:quiz:${(step.blocks || []).indexOf(block)}`;
      const questions = block.questions || (block.question ? [block] : []);
      return questions.length > 0 && questions.every((_, index) => quizStateFor(quizKey, index).checkedEver);
    });
  }

  const introductoryPptSlides = {
    1: [
      '1 (pengertian website)',
      '1–2 (jenis website)',
      '2–3 (pemrograman web dan server)',
      '2 (bahasa skrip web)',
      '3–7 (istilah dan struktur navigasi)'
    ],
    2: [
      '1, 3–4 (pengantar dan contoh dokumen HTML)',
      '1–3 (struktur dokumen HTML)',
      '6–7 (heading dan paragraf)',
      '5–7 (tag dan atribut)',
      '6, 8–9 (daftar dan tabel)'
    ]
  };

  function renderLesson() {
    const context = currentStepContext();
    if (!context) {
      showIndex(meta.lastActive.chapterId, false);
      return;
    }
    const { chapter, step, chapterId, stepIndex, key } = context;
    const totalInChapter = chapter.steps.length;
    const globalIndex = flatIndex(chapterId, stepIndex);
    const previous = sameCourseStep(availableSteps[globalIndex - 1], chapterId);
    const next = sameCourseStep(availableSteps[globalIndex + 1], chapterId);
    const typeLabels = { READING: 'Bacaan', CONCEPT: 'Konsep', GUIDED: chapterId <= 2 ? 'Latihan HTML' : 'Latihan terbimbing', CHALLENGE: chapterId <= 2 ? 'Coding challenge' : 'Tugas mandiri', CHECKPOINT: 'Knowledge check' };
    const type = typeLabels[step.type] || 'Materi';
    const quizQuestionCount = (step.blocks || []).reduce((count, block) => count + (block.type === 'quiz' ? (Array.isArray(block.questions) ? block.questions.length : (block.question ? 1 : 0)) : 0), 0);
    const completionHint = quizQuestionCount === 2 ? 'Periksa kedua soal untuk menandai selesai.' : `Periksa semua ${quizQuestionCount} soal untuk menandai selesai.`;
    const chapterSlides = introductoryPptSlides[chapterId];
    const introductorySlides = chapterSlides?.[stepIndex];
    const source = step.sourceSlides || (introductorySlides && `Pertemuan ${chapterId} · slide ${introductorySlides}`);
    const sourceLabel = step.sourceSlides ? 'Sumber' : 'PPT pendamping';
    const introductoryPractice = chapterSlides && ['CHECKPOINT', 'CHALLENGE'].includes(step.type);
    const component = step.component || (introductoryPractice ? 'Latihan tambahan Academic Hub' : '');
    const componentMeta = component ? `<span class="lesson-component-label">${safe(component)}</span>` : '';
    const sourceMeta = source ? `<p class="lesson-source-meta"><strong>${sourceLabel}:</strong> ${safe(source)}</p>` : '';
    const playgroundMeta = step.playground ? `<p class="lesson-playground-meta"><strong>Praktik:</strong> ${safe(step.playground)}</p>` : '';
    const simulationButton = chapterId === 5
      ? '<button class="lesson-simulation-open" id="openHttpSimulation" type="button" aria-haspopup="dialog" aria-controls="httpSimulationDialog">Buka simulasi HTTP</button>'
      : '';
    const lessonGroup = [chapter.group, chapter.level].filter(Boolean).join(' · ');
    const completed = meta.completed.includes(key);
    const completionEligible = completed || allQuestionsCheckedForStep(step, key);
    const blocks = renderRichBlocks(step.blocks || [], key);
    $('mainContent').innerHTML = `<article class="lesson-frame">
      <div class="lesson-context"><span>${chapterDisplayLabel(chapterId)} · ${safe(chapter.title)}</span><span class="step-count">Langkah ${stepIndex + 1} dari ${totalInChapter}</span></div>
      <header class="lesson-heading">
        <h1 id="lessonTitle">${safe(step.title)}</h1>
        <p class="lesson-type">${type} · ${safe(step.duration || '5 menit')}</p>
        <div class="lesson-resources">
          ${simulationButton}
          <details class="lesson-details">
            <summary>Rincian materi</summary>
            <div class="lesson-step-meta">
              <p class="lesson-source-meta">${safe(lessonGroup)}</p>
              ${componentMeta}${sourceMeta}${playgroundMeta}
            </div>
          </details>
        </div>
      </header>
      <div class="lesson-body">${quizQuestionCount && knowledgeLearnerId && chapterCourseId(chapterId) === 'JWP' ? '<div class="knowledge-sync"><p data-knowledge-status role="status"></p><button type="button" class="text-link quiz-retry" data-knowledge-refresh hidden>Muat ulang riwayat</button></div>' : ''}${blocks}</div>
      <footer class="lesson-footer">
        <div class="completion-area"><span class="completion-label">${completed ? 'Selesai' : 'Belum selesai'}</span><button class="complete-button ${completed ? 'completed' : ''}" id="markComplete" type="button" ${completionEligible ? '' : 'disabled'}>${completed ? 'Batalkan tanda selesai' : 'Tandai selesai'}</button><span class="completion-label" id="completionHint" ${completionEligible ? 'hidden' : ''}>${safe(completionHint)}</span></div>
        <nav class="lesson-navigation" aria-label="Navigasi langkah">
          ${previous ? `<button class="step-nav-button previous" type="button" id="previousStep">Sebelumnya · ${safe(previous.step.title)}</button>` : ''}
          ${next ? `<button class="step-nav-button" type="button" id="nextStep">Berikutnya · ${safe(next.step.title)}</button>` : `<button class="step-nav-button" type="button" id="remainingSteps">${totalCompleted() === availableSteps.length ? 'Lihat ringkasan' : 'Lihat langkah tersisa'}</button>`}
        </nav>
      </footer>
    </article>`;
    bindLessonEvents(context);
    updateSidebarActive();
  }

  function updateSidebarActive() {
    const activeChapterId = route.type === 'lesson' ? route.chapterId : route.selectedChapterId;
    $('chapterNav')?.querySelectorAll('[data-chapter]').forEach(button => {
      const active = Number(button.dataset.chapter) === activeChapterId;
      button.classList.toggle('active', active);
      button.setAttribute('aria-current', active ? 'page' : 'false');
    });
  }

  function bindLessonEvents(context) {
    $('openHttpSimulation')?.addEventListener('click', event => window.AH_HTTP_SIMULATION?.open(event.currentTarget));
    $('markComplete')?.addEventListener('click', toggleCompletion);
    $('previousStep')?.addEventListener('click', () => goRelativeStep(-1));
    $('nextStep')?.addEventListener('click', () => goRelativeStep(1));
    $('remainingSteps')?.addEventListener('click', openEndOfAvailableContent);
    $('mainContent').querySelectorAll('[data-code-editor]').forEach(editor => {
      const exerciseKey = editor.dataset.codeEditor;
      bindLineNumberGutter(editor);
      editor.addEventListener('input', () => {
        updateLineNumberGutter(editor);
        drafts[exerciseKey] = editor.value;
        const status = $('mainContent').querySelector(`[data-draft-status="${CSS.escape(exerciseKey)}"]`);
        const note = $('mainContent').querySelector(`[data-draft-note="${CSS.escape(exerciseKey)}"]`);
        const difference = $('mainContent').querySelector(`[data-run-difference="${CSS.escape(exerciseKey)}"]`);
        const lastRun = lastRunCodes[exerciseKey];
        if (status) status.textContent = 'Draf belum tersimpan';
        if (note) note.textContent = 'Draf belum tersimpan ke penyimpanan lintas sesi.';
        if (difference) difference.textContent = lastRun === undefined ? 'Belum ada eksekusi.' : (lastRun === editor.value ? 'Draf sama dengan eksekusi terakhir.' : 'Draf berubah sejak eksekusi terakhir.');
        if (difference) difference.classList.toggle('changed', lastRun !== undefined && lastRun !== editor.value);
        draftSelections[exerciseKey] = { start: editor.selectionStart, end: editor.selectionEnd };
      });
      const rememberCaret = () => { draftSelections[exerciseKey] = { start: editor.selectionStart, end: editor.selectionEnd }; };
      editor.addEventListener('select', rememberCaret);
      editor.addEventListener('keyup', rememberCaret);
      editor.addEventListener('click', rememberCaret);
      editor.addEventListener('focus', rememberCaret);
    });
    $('mainContent').querySelectorAll('[data-php-editor]').forEach(editor => {
      const exerciseKey = editor.dataset.phpEditor;
      if (!Object.prototype.hasOwnProperty.call(phpDrafts, exerciseKey)) phpDrafts[exerciseKey] = editor.value;
      editor.addEventListener('input', () => { phpDrafts[exerciseKey] = editor.value; });
    });
    $('mainContent').querySelectorAll('[data-php-run]').forEach(button => {
      button.addEventListener('click', () => runPhpExercise(button.dataset.phpRun));
    });
    $('mainContent').querySelectorAll('[data-php-reset]').forEach(button => {
      button.addEventListener('click', () => resetPhpExercise(button.dataset.phpReset));
    });
    $('mainContent').querySelectorAll('[data-php-copy]').forEach(button => {
      button.addEventListener('click', () => copyPhpExercise(button.dataset.phpCopy));
    });
    $('mainContent').querySelectorAll('[data-code-reset]').forEach(button => {
      button.addEventListener('click', () => resetCodeExercise(button.dataset.codeReset));
    });
    $('mainContent').querySelectorAll('[data-code-copy]').forEach(button => {
      button.addEventListener('click', () => copyCodeExercise(button.dataset.codeCopy));
    });
    if ($('mainContent').querySelector('[data-php-runtime-status]')) ensurePhpRuntimeStatus();
    window.AH_SQL_LAB_VIEW?.bind($('mainContent'));
    $('mainContent').querySelectorAll('[data-run]').forEach(button => {
      button.addEventListener('click', () => runExercise(button.dataset.run));
    });
    $('mainContent').querySelectorAll('[data-result-jump]').forEach(button => {
      button.addEventListener('click', () => {
        const heading = $('mainContent').querySelector(`[data-result-title="${CSS.escape(button.dataset.resultJump)}"]`);
        heading?.setAttribute('tabindex', '-1');
        heading?.focus({ preventScroll: true });
        heading?.scrollIntoView({ behavior: motionEnabled() ? 'smooth' : 'auto', block: 'center' });
      });
    });
    $('mainContent').querySelectorAll('[data-code-return]').forEach(button => {
      button.addEventListener('click', () => {
        const editor = $('mainContent').querySelector(`[data-code-editor="${CSS.escape(button.dataset.codeReturn)}"]`);
        editor?.focus();
        if (editor) {
          const selection = draftSelections[button.dataset.codeReturn] || { start: 0, end: 0 };
          editor.setSelectionRange(selection.start, selection.end);
        }
      });
    });
    $('mainContent').querySelectorAll('[data-history-toggle]').forEach(button => {
      button.addEventListener('click', () => toggleHistory(button.dataset.historyToggle));
    });
    const main = $('mainContent');
    bindQuizControlEvents(main);
    if (main.querySelector('[data-knowledge-status]')) {
      main.querySelector('[data-knowledge-refresh]').addEventListener('click', loadKnowledgeHistory);
      loadKnowledgeHistory();
    }
    window.JWL_MULTI_FILE_PLAYGROUND?.bind($('mainContent'));

  }

  async function ensurePhpRuntimeStatus() {
    if (!phpRuntimeStatusPromise) {
      phpRuntimeStatusPromise = window.AH_API?.phpStatus
        ? window.AH_API.phpStatus().catch(error => ({ available: false, message: error.message || 'Status PHP tidak dapat diperiksa.' }))
        : Promise.resolve({ available: false, message: 'Backend Academic Hub belum siap.' });
    }
    const status = await phpRuntimeStatusPromise;
    $('mainContent').querySelectorAll('[data-php-runtime-status]').forEach(element => {
      element.textContent = status.available ? `PHP ${status.version} · Lokal` : 'PHP belum tersedia';
      element.dataset.state = status.available ? 'ready' : 'unavailable';
      element.title = status.message || '';
    });
    return status;
  }

  function phpPreviewDocument(output) {
    const policy = "default-src 'none'; img-src data: blob:; style-src 'unsafe-inline'; font-src data:; media-src data: blob:; script-src 'none'; connect-src 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'";
    return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${policy}"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:14px/1.6 system-ui,Segoe UI,sans-serif;color:#24332f;padding:16px;margin:0;overflow-wrap:anywhere}h1,h2,h3{line-height:1.25}pre{white-space:pre-wrap;overflow-wrap:anywhere}table{border-collapse:collapse;max-width:100%}td,th{border:1px solid #cbd5d1;padding:6px 9px}</style></head><body>${output || '<p>(Tidak ada output.)</p>'}</body></html>`;
  }

  async function runPhpExercise(exerciseKey) {
    const section = $('mainContent').querySelector(`[data-php-exercise="${CSS.escape(exerciseKey)}"]`);
    const editor = section?.querySelector('[data-php-editor]');
    const output = section?.querySelector('[data-php-output]');
    const status = section?.querySelector('[data-php-result-status]');
    const button = section?.querySelector('[data-php-run]');
    if (!section || !editor || !output || !button) return;

    const mode = section.dataset.phpMode === 'web' ? 'web' : 'console';
    const method = section.querySelector('[data-php-method]')?.value || 'GET';
    const requestData = {};
    section.querySelectorAll('[data-php-field]').forEach(field => {
      requestData[field.dataset.phpField] = field.value;
    });
    phpDrafts[exerciseKey] = editor.value;
    button.disabled = true;
    button.textContent = 'Menjalankan…';
    output.innerHTML = '<div class="php-result-empty">PHP sedang memproses kode…</div>';
    if (status) { status.textContent = 'Sedang dijalankan'; status.dataset.state = 'pending'; }

    try {
      const result = await window.AH_API.runPhp({ code: editor.value, mode, method, requestData });
      if (mode === 'web') {
        const frame = document.createElement('iframe');
        frame.className = 'php-web-output';
        frame.title = 'Hasil halaman PHP';
        frame.setAttribute('sandbox', '');
        frame.referrerPolicy = 'no-referrer';
        frame.srcdoc = phpPreviewDocument(result.output || '');
        output.replaceChildren(frame);
      } else {
        const pre = document.createElement('pre');
        pre.className = 'php-console-output';
        pre.textContent = result.output || '(Tidak ada output.)';
        output.replaceChildren(pre);
      }
      const stateText = result.success ? 'Berhasil' : (result.timedOut ? 'Dihentikan · batas waktu' : result.outputLimited ? 'Dihentikan · batas output' : 'Selesai · periksa pesan PHP');
      if (status) {
        status.textContent = `${stateText} · ${result.durationMs} ms · PHP ${result.phpVersion || 'CLI'}`;
        status.dataset.state = result.success ? 'success' : 'error';
      }
      announce(`Eksekusi PHP selesai. Status: ${stateText}.`);
    } catch (error) {
      const message = error.message || 'PHP gagal dijalankan.';
      const pre = document.createElement('pre');
      pre.className = 'php-console-output php-console-error';
      pre.textContent = message;
      output.replaceChildren(pre);
      if (status) { status.textContent = 'Eksekusi gagal'; status.dataset.state = 'error'; }
      announce(`PHP gagal dijalankan: ${message}`);
    } finally {
      button.disabled = false;
      button.textContent = '▶ Jalankan PHP';
    }
  }

  function resetPhpExercise(exerciseKey) {
    const section = $('mainContent').querySelector(`[data-php-exercise="${CSS.escape(exerciseKey)}"]`);
    const editor = section?.querySelector('[data-php-editor]');
    const output = section?.querySelector('[data-php-output]');
    const status = section?.querySelector('[data-php-result-status]');
    if (!editor) return;
    editor.value = editor.dataset.phpDefault || '';
    phpDrafts[exerciseKey] = editor.value;
    if (output) output.innerHTML = '<div class="php-result-empty">Kode direset. Jalankan kembali untuk melihat hasil.</div>';
    if (status) { status.textContent = 'Belum ada eksekusi'; status.dataset.state = ''; }
    announce('Kode PHP dikembalikan ke starter code.');
  }

  async function copyPhpExercise(exerciseKey) {
    const section = $('mainContent').querySelector(`[data-php-exercise="${CSS.escape(exerciseKey)}"]`);
    const editor = section?.querySelector('[data-php-editor]');
    if (!editor) return;
    try {
      await navigator.clipboard.writeText(editor.value);
      announce('Kode PHP berhasil disalin.');
    } catch (_) {
      editor.focus();
      editor.select();
      const copied = document.execCommand('copy');
      announce(copied ? 'Kode PHP berhasil disalin.' : 'Pilih kode di editor lalu salin secara manual.');
    }
  }

  function resetCodeExercise(exerciseKey) {
    const editor = $('mainContent').querySelector(`[data-code-editor="${CSS.escape(exerciseKey)}"]`);
    const wrap = $('mainContent').querySelector(`[data-result-wrap="${CSS.escape(exerciseKey)}"]`);
    const status = $('mainContent').querySelector(`[data-result-status="${CSS.escape(exerciseKey)}"]`);
    const note = $('mainContent').querySelector(`[data-draft-note="${CSS.escape(exerciseKey)}"]`);
    const difference = $('mainContent').querySelector(`[data-run-difference="${CSS.escape(exerciseKey)}"]`);
    if (!editor) return;
    editor.value = editor.dataset.codeDefault || '';
    drafts[exerciseKey] = editor.value;
    updateLineNumberGutter(editor);
    if (wrap) {
      wrap.dataset.resultState = 'not-run';
      wrap.innerHTML = '<div class="result-empty">Kode direset. Jalankan kembali untuk melihat hasil.</div>';
    }
    if (status) status.textContent = 'Belum ada eksekusi';
    if (note) note.textContent = 'Draf dikembalikan ke kode awal.';
    if (difference) { difference.textContent = 'Belum ada eksekusi.'; difference.classList.remove('changed'); }
    announce('Kode dikembalikan ke contoh awal.');
  }

  async function copyCodeExercise(exerciseKey) {
    const editor = $('mainContent').querySelector(`[data-code-editor="${CSS.escape(exerciseKey)}"]`);
    if (!editor) return;
    try {
      await navigator.clipboard.writeText(editor.value);
      announce('Kode berhasil disalin.');
    } catch (_) {
      editor.focus();
      editor.select();
      const copied = document.execCommand('copy');
      announce(copied ? 'Kode berhasil disalin.' : 'Pilih kode di editor lalu salin secara manual.');
    }
  }

  function buildCodePreviewDocument(code, language) {
    const lang = String(language || 'html').toLowerCase();
    const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: blob:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; font-src data:; media-src data: blob:; connect-src 'none'; form-action 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'">`;
    const baseStyle = '<style>body{font:14px/1.6 system-ui,Segoe UI,sans-serif;color:#24332f;padding:16px;margin:0;overflow-wrap:anywhere}pre{white-space:pre-wrap;overflow-wrap:anywhere}table{border-collapse:collapse}td,th{border:1px solid #cbd5d1;padding:6px 9px}</style>';
    const formBridge = `<script>(function(){document.addEventListener('submit',function(event){var form=event.target;if(!(form instanceof HTMLFormElement))return;event.preventDefault();var method=(form.method||'GET').toUpperCase();var data=new FormData(form);var pairs=[];data.forEach(function(value,name){pairs.push(name+' = '+String(value));});var target=form.getAttribute('action')||'(halaman saat ini)';var panel=document.getElementById('ah-form-result');if(!panel){panel=document.createElement('section');panel.id='ah-form-result';panel.style.cssText='margin-top:16px;padding:12px;border:1px solid #9bb8aa;background:#f1f7f3;white-space:pre-wrap;font:13px/1.6 system-ui;color:#24332f';form.insertAdjacentElement('afterend',panel);}var query=new URLSearchParams();data.forEach(function(value,name){query.append(name,String(value));});var detail='Simulasi pengiriman form lokal\\nMetode: '+method+'\\nTujuan: '+target+'\\n'+(method==='GET'?'Data URL: ':'Data request body: ')+'\\n'+(pairs.length?pairs.join('\\n'):'(tidak ada data)');if(method==='GET'&&query.toString())detail+='\\nQuery string: ?'+query.toString();panel.textContent=detail;});})();</script>`;
    const injectIntoHtml = html => {
      let documentText = String(html || '');
      if (!/<html\b/i.test(documentText)) {
        return `<!doctype html><html lang="id"><head><meta charset="utf-8">${csp}${baseStyle}</head><body>${documentText}${formBridge}</body></html>`;
      }
      if (/<head\b[^>]*>/i.test(documentText)) documentText = documentText.replace(/<head\b[^>]*>/i, match => `${match}<meta charset="utf-8">${csp}${baseStyle}`);
      else documentText = documentText.replace(/<html\b[^>]*>/i, match => `${match}<head><meta charset="utf-8">${csp}${baseStyle}</head>`);
      if (/<\/body>/i.test(documentText)) documentText = documentText.replace(/<\/body>/i, `${formBridge}</body>`);
      else if (/<\/html>/i.test(documentText)) documentText = documentText.replace(/<\/html>/i, `${formBridge}</html>`);
      else documentText += formBridge;
      return documentText;
    };

    if (lang === 'css') {
      return `<!doctype html><html lang="id"><head><meta charset="utf-8">${csp}<style>body{font:14px/1.6 system-ui,Segoe UI,sans-serif;padding:18px;color:#24332f}.preview-card{padding:16px;border:1px solid #cbd5d1;border-radius:8px;background:#f7f8f6}.preview-card button{padding:8px 12px}</style><style>${String(code || '').replace(/<\/style/gi, '<\\/style')}</style></head><body><main class="preview-card"><h2>Pratinjau CSS</h2><p>Contoh elemen untuk melihat penerapan style.</p><button type="button">Tombol contoh</button></main></body></html>`;
    }
    if (lang === 'javascript' || lang === 'js') {
      const js = String(code || '').replace(/<\/script/gi, '<\\/script');
      const capture = `<script>(function(){var output=document.getElementById('ah-js-output');var lines=[];function show(type,args){var text=Array.from(args).map(function(item){if(typeof item==='string')return item;try{return JSON.stringify(item);}catch(_){return String(item);}}).join(' ');lines.push((type==='log'?'':type.toUpperCase()+': ')+text);output.textContent=lines.join('\\n');}['log','info','warn','error'].forEach(function(type){var original=console[type];console[type]=function(){show(type,arguments);if(type==='error'&&original)original.apply(console,arguments);};});window.alert=function(message){show('log',[message]);};})();</script>`;
      const userScript = /<script\b/i.test(js) ? js : `<script>${js}</script>`;
      return `<!doctype html><html lang="id"><head><meta charset="utf-8">${csp}${baseStyle}</head><body><h3>Output JavaScript</h3><pre id="ah-js-output" aria-live="polite">Menjalankan JavaScript…</pre>${capture}${userScript}</body></html>`;
    }
    return injectIntoHtml(code);
  }

  function runExercise(exerciseKey) {
    const editor = $('mainContent').querySelector(`[data-code-editor="${CSS.escape(exerciseKey)}"]`);
    const wrap = $('mainContent').querySelector(`[data-result-wrap="${CSS.escape(exerciseKey)}"]`);
    const title = $('mainContent').querySelector(`[data-result-title="${CSS.escape(exerciseKey)}"]`);
    const status = $('mainContent').querySelector(`[data-result-status="${CSS.escape(exerciseKey)}"]`);
    const jump = $('mainContent').querySelector(`[data-result-jump="${CSS.escape(exerciseKey)}"]`);
    const back = $('mainContent').querySelector(`[data-code-return="${CSS.escape(exerciseKey)}"]`);
    const note = $('mainContent').querySelector(`[data-run-difference="${CSS.escape(exerciseKey)}"]`);
    if (!editor || !wrap) return;
    const code = editor.value;
    const exerciseSection = $('mainContent').querySelector(`[data-exercise="${CSS.escape(exerciseKey)}"]`);
    const language = exerciseSection?.dataset.codeLanguage || 'html';
    const hasForm = exerciseSection?.dataset.codeHasForm === 'true';
    drafts[exerciseKey] = code;
    const runNumber = (runCounts[exerciseKey] || 0) + 1;
    runCounts[exerciseKey] = runNumber;
    runHistory[exerciseKey] ||= [];
    runHistory[exerciseKey].push({ number: runNumber, code, timestamp: Date.now() });
    historySelected[exerciseKey] = runNumber;
    wrap.dataset.resultState = 'pending';
    wrap.innerHTML = '';
    const frame = document.createElement('iframe');
    frame.className = 'result-frame';
    frame.title = `Hasil eksekusi ${runNumber}`;
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.referrerPolicy = 'no-referrer';
    if (status) {
      status.textContent = `Menunggu hasil eksekusi ${runNumber}…`;
      status.setAttribute('aria-live', 'polite');
    }
    wrap.appendChild(frame);
    frame.addEventListener('load', () => {
      if (!frame.isConnected) return;
      wrap.dataset.resultState = 'actual';
      if (status) status.textContent = hasForm
        ? `Pratinjau dimuat · submit form disimulasikan lokal · ${runNumber}`
        : `Pratinjau ${language.toUpperCase()} dimuat · ${runNumber}`;
    }, { once: true });
    frame.srcdoc = buildCodePreviewDocument(code, language);
    if (title) title.textContent = language === 'html' ? `Pratinjau HTML ${runNumber}` : (language === 'css' ? `Pratinjau CSS ${runNumber}` : (['js', 'javascript'].includes(language) ? `Output JavaScript ${runNumber}` : `Hasil eksekusi ${runNumber}`));
    if (jump) jump.hidden = false;
    if (back) back.hidden = false;
    const draftStatus = $('mainContent').querySelector(`[data-draft-status="${CSS.escape(exerciseKey)}"]`);
    if (draftStatus) draftStatus.textContent = 'Draf belum tersimpan';
    if (note) note.textContent = 'Riwayat sesi tersedia. Cuplikan visual dan penyimpanan permanen belum tersedia.';
    lastRunCodes[exerciseKey] = code;
    announce(`Hasil eksekusi ${runNumber} ditampilkan. Riwayat hanya tersedia selama sesi ini.`);
    if (status) status.setAttribute('aria-live', 'polite');
    refreshHistoryDisclosure(exerciseKey);
  }

  function renderRunHistory(exerciseKey) {
    const records = runHistory[exerciseKey] || [];
    if (!records.length) return '<p class="history-empty">Belum ada eksekusi pada sesi ini.</p>';
    const selectedNumber = historySelected[exerciseKey] ?? records[records.length - 1].number;
    const selected = records.find(record => record.number === selectedNumber) || records[records.length - 1];
    const newestFirst = [...records].reverse();
    return `<div class="run-history-layout">
      <nav class="run-history-list" aria-label="Daftar riwayat eksekusi">
        ${newestFirst.map((record, index) => `<button class="run-history-item ${record.number === selected.number ? 'selected' : ''}" type="button" data-history-run="${safe(exerciseKey)}:${record.number}" aria-current="${record.number === selected.number}"><strong>Eksekusi ${record.number}</strong><small>${index === 0 ? 'Terbaru' : new Date(record.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</small></button>`).join('')}
      </nav>
      <div class="run-history-detail">
        <div class="history-detail-heading"><h3>Kode yang dijalankan</h3><span>Eksekusi ${selected.number} · Sesi ini</span></div>
        <pre class="history-code"><code>${safe(selected.code)}</code></pre>
        <div class="history-output-grid">
          <section><h3>Cuplikan hasil</h3><div class="history-unavailable">Cuplikan visual belum direkam pada checkpoint ini.</div></section>
          <section><h3>Teks hasil</h3><p class="history-unavailable">Teks hasil belum tersedia. Ekstraksi hanya akan ditampilkan jika dapat dilakukan secara andal.</p></section>
        </div>
        <p class="history-note">Riwayat ini hanya tersedia selama sesi aktif dan belum tersimpan secara permanen. Meninjau kode tidak menjalankan ulang kode dan tidak mengubah draf saat ini.</p>
      </div>
    </div>`;
  }

  function refreshHistoryDisclosure(exerciseKey) {
    const button = $('mainContent').querySelector(`[data-history-toggle="${CSS.escape(exerciseKey)}"]`);
    const panel = $('mainContent').querySelector(`[data-history-panel="${CSS.escape(exerciseKey)}"]`);
    const count = runHistory[exerciseKey]?.length || 0;
    if (button) {
      button.hidden = count === 0;
      const isOpen = Boolean(panel && !panel.hidden);
      button.textContent = isOpen ? 'Tutup riwayat' : `Riwayat eksekusi (${count})`;
      button.setAttribute('aria-expanded', String(isOpen));
    }
    if (panel && !panel.hidden) {
      panel.innerHTML = renderRunHistory(exerciseKey);
      bindRunHistoryItems(exerciseKey);
    }
  }

  function bindRunHistoryItems(exerciseKey) {
    $('mainContent').querySelectorAll('[data-history-run]').forEach(button => {
      button.addEventListener('click', () => {
        const number = Number(button.dataset.historyRun.split(':').at(-1));
        historySelected[exerciseKey] = number;
        const panel = $('mainContent').querySelector(`[data-history-panel="${CSS.escape(exerciseKey)}"]`);
        if (panel) {
          panel.innerHTML = renderRunHistory(exerciseKey);
          bindRunHistoryItems(exerciseKey);
          panel.querySelector(`[data-history-run="${CSS.escape(`${exerciseKey}:${number}`)}"]`)?.focus();
        }
        announce(`Meninjau kode dari eksekusi ${number}. Draf saat ini tidak berubah.`);
      });
    });
  }

  function toggleHistory(exerciseKey) {
    const button = $('mainContent').querySelector(`[data-history-toggle="${CSS.escape(exerciseKey)}"]`);
    const panel = $('mainContent').querySelector(`[data-history-panel="${CSS.escape(exerciseKey)}"]`);
    if (!button || !panel) return;
    const opening = panel.hidden;
    panel.hidden = !opening;
    button.setAttribute('aria-expanded', String(opening));
    button.textContent = opening ? 'Tutup riwayat' : `Riwayat eksekusi (${runHistory[exerciseKey]?.length || 0})`;
    if (opening) {
      panel.innerHTML = renderRunHistory(exerciseKey);
      bindRunHistoryItems(exerciseKey);
      panel.querySelector('.run-history-item')?.focus();
    } else {
      button.focus();
    }
  }

  function findQuestion(quizKey, questionIndex) {
    const context = currentStepContext();
    if (!context) return null;
    let found = null;
    (context.step.blocks || []).forEach((block, blockIndex) => {
      if (block.type !== 'quiz') return;
      const key = `${context.key}:quiz:${blockIndex}`;
      if (key !== quizKey) return;
      const questions = block.questions || (block.question ? [{ question: block.question, options: block.options, answer: block.answer, explanation: block.explanation }] : []);
      if (questions[questionIndex]) found = { question: questions[questionIndex], blockIndex, quizKey };
    });
    return found;
  }

  function quizQuestionElement(quizKey, index) {
    return $('mainContent')?.querySelector(`[data-question="${CSS.escape(`${quizKey}:q${index}`)}"]`);
  }

  function refreshQuizQuestion(quizKey, index) {
    const element = quizQuestionElement(quizKey, index);
    const found = findQuestion(quizKey, index);
    if (!element || !found) return;
    const focused = element.contains(document.activeElement) ? document.activeElement : null;
    const summaryOpen = element.querySelector('details')?.open;
    const number = Number(element.dataset.quizNumber);
    element.outerHTML = renderQuizQuestion(found.question, quizKey, index, number);
    const current = quizQuestionElement(quizKey, index);
    if (summaryOpen && current.querySelector('details')) current.querySelector('details').open = true;
    bindQuizControlEvents(current);
    if (focused) {
      const selector = focused.matches('input') ? `input[value="${focused.value}"]:enabled`
        : focused.matches('summary') ? 'summary' : '[data-knowledge-review], [data-check-question]:enabled, [data-retry-question]';
      (current.querySelector(selector) || current.querySelector('[data-retry-question]'))?.focus({ preventScroll: true });
    }
    refreshLessonCompletion();
  }

  function bindQuizControlEvents(container) {
    container.querySelectorAll('input[type="radio"][name*=":quiz:"]').forEach(input => {
      input.addEventListener('change', () => {
        const match = input.name.match(/^(.*):q(\d+)$/);
        if (!match) return;
        const state = quizStateFor(match[1], Number(match[2]));
        state.selected = Number(input.value);
        state.emptyPrompt = false;
        state.error = '';
        input.closest('.quiz-question-block')?.querySelector('[role="alert"]')?.remove();
      });
    });
    container.querySelectorAll('[data-check-question]').forEach(button => button.addEventListener('click',
      () => checkQuizQuestion(button.dataset.checkQuestion, Number(button.dataset.questionIndex))));
    container.querySelectorAll('[data-retry-question]').forEach(button => button.addEventListener('click',
      () => retryQuizQuestion(button.dataset.retryQuestion, Number(button.dataset.questionIndex))));
    container.querySelectorAll('[data-knowledge-review]').forEach(button => button.addEventListener('click', () => {
      const key = normalizeCompletedKey(button.dataset.knowledgeReview);
      const destination = availableSteps.find(item => activityKey(item.chapterId, item.stepIndex) === key);
      if (destination) setRoute({ type:'lesson', chapterId:destination.chapterId, stepIndex:destination.stepIndex }, {
        push:true, activeLearning:false, announceText:destination.step.title
      });
    }));
  }

  function knowledgeRequestOptions() {
    return {
      headers: { 'X-AH-Learner-Id': knowledgeLearnerId },
      signal: window.AbortSignal?.timeout?.(8000)
    };
  }

  function acceptKnowledgeAttempt(attempt, question, quizKey, questionIndex, activate = false) {
    const state = quizStateFor(quizKey, questionIndex);
    const existing = state.attempts.some(item => item.id === attempt.id);
    if (existing && !activate) return false;
    if (!existing) {
      state.attempts.push(attempt);
      state.attempts.sort((left, right) => left.sequence - right.sequence);
    }
    const sameQuestion = attempt.question === question.question && attempt.choiceText === question.options[attempt.choice];
    if (sameQuestion) {
      state.checkedEver = true;
      const newer = !state.feedback || attempt.sequence >= state.feedback.sequence;
      if (activate || (newer && !state.pending && !state.retrying && (state.selected === null || state.feedback))) {
        state.selected = attempt.choice;
        state.feedback = attempt;
        state.retrying = false;
      }
    }
    return true;
  }

  async function loadKnowledgeHistory() {
    const status = $('mainContent')?.querySelector('[data-knowledge-status]');
    if (!knowledgeLearnerId || !status) return;
    const retry = $('mainContent').querySelector('[data-knowledge-refresh]');
    if (knowledgeHistoryStatus !== 'loaded') status.textContent = 'Memuat riwayat percobaan…';
    const pending = knowledgeHistoryRequest || window.AH_API.request('/api/knowledge-check', knowledgeRequestOptions());
    knowledgeHistoryRequest = pending;
    try {
      const result = await pending;
      knowledgeHistoryStatus = 'loaded';
      const context = currentStepContext();
      if (!status.isConnected || !context) return;
      const changed = new Map();
      for (const attempt of result.items || []) {
        if (attempt.stepKey !== context.key) continue;
        const quizKey = `${attempt.stepKey}:quiz:${attempt.blockIndex}`;
        const found = findQuestion(quizKey, attempt.questionIndex);
        if (found && acceptKnowledgeAttempt(attempt, found.question, quizKey, attempt.questionIndex)) {
          changed.set(`${quizKey}:q${attempt.questionIndex}`, [quizKey, attempt.questionIndex]);
        }
      }
      for (const [quizKey, index] of changed.values()) refreshQuizQuestion(quizKey, index);
      const savedHere = Object.entries(quizStates).some(([key, state]) => key.startsWith(`${context.key}:quiz:`) && state.attempts.length);
      status.textContent = savedHere
        ? 'Percobaan tersimpan di akun.'
        : 'Belum ada percobaan untuk langkah ini. Hasil akan disimpan di akun.';
      if (document.activeElement === retry) status.focus({ preventScroll:true });
      retry.hidden = true;
      refreshLessonCompletion();
    } catch (error) {
      knowledgeHistoryStatus = '';
      if (!status.isConnected) return;
      status.textContent = error.status === 403 ? 'Riwayat hanya tersedia untuk peserta aktif Java Web Programming.'
        : 'Riwayat belum dapat dimuat. Periksa koneksi lalu coba lagi.';
      retry.hidden = false;
    } finally {
      if (knowledgeHistoryRequest === pending) knowledgeHistoryRequest = null;
    }
  }

  const knowledgeHistorySignal = knowledgeLearnerId ? `academicHub.knowledgeCheck.${knowledgeLearnerId}` : '';
  window.addEventListener('focus', loadKnowledgeHistory);
  window.addEventListener('online', loadKnowledgeHistory);
  window.addEventListener('storage', event => {
    if (knowledgeHistorySignal && event.key === knowledgeHistorySignal) loadKnowledgeHistory();
  });

  async function checkQuizQuestion(quizKey, questionIndex) {
    const found = findQuestion(quizKey, questionIndex);
    const context = currentStepContext();
    const state = quizStateFor(quizKey, questionIndex);
    if (!found || state.pending) return;
    if (state.selected === null) {
      state.emptyPrompt = true;
      refreshQuizQuestion(quizKey, questionIndex);
      quizQuestionElement(quizKey, questionIndex)?.querySelector('input')?.focus();
      announce('Pilih satu jawaban.');
      return;
    }
    state.emptyPrompt = false;
    state.error = '';
    const choice = state.selected;
    if (knowledgeLearnerId && chapterCourseId(context.chapterId) === 'JWP') {
      state.pending = true;
      refreshQuizQuestion(quizKey, questionIndex);
      const checking = quizQuestionElement(quizKey, questionIndex);
      const restoreFocus = document.activeElement === document.body || checking?.contains(document.activeElement);
      try {
        if (!state.attemptId || state.attemptChoice !== choice) {
          state.attemptId = window.crypto.randomUUID?.() || Array.from(
            window.crypto.getRandomValues(new Uint8Array(16)), value => value.toString(16).padStart(2, '0')
          ).join('');
          state.attemptChoice = choice;
        }
        const result = await window.AH_API.request('/api/knowledge-check/attempts', {
          ...knowledgeRequestOptions(), method:'POST', body:{
            attemptId:state.attemptId, chapterId:context.chapterId, stepKey:context.key,
            blockIndex:found.blockIndex, questionIndex, choice
          }
        });
        acceptKnowledgeAttempt(result.attempt, found.question, quizKey, questionIndex, true);
        state.attemptId = '';
        try { localStorage.setItem(knowledgeHistorySignal, result.attempt.id); } catch {}
        const status = $('mainContent')?.querySelector('[data-knowledge-status]');
        if (status && findQuestion(quizKey, questionIndex)) status.textContent = 'Percobaan tersimpan di akun.';
      } catch (error) {
        state.error = error.status === 403 ? 'Percobaan hanya dapat disimpan oleh peserta aktif Java Web Programming.'
          : 'Jawaban belum dapat dikonfirmasi. Periksa koneksi lalu pilih Periksa jawaban lagi.';
      } finally {
        state.pending = false;
      }
      refreshQuizQuestion(quizKey, questionIndex);
      if (restoreFocus && (document.activeElement === document.body || checking?.contains(document.activeElement))) {
        quizQuestionElement(quizKey, questionIndex)?.querySelector('[data-retry-question], [data-check-question]')?.focus({ preventScroll:true });
      }
    } else {
      const correct = choice === found.question.answer;
      const attempt = { choice, correct, explanation: found.question.explanation || '' };
      state.attempts.push(attempt);
      state.checkedEver = true;
      state.feedback = attempt;
      refreshQuizQuestion(quizKey, questionIndex);
    }
    if (state.feedback && findQuestion(quizKey, questionIndex)) announce(state.feedback.correct ? 'Benar.' : 'Belum tepat.');
  }

  function retryQuizQuestion(quizKey, questionIndex) {
    const state = quizStateFor(quizKey, questionIndex);
    state.selected = null;
    state.feedback = null;
    state.emptyPrompt = false;
    state.error = '';
    state.retrying = true;
    refreshQuizQuestion(quizKey, questionIndex);
    quizQuestionElement(quizKey, questionIndex)?.querySelector('input')?.focus();
    announce('Coba lagi. Pilihan jawaban dapat diubah sebelum diperiksa.');
  }

  function toggleCompletion() {
    const context = currentStepContext();
    if (!context) return;
    const wasCompleted = meta.completed.includes(context.key);
    if (!wasCompleted && !allQuestionsCheckedForStep(context.step, context.key)) return;
    if (progressSync) {
      progressSync.setCompletion(context.key, !wasCompleted);
    } else {
      if (wasCompleted) meta.completed = meta.completed.filter(item => item !== context.key);
      else meta.completed.push(context.key);
      refreshLessonCompletion();
      updateSidebarProgress();
    }
    announce(!wasCompleted
      ? 'Langkah ditandai selesai. Kamu tetap berada di langkah ini.'
      : 'Tanda selesai dibatalkan. Kamu tetap berada di langkah ini.');
  }

  function refreshLessonCompletion() {
    const button = $('markComplete');
    const context = currentStepContext();
    if (!button || !context) return;
    const completed = meta.completed.includes(context.key);
    const conflict = syncState?.conflicts.some(item => item.key === context.key);
    button.classList.toggle('completed', completed);
    const eligible = completed || allQuestionsCheckedForStep(context.step, context.key);
    button.disabled = Boolean(conflict) || !eligible;
    button.textContent = completed ? 'Batalkan tanda selesai' : 'Tandai selesai';
    button.parentElement.querySelector('.completion-label').textContent = completed ? 'Selesai' : 'Belum selesai';
    $('completionHint').hidden = eligible;
    if (conflict && document.activeElement === button) $('learningSyncStatus')?.focus({ preventScroll: true });
    const remaining = $('remainingSteps');
    if (remaining) remaining.textContent = totalCompleted() === availableSteps.length ? 'Lihat ringkasan' : 'Lihat langkah tersisa';
  }

  function renderIndexList(selectedChapterId) {
    const scoped = chapters.filter(chapter => chapterCourseId(chapter.id) === chapterCourseId(selectedChapterId));
    const groups = [...new Set(scoped.map(chapter => chapter.group))];
    let html = '';
    for (const group of groups) {
      const matches = scoped.filter(chapter => {
        const searchText = `${chapter.id} ${chapter.title} ${chapter.summary || ''} ${(chapter.topics || []).join(' ')}`.toLowerCase();
        return chapter.group === group && (!indexSearch || searchText.includes(indexSearch));
      });
      if (!matches.length) continue;
      html += `<section class="index-group"><h3 class="index-group-title">${safe(group)}</h3>`;
      for (const chapter of matches) {
        const status = Array.isArray(chapter.steps) ? 'Tersedia' : 'Kerangka';
        html += `<button class="index-chapter" type="button" data-index-chapter="${safe(chapter.id)}" aria-current="${chapter.id === selectedChapterId}"><span>${String(chapterDisplayNumber(chapter.id)).padStart(2, '0')} &nbsp; ${safe(chapter.title)}</span><small>${status}</small></button>`;
      }
      html += '</section>';
    }
    return html || '<p class="empty-search">Tidak ada hasil. <button class="text-link" id="clearIndexSearch" type="button">Hapus pencarian</button></p>';
  }

  function renderIndexDetail(chapterId) {
    const chapter = chapterById(chapterId) || chapterById(meta.lastActive.chapterId);
    if (!chapter) return '';
    const available = Array.isArray(chapter.steps);
    const steps = available ? chapter.steps : [];
    const progress = available ? `${countCompleted(chapter.id)}/${steps.length} langkah selesai` : 'Kerangka materi';
    let body = `<p>${richText(chapter.description || chapter.summary || '')}</p>`;
    if (available) {
      const estimated = Number(chapter.estimatedMinutes) || steps.reduce((sum, item) => sum + (Number((String(item.duration || '').match(/\d+/) || [0])[0]) || 0), 0);
      const levelBadge = chapter.level ? `<span class="chapter-level-badge">${safe(chapter.level)}</span>` : '';
      const rationale = chapter.pathRationale ? `<p class="chapter-path-rationale">${safe(chapter.pathRationale)}</p>` : '';
      body += `<div class="chapter-path-profile">${levelBadge}<span>${steps.length} Learning Steps</span><span>± ${estimated} menit</span></div>${rationale}<h3>Daftar langkah</h3><div class="index-step-list">${steps.map((step, index) => `<button class="index-step" type="button" data-open-step="${chapter.id}:${index}"><span>${String(index + 1).padStart(2, '0')} &nbsp; ${safe(step.title)}</span><small>${meta.completed.includes(activityKey(chapter.id, index)) ? 'Selesai' : safe(step.type || 'Materi')}</small></button>`).join('')}</div>`;
    } else {
      body += `<h3>Topik dalam chapter ini</h3><ul class="outline-topics">${(chapter.topics || []).map(topic => `<li>${safe(topic)}</li>`).join('')}</ul><div class="outline-note"><strong>Materi dalam tahap pengembangan.</strong> Chapter ini dapat dijelajahi sebagai outline, tetapi belum dihitung sebagai langkah pembelajaran dan tidak memiliki kontrol penyelesaian.</div>`;
    }
    return `<div class="index-detail"><p class="step-kicker">${chapterCourseId(chapter.id) === 'JWP' ? 'Chapter' : 'Pertemuan'} ${String(chapterDisplayNumber(chapter.id)).padStart(2, '0')} / ${available ? 'Materi tersedia' : 'Kerangka'}</p><h2>${safe(chapter.title)}</h2><p id="indexChapterProgress">${safe(progress)}</p>${body}</div>`;
  }

  function renderIndex() {
    const selected = chapterById(route.selectedChapterId) || chapterById(selectedIndexChapter) || chapters[0];
    const indexCourseId = chapterCourseId(selected.id);
    const courseSteps = availableSteps.filter(item => chapterCourseId(item.chapterId) === indexCourseId);
    const completed = courseSteps.filter(item => meta.completed.includes(activityKey(item.chapterId, item.stepIndex))).length;
    const total = courseSteps.length;
    const chapterTotal = chapters.filter(chapter => chapterCourseId(chapter.id) === indexCourseId).length;
    const last = meta.lastActive;
    const hasIncompleteStep = availableSteps.some(item => !meta.completed.includes(activityKey(item.chapterId, item.stepIndex)));
    const lastActivityText = hasUsableLastActive
      ? safe(stepLabel(last.chapterId, last.stepIndex))
      : hasIncompleteStep ? 'Belum ada aktivitas. Mulai dari langkah pertama yang belum selesai.' : 'Semua langkah tersedia sudah selesai';
    const allComplete = total > 0 && completed === total;
    $('mainContent').innerHTML = `<section class="index-view">
      <header class="index-heading"><div><p class="step-kicker index-kicker">Peta kurikulum · ${chapterTotal} chapter</p><h1 id="indexTitle">Indeks kurikulum</h1><p class="index-complete-message" id="indexAllComplete" ${allComplete ? '' : 'hidden'}>Semua langkah yang tersedia selesai.</p></div><div class="index-progress" id="indexProgress">${total ? `${completed}/${total} langkah tersedia selesai` : 'Belum ada langkah yang tersedia'}</div></header>
      <div class="index-grid"><div class="index-list"><label class="live-region" for="indexSearch">Cari chapter</label><input class="index-search" id="indexSearch" type="search" placeholder="Cari chapter" value="${safe(indexSearch)}" autocomplete="off">${renderIndexList(selected.id)}</div>${renderIndexDetail(selected.id)}</div>
      <footer class="index-footer"><p class="last-activity"><span id="indexResumeLabel">${hasUsableLastActive ? 'Aktivitas terakhir' : 'Status pembelajaran'}</span> &nbsp;/&nbsp; <strong id="indexResumeStep">${lastActivityText}</strong></p><button class="primary-button" id="continueLearning" type="button" ${hasUsableLastActive || hasIncompleteStep ? '' : 'disabled'}>${hasUsableLastActive ? 'Lanjutkan belajar' : hasIncompleteStep ? 'Mulai belajar' : 'Semua materi selesai'}</button></footer>
    </section>`;
    bindIndexSearch();
    bindIndexList();
    // Footer "aktivitas terakhir" bersifat global (Java Web); mata kuliah lain memakai tombol di halaman mata kuliah.
    if (indexCourseId !== 'JWP') { const footer = $('mainContent').querySelector('.index-footer'); if (footer) footer.hidden = true; }
    $('continueLearning')?.addEventListener('click', continueLearning);
    $('mainContent').querySelectorAll('[data-open-step]').forEach(button => {
      button.addEventListener('click', () => {
        const [chapterId, stepIndex] = button.dataset.openStep.split(':').map(Number);
        selectStep(chapterId, stepIndex, { push: true, focus: true });
      });
    });
  }

  function refreshIndexProgress() {
    if (route.type !== 'index' || !$('indexProgress')) return;
    const refreshCourseId = chapterCourseId(route.selectedChapterId);
    const refreshSteps = availableSteps.filter(item => chapterCourseId(item.chapterId) === refreshCourseId);
    const total = refreshSteps.length;
    const completed = refreshSteps.filter(item => meta.completed.includes(activityKey(item.chapterId, item.stepIndex))).length;
    const allComplete = total > 0 && completed === total;
    const hasIncompleteStep = completed < total;
    const chapter = chapterById(route.selectedChapterId);
    const last = meta.lastActive;
    $('indexProgress').textContent = total ? `${completed}/${total} langkah tersedia selesai` : 'Belum ada langkah yang tersedia';
    $('indexAllComplete').hidden = !allComplete;
    if (chapter?.steps) $('indexChapterProgress').textContent = `${countCompleted(chapter.id)}/${chapter.steps.length} langkah selesai`;
    $('mainContent').querySelectorAll('[data-open-step]').forEach(button => {
      const [chapterId, stepIndex] = button.dataset.openStep.split(':').map(Number);
      const step = chapterFor(chapterId)?.steps?.[stepIndex];
      button.querySelector('small').textContent = meta.completed.includes(activityKey(chapterId, stepIndex)) ? 'Selesai' : step?.type || 'Materi';
    });
    $('indexResumeLabel').textContent = hasUsableLastActive ? 'Aktivitas terakhir' : 'Status pembelajaran';
    $('indexResumeStep').textContent = hasUsableLastActive ? stepLabel(last.chapterId, last.stepIndex)
      : hasIncompleteStep ? 'Belum ada aktivitas. Mulai dari langkah pertama yang belum selesai.' : 'Semua langkah tersedia sudah selesai';
    const button = $('continueLearning');
    button.disabled = !hasUsableLastActive && !hasIncompleteStep;
    button.textContent = hasUsableLastActive ? 'Lanjutkan belajar' : hasIncompleteStep ? 'Mulai belajar' : 'Semua materi selesai';
  }


  function bindIndexSearch() {
    $('indexSearch')?.addEventListener('input', event => {
      indexSearch = event.target.value.trim().toLowerCase();
      const list = $('mainContent').querySelector('.index-list');
      const selectedId = route.selectedChapterId;
      list.innerHTML = `<label class="live-region" for="indexSearch">Cari chapter</label><input class="index-search" id="indexSearch" type="search" placeholder="Cari chapter" value="${safe(indexSearch)}" autocomplete="off">${renderIndexList(selectedId)}`;
      bindIndexSearch();
      bindIndexList();
      $('indexSearch')?.focus();
      $('indexSearch')?.setSelectionRange(indexSearch.length, indexSearch.length);
    });
  }

  function bindIndexList() {
    $('mainContent').querySelectorAll('[data-index-chapter]').forEach(button => {
      button.addEventListener('click', () => {
        const id = Number(button.dataset.indexChapter);
        selectedIndexChapter = id;
        route.selectedChapterId = id;
        renderIndex();
        renderSidebar();
        const target = $('mainContent').querySelector(`[data-index-chapter="${id}"]`);
        target?.focus();
      });
    });
    $('clearIndexSearch')?.addEventListener('click', () => {
      indexSearch = '';
      renderIndex();
      $('indexSearch')?.focus();
    });
  }

  function render() {
    // Academic Hub is an additional route family. The original lesson and index
    // renderers remain intact and continue to own the Java Web learning experience.
    const isAcademic = route.type === 'academic';
    const showJavaWebIndex = !isAcademic;
    $('appShell')?.classList.toggle('route-lesson', route.type === 'lesson');
    $('appShell')?.classList.toggle('route-index', route.type === 'index');
    $('appShell')?.classList.toggle('route-academic', isAcademic);
    $('appShell')?.classList.toggle('route-jwl', !isAcademic);
    if ($('appShell')) $('appShell').dataset.activeWorkspace = isAcademic ? 'academic' : 'jwl';
    $('appShell')?.classList.toggle('show-jwl-index', showJavaWebIndex);
    if (!isAcademic && bootstrap?.authenticated && $('sidebar')?.hidden) {
      // Bookmarked lessons can open before the Academic Hub renders its shell.
      window.JWL_ROLE_PORTAL?.syncAuthenticatedShell?.(route);
    }
    if (isAcademic && window.JWL_ACADEMIC_HUB) {
      $('mainContent').innerHTML = window.JWL_ACADEMIC_HUB.render(route);
      $('mastheadContext').textContent = window.JWL_ACADEMIC_HUB.contextLabel(route);
      window.JWL_ACADEMIC_HUB.bind($('mainContent'), {
        currentRoute: route,
        navigateAcademic,
        continueLearning: () => continueLearning('JWP'),
        showIndex: () => showCourseIndex('JWP'),
        openCourseModules: (courseId, mode) => window.JWL_APP_API.openCourseModules(courseId, mode),
        refresh: () => render()
      });
    } else if (route.type === 'index') {
      renderIndex();
      $('mastheadContext').textContent = 'Indeks kurikulum';
    } else {
      renderLesson();
      const chapter = chapterById(route.chapterId);
      $('mastheadContext').textContent = chapter ? `${chapterCourseId(chapter.id) === 'JWP' ? 'Chapter' : 'Pertemuan'} ${String(chapterDisplayNumber(chapter.id)).padStart(2, '0')}` : 'Ruang belajar';
    }
    $('backButton').disabled = routeTrail.length === 0;
    if (!isAcademic) {
      const openedChapterId = route.type === 'lesson' ? route.chapterId : route.type === 'index' ? route.selectedChapterId : null;
      if (openedChapterId) recordRecentChapter(openedChapterId);
    }
    syncWorkspaceChrome(isAcademic);
    document.querySelectorAll('[data-academic-page]').forEach(button => {
      const activePage = route.page === 'course' ? (document.documentElement.dataset.portalRole === 'learner' ? 'my-learning' : 'courses') : route.page === 'lecturer-course' ? 'lecturer-courses' : route.page;
      button.classList.toggle('active', isAcademic && button.dataset.academicPage === activePage);
      button.setAttribute('aria-current', isAcademic && button.dataset.academicPage === activePage ? 'page' : 'false');
    });
    renderSidebar();
    renderLearningSync();
    window.AH_HTTP_SIMULATION?.sync(route);
  }

  function navigateAcademic(page, options = {}) {
    const nextRoute = { type: 'academic', page: page || 'dashboard' };
    if (options.courseId) nextRoute.courseId = options.courseId;
    for (const field of ['itemId', 'submissionId', 'startDate', 'endDate', 'activityKind']) {
      if (options[field]) nextRoute[field] = options[field];
    }
    if (options.meetingIndex !== undefined) nextRoute.meetingIndex = options.meetingIndex;
    if (options.push !== false) routeTrail.push({ ...route });
    route = nextRoute;
    render();
    closeSidebar();
    if (options.focus !== false) focusDestination();
    window.scrollTo({ top: 0, behavior: motionEnabled() ? 'smooth' : 'auto' });
    if (options.announceText) announce(options.announceText);
  }

  function hasCourseAccess(courseId) {
    const user = bootstrap?.user;
    if (!bootstrap?.authenticated || !courseId) return false;
    if (user?.role === 'admin') return (window.ACADEMIC_DATA?.courses || []).some(course => course.id === courseId);
    const portal = window.AH_LMS_VIEW || window.JWL_LMS;
    return Boolean(portal?.getData?.()?.courses?.some(course => course.id === courseId));
  }

  function getTutorContext() {
    const lesson = currentStepContext();
    const lessonCourse = lesson ? chapterCourseId(lesson.chapterId) : null;
    if (lesson && lessonCourse !== 'JWP' && hasCourseAccess(lessonCourse)) {
      // Tutor hanya memahami modul dan langkah Java Web; mata kuliah lain dikirim sebatas cakupan mata kuliah.
      return { courseId:lessonCourse, stepTitle:lesson.step.title };
    }
    if (lesson && hasCourseAccess('JWP')) {
      return { courseId:'JWP', moduleId:lesson.chapterId, stepId:lesson.step.id || lesson.key, stepIndex:lesson.stepIndex, stepTitle:lesson.step.title };
    }
    if (route.type === 'index' && hasCourseAccess('JWP')) {
      return { courseId:'JWP', moduleId:chapterById(route.selectedChapterId)?.id || null };
    }
    const courseId = route.courseId;
    return hasCourseAccess(courseId) ? { courseId } : null;
  }

  function openLessonReference() {
    const match = /^#lesson=(\d{1,3}):(\d{1,2})$/.exec(window.location.hash);
    if (!match || !bootstrap?.authenticated) return false;
    const chapterId = Number(match[1]);
    const stepIndex = Number(match[2]);
    if (!isAvailable(chapterId, stepIndex) || !hasCourseAccess(chapterCourseId(chapterId))) {
      announce('Rujukan langkah belajar tidak tersedia untuk akun ini.');
      return false;
    }
    setRoute({ type:'lesson', chapterId, stepIndex }, {
      push:true,
      announceText:`Rujukan dibuka: ${stepLabel(chapterId, stepIndex)}.`
    });
    return true;
  }

  function returnToAcademicHub() {
    let previousIndex = -1;
    for (let index = routeTrail.length - 1; index >= 0; index -= 1) {
      if (routeTrail[index]?.type === 'academic') { previousIndex = index; break; }
    }
    if (previousIndex >= 0) {
      route = { ...routeTrail[previousIndex] };
      routeTrail = routeTrail.slice(0, previousIndex);
      render();
      closeSidebar();
      focusDestination();
      window.scrollTo({ top:0, behavior:motionEnabled()?'smooth':'auto' });
      announce('Kembali ke Academic Hub.');
      return;
    }
    navigateAcademic('dashboard', { push:false, focus:true, announceText:'Kembali ke Academic Hub.' });
  }

  const drawerLayout = window.matchMedia('(max-width: 780px)');

  function syncSidebarSemantics(options = {}) {
    const sidebar = $('sidebar');
    if (!sidebar) return;
    const { restoreFocusWhenHidden = false } = options;
    const sidebarVisible = route.type === 'academic';
    const isDrawer = sidebarVisible && drawerLayout.matches;
    const isOpen = sidebar.classList.contains('open');
    const workspace = document.querySelector('.workspace');
    if (isDrawer) {
      const focusWasInsideClosedDrawer = !isOpen && sidebar.contains(document.activeElement);
      sidebar.inert = !isOpen;
      if (isOpen) {
        workspace?.setAttribute('inert', '');
        workspace?.setAttribute('aria-hidden', 'true');
        sidebar.removeAttribute('aria-hidden');
        sidebar.setAttribute('role', 'dialog');
        sidebar.setAttribute('aria-modal', 'true');
      } else {
        workspace?.removeAttribute('inert');
        workspace?.removeAttribute('aria-hidden');
        sidebar.setAttribute('aria-hidden', 'true');
        sidebar.removeAttribute('role');
        sidebar.removeAttribute('aria-modal');
        if (restoreFocusWhenHidden && focusWasInsideClosedDrawer) requestAnimationFrame(() => $('openIndex')?.focus());
      }
    } else {
      sidebar.inert = !sidebarVisible;
      workspace?.removeAttribute('inert');
      workspace?.removeAttribute('aria-hidden');
      sidebar.removeAttribute('aria-hidden');
      sidebar.removeAttribute('role');
      sidebar.removeAttribute('aria-modal');
      sidebar.classList.remove('open');
      $('sidebarBackdrop')?.classList.remove('show');
      $('openIndex')?.setAttribute('aria-expanded', 'false');
    }
  }

  function closeSidebar(restoreFocus = false) {
    const wasOpen = $('sidebar')?.classList.contains('open');
    $('sidebar')?.classList.remove('open');
    $('sidebarBackdrop')?.classList.remove('show');
    $('openIndex')?.setAttribute('aria-expanded', 'false');
    syncSidebarSemantics();
    if (restoreFocus && wasOpen) requestAnimationFrame(() => $('openIndex')?.focus());
  }

  function openSidebar() {
    if (route.type !== 'academic' || !drawerLayout.matches) return;
    $('sidebar')?.classList.add('open');
    $('sidebarBackdrop')?.classList.add('show');
    $('openIndex')?.setAttribute('aria-expanded', 'true');
    syncSidebarSemantics();
    requestAnimationFrame(() => {
      const search = $('chapterSearch');
      if (search && !search.closest('[hidden]') && getComputedStyle(search).display !== 'none') search.focus();
      else document.querySelector('[data-academic-page]')?.focus();
    });
  }

  function replayFromSidebar() {
    closeSidebar();
    $('openIndex')?.focus({ preventScroll: true });
    openOpening('replay');
  }

  function captureReplayOrigin() {
    const anchor = Array.from(document.querySelectorAll('#mainContent h1, #mainContent h2, #mainContent h3'))
      .filter(element => element.getBoundingClientRect().top <= window.innerHeight * .55)
      .pop();
    return {
      route: { ...route },
      scrollY: window.scrollY,
      anchorId: anchor?.id || null,
      // Keep the exact node while the opening is active. Some valid index headings
      // have no DOM id; resolving a different fallback heading with this node's
      // offset would shift the learner's reading position on return.
      anchorElement: anchor || null,
      anchorOffset: anchor ? anchor.getBoundingClientRect().top : 0,
      activeElementId: document.activeElement?.id || null
    };
  }

  function showMotionFallback(delay) {
    const frame = $('openingFrame');
    frame.src = 'about:blank';
    frame.hidden = true;
    $('motionFallback').hidden = false;
    $('motionFallbackDestination').textContent = openingMode === 'first'
      ? 'Membuka ruang akademik'
      : 'Mengembalikan posisi sebelumnya';
    window.clearTimeout(motionFallbackTimer);
    motionFallbackTimer = window.setTimeout(finishOpening, delay);
  }

  function openOpening(mode) {
    if (openingMode) return;
    openingMode = mode;
    if (mode === 'replay') replayOrigin = captureReplayOrigin();
    const layer = $('openingLayer');
    const frame = $('openingFrame');
    const exit = $('openingExit');
    const cue = $('motionFallback');
    exit.textContent = mode === 'replay' ? 'Akhiri pemutaran' : 'Lewati pembuka';
    if (!motionEnabled()) {
      showMotionFallback(900);
    } else {
      cue.hidden = true;
      frame.hidden = false;
      const theme = document.body.dataset.theme === 'ember' ? '&theme=ember' : '';
      frame.src = `assets/opening-v21-motion.html?run=${Date.now()}${theme}`;
    }
    layer.showModal();
    exit.focus({ preventScroll: true });
  }

  function startFirstOpening() {
    const key = 'academicHub.openingSeen.v1';
    try {
      if (sessionStorage.getItem(key)) return false;
      sessionStorage.setItem(key, '1');
    } catch (_) {
      // Playback still works when session storage is unavailable.
    }
    openOpening('first');
    return true;
  }

  function restoreReplayOrigin() {
    const origin = replayOrigin;
    replayOrigin = null;
    if (!origin) {
      showIndex(meta.lastActive.chapterId, false);
      return;
    }
    const valid = origin.route.type === 'academic'
      ? Boolean(window.JWL_ACADEMIC_HUB?.isRouteValid(origin.route))
      : origin.route.type === 'index'
        ? Boolean(chapterById(origin.route.selectedChapterId))
        : isAvailable(origin.route.chapterId, origin.route.stepIndex);
    if (!valid) {
      showIndex(meta.lastActive.chapterId, false);
      announce('Tampilan sebelumnya tidak tersedia. Indeks kurikulum dibuka.');
      return;
    }
    const sameRoute = route.type === origin.route.type
      && (route.type === 'academic'
        ? route.page === origin.route.page && route.courseId === origin.route.courseId
        : route.type === 'index'
          ? route.selectedChapterId === origin.route.selectedChapterId
          : route.chapterId === origin.route.chapterId && route.stepIndex === origin.route.stepIndex);
    if (!sameRoute) {
      route = { ...origin.route };
      render();
    }
    requestAnimationFrame(() => {
      let target = origin.anchorElement?.isConnected
        ? origin.anchorElement
        : (origin.anchorId ? document.getElementById(origin.anchorId) : null);
      let usedFallback = false;
      if (!target) {
        const headings = Array.from(document.querySelectorAll('#mainContent h1, #mainContent h2, #mainContent h3'));
        target = headings.reduce((nearest, element) => {
          if (!nearest) return element;
          const distance = Math.abs(element.getBoundingClientRect().top + window.scrollY - origin.scrollY);
          const currentDistance = Math.abs(nearest.getBoundingClientRect().top + window.scrollY - origin.scrollY);
          return distance < currentDistance ? element : nearest;
        }, null);
        usedFallback = Boolean(target);
        if (usedFallback) announce('Posisi baca dipulihkan ke judul terdekat.');
      }
      if (target) {
        // Reuse the saved offset only for the same captured anchor. A fallback
        // heading is a different node and must not inherit the old node's offset.
        const desiredOffset = usedFallback ? 0 : origin.anchorOffset;
        const top = target.getBoundingClientRect().top + window.scrollY - desiredOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
      } else {
        window.scrollTo({ top: origin.scrollY, behavior: 'auto' });
      }
      const focusTarget = origin.activeElementId ? document.getElementById(origin.activeElementId) : null;
      if (focusTarget) focusTarget.focus({ preventScroll: true });
      else if (origin.anchorId && target) target.focus({ preventScroll: true });
    });
  }

  function revealPortal() {
    if (!motionEnabled() || document.documentElement.classList.contains('a11y-calm')) return;
    $('appShell')?.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 1600, easing: 'ease-in-out' });
  }

  function finishOpening() {
    if (!openingMode) return;
    const mode = openingMode;
    openingMode = null;
    revealPortal();
    window.clearTimeout(motionFallbackTimer);
    motionFallbackTimer = 0;
    $('openingLayer').close();
    $('openingFrame').src = 'about:blank';
    $('openingFrame').hidden = false;
    $('motionFallback').hidden = true;
    if (mode === 'replay') {
      restoreReplayOrigin();
    } else {
      render();
      focusDestination();
      announce('Pembuka selesai. Selamat datang di Academic Hub.');
    }
  }

  function onMotionPreferenceChange(event) {
    if (!openingMode || event.detail?.enabled !== false) return;
    // Follow Device can turn motion off while the cinematic is playing. Stop its
    // document immediately and complete the static handoff without a second policy owner.
    showMotionFallback(500);
  }

  function initialize() {
    $('chapterSearch')?.addEventListener('input', event => {
      sidebarSearch = event.target.value.trim().toLowerCase();
      renderSidebar();
    });
    $('openIndex')?.addEventListener('click', openSidebar);
    $('sidebarVisibilityToggle')?.addEventListener('click', () => {
      const user = window.JWL_ROLE_PORTAL?.getUser?.();
      if (route.type === 'academic' && !drawerLayout.matches && user) {
        window.AH_NAV_PREFERENCES?.toggleSidebarVisibility?.(user.id, user.role);
      }
    });
    $('lessonIndexButton')?.addEventListener('click', () => showIndex(route.chapterId));
    $('closeIndex')?.addEventListener('click', () => closeSidebar(true));
    $('sidebarBackdrop')?.addEventListener('click', () => closeSidebar(true));
    $('showIndex')?.addEventListener('click', () => showIndex(meta.lastActive.chapterId, true));
    $('backButton')?.addEventListener('click', goBack);
    $('replayButton')?.addEventListener('click', () => openOpening('replay'));
    $('sidebarContinueLearning')?.addEventListener('click', continueLearning);
    $('learningSyncRetry')?.addEventListener('click', () => progressSync?.retry());
    $('learningSyncConflicts')?.addEventListener('click', event => {
      const button = event.target.closest('[data-sync-choice]');
      if (button) progressSync?.resolveConflict(button.dataset.syncId, button.dataset.syncChoice === 'device');
    });
    $('sidebarReplayButton')?.addEventListener('click', replayFromSidebar);
    $('openingExit')?.addEventListener('click', finishOpening);
    $('openingLayer')?.addEventListener('cancel', event => {
      event.preventDefault();
      finishOpening();
    });
    $('brandHome')?.addEventListener('click', event => { event.preventDefault(); if (route.type !== 'academic') returnToAcademicHub(); else navigateAcademic('dashboard', { push: true }); });
    $('workspaceBackButton')?.addEventListener('click', returnToAcademicHub);
    // Sidebar navigation is delegated by the role portal because its links are rebuilt on every route render.
    window.addEventListener('message', event => {
      if (event.source !== $('openingFrame')?.contentWindow) return;
      if (event.data?.type === 'JWL_OPENING_COMPLETE') finishOpening();
    });
    document.addEventListener('academic-hub:motionchange', onMotionPreferenceChange);
    document.addEventListener('keydown', event => {
      if (openingMode) return;
      if ($('workspaceSearch')?.open || $('httpSimulationDialog')?.open) return;
      if (event.key === 'Escape' && $('sidebar')?.classList.contains('open')) {
        closeSidebar(true);
        return;
      }
      if (event.key === 'Tab' && $('sidebar')?.classList.contains('open') && drawerLayout.matches) {
        const focusable = Array.from($('sidebar').querySelectorAll('button:not(:disabled), input:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])'));
        if (focusable.length) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          const activeIndex = focusable.indexOf(document.activeElement);
          if (event.shiftKey && activeIndex <= 0) { event.preventDefault(); last.focus(); }
          else if (!event.shiftKey && (activeIndex === focusable.length - 1 || activeIndex === -1)) { event.preventDefault(); first.focus(); }
        }
      }
      if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        event.preventDefault();
        if (route.type === 'lesson') {
          showIndex(route.chapterId);
          requestAnimationFrame(() => $('indexSearch')?.focus());
        } else if (route.type === 'index') $('indexSearch')?.focus();
        else if (drawerLayout.matches) openSidebar();
        else $('chapterSearch')?.focus();
      }
    });

    syncSidebarSemantics();
    window.addEventListener('resize', () => syncSidebarSemantics({ restoreFocusWhenHidden: true }));
    window.addEventListener('hashchange', openLessonReference);
    route = { type: 'academic', page: 'dashboard' };
    if (!openLessonReference() && !startFirstOpening()) render();
  }

  // Small public bridge used only by the Academic Hub extension. The lesson engine
  // remains private and continues to own its existing navigation and progress rules.
  window.JWL_APP_API = {
    navigateAcademic,
    getRoute: () => ({ ...route }),
    getTutorContext,
    // Tanpa argumen: semua langkah selesai. Dengan 'JWP': hanya langkah pada 21 bab Java Web.
    getProgress: scope => ({
      completed: scope === 'JWP'
        ? meta.completed.filter(key => jwpChapterIds.has(Number(String(key).split(':')[0])))
        : [...meta.completed]
    }),
    // Progres modul satu mata kuliah. null bila akun tidak punya akses atau mata kuliah belum punya modul.
    getModuleProgress: courseId => {
      const list = chapters.filter(chapter => (chapter.courseId || 'JWP') === courseId);
      if (!list.length || !hasCourseAccess(courseId)) return null;
      const keys = list.flatMap(chapter => (chapter.steps || []).map((step, index) => activityKey(chapter.id, index)));
      const completed = new Set(meta.completed.map(String));
      const done = keys.filter(key => completed.has(key)).length;
      return { chapters: list.length, done, total: keys.length, pct: keys.length ? Math.round(done / keys.length * 100) : 0 };
    },
    // Pintu masuk pembaca belajar per mata kuliah: 'continue' = langkah pertama yang belum selesai, 'index' = daftar bab.
    openCourseModules: (courseId, mode) => {
      const list = chapters.filter(chapter => (chapter.courseId || 'JWP') === courseId);
      if (!list.length || !hasCourseAccess(courseId)) return false;
      if (mode === 'index') { showIndex(list[0].id, true); return true; }
      const steps = list.flatMap(chapter => (chapter.steps || []).map((step, stepIndex) => ({ chapterId: chapter.id, stepIndex })))
        .filter(item => isAvailable(item.chapterId, item.stepIndex));
      const next = steps.find(item => !meta.completed.includes(activityKey(item.chapterId, item.stepIndex))) || steps[0];
      if (!next) return false;
      setRoute({ type: 'lesson', chapterId: next.chapterId, stepIndex: next.stepIndex }, { push: true });
      return true;
    },
    continueLearning: () => continueLearning('JWP'),
    showIndex: () => showCourseIndex('JWP'),
    returnToAcademicHub,
    refreshNavigation: () => { renderSidebar(); syncWorkspaceChrome(route.type === 'academic'); }
  };

  initialize();
})();

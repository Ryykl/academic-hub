(async () => {
  'use strict';
  const BOOT = await window.AH_BACKEND_READY;
  const HUB = window.JWL_ACADEMIC_HUB;
  const DATA = window.ACADEMIC_DATA;
  if (!HUB || !DATA || !Array.isArray(DATA.courses)) return;

  const BASE = { render: HUB.render, bind: HUB.bind, contextLabel: HUB.contextLabel, isRouteValid: HUB.isRouteValid };
  const $ = (root, selector) => root.querySelector(selector);
  const safe = window.AH_ESCAPE_HTML;
  const ico = glyph => (window.AH_ICON ? window.AH_ICON(glyph) : safe(glyph));
  const id = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`;
  const clone = value => JSON.parse(JSON.stringify(value));
  const nowISO = () => new Date().toISOString();
  const fmtDate = value => value ? new Date(`${value}T00:00:00`).toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'}) : 'Belum ditentukan';
  const roleLabel = role => ({learner:'Learner',lecturer:'Lecturer',admin:'Administrator'}[role] || 'Guest');
  const roleDescription = role => ({learner:'Personal Learning Space',lecturer:'Teaching & Course Management',admin:'Academic Administration'}[role] || 'Pilih ruang akses Anda');
  const courseById = courseId => DATA.courses.find(c => c.id === courseId) || DATA.courses[0];
  const agendaApi = window.AH_RPS_AGENDA;
  const expectedAgendaCount = course => agendaApi ? agendaApi.expectedCount(course) : (Array.isArray(course?.meetings) ? course.meetings.length : 0);
  const agendaSlots = course => agendaApi ? agendaApi.slots(course) : (course.meetings || []).map(row => ({ meetingNo:Number(row[1]), week:row[0], entries:[row], mapped:true, duplicate:false }));
  const emptyState = () => ({
    users: [], enrollments: [], teachingAssignments: [], materials: [], assignments: [], assessments: [], submissions: [], grades: [], attendance: [], announcements: [], calendarEvents: [], notes: [], bookmarks: [], history: [], audit: [], courseOverrides: {}, extraCourses: [], selectedGradeItemId: '',
    semester: { name: `Semester ${DATA.semester} · ${DATA.program}`, academicYear: '2026/2027', term: 'Ganjil', status: 'Aktif', startDate: '', endDate: '' },
    lastVisit: ''
  });
  const demoUsers = [
    { id:'demo-learner', name:'Ibnu Fajril Huda', email:'learner@academichub.local', role:'learner', status:'active', studentId:'SI-2026-001', program:DATA.program },
    { id:'demo-lecturer', name:'Angga Pramadjaya, S.Kom., M.M., M.Kom.', email:'lecturer@academichub.local', role:'lecturer', status:'active', employeeId:'DSN-DEMO' },
    { id:'demo-admin', name:'Administrator', email:'admin@academichub.local', role:'admin', status:'active', employeeId:'ADM-001' }
  ];
  let activeUserId = BOOT?.authenticated ? BOOT.user?.id : null;
  let state = { ...emptyState(), ...(BOOT?.state || {}) };
  state.users = BOOT?.authenticated ? (state.users || []) : clone(demoUsers);
  for (const key of ['enrollments','teachingAssignments','materials','assignments','assessments','submissions','grades','attendance','announcements','calendarEvents','notes','bookmarks','history','audit','extraCourses']) {
    if (!Array.isArray(state[key])) state[key] = [];
  }
  if (!state.courseOverrides || typeof state.courseOverrides !== 'object') state.courseOverrides = {};
  if (!state.semester || typeof state.semester !== 'object') state.semester = emptyState().semester;
  let saveQueue = Promise.resolve();
  let latestSave = null;
  let saveError = null;
  const saveStatus = document.getElementById('rpSaveStatus');
  const saveMessage = document.getElementById('rpSaveMessage');
  const saveRetry = document.getElementById('rpSaveRetry');
  const needsReload = error => [400, 401, 403, 409].includes(error?.status);

  function renderSaveStatus() {
    if (!saveStatus || !saveMessage || !saveRetry) return;
    saveStatus.hidden = saveError === null;
    if (!saveError) return;
    saveMessage.textContent = latestSave.pending ? 'Sedang menyimpan perubahan…'
      : needsReload(saveError) ? 'Perubahan belum tersimpan. Muat ulang halaman untuk memeriksa sesi dan data terakhir.'
      : 'Perubahan belum tersimpan. Periksa koneksi server lalu coba simpan lagi.';
    saveRetry.disabled = latestSave.pending;
    saveRetry.textContent = needsReload(saveError) ? 'Muat ulang halaman' : 'Coba simpan lagi';
  }

  function queueSave(payload) {
    const operation = { payload, pending:true };
    latestSave = operation;
    renderSaveStatus();
    saveQueue = saveQueue.then(async () => {
      try {
        if (needsReload(saveError)) return;
        await window.AH_API.saveState(payload);
        if (operation === latestSave) saveError = null;
      } catch (error) {
        console.error('Academic Hub data sync failed:', error);
        if (operation === latestSave || needsReload(error)) saveError = error;
      } finally {
        operation.pending = false;
        if (operation === latestSave) renderSaveStatus();
      }
    });
  }

  saveRetry?.addEventListener('click', () => {
    if (!saveError || latestSave.pending) return;
    if (needsReload(saveError)) {
      location.reload();
      return;
    }
    queueSave(latestSave.payload);
  });

  const save = () => {
    if (!activeUserId || needsReload(saveError)) return true;
    const payload = clone(state);
    delete payload.users;
    delete payload.audit;
    delete payload.selectedGradeItemId;
    queueSave(payload);
    return true;
  };
  const currentUser = () => activeUserId ? state.users.find(u => u.id === activeUserId && u.status === 'active') || null : null;
  const userById = userId => state.users.find(u => u.id === userId);
  const courses = () => DATA.courses;
  const lmsView = () => window.AH_LMS_VIEW || window.JWL_LMS;
  const activeCourseIds = () => new Set(lmsView()?.getData?.()?.courses?.map(course => course.id) || []);
  const enrolled = (userId, courseId) => state.enrollments.some(e => e.userId === userId && e.courseId === courseId && e.status === 'active')
    || (userId === currentUser()?.id && currentUser()?.role === 'learner' && activeCourseIds().has(courseId));
  const learners = () => state.users.filter(u => u.role === 'learner' && u.status === 'active');
  const assignedCourses = user => {
    if (user?.role !== 'lecturer') return courses();
    const ids = activeCourseIds();
    state.teachingAssignments.filter(item => item.lecturerId === user.id).forEach(item => ids.add(item.courseId));
    return courses().filter(course => ids.has(course.id));
  };
  const visibleToLearner = user => courses().filter(c => enrolled(user.id,c.id));
  const log = (action, entity, detail='') => {
    if (!activeUserId) return;
    window.AH_API.request('/api/audit', { method:'POST', body:{ action, entity, detail } }).catch(error => console.error('Audit write failed:', error));
  };
  // Apply administrator-managed course changes to the same course array used by the original RPS renderer.
  const BASE_COURSES = clone(DATA.courses);
  function applyCourseState() {
    DATA.courses.splice(0, DATA.courses.length, ...clone(BASE_COURSES));
    DATA.courses.forEach(course => Object.assign(course, state.courseOverrides[course.id] || {}));
    state.extraCourses.forEach(course => { if (!DATA.courses.some(existing => existing.id === course.id)) DATA.courses.push(clone(course)); });
  }
  applyCourseState();

  const navigate = (page, options={}) => window.JWL_APP_API?.navigateAcademic(page,{...options,push:options.push !== false,focus:options.focus !== false});

  function getNavigationEntries() {
    const user = currentUser();
    if (!user) return [];
    const localNames = {
      dashboard: { learner:'Dasbor belajar', lecturer:'Dasbor pengajaran', admin:'Dasbor administrasi' }[user.role],
      'my-learning':'Mata kuliah saya', 'lms-classroom':'Kelas virtual', 'lms-library':'Pustaka materi',
      'lms-quizzes':user.role === 'lecturer' ? 'Kelola kuis' : 'Kuis daring',
      'lms-discussions':'Forum diskusi', 'lms-notifications':'Notifikasi',
      'lms-assignments':user.role === 'lecturer' ? 'Tugas dan antrean penilaian' : 'Tugas dan pengumpulan',
      'lms-teaching':'Ruang pengajaran', 'lms-materials':'Repositori materi', 'lms-question-bank':'Bank soal',
      'lecturer-courses':'Mata kuliah yang diampu', 'lecturer-students':'Daftar mahasiswa', 'lecturer-meetings':'Rencana pengajaran',
      'lecturer-attendance':'Kelola kehadiran', 'lecturer-announcements':'Pengumuman', 'lecturer-analytics':'Analitik mahasiswa',
      'admin-users':'Pengelolaan pengguna', 'admin-roles':'Peran dan hak akses', 'admin-courses':'Pengelolaan mata kuliah',
      'admin-semesters':'Pengelolaan semester', 'admin-enrollments':'Pendaftaran mahasiswa', 'admin-teaching-assignments':'Penugasan dosen',
      'admin-audit':'Riwayat audit', 'admin-settings':'Pengaturan dan cadangan data',
      'account-security':'Keamanan akun', achievements:'Pencapaian belajar', library:'Pustaka pribadi', history:'Riwayat belajar'
    };
    const pages = (navGroups[user.role] || []).flatMap(group => group.items
      .filter(([page]) => pageAllowed(user.role, page))
      .map(([page, , label]) => ({ page, title:localNames[page] || label, detail:'Halaman', keywords:label })));
    for (const page of window.JWL_ACADEMIC_MANAGEMENT?.getRoutes?.()?.[user.role] || []) {
      const title = HUB.contextLabel({ page });
      pages.push({ page, title, detail:'Akademik' });
    }
    const prefs = readNavigationPreferences(user, user.role);
    const pinned = new Set(prefs.pinned);
    pages.sort((left, right) => Number(pinned.has(right.page)) - Number(pinned.has(left.page)));
    const coursePage = user.role === 'learner' ? 'course' : 'lecturer-course';
    const list = user.role === 'learner' ? visibleToLearner(user) : user.role === 'lecturer' ? assignedCourses(user) : [];
    return pages.concat(list.map(course => ({
      page:coursePage, courseId:course.id, title:course.name,
      detail:[course.code, 'Mata kuliah'].filter(Boolean).join(' · '), keywords:course.lecturer
    })));
  }
  const getSubmission = (userId, kind, itemId) => state.submissions.find(s => s.userId===userId && s.kind===kind && s.itemId===itemId);
  const getGrade = (userId, itemId) => state.grades.find(g => g.userId===userId && g.itemId===itemId);
  const getCourseMaterials = courseId => state.materials.filter(m=>m.courseId===courseId && m.status==='published');
  const getCourseAssignments = courseId => state.assignments.filter(a=>a.courseId===courseId);
  const getCourseAssessments = courseId => state.assessments.filter(a=>a.courseId===courseId);
  const percent = (a,b) => b ? Math.round(a/b*100) : 0;
  const pill = (text,kind='neutral') => `<span class="rp-pill rp-pill-${kind}">${safe(text)}</span>`;
  const button = (label, action, kind='secondary', attrs='') => `<button type="button" class="rp-button rp-button-${kind}" data-rp-action="${action}" ${attrs}>${label}</button>`;
  const pageHead = (eyebrow,title,desc,action='') => `<header class="rp-page-head"><div><p class="academic-kicker">${safe(eyebrow)}</p><h1>${safe(title)}</h1><p class="academic-lead">${safe(desc)}</p></div>${action ? `<div class="rp-page-actions">${action}</div>`:''}</header>`;
  const stat = (label,value,note) => `<section class="academic-stat"><span>${safe(label)}</span><strong>${safe(value)}</strong><small>${safe(note)}</small></section>`;
  const empty = (title,desc) => `<div class="rp-empty"><strong>${safe(title)}</strong><p>${safe(desc)}</p></div>`;
  const courseOptions = (selected='', includeAll=false) => `${includeAll?'<option value="all">Semua mata kuliah</option>':''}${courses().map(c=>`<option value="${safe(c.id)}" ${c.id===selected?'selected':''}>${safe(c.name)}</option>`).join('')}`;
  const learnerOptions = (selected='') => learners().map(u=>`<option value="${safe(u.id)}" ${u.id===selected?'selected':''}>${safe(u.name)} · ${safe(u.studentId||u.email)}</option>`).join('');
  // One visible navigation map owns both Academic Hub and LMS entry points.
  // Legacy routes remain available for backward compatibility but are not duplicated in primary groups.
  const navGroups = {
    learner: [
      { id:'overview', label:'OVERVIEW', short:'O', icon:'⌂', items:[['dashboard','⌂','Ringkasan Semester']] },
      { id:'learning', label:'LEARNING', short:'L', icon:'▣', items:[['my-learning','▣','My Learning'],['courses','▦','Katalog Mata Kuliah'],['lms-classroom','▣','Virtual Classroom'],['course-lessons','▤','Materi per Pertemuan'],['lms-library','▤','Resource Library'],['curriculum','⌘','Pemetaan Kurikulum']] },
      { id:'planning', label:'PLANNING & SCHEDULE', short:'P', icon:'▤', items:[['planner','▤','Rencana Pertemuan'],['calendar','▦','Kalender Akademik'],['assessments','◈','Jadwal Penilaian']] },
      { id:'activities', label:'ACTIVITIES', short:'A', icon:'☷', items:[['lms-assignments','☷','Tugas & Submission'],['lms-quizzes','◈','Online Quiz'],['lms-discussions','✉','Discussion Forum']] },
      { id:'progress', label:'ACADEMIC PROGRESS', short:'P', icon:'◩', items:[['grades','◩','Rekap Nilai'],['attendance','◷','Kehadiran'],['analytics','⌁','Analitik Belajar'],['achievements','✧','Achievement Center']] },
      { id:'personal', label:'PERSONAL', short:'P', icon:'⚿', items:[['library','▤','Personal Library'],['history','◷','Learning History'],['lms-notifications','♧','Notifications'],['account-security','⚿','Account Security']] }
    ],
    lecturer: [
      { id:'overview', label:'OVERVIEW', short:'O', icon:'⌂', items:[['dashboard','⌂','Teaching Dashboard']] },
      { id:'teaching', label:'TEACHING MANAGEMENT', short:'T', icon:'▦', items:[['lecturer-courses','▦','My Teaching Courses'],['lecturer-students','♙','Student Management'],['lms-teaching','▣','Teaching Workspace']] },
      { id:'development', label:'COURSE DEVELOPMENT', short:'C', icon:'⌘', items:[['lecturer-curriculum','⌘','Curriculum & CPMK'],['lecturer-meetings','▤','Meeting Planner'],['course-lessons','▤','Materi per Pertemuan'],['teaching-calendar','▦','Kalender Pengajaran'],['lms-materials','▧','File Repository']] },
      { id:'class', label:'CLASS MANAGEMENT', short:'C', icon:'☷', items:[['lms-assignments','☷','Assignment & Review'],['lms-question-bank','◇','Question Bank'],['lms-quizzes','◈','Quiz Builder'],['lms-discussions','✉','Discussion Forum'],['lecturer-attendance','◷','Attendance Management'],['lecturer-announcements','✉','Announcements']] },
      { id:'evaluation', label:'EVALUATION & INSIGHTS', short:'E', icon:'◩', items:[['lecturer-assessments','◈','Assessment Schedule'],['lecturer-grades','◩','Official Grade Management'],['lecturer-analytics','⌁','Student Analytics']] },
      { id:'personal', label:'PERSONAL', short:'P', icon:'⚿', items:[['lms-notifications','♧','Notifications'],['account-security','⚿','Account Security']] }
    ],
    admin: [
      { id:'overview', label:'OVERVIEW', short:'O', icon:'⌂', items:[['dashboard','⌂','Administration Dashboard']] },
      { id:'access', label:'USERS & ACCESS', short:'U', icon:'♙', items:[['admin-users','♙','User Management'],['admin-roles','⌘','Roles & Permissions']] },
      { id:'academic', label:'ACADEMIC MANAGEMENT', short:'A', icon:'▦', items:[['admin-courses','▦','Course Management'],['course-lessons','▤','Materi per Pertemuan'],['admin-semesters','▤','Semester Management'],['admin-enrollments','☷','Enrollment Management'],['admin-teaching-assignments','♙','Lecturer Assignments']] },
      { id:'governance', label:'SYSTEM GOVERNANCE', short:'S', icon:'⚙', items:[['admin-audit','◷','Audit Trail'],['admin-settings','⚙','System Settings & Backup']] },
      { id:'lms', label:'LMS OVERSIGHT', short:'L', icon:'▧', items:[['lms-overview','▦','LMS Overview'],['lms-files','▧','File Repository'],['lms-notifications','♧','Notifications']] },
      { id:'personal', label:'PERSONAL', short:'P', icon:'⚿', items:[['account-security','⚿','Account Security']] }
    ]
  };
  const legacyNavItems = {
    learner: [['materials','▧','Legacy Materials'],['assignments','☷','Legacy Assignment Center']],
    lecturer: [['lecturer-materials','▧','Legacy Learning Materials'],['lecturer-assignments','☷','Legacy Assignment Manager']],
    admin: []
  };
  const NAV_PREFS = window.AH_NAV_PREFERENCES;
  let activeApi = null;
  let lastVisitKey = '';
  let lastRenderedRoute = { page:'dashboard' };

  function readNavigationPreferences(user, role, workspace='academic') {
    return NAV_PREFS?.read(user?.id || 'guest', role || 'guest', workspace) || { pinned:[], recent:[], expandedGroups:{}, sidebarMode:'expanded', recentChapters:[], expandedChapterGroups:{} };
  }
  function writeNavigationPreferences(user, role, workspace, prefs) {
    return NAV_PREFS?.write(user?.id || 'guest', role || 'guest', workspace, prefs) || false;
  }
  let compactNavFlyout = null;
  let compactNavTrigger = null;
  let compactNavGroupId = '';

  function ensureCompactNavFlyout() {
    if (compactNavFlyout) return compactNavFlyout;
    const panel = document.createElement('section');
    panel.id = 'compactNavFlyout';
    panel.className = 'compact-nav-flyout';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-hidden', 'true');
    panel.setAttribute('aria-label', 'Navigasi kelompok');
    panel.inert = true;
    panel.innerHTML = `
      <div class="compact-nav-flyout-shell">
        <header class="compact-nav-flyout-header">
          <span class="compact-nav-flyout-icon" aria-hidden="true"></span>
          <strong class="compact-nav-flyout-title"></strong>
          <button type="button" class="compact-nav-flyout-close" data-compact-flyout-close aria-label="Tutup navigasi kelompok">×</button>
        </header>
        <div class="compact-nav-flyout-content" id="compactNavFlyoutContent"></div>
      </div>`;
    document.body.appendChild(panel);
    panel.addEventListener('click', event => {
      const closeButton = event.target.closest('[data-compact-flyout-close]');
      if (closeButton) { closeCompactNavFlyout({ restoreFocus:true }); return; }
      const user = currentUser();
      if (!user) return;
      const pinButton = event.target.closest('[data-nav-pin]');
      if (pinButton) {
        const page = pinButton.dataset.navPin;
        const prefs = readNavigationPreferences(user, user.role, 'academic');
        if (prefs.pinned.includes(page)) prefs.pinned = prefs.pinned.filter(item => item !== page);
        else {
          if (prefs.pinned.length >= 5) { setNavStatus('Pinned Navigation maksimal lima halaman. Lepas salah satu sematan terlebih dahulu.'); return; }
          prefs.pinned.push(page);
        }
        writeNavigationPreferences(user, user.role, 'academic', prefs);
        closeCompactNavFlyout();
        refreshAcademicNavigation();
        return;
      }
      const pageButton = event.target.closest('[data-academic-page]');
      if (pageButton) {
        const page = pageButton.dataset.academicPage;
        const courseId = pageButton.dataset.courseId || undefined;
        closeCompactNavFlyout();
        navigate(page, { courseId });
      }
    });
    compactNavFlyout = panel;
    if (typeof document.addEventListener === 'function') {
      document.addEventListener('pointerdown', event => {
        if (!compactNavFlyout?.classList.contains('is-open')) return;
        const sidebar = document.getElementById('sidebar');
        if (compactNavFlyout.contains(event.target) || sidebar?.contains(event.target)) return;
        closeCompactNavFlyout();
      }, { passive:true });
      document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || !compactNavFlyout?.classList.contains('is-open')) return;
        event.preventDefault();
        closeCompactNavFlyout({ restoreFocus:true });
      });
    }
    if (typeof window.addEventListener === 'function') window.addEventListener('resize', () => closeCompactNavFlyout(), { passive:true });
    return compactNavFlyout;
  }

  function closeCompactNavFlyout(options = {}) {
    if (!compactNavFlyout) return;
    const trigger = compactNavTrigger;
    if (trigger?.isConnected) {
      trigger.setAttribute('aria-expanded', 'false');
      trigger.classList.remove('is-flyout-open');
    }
    compactNavFlyout.classList.remove('is-open');
    compactNavFlyout.setAttribute('aria-hidden', 'true');
    compactNavFlyout.inert = true;
    compactNavGroupId = '';
    compactNavTrigger = null;
    if (options.restoreFocus && trigger?.isConnected) trigger.focus();
  }

  function openCompactNavFlyout(trigger, group, sourceItems, event) {
    const panel = ensureCompactNavFlyout();
    const groupId = group?.dataset.navGroup || trigger?.dataset.navToggleGroup || '';
    if (!groupId || !sourceItems) return;
    if (compactNavGroupId === groupId && panel.classList.contains('is-open')) {
      closeCompactNavFlyout();
      return;
    }
    closeCompactNavFlyout();
    const user = currentUser();
    const groupConfig = (navGroups[user?.role] || []).find(item => item.id === groupId);
    const title = groupConfig?.label || trigger.getAttribute('aria-label') || 'Navigasi';
    const glyph = groupConfig?.icon || '•';
    panel.querySelector('.compact-nav-flyout-icon').innerHTML = ico(glyph);
    panel.querySelector('.compact-nav-flyout-title').textContent = title;
    panel.setAttribute('aria-label', `${title} — navigasi`);
    const sourceInner = sourceItems.querySelector('.academic-nav-group-inner');
    panel.querySelector('.compact-nav-flyout-content').innerHTML = sourceInner ? sourceInner.innerHTML : sourceItems.innerHTML;
    panel.dataset.groupId = groupId;
    panel.inert = false;
    panel.setAttribute('aria-hidden', 'false');
    panel.classList.add('is-open');
    compactNavGroupId = groupId;
    compactNavTrigger = trigger;
    trigger.setAttribute('aria-expanded', 'true');
    trigger.setAttribute('aria-controls', 'compactNavFlyoutContent');
    trigger.classList.add('is-flyout-open');
    const sidebar = document.getElementById('sidebar');
    sidebar?.querySelectorAll('[data-nav-toggle-group]').forEach(button => {
      if (button !== trigger) {
        button.setAttribute('aria-expanded', 'false');
        button.classList.remove('is-flyout-open');
      }
    });
    const triggerRect = trigger.getBoundingClientRect();
    const panelRect = panel.getBoundingClientRect();
    const panelWidth = panelRect.width || 264;
    const panelHeight = panelRect.height || 260;
    const sidebarRect = sidebar?.getBoundingClientRect();
    const rightCandidate = (sidebarRect?.right || triggerRect.right) + 10;
    const left = rightCandidate + panelWidth <= window.innerWidth - 12
      ? rightCandidate
      : Math.max(12, triggerRect.left - panelWidth - 10);
    const top = Math.max(12, Math.min(triggerRect.top - 8, window.innerHeight - panelHeight - 12));
    panel.style.left = `${Math.round(left)}px`;
    panel.style.top = `${Math.round(top)}px`;
    if (event?.detail === 0) {
      requestAnimationFrame(() => panel.querySelector('[data-academic-page]')?.focus());
    }
  }

  function setAcademicGroupExpanded(trigger, items, expanded) {
    if (!trigger || !items) return;
    trigger.setAttribute('aria-expanded', String(expanded));
    items.dataset.expanded = String(expanded);
    items.setAttribute('aria-hidden', String(!expanded));
    if (expanded) items.removeAttribute('inert');
    else items.setAttribute('inert', '');
  }

  function activePageForRoute(role, route) {
    if (route?.page === 'course') return role === 'learner' ? 'my-learning' : 'courses';
    if (route?.page === 'lecturer-course') return 'lecturer-courses';
    return route?.page || 'dashboard';
  }
  function groupForPage(role, page) {
    const normalized = page === 'course' ? (role === 'learner' ? 'my-learning' : 'courses') : page === 'lecturer-course' ? 'lecturer-courses' : page;
    return (navGroups[role] || []).find(group => group.items.some(item => item[0] === normalized)) || null;
  }
  function navItemMap(role) {
    const visible = (navGroups[role] || []).flatMap(group => group.items.map(item => ({ page:item[0], icon:item[1], label:item[2], groupId:group.id })));
    const legacy = (legacyNavItems[role] || []).map(([page,icon,label]) => ({ page, icon, label, groupId:'legacy' }));
    return [...visible, ...legacy];
  }
  function isActiveNavPage(page, activePage) { return page === activePage; }
  function renderNavItem(item, activePage, pinned=false) {
    const active = isActiveNavPage(item.page, activePage);
    const label = safe(item.label);
    if (pinned) {
      return `<div class="nav-pinned-row" draggable="true" data-nav-pinned-row="${safe(item.page)}">
        <button class="academic-nav-link nav-pinned-link${active?' active':''}" type="button" data-academic-page="${safe(item.page)}" data-nav-tooltip="${label}" aria-label="${label}" aria-current="${active?'page':'false'}"><span class="nav-link-icon" aria-hidden="true">${ico(item.icon)}</span><span class="nav-link-label">${label}</span></button>
        <span class="nav-pinned-actions">
          <span class="nav-drag-handle" aria-hidden="true" data-nav-tooltip="Seret untuk mengurutkan">⠿</span>
          <button type="button" data-nav-move="up" data-nav-page="${safe(item.page)}" aria-label="Pindahkan ${label} ke atas" data-nav-tooltip="Pindahkan ke atas">↑</button>
          <button type="button" data-nav-move="down" data-nav-page="${safe(item.page)}" aria-label="Pindahkan ${label} ke bawah" data-nav-tooltip="Pindahkan ke bawah">↓</button>
          <button type="button" data-nav-unpin="${safe(item.page)}" aria-label="Lepas sematan ${label}" data-nav-tooltip="Lepas sematan">×</button>
        </span>
      </div>`;
    }
    return `<div class="nav-item-row">
      <button class="academic-nav-link${active?' active':''}" type="button" data-academic-page="${safe(item.page)}" data-nav-tooltip="${label}" aria-label="${label}" aria-current="${active?'page':'false'}"><span class="nav-link-icon" aria-hidden="true">${ico(item.icon)}</span><span class="nav-link-label">${label}</span></button>
      <button class="nav-pin-toggle${item.pinned?' is-pinned':''}" type="button" data-nav-pin="${safe(item.page)}" aria-pressed="${item.pinned?'true':'false'}" aria-label="${item.pinned?'Lepas sematan':'Sematkan'} ${label}" data-nav-tooltip="${item.pinned?'Lepas sematan':'Sematkan'} ${label}">${item.pinned?'◆':'＋'}</button>
    </div>`;
  }
  function recentRouteAllowed(role, user, item) {
    if (!item || !pageAllowed(role, item.page)) return false;
    if (role === 'learner' && item.page === 'course') return Boolean(item.courseId && courses().some(course => course.id === item.courseId) && enrolled(user.id, item.courseId));
    if (role === 'lecturer' && item.page === 'lecturer-course') return Boolean(item.courseId && assignedCourses(user).some(course => course.id === item.courseId));
    return true;
  }
  function renderAcademicNavigation(role, route, user) {
    const groups = navGroups[role] || [];
    const prefs = readNavigationPreferences(user, role, 'academic');
    const allItems = navItemMap(role);
    const validPages = new Set(allItems.map(item => item.page));
    const validPinned = prefs.pinned.filter(page => validPages.has(page)).slice(0,5);
    if (validPinned.length !== prefs.pinned.length) {
      prefs.pinned = validPinned;
      writeNavigationPreferences(user, role, 'academic', prefs);
    }
    const activePage = activePageForRoute(role, route);
    const activeGroup = groupForPage(role, route?.page);
    if (activeGroup && prefs.expandedGroups[activeGroup.id] === false) {
      prefs.expandedGroups[activeGroup.id] = true;
      writeNavigationPreferences(user, role, 'academic', prefs);
    }
    const itemByPage = new Map(allItems.map(item => [item.page, item]));
    const pinnedMarkup = `<section class="nav-personal-section nav-pinned-section">
      <div class="nav-section-heading"><span class="nav-section-title" data-short="★" data-nav-tooltip="Pinned navigation">PINNED</span><small>${validPinned.length}/5</small></div>
      <div class="nav-pinned-list">${validPinned.length ? validPinned.map(page => renderNavItem(itemByPage.get(page), activePage, true)).join('') : '<p class="nav-empty">Sematkan halaman yang sering digunakan.</p>'}</div>
    </section>`;
    const recent = prefs.recent.filter(item => recentRouteAllowed(role, user, item)).slice(0,5);
    if (recent.length !== prefs.recent.length) { prefs.recent = recent; writeNavigationPreferences(user, role, 'academic', prefs); }
    const recentMarkup = `<section class="nav-personal-section nav-recent-section">
      <div class="nav-section-heading"><span class="nav-section-title" data-short="R" data-nav-tooltip="Recently visited">RECENTLY VISITED</span><small>${recent.length}/5</small></div>
      <div class="nav-recent-list">${recent.length ? recent.map(item => `<button class="nav-recent-link${activePage===item.page?' active':''}" type="button" data-academic-page="${safe(item.page)}" ${item.courseId?`data-course-id="${safe(item.courseId)}"`:''} data-nav-tooltip="${safe(item.title)}" aria-label="${safe(item.title)}"><span aria-hidden="true">◷</span><span class="nav-link-label">${safe(item.title)}</span></button>`).join('') : '<p class="nav-empty">Halaman yang baru dibuka akan muncul di sini.</p>'}</div>
    </section>`;
    const compactMode = document.getElementById('appShell')?.classList.contains('nav-compact') || false;
    const groupMarkup = groups.map(group => {
      const expanded = !compactMode && prefs.expandedGroups[group.id] !== false;
      const items = group.items.map(([page,icon,label]) => renderNavItem({page,icon,label,pinned:validPinned.includes(page)}, activePage, false)).join('');
      const panelId = `academic-nav-group-items-${safe(group.id)}`;
      return `<section class="academic-nav-group${activeGroup?.id === group.id ? ' is-active-group' : ''}" data-nav-group="${safe(group.id)}">
        <button class="academic-nav-group-toggle" type="button" data-nav-toggle-group="${safe(group.id)}" aria-expanded="${expanded?'true':'false'}" aria-controls="${panelId}" data-nav-tooltip="${safe(group.label)}" aria-label="${safe(group.label)}">
          <span class="nav-group-icon" aria-hidden="true">${ico(group.icon || '•')}</span>
          <span class="nav-group-label" data-short="${safe(group.short)}">${safe(group.label)}</span>
          <span class="nav-group-chevron" aria-hidden="true">⌄</span>
        </button>
        <div id="${panelId}" class="academic-nav-group-items" data-expanded="${expanded?'true':'false'}" aria-hidden="${expanded?'false':'true'}" ${expanded?'':'inert'}>
          <div class="academic-nav-group-inner">${items}</div>
        </div>
      </section>`;
    }).join('');
    const jwlEntry = role === 'learner' ? `<section class="nav-special-section"><div class="nav-section-heading"><span class="nav-section-title" data-short="T" data-nav-tooltip="Tools">TOOLS</span></div><button class="academic-nav-special" type="button" data-role-action="continue-jwp" data-nav-tooltip="Java Web Lab — Interactive Learning Workspace" aria-label="Java Web Lab — Interactive Learning Workspace"><span class="nav-link-icon" aria-hidden="true">⌘</span><span class="nav-link-copy"><strong>Java Web Lab</strong><small>Interactive Learning Workspace</small></span><span class="nav-special-arrow" aria-hidden="true">↗</span></button></section>` : '';
    return pinnedMarkup + recentMarkup + groupMarkup + jwlEntry;
  }
  function recordNavigationVisit(route, user) {
    if (!user || !route?.page || !pageAllowed(user.role, route.page)) return;
    const prefs = readNavigationPreferences(user, user.role, 'academic');
    const title = (route.page === 'course' || route.page === 'lecturer-course') && route.courseId
      ? (courseById(route.courseId)?.name || pageTitle(route.page))
      : pageTitle(route.page);
    const key = `${route.page}|${route.courseId || ''}`;
    const previous = prefs.recent.filter(item => `${item.page}|${item.courseId || ''}` !== key);
    prefs.recent = [{ page:route.page, title, courseId:route.courseId || '', at:nowISO() }, ...previous].slice(0,5);
    writeNavigationPreferences(user, user.role, 'academic', prefs);
  }
  function setNavStatus(message) {
    const region = document.getElementById('liveStatus');
    if (region) region.textContent = message;
    const small = document.getElementById('navPreferencesStatus');
    if (small) small.textContent = message;
  }
  function refreshAcademicNavigation() {
    const shell = document.getElementById('appShell');
    // Academic Hub and Java Web Lab share one physical sidebar, but they own
    // separate navigation state. Never let an Academic refresh overwrite JWL.
    const activeWorkspace = NAV_PREFS?.resolveActiveWorkspace?.(shell)
      || (shell?.classList.contains('route-jwl') ? 'jwl' : 'academic');
    if (activeWorkspace === 'jwl') {
      window.JWL_APP_API?.refreshNavigation?.();
      return;
    }
    closeCompactNavFlyout();
    const user = currentUser();
    if (user) syncShell(user.role, lastRenderedRoute);
  }
  function movePinned(role, user, page, directionOrTarget) {
    const prefs = readNavigationPreferences(user, role, 'academic');
    const from = prefs.pinned.indexOf(page);
    if (from < 0) return;
    let to = typeof directionOrTarget === 'number' ? directionOrTarget : from + (directionOrTarget === 'up' ? -1 : 1);
    to = Math.max(0, Math.min(prefs.pinned.length - 1, to));
    if (to === from) return;
    const [item] = prefs.pinned.splice(from, 1);
    prefs.pinned.splice(to, 0, item);
    writeNavigationPreferences(user, role, 'academic', prefs);
    refreshAcademicNavigation();
    setNavStatus('Urutan pinned navigation diperbarui.');
  }

  function syncShell(role, route) {
    const shell = document.getElementById('appShell');
    if (!shell) return;
    lastRenderedRoute = route || lastRenderedRoute;
    closeCompactNavFlyout();
    ['guest','learner','lecturer','admin'].forEach(r=>shell.classList.toggle(`portal-role-${r}`,r===role));
    document.documentElement.dataset.portalRole = role;
    const isGuest = role === 'guest';
    if (isGuest) closeCompactNavFlyout();
    const sidebar = document.getElementById('sidebar');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');
    const sidebarOpener = document.getElementById('openIndex');
    const workspace = document.querySelector('.workspace');

    // Authentication gate: Guest is a login-only shell, never a navigation workspace.
    // Apply both DOM state and inline !important display so late stylesheet rules,
    // stale CSS order, or a drawer class cannot expose the sidebar before login.
    document.body?.classList.toggle('guest-login-active', isGuest);
    if (sidebar) {
      sidebar.hidden = isGuest;
      if (isGuest) {
        sidebar.style.setProperty('display', 'none', 'important');
        sidebar.setAttribute('aria-hidden', 'true');
        if ('inert' in sidebar) sidebar.inert = true;
        sidebar.classList.remove('open');
      } else {
        sidebar.style.removeProperty('display');
        sidebar.hidden = false;
        sidebar.setAttribute('aria-hidden', 'false');
        if ('inert' in sidebar) sidebar.inert = false;
      }
    }
    if (sidebarBackdrop) {
      sidebarBackdrop.hidden = isGuest;
      if (isGuest) sidebarBackdrop.style.setProperty('display', 'none', 'important');
      else sidebarBackdrop.style.removeProperty('display');
      sidebarBackdrop.classList.remove('show');
    }
    if (sidebarOpener) {
      sidebarOpener.hidden = isGuest;
      if (isGuest) sidebarOpener.style.setProperty('display', 'none', 'important');
      else sidebarOpener.style.removeProperty('display');
    }
    if (workspace) {
      workspace.style.marginLeft = isGuest ? '0' : '';
      workspace.style.width = isGuest ? '100%' : '';
    }

    const user = currentUser();
    const isJwlWorkspace = (NAV_PREFS?.resolveActiveWorkspace?.(shell) || (shell.classList.contains('route-jwl') ? 'jwl' : 'academic')) === 'jwl';
    // The shared shell has two independent navigation workspaces. The Academic
    // portal may update its chrome only while its own route is active. Java Web
    // Lab owns its brand, chapter navigation, mode preference, and header state.
    if (!isJwlWorkspace) {
      // Read Academic Hub navigation data here, but do not apply sidebar mode.
      // The app router activates the current workspace once after rendering.
      const prefs = readNavigationPreferences(user, role, 'academic');
      const intelligenceEntry = document.getElementById('academicIntelligenceEntry');
      if (intelligenceEntry) intelligenceEntry.hidden = role === 'guest';
      const nav = document.querySelector('.academic-nav');
      if (nav) {
        nav.innerHTML = role==='guest' ? '' : renderAcademicNavigation(role, route, user);
        // Reveal the active route only inside the Academic Hub navigation list.
        if (!shell.classList.contains('nav-compact')) {
          const scheduleNavReveal = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : callback => callback();
          scheduleNavReveal(() => {
            const activeLink = nav.querySelector('.academic-nav-link.active');
            if (!activeLink || !nav.isConnected) return;
            const navRect = nav.getBoundingClientRect();
            const linkRect = activeLink.getBoundingClientRect();
            const inset = 8;
            if (linkRect.top < navRect.top + inset) {
              nav.scrollTop -= (navRect.top + inset) - linkRect.top;
            } else if (linkRect.bottom > navRect.bottom - inset) {
              nav.scrollTop += linkRect.bottom - (navRect.bottom - inset);
            }
          });
        }
      }
      const brand = document.querySelector('.brand-copy span');
      if (brand) brand.textContent = roleDescription(role);
      const brandTitle = document.querySelector('.brand-copy strong');
      if (brandTitle) brandTitle.textContent = 'Academic Hub';
      const brandSymbol = document.querySelector('.brand-symbol');
      if (brandSymbol) brandSymbol.textContent = 'AH';
      const topNav = document.getElementById('editorialNav');
      const topItems = role === 'learner'
        ? [['dashboard','Dasbor'],['my-learning','Mata kuliah'],['planner','Perencana'],['analytics','Progres']]
        : role === 'lecturer'
          ? [['dashboard','Dasbor'],['lecturer-courses','Mata kuliah'],['lecturer-meetings','Perencana'],['lecturer-analytics','Analitik']]
          : role === 'admin'
            ? [['dashboard','Dasbor'],['admin-users','Pengguna'],['admin-courses','Mata kuliah'],['admin-settings','Pengaturan']]
            : [];
      if (topNav) {
        topNav.innerHTML = topItems.map(([page,label]) => `<button type="button" class="editorial-nav-link${route?.page===page?' active':''}" data-academic-page="${safe(page)}">${safe(label)}</button>`).join('');
        topNav.hidden = !topItems.length;
      }
      const semesterPill = document.getElementById('headerSemester');
      if (semesterPill) { semesterPill.textContent = role === 'admin' ? 'Administration' : `Semester ${DATA.semester}`; semesterPill.hidden = role === 'guest'; }
      const continueButton = document.getElementById('sidebarContinueLearning');
      if (continueButton) continueButton.textContent = 'Lanjutkan Java Web';
    }
    const controls = document.querySelector('.masthead-actions');
    if (controls) {
      let sessionBox = document.getElementById('roleSessionControls');
      if (!sessionBox) { sessionBox=document.createElement('div'); sessionBox.id='roleSessionControls'; sessionBox.className='rp-session-controls'; controls.appendChild(sessionBox); }
      sessionBox.innerHTML = user ? renderAccountMenu(user) : '';
      sessionBox.hidden = !user;
    }
    // The JWL router owns the shared masthead context while its route is active.
    // Do not replace its lesson context with the last Academic Hub route.
    if (!isJwlWorkspace) {
      const context = document.getElementById('mastheadContext');
      if (context && route?.page) context.textContent = route.page==='dashboard' ? roleLabel(role) : pageTitle(route.page);
    }
  }

  function renderAccountMenu(user) {
    const name = String(user.name ?? '').trim() || roleLabel(user.role);
    const initials = name.split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join('').toLocaleUpperCase('id-ID');
    return `
      <details class="rp-account-menu" id="roleAccountMenu">
        <summary class="rp-account-summary" aria-label="Profil ${safe(name)}">
          <span class="rp-account-initials" aria-hidden="true">${safe(initials || 'AH')}</span>
          <span class="rp-user-name">${safe(name)}</span>
          <span class="rp-account-caret" aria-hidden="true"></span>
        </summary>
        <div class="rp-account-panel">
          <p class="rp-account-name">${safe(name)}</p>
          <button type="button" data-rp-action="account-security">Keamanan akun</button>
          <button type="button" data-rp-action="logout">Keluar</button>
        </div>
      </details>`;
  }

  function renderLogin() {
    // Defensive second gate: the login renderer itself enforces a clean guest shell.
    document.body?.classList.add('guest-login-active');
    const sidebar = document.getElementById('sidebar');
    const opener = document.getElementById('openIndex');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar) { sidebar.hidden = true; sidebar.style.setProperty('display', 'none', 'important'); sidebar.setAttribute('aria-hidden', 'true'); if ('inert' in sidebar) sidebar.inert = true; }
    if (opener) { opener.hidden = true; opener.style.setProperty('display', 'none', 'important'); }
    if (backdrop) { backdrop.hidden = true; backdrop.style.setProperty('display', 'none', 'important'); }
    const roles = [
      ['learner', 'Mahasiswa', 'Mata kuliah dan progres belajar'],
      ['lecturer', 'Dosen', 'Materi, tugas, dan penilaian'],
      ['admin', 'Administrator', 'Pengguna dan pengaturan semester']
    ];
    const demoCards = BOOT?.ok ? roles.map(([role, label, detail]) => {
      const account = state.users.find(user => user.id === `demo-${role}` && user.status === 'active');
      if (!account) return '';
      return `<button type="button" data-rp-demo-user="${safe(account.id)}" aria-label="Masuk sebagai ${safe(label)}">
        <span><b>${safe(label)}</b><small>${safe(detail)}</small></span>
        <span class="rp-demo-action" data-rp-signin-label aria-hidden="true">Masuk</span>
      </button>`;
    }).join('') : '';
    const backendNotice = BOOT?.ok ? '' : `<p class="rp-login-notice" role="alert">
      <strong>Server belum tersedia</strong>
      <span>Jalankan peluncur Academic Hub, lalu muat ulang halaman.</span>
      <button type="button" data-rp-retry-login>Muat ulang</button>
    </p>`;
    return `<div class="rp-login-wrap">
      <section class="rp-login-card" aria-labelledby="rpLoginTitle">
        <h1 id="rpLoginTitle">Masuk ke <span>Academic Hub</span></h1>
        <p class="rp-login-description">Gunakan email dan kata sandi akun Anda.</p>
        ${backendNotice}
        <form id="rpLoginForm" class="rp-form-stack">
          <div class="rp-login-field"><label for="rpLoginEmail">Email</label><input class="academic-input" id="rpLoginEmail" name="email" type="email" autocomplete="username" required></div>
          <div class="rp-login-field">
            <label for="rpLoginPassword">Kata sandi</label>
            <div class="rp-login-password">
              <input class="academic-input" id="rpLoginPassword" name="password" type="password" autocomplete="current-password" required>
              <button type="button" data-rp-reveal-password aria-controls="rpLoginPassword" aria-label="Tampilkan kata sandi">Tampilkan</button>
            </div>
          </div>
          <button class="rp-button rp-button-primary" type="submit"><span data-rp-signin-label>Masuk</span></button>
        </form>
        <p id="rpLoginError" class="rp-error" role="alert" tabindex="-1"></p>
      </section>
      <section class="rp-login-intro" aria-labelledby="rpDemoTitle">
        <div class="rp-login-art" aria-hidden="true"><i></i><i></i><i></i></div>
        <h2 id="rpDemoTitle">Coba akun demo</h2>
        <p class="rp-login-description">${demoCards ? 'Pilih peran untuk langsung masuk ke portal demo.' : 'Akun demo belum tersedia.'}</p>
        ${demoCards ? `<div class="rp-demo-accounts">${demoCards}</div>` : ''}
        <p class="rp-error" data-rp-demo-error role="alert" tabindex="-1"></p>
      </section>
      <p class="live-region" role="status" data-rp-login-status></p>
    </div>`;
  }

  function moduleProgressFor(courseId) {
    return courseId === 'JWP' ? null : window.JWL_APP_API?.getModuleProgress?.(courseId) || null;
  }

  function readLearnerDashboardProgress(list) {
    let academic = { completedMeetings: [] };
    try { academic = JSON.parse(localStorage.getItem('jwlAcademicHub_state_v1') || '{"completedMeetings":[]}'); } catch (_) {}
    const completedMeetings = Array.isArray(academic.completedMeetings) ? academic.completedMeetings : [];
    const curriculum = Array.isArray(window.JWL_COURSE_DATA) ? window.JWL_COURSE_DATA : [];
    const curriculumSteps = curriculum.flatMap(chapter => (chapter.steps || []).map((step, index) => ({
      chapterId: Number(chapter.id), index, step
    })));
    const curriculumTotal = curriculumSteps.length;
    let jwp = { done: 0, total: curriculumTotal, pct: 0 };
    try {
      const meta = window.JWL_APP_API?.getProgress?.('JWP') || {};
      const completed = Array.isArray(meta.completed) ? meta.completed : [];
      const normalized = new Set();
      completed.forEach(key => {
        const parts = String(key).split(':');
        const chapterId = Number(parts.shift());
        const reference = parts.join(':');
        const chapter = curriculum.find(item => Number(item.id) === chapterId);
        if (!chapter || !reference) return;
        let stepIndex = -1;
        if (/^\d+$/.test(reference)) {
          stepIndex = chapter.steps.findIndex(step => Number.isInteger(step.legacyIndex) && step.legacyIndex === Number(reference));
          if (stepIndex < 0 && chapter.steps[Number(reference)]) stepIndex = Number(reference);
        } else {
          stepIndex = chapter.steps.findIndex(step => step.id === reference);
        }
        if (stepIndex >= 0) {
          const step = chapter.steps[stepIndex];
          normalized.add(`${chapterId}:${step.id || stepIndex}`);
        }
      });
      const done = Math.min(curriculumTotal, normalized.size);
      jwp = { done, total: curriculumTotal, pct: percent(done, curriculumTotal) };
    } catch (_) {}
    const byCourse = {};
    let agendaTotal = 0;
    let agendaDone = 0;
    list.forEach(course => {
      const total = expectedAgendaCount(course);
      const rpsDone = new Set(completedMeetings.filter(key => String(key).startsWith(`${course.id}|`))).size;
      const done = Math.min(rpsDone, total);
      byCourse[course.id] = { done, total, pct: percent(done, total) };
      agendaTotal += total;
      agendaDone += done;
    });
    return { completedMeetings, jwp, byCourse, totalSteps:agendaTotal, completedSteps:agendaDone, pct:percent(agendaDone, agendaTotal), agendaTotal, agendaDone };
  }

  function dashboardDate(value, options={}) {
    if (!value) return 'Tanggal belum diatur';
    const date = new Date(`${String(value).slice(0,10)}T00:00:00`);
    if (Number.isNaN(date.getTime())) return 'Tanggal belum diatur';
    return date.toLocaleDateString('id-ID', options.format || { day:'numeric', month:'short' });
  }

  function dashboardTimestamp(value) {
    if (!value) return 0;
    const parsed = new Date(value).getTime();
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function dashboardActivityTime(value) {
    if (!value) return 'Waktu tidak tersedia';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'Waktu tidak tersedia';
    return date.toLocaleDateString('id-ID', { day:'numeric', month:'short' });
  }

  const activityApi = window.AH_ACADEMIC_ACTIVITY;
  const campusCalendar = window.AH_UNPAM_CALENDAR;

  function portalActivity(user, list, campus) {
    const lms = lmsView()?.getData?.() || {};
    const academic = window.JWL_ACADEMIC_MANAGEMENT?.getData?.() || {};
    const inputs = { user, courses:list, state, lms, academic, campusCalendar:campus };
    const tasks = activityApi?.taskList(inputs) || [];
    const range = (start, end, campusOnly) => activityApi?.calendar(inputs, tasks, start, end, campusOnly) || [];
    const offeringNames = new Map((lms.offerings || []).map(item => [item.id, `Kelas ${item.section} · ${item.termName}`]));
    for (const item of academic.offerings || []) offeringNames.set(item.id, `Kelas ${item.section} · ${item.term_name}`);
    return { tasks, academic, lms, range, offeringNames };
  }

  function activityAttributes(item) {
    const page = item.page ? `data-rp-go="${safe(item.page)}"` : '';
    const course = item.courseId && item.courseId !== 'all' ? `data-rp-course="${safe(item.courseId)}"` : '';
    const itemId = item.itemId ? `data-rp-item="${safe(item.itemId)}"` : '';
    const submission = item.submissionId ? `data-rp-submission="${safe(item.submissionId)}"` : '';
    return `${page} ${course} ${itemId} ${submission}`;
  }

  function activityCourse(item, context) {
    if (item.source) return item.source;
    const name = courses().find(course => course.id === item.courseId)?.name || 'Agenda akademik';
    const offering = context.offeringNames.get(item.offeringId);
    return [name, offering].filter(Boolean).join(' · ');
  }

  function activityTime(item, includeDate = true) {
    if (item.timestamp === null) return 'Tanpa tenggat';
    if (item.kind === activityApi.campusKind) {
      if (item.endTimestamp) {
        return `${activityApi.formatDate(item.startTimestamp)} sampai ${activityApi.formatDate(item.endTimestamp)}`;
      }
      return includeDate ? activityApi.formatDate(item.timestamp) : '';
    }
    const parts = includeDate ? [activityApi.formatDate(item.timestamp)] : [];
    if (!item.dateOnly) {
      const time = activityApi.formatTime(item.timestamp);
      parts.push(item.endTimestamp ? `${time.replace(' WIB', '')}–${activityApi.formatTime(item.endTimestamp)}` : time);
    }
    return parts.join(' · ') || 'Sepanjang hari';
  }

  function activityRow(item, context, includeDate = true) {
    const line = [activityCourse(item, context), item.detail, item.status].filter(Boolean).join(' · ');
    const time = activityTime(item, includeDate);
    return `<li class="p1-activity-row"><div class="p1-activity-when"><span>${safe(item.category || item.kind)}</span>${time ? `<small>${safe(time)}</small>` : ''}</div>
      <div><strong>${safe(item.title)}</strong><small>${safe(line)}</small></div>
      ${item.page ? `<button type="button" class="p1-control" ${activityAttributes(item)} aria-label="Buka ${safe([item.title, item.detail].filter(Boolean).join(' · '))}">Buka</button>` : ''}</li>`;
  }

  const refreshActivityButton = '<button type="button" class="p1-control" data-rp-refresh-agenda>Segarkan</button>';

  function activityStatus(includeSchedule = false) {
    const lms = lmsView()?.getError?.();
    const schedule = includeSchedule && window.JWL_ACADEMIC_MANAGEMENT?.getError?.();
    return lms || schedule
      ? `<p class="p1-activity-notice" role="status">Tampilan memakai data terakhir. ${lms ? 'Data LMS' : 'Jadwal kuliah'} gagal dimuat. Pilih Segarkan untuk mencoba lagi.</p>`
      : '';
  }

  const weekFilters = [
    ['all', 'Semua', 'Belum ada tugas yang tersedia.'],
    ['work', 'Perlu dikerjakan', 'Tidak ada tugas yang perlu dikerjakan.'],
    ['history', 'Riwayat', 'Riwayat tugas masih kosong.']
  ];
  let weekFilter = 'all';
  const matchesWeekFilter = group => weekFilter === 'all' || (weekFilter === 'history') === (group === 'history');

  function updateWeekFilter(panel) {
    panel.querySelectorAll('[data-rp-week-filter]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.rpWeekFilter === weekFilter));
    });
    let visible = false;
    panel.querySelectorAll('[data-rp-week-group]').forEach(group => {
      group.hidden = !matchesWeekFilter(group.dataset.rpWeekGroup);
      if (!group.hidden) visible = true;
    });
    const emptyState = panel.querySelector('[data-rp-week-empty]');
    emptyState.textContent = visible ? '' : weekFilters.find(([key]) => key === weekFilter)[2];
  }

  function renderWeek(context) {
    const groups = activityApi?.week(context.tasks);
    if (!groups) return '';
    const sections = [
      ['overdue', 'Lewat tenggat, masih bisa dikumpulkan'],
      ['week', 'Jatuh tempo dalam tujuh hari'],
      ['undated', 'Tanpa tenggat'],
      ['later', 'Tenggat berikutnya'],
      ['history', 'Riwayat tugas']
    ];
    const rows = (key, label, items) => {
      const list = `<ul class="p1-activity-list">${items.map(item => activityRow(item, context)).join('')}</ul>`;
      const attrs = `data-rp-week-group="${key}"${matchesWeekFilter(key) ? '' : ' hidden'}`;
      return key === 'history' || key === 'later'
        ? `<details class="p1-activity-details" ${attrs}${key === 'history' && weekFilter === 'history' ? ' open' : ''}><summary>${label} <span>${items.length}</span></summary>${list}</details>`
        : `<section class="p1-activity-group" ${attrs}><h3>${label}</h3>${list}</section>`;
    };
    const populated = sections.filter(([key]) => groups[key].length);
    const emptyMessage = populated.some(([key]) => matchesWeekFilter(key)) ? '' : weekFilters.find(([key]) => key === weekFilter)[2];
    return `<section id="p1-week" class="p1-activity-panel lh-reveal" aria-labelledby="p1-week-title">
      <div class="p1-activity-heading"><div><h2 id="p1-week-title">Minggu ini</h2><p>Tugas dan revisi · WIB</p></div>
      <div class="p1-activity-controls">${refreshActivityButton}</div></div>
      <div class="study-week-controls">
        <div class="study-week-filters" role="group" aria-label="Filter tugas">
          ${weekFilters.map(([key, label]) => `<button type="button" data-rp-week-filter="${key}" aria-pressed="${key === weekFilter}">${label}</button>`).join('')}
        </div>
        <button type="button" class="study-text-button" data-rp-go="lms-assignments">Buka LMS</button>
      </div>
      ${activityStatus()}
      ${populated.map(([key,label]) => rows(key,label,groups[key])).join('')}
      <p class="study-task-empty" role="status" data-rp-week-empty>${emptyMessage}</p></section>`;
  }

  function renderActivityCalendar(user, route) {
    const learner = user.role === 'learner';
    const title = learner ? 'Kalender akademik' : 'Kalender pengajaran';
    if (!activityApi) return pageHead('JADWAL',title,'Jadwal belum dapat dimuat.');
    const context = portalActivity(user, learner ? visibleToLearner(user) : assignedCourses(user), campusCalendar);
    return window.AH_CALENDAR_VIEW.render({
      title, route, range:context.range,
      heading:pageHead('JADWAL', title, 'Jadwal kelas, tenggat tugas, kuis, dan agenda kampus dalam WIB.'),
      renderRow:item => activityRow(item, context, false),
      refreshActivityButton, notice:activityStatus(true)
    });
  }

  function dashboardConstellation(nodes, role='learner') {
    const positions = [[19,19],[50,12],[81,19],[88,55],[69,77],[31,77],[12,55]];
    const cx = 380, cy = 190;
    const paths = nodes.map((node, index) => {
      const [x,y] = positions[index % positions.length];
      const px = Math.round(x / 100 * 760), py = Math.round(y / 100 * 380);
      const midX = Math.round((cx + px) / 2 + (index % 2 ? 18 : -18));
      const midY = Math.round((cy + py) / 2 + (index % 3 - 1) * 16);
      return `<path class="lh-constellation-link" d="M ${cx} ${cy} Q ${midX} ${midY} ${px} ${py}" />`;
    }).join('');
    const nodeMarkup = nodes.map((node, index) => {
      const [x,y] = positions[index % positions.length];
      const metric = role === 'learner' ? `${node.pct ?? 0}%` : `${node.students ?? 0} mahasiswa`;
      const initials = String(node.name || 'MK').trim().split(/\s+/).slice(0,2).map(word => word[0] || '').join('').toUpperCase();
      return `<button class="lh-constellation-node lh-reveal" style="--node-x:${x}%;--node-y:${y}%;--node-delay:${index * 90}ms" type="button" data-rp-open-course="${safe(node.id)}" aria-label="Buka ${safe(node.name)}">
        <span class="lh-node-orbit"><span class="lh-node-initials">${safe(initials || 'MK')}</span></span>
        <span class="lh-node-name">${safe(node.name)}</span>
        <small>${safe(metric)}</small>
      </button>`;
    }).join('');
    return `<div class="lh-constellation-stage" data-lh-constellation>
      <svg class="lh-constellation-lines" viewBox="0 0 760 380" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="lhLineGradient" x1="0" x2="1"><stop offset="0" stop-color="#9cc9ba" stop-opacity=".12"/><stop offset=".5" stop-color="#168b78" stop-opacity=".82"/><stop offset="1" stop-color="#9cc9ba" stop-opacity=".12"/></linearGradient></defs>
        <circle class="lh-constellation-orbit" cx="380" cy="190" r="112" />
        ${paths}
        <circle class="lh-constellation-core-glow" cx="380" cy="190" r="72" />
      </svg>
      <div class="lh-constellation-core"><span>SEMESTER</span><strong>${safe(DATA.semester)}</strong><small>${safe(DATA.program)}</small></div>
      ${nodeMarkup}
    </div>`;
  }

  function learnerUpcomingItems(user, list, progress, context) {
    const today = new Date(); today.setHours(0,0,0,0);
    const ids = new Set(list.map(course => course.id));
    const items = [];
    if (activityApi && context) {
      const now = Date.now();
      const start = activityApi.dateKey(now);
      const end = activityApi.dateKey(now + 27 * activityApi.dayLength);
      const next = context.range(start, end).filter(item => !['Tenggat tugas','Tenggat revisi'].includes(item.kind)).slice(0,4);
      if (next.length) return next.map(item => ({ ...item, page:item.page || 'calendar', dateLabel:activityTime(item) }));
    }
    state.calendarEvents.filter(event => !event.courseId || event.courseId === 'all' || ids.has(event.courseId)).forEach(event => {
      const date = dashboardTimestamp(event.date);
      if (date && date >= today.getTime()) items.push({ kind:'Agenda', title:event.title, courseId:event.courseId, date:event.date, page:'calendar', timestamp:date });
    });
    state.assessments.filter(item => item.status === 'published' && ids.has(item.courseId) && item.date).forEach(item => {
      const date = dashboardTimestamp(item.date);
      if (date && date >= today.getTime()) items.push({ kind:'Asesmen', title:item.title, courseId:item.courseId, itemId:item.id, date:item.date, page:'assessments', timestamp:date });
    });
    items.sort((a,b) => a.timestamp - b.timestamp);
    if (items.length) return items.slice(0,4);

    const rps = [];
    list.forEach(course => {
      const meetings = Array.isArray(course.meetings) ? course.meetings : [];
      const done = progress.completedMeetings;
      const next = meetings.find(meeting => !done.some(key => String(key) === `${course.id}|${meeting[1]}`));
      if (next) rps.push({ kind:'Rencana RPS', title:next[3], courseId:course.id, dateLabel:`Minggu ke-${next[1]}`, page:'planner', timestamp:Number(next[1] || 99), meetingNo:next[0] });
    });
    rps.sort((a,b) => a.timestamp - b.timestamp);
    return rps.slice(0,4);
  }

  function learnerActivityItems(user, list) {
    const ids = new Set(list.map(course => course.id));
    const items = [];
    state.announcements.filter(item => item.courseId === 'all' || ids.has(item.courseId)).forEach(item => items.push({ kind:'Pengumuman', title:item.title, courseId:item.courseId, detail:item.message, at:item.createdAt, page:'calendar' }));
    state.materials.filter(item => item.status === 'published' && ids.has(item.courseId)).forEach(item => items.push({ kind:'Materi baru', title:item.title, courseId:item.courseId, detail:item.description, at:item.createdAt, page:'materials' }));
    state.assessments.filter(item => item.status === 'published' && ids.has(item.courseId)).forEach(item => items.push({ kind:'Asesmen tersedia', title:item.title, courseId:item.courseId, detail:item.instructions, at:item.createdAt || item.date, page:'assessments' }));
    state.submissions.filter(item => item.userId === user.id).forEach(item => items.push({ kind:'Aktivitas Anda', title:item.itemTitle || 'Jawaban tersimpan', courseId:item.courseId, detail:'Pengumpulan Anda telah tersimpan.', at:item.submittedAt, page:item.kind === 'assignment' ? 'assignments' : 'assessments' }));
    return items.sort((a,b) => dashboardTimestamp(b.at) - dashboardTimestamp(a.at)).slice(0,5);
  }

  function renderLearnerDashboardActivity(items) {
    if (!items.length) return '<p class="study-empty">Belum ada aktivitas terbaru.</p>';
    return `<ul class="study-list">${items.map(item => {
      const courseName = item.courseId === 'all' ? 'Semua mata kuliah' : item.courseId ? courseById(item.courseId).name : '';
      const meta = [item.kind, courseName, dashboardActivityTime(item.at)].filter(Boolean).join(' · ');
      return `<li><button type="button" class="study-agenda-item" data-rp-go="${safe(item.page)}">
        <span><span class="study-agenda-kind">${safe(meta)}</span><strong>${safe(item.title || 'Aktivitas akademik')}</strong>${item.detail ? `<small class="study-activity-detail">${safe(item.detail)}</small>` : ''}</span>
        <span class="study-arrow" aria-hidden="true">↗</span>
      </button></li>`;
    }).join('')}</ul>`;
  }


  function renderEditorialHeroVisual(options={}) {
    const courseTitle = safe(options.courseTitle || 'Ruang belajar Anda');
    const courseMeta = safe(options.courseMeta || 'Belum ada mata kuliah aktif');
    const progress = Math.max(0, Math.min(100, Number(options.progress || 0)));
    const done = Math.max(0, Number(options.done || 0));
    const total = Math.max(0, Number(options.total || 0));
    const metric = safe(options.metric || 'Semester');
    const nextTitle = safe(options.upNextTitle || 'Belum ada agenda berikutnya');
    const nextMeta = safe(options.upNextMeta || 'Agenda akan muncul setelah tersedia');
    const tag = safe(options.tag || 'Ringkasan pembelajaran');
    const progressLabel = safe(options.progressLabel || 'PROGRES');
    const detailLabel = safe(options.detailLabel || 'langkah');
    const metricLabel = safe(options.metricLabel || 'Ringkasan semester');
    const nextLabel = safe(options.nextLabel || 'Berikutnya');
    const visualBars = Array.isArray(options.visualBars) ? options.visualBars.slice(0,7) : [];
    const visualBarsLabel = safe(options.visualBarsLabel || 'Progres per mata kuliah');
    const visualBarsSummary = visualBars.map(item => `${safe(item.label || 'Mata kuliah')} ${Math.max(0, Math.min(100, Number(item.value) || 0))}%`).join(', ');
    const bars = visualBars.map((item,index) => {
      const value = Math.max(0, Math.min(100, Number(item.value) || 0));
      return `<i title="${safe(item.label || 'Mata kuliah')} · ${value}%" style="--h:${value}%;--d:${index*.16}s" aria-hidden="true"></i>`;
    }).join('');
    return `<div class="ed-hero-visual" aria-label="Ringkasan progres akademik">
      <div class="ed-visual-glow"></div><div class="ed-visual-backdrop"></div>
      <div class="ed-visual-label">RINGKASAN AKADEMIK / ${new Date().getFullYear()}</div>
      <article class="ed-float-card ed-course-preview">
        <div class="ed-preview-top"><span class="ed-preview-tag">${tag}</span><span class="ed-preview-dots"><i></i><i></i><i></i></span></div>
        <h2 class="ed-preview-title">${courseTitle}</h2>
        <div class="ed-preview-sub">${courseMeta}</div>
        <div class="ed-preview-divider"></div>
        <div class="ed-preview-progress-row"><span>${progressLabel}</span><strong>${progress}<em>%</em></strong></div>
        <div class="ed-progress-track"><span style="width:${progress}%"></span></div>
        <div class="ed-preview-bottom"><span>${done}/${total} ${detailLabel}</span><b>Lihat detail ↗</b></div>
      </article>
      <article class="ed-float-card ed-mini-card ed-mini-card-a">
        <div class="ed-mini-head">${metricLabel}</div><div class="ed-mini-number">${metric}</div>
        <div class="ed-mini-bars" data-data-chart="true" role="img" aria-label="${visualBars.length ? `${visualBarsLabel}: ${visualBarsSummary}` : `${visualBarsLabel}: belum ada data.`}">${bars || '<span class="ed-mini-bars-empty">Belum ada data</span>'}</div>
        <small class="ed-mini-chart-caption">${visualBarsLabel}</small>
      </article>
      <article class="ed-float-card ed-mini-card ed-mini-card-b">
        <div class="ed-mini-head">${nextLabel}</div>
        <div class="ed-mini-check"><span class="ed-mini-check-icon">↗</span><span><b>${nextTitle}</b>${nextMeta}</span></div>
        <div class="ed-mini-check"><span class="ed-mini-check-icon">◎</span><span><b>Academic Intelligence</b>AI Tutor memerlukan Ollama aktif</span></div>
      </article>
      <div class="ed-orbit-ring"></div><div class="ed-visual-caption">MATA KULIAH / AKTIVITAS / PROGRES</div>
    </div>`;
  }

  function renderWelcome(user) {
    const courses = visibleToLearner(user);
    const sks = courses.reduce((sum, course) => sum + Number(course.sks || 0), 0);
    const progress = readLearnerDashboardProgress(courses);
    const workflow = portalActivity(user, courses);
    const upcoming = learnerUpcomingItems(user, courses, progress, workflow);
    const activities = learnerActivityItems(user, courses);
    const date = new Date().toLocaleDateString('id-ID', { weekday:'long', day:'numeric', month:'long', timeZone:'Asia/Jakarta' });
    const javaCourse = courses.find(course => course.id === 'JWP');
    const courseRows = courses.map(course => {
      const tracked = progress.byCourse[course.id];
      const modules = moduleProgressFor(course.id);
      const meta = [course.code, `${course.sks} SKS`, course.lecturer || 'Dosen belum ditetapkan'].filter(Boolean).join(' · ');
      return `<li class="study-course-row">
        <div class="study-course-info"><h3>${safe(course.name)}</h3><p>${safe(meta)}</p>${modules ? `<p>Modul belajar: ${modules.done}/${modules.total} langkah</p>` : ''}</div>
        ${tracked?.total ? `<div class="study-course-progress"><span data-lh-count="${tracked.pct}" data-lh-suffix="%">${tracked.pct}%</span><progress data-lh-count="${tracked.pct}" value="${tracked.pct}" max="100" aria-label="Progres ${safe(course.name)}"></progress></div>` : '<p class="study-course-progress">Progres belum tersedia</p>'}
        <button type="button" class="p1-control" data-rp-open-course="${safe(course.id)}" aria-label="Buka ${safe(course.name)}">Buka kelas</button>
      </li>`;
    }).join('');
    const agendaRows = upcoming.map(item => {
      const courseName = item.courseId && item.courseId !== 'all' ? courseById(item.courseId).name : '';
      const when = item.date ? dashboardDate(item.date) : item.dateLabel;
      const label = [item.kind, when].filter(Boolean).join(' · ');
      return `<li><button type="button" class="study-agenda-item" ${activityAttributes(item)}>
        <span><span class="study-agenda-kind">${safe(label)}</span>
        <strong>${safe(item.title)}</strong>${courseName ? `<small>${safe(courseName)}</small>` : ''}</span>
        <span class="study-agenda-chevron" aria-hidden="true"></span>
      </button></li>`;
    }).join('');
    return `<div class="lh-dashboard lh-learner-dashboard study-dashboard" data-lh-dashboard="learner">
      <header class="study-header lh-reveal${javaCourse ? ' has-resume' : ''}">
        <div class="study-header-copy">
          <p class="study-context">${safe(DATA.program)} · Semester ${safe(DATA.semester)}</p>
          <h1>Dasbor belajar</h1><p>Selamat datang, ${safe(user.name)}.</p>
          <div class="study-header-actions">
            <button type="button" class="study-calendar-button" data-rp-go="calendar"><span class="study-calendar-icon" aria-hidden="true"></span>Buka kalender</button>
            <span>${safe(date)}</span>
          </div>
        </div>
        ${javaCourse ? `<section class="study-resume lh-tilt" aria-labelledby="study-resume-title">
          <h2 id="study-resume-title">${safe(javaCourse.name)}</h2><p><span data-lh-count="${progress.jwp.done}">${progress.jwp.done}</span> dari ${progress.jwp.total} langkah selesai</p>
          <progress data-lh-count="${progress.jwp.pct}" value="${progress.jwp.pct}" max="100" aria-label="Progres Java Web Lab"></progress>
          <button type="button" data-rp-continue-java>${progress.jwp.done ? 'Lanjutkan Java Web Lab' : 'Buka Java Web Lab'}</button>
        </section>` : ''}
      </header>
      <div class="study-overview">
        <div class="study-stack">
          ${renderWeek(workflow)}
          <section class="study-panel lh-reveal" id="courses" aria-labelledby="study-courses-title">
            <div class="study-panel-head"><h2 id="study-courses-title">Mata kuliah</h2><button type="button" class="study-text-button" data-rp-go="my-learning">Lihat semua</button></div>
            ${courseRows ? `<ul class="study-list">${courseRows}</ul>` : '<p class="study-empty">Belum ada mata kuliah aktif.</p>'}
          </section>
        </div>
        <div class="study-stack">
          <section class="study-panel study-semester lh-reveal" id="semester-overview" aria-labelledby="study-semester-title">
            <h2 id="study-semester-title">Ringkasan semester</h2>
            <dl class="study-stats">
              <div><dt>Mata kuliah aktif</dt><dd data-lh-count="${courses.length}">${courses.length}</dd></div>
              <div><dt>Beban studi</dt><dd><span data-lh-count="${sks}">${sks}</span> <small>SKS</small></dd></div>
              <div><dt>Agenda RPS</dt><dd data-lh-count="${progress.agendaTotal}">${progress.agendaTotal}</dd></div>
              <div><dt>Progres belajar</dt><dd data-lh-count="${progress.pct}" data-lh-suffix="%">${progress.pct}%</dd></div>
            </dl>
            ${progress.totalSteps ? `<progress data-lh-count="${progress.pct}" value="${progress.pct}" max="100" aria-label="Progres agenda RPS"></progress>` : ''}
            <p>${progress.completedSteps} dari ${progress.totalSteps} agenda RPS selesai.</p>
            <button type="button" class="study-text-button" data-rp-go="analytics">Lihat progres belajar</button>
          </section>
          <section class="study-panel lh-reveal" id="planner" aria-labelledby="study-agenda-title">
            <div class="study-panel-head"><h2 id="study-agenda-title">Agenda mendatang</h2></div>
            ${agendaRows ? `<ul class="study-list">${agendaRows}</ul>` : '<p class="study-empty">Belum ada agenda mendatang.</p>'}
            <button type="button" class="study-text-button" data-rp-go="planner">Buka perencana belajar</button>
          </section>
        </div>
      </div>
      <div class="study-collections">
        <section class="study-panel lh-reveal" aria-labelledby="study-activity-title"><h2 id="study-activity-title">Aktivitas terbaru</h2>${renderLearnerDashboardActivity(activities)}</section>
        <nav class="study-panel study-shortcuts lh-reveal" id="progress" aria-labelledby="study-shortcuts-title">
          <h2 id="study-shortcuts-title">Akses pembelajaran</h2>
          <button type="button" class="study-text-button" data-rp-go="curriculum">Peta kurikulum</button>
          <button type="button" class="study-text-button" data-rp-go="course-lessons">Materi per pertemuan</button>
          <button type="button" class="study-text-button" data-rp-go="materials">Materi dari dosen</button>
          <button type="button" class="study-text-button" data-rp-go="lms-assignments">Tugas dan proyek</button>
          <button type="button" class="study-text-button" data-rp-go="assessments">Penilaian</button>
          <button type="button" class="study-text-button" data-rp-go="achievements">Pencapaian belajar</button>
        </nav>
      </div>
    </div>`;
  }

  function renderMyLearning(user) {
    const list=visibleToLearner(user);
    const hasJwpEnrollment=list.some(course=>course.id==='JWP');
    const moduleCount=id=>{const data=id==='JWP'?window.JWL_COURSE_DATA:window[`${id}_COURSE_DATA`];return Array.isArray(data)?data.filter(chapter=>Array.isArray(chapter.steps)).length:0;};
    const curriculumCount=list.reduce((sum,course)=>sum+moduleCount(course.id),0);
    const publishedMaterialCount=state.materials.filter(m=>m.status==='published'&&list.some(c=>c.id===m.courseId)).length;
    return pageHead('LEARNER SPACE','My Learning.','Mata kuliah yang sedang Anda ikuti, beserta progres belajar dan aktivitas terbarunya.') + `<div class="academic-stat-grid">${stat('MATA KULIAH AKTIF',list.length,'Enrollment aktif')}${stat('MODUL KURIKULUM',curriculumCount,`${publishedMaterialCount} materi tambahan dosen dipublikasikan`)}${stat('TUGAS AKTIF',state.assignments.filter(a=>a.status==='published'&&list.some(c=>c.id===a.courseId)).length,'Tugas dari dosen')}${stat('PENILAIAN',state.assessments.filter(a=>a.status==='published'&&list.some(c=>c.id===a.courseId)).length,'Asesmen yang tersedia')}</div><div class="rp-card-grid">${list.map(c=>{const modules=moduleCount(c.id);const lecturerMaterials=getCourseMaterials(c.id).length;const rightMeta=modules?`${modules} modul kurikulum${lecturerMaterials?` · ${lecturerMaterials} materi dosen`:''}`:`${lecturerMaterials} materi dosen`;const expected=expectedAgendaCount(c);const agenda=agendaSlots(c);const mapped=agenda.filter(slot=>slot.mapped).length;const missing=agenda.filter(slot=>!slot.mapped).length;const duplicates=agenda.filter(slot=>slot.duplicate).map(slot=>slot.meetingNo);return `<article class="rp-card"><div class="rp-card-top"><span>${safe(c.code||'KODE BELUM TERSEDIA')}</span>${pill(`${c.sks} SKS`)}</div><h3>${safe(c.name)}</h3><p>${safe(c.lecturer)}</p><div class="rp-card-meta"><span>${expected} agenda RPS</span><span>${safe(rightMeta)}</span></div><small class="rp-muted">${mapped}/${expected} slot memiliki entri sumber · ${missing} belum terpetakan${duplicates.length?` · nomor ganda: ${duplicates.join(', ')}`:''}</small><button class="rp-button rp-button-secondary" type="button" data-rp-open-course="${safe(c.id)}">Buka ruang mata kuliah →</button></article>`}).join('')}</div>`;
  }

  function renderLearnerMaterials(user) {
    const list=state.materials.filter(m=>m.status==='published'&&enrolled(user.id,m.courseId));
    return pageHead('LEARNING MATERIALS','Materi pembelajaran.','Materi yang dibagikan dosen untuk mata kuliah yang Anda ikuti.') + `<div class="rp-toolbar"><span>${list.length} materi tersedia</span><select class="academic-select" id="rpMaterialFilter"><option value="all">Semua mata kuliah</option>${visibleToLearner(user).map(c=>`<option value="${safe(c.id)}">${safe(c.name)}</option>`).join('')}</select></div>${list.length?`<div class="rp-list">${list.map(m=>`<article class="rp-list-card"><div><p class="academic-kicker">${safe(courseById(m.courseId).name)} · ${safe(m.week||'Materi')}</p><h3>${safe(m.title)}</h3><p>${safe(m.description||'Tidak ada deskripsi tambahan.')}</p><small>Dipublikasikan oleh ${safe(userById(m.authorId)?.name||'Dosen')} · ${fmtDate((m.createdAt||'').slice(0,10))}</small></div><div class="rp-list-actions">${m.url?`<a class="rp-button rp-button-secondary" href="${safe(m.url)}" target="_blank" rel="noopener">Buka materi ↗</a>`:''}<button type="button" class="rp-icon-action" data-rp-bookmark="${safe(m.id)}">${state.bookmarks.some(b=>b.userId===user.id&&b.materialId===m.id)?'★':'☆'}</button></div></article>`).join('')}</div>`:empty('Belum ada materi yang dipublikasikan','Materi akan muncul di sini setelah dosen membagikannya.')}`;
  }

  function renderLearnerAssignments(user, route = {}) {
    const list=state.assignments.filter(a=>a.status==='published'&&enrolled(user.id,a.courseId)&&(!route.itemId||route.itemId===a.id));
    return pageHead('ASSIGNMENT CENTER','Tugas & proyek.','Lihat instruksi, tenggat, dan kirim pekerjaan Anda dari satu tempat.') + `<div class="rp-list">${list.length?list.map(a=>{const sub=getSubmission(user.id,'assignment',a.id);const grade=getGrade(user.id,a.id);return `<article class="rp-list-card rp-assignment-card"><div><p class="academic-kicker">${safe(courseById(a.courseId).name)} · ${safe(a.type||'Tugas')}</p><h3>${safe(a.title)}</h3><p>${safe(a.description||'Tidak ada instruksi tambahan.')}</p><div class="rp-inline-meta"><span>Deadline: ${fmtDate(a.dueDate)}</span><span>${safe(a.points||100)} poin</span>${pill(sub?'Terkirim':'Belum dikumpulkan',sub?'success':'warning')}</div>${sub?`<div class="rp-submission-state"><strong>Submission tersimpan</strong><p>${safe(sub.answer||'')} ${sub.url?`· ${safe(sub.url)}`:''}</p>${grade?`<p>Nilai: <b>${safe(grade.score)}</b> / 100 · ${safe(grade.feedback||'Belum ada feedback')}</p>`:''}</div>`:`<form class="rp-inline-form" data-rp-submit="assignment"><input type="hidden" name="itemId" value="${safe(a.id)}"><label>Jawaban / catatan<textarea class="academic-textarea" name="answer" rows="3" placeholder="Tulis ringkasan atau jawaban Anda..."></textarea></label><label>Link hasil pekerjaan (opsional)<input class="academic-input" name="url" type="url" placeholder="https://..."></label><button class="rp-button rp-button-primary" type="submit">Kirim tugas</button></form>`}</div></article>`}).join(''):empty('Belum ada tugas aktif','Tugas yang dipublikasikan dosen akan muncul di sini.')}</div>`;
  }

  function renderLearnerAssessments(user, route = {}) {
    const list=state.assessments.filter(a=>a.status==='published'&&enrolled(user.id,a.courseId)&&(!route.itemId||route.itemId===a.id));
    return pageHead('ASSESSMENT CENTER','Penilaian.','Informasi kuis, ujian, dan evaluasi yang telah dipublikasikan dosen.') + `<div class="rp-list">${list.length?list.map(a=>{const sub=getSubmission(user.id,'assessment',a.id);const grade=getGrade(user.id,a.id);return `<article class="rp-list-card"><div><p class="academic-kicker">${safe(courseById(a.courseId).name)} · ${safe(a.type)}</p><h3>${safe(a.title)}</h3><p>${safe(a.instructions||'Instruksi belum ditambahkan.')}</p><div class="rp-inline-meta"><span>Jadwal: ${fmtDate(a.date)}</span><span>Bobot: ${safe(a.weight||'Belum diatur')}</span>${pill(sub?'Dikerjakan':'Belum dimulai',sub?'success':'warning')}</div>${sub?`<div class="rp-submission-state"><strong>Jawaban tersimpan</strong><p>${safe(sub.answer||'')}</p>${grade?`<p>Nilai: <b>${safe(grade.score)}</b> / 100 · ${safe(grade.feedback||'')}</p>`:''}</div>`:`<form class="rp-inline-form" data-rp-submit="assessment"><input type="hidden" name="itemId" value="${safe(a.id)}"><label>Jawaban / catatan pengerjaan<textarea class="academic-textarea" name="answer" rows="4" required placeholder="Masukkan jawaban atau catatan pengerjaan..."></textarea></label><button class="rp-button rp-button-primary" type="submit">Simpan jawaban</button></form>`}</div></article>`}).join(''):empty('Belum ada penilaian yang dipublikasikan','Asesmen yang tersedia akan muncul di sini.')}</div>`;
  }

  function renderLearnerCalendar(user, route) {
    const markers = campusCalendar ? [] : Object.entries(DATA.exam_weeks || {});
    return renderActivityCalendar(user, route) + (markers.length
      ? `<section class="p1-activity-panel"><h2>Penanda ujian dari RPS</h2><ul class="p1-rps-markers">${markers.map(([exam, week]) => `<li><strong>${safe(exam)}</strong> · Minggu ke-${safe(week)} · Tanggal belum tersedia</li>`).join('')}</ul></section>`
      : '');
  }

  function renderLearnerGrades(user) {
    const list=state.grades.filter(g=>g.userId===user.id);
    const details = '<button class="rp-button rp-button-primary" type="button" data-rp-go="learner-transcript">Buka KHS dan rincian nilai</button>';
    return pageHead('GRADE TRACKER','Rekap nilai.','Lihat nilai aktivitas yang tercatat dan buka KHS untuk nilai resmi per kelas.',details) + `<div class="academic-stat-grid">${stat('KOMPONEN DINILAI',list.length,'Komponen dengan nilai masuk')}${stat('RATA-RATA',list.length?(list.reduce((n,g)=>n+Number(g.score||0),0)/list.length).toFixed(1):'—','Rata-rata sederhana dari nilai aktivitas')}${stat('MATA KULIAH',new Set(list.map(g=>g.courseId)).size,'Mata kuliah dengan nilai tercatat')}${stat('BELUM DINILAI',state.submissions.filter(s=>s.userId===user.id&&!getGrade(user.id,s.itemId)).length,'Pengumpulan menunggu penilaian')}</div>${list.length?`<div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Mata kuliah</th><th>Komponen</th><th>Nilai</th><th>Umpan balik</th><th>Terakhir diperbarui</th></tr></thead><tbody>${list.map(g=>`<tr><td>${safe(courseById(g.courseId).name)}</td><td>${safe(g.itemTitle)}</td><td><b>${safe(g.score)}</b>/100</td><td>${safe(g.feedback||'—')}</td><td>${fmtDate((g.updatedAt||'').slice(0,10))}</td></tr>`).join('')}</tbody></table></div>`:empty('Belum ada nilai aktivitas','Nilai akan muncul setelah dosen menyelesaikan proses penilaian.')}`;
  }

  function renderLearnerAttendance(user) {
    const list=state.attendance.filter(a=>a.userId===user.id);
    const count=status=>list.filter(a=>a.status===status).length;
    return pageHead('ATTENDANCE RECORD','Kehadiran.','Rekap catatan kehadiran yang dimasukkan dosen untuk mata kuliah yang Anda ikuti.') + `<div class="academic-stat-grid">${stat('HADIR',count('present'),'Pertemuan tercatat hadir')}${stat('TERLAMBAT',count('late'),'Pertemuan tercatat terlambat')}${stat('TIDAK HADIR',count('absent'),'Pertemuan tercatat tidak hadir')}${stat('TOTAL CATATAN',list.length,'Catatan kehadiran tersimpan')}</div>${list.length?`<div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Mata kuliah</th><th>Pertemuan</th><th>Status</th><th>Diperbarui</th></tr></thead><tbody>${list.map(a=>`<tr><td>${safe(courseById(a.courseId).name)}</td><td>${safe(a.meetingNo)}</td><td>${pill(a.status==='present'?'Hadir':a.status==='late'?'Terlambat':'Tidak hadir',a.status==='present'?'success':a.status==='late'?'warning':'neutral')}</td><td>${fmtDate((a.updatedAt||'').slice(0,10))}</td></tr>`).join('')}</tbody></table></div>`:empty('Belum ada catatan kehadiran','Catatan akan muncul setelah dosen mengisi Attendance Management.')}`;
  }

  function renderLearnerAnalytics(user) {
    let academic={completedMeetings:0}; try{academic=JSON.parse(localStorage.getItem('jwlAcademicHub_state_v1')||'{}');}catch(_){}
    const meetingDone=Array.isArray(academic.completedMeetings)?academic.completedMeetings.length:0;
    const jwp=(()=>{try{const m=window.JWL_APP_API?.getProgress?.('JWP')||{};const total=(window.JWL_COURSE_DATA||[]).reduce((n,ch)=>n+(ch.steps||[]).length,0);return {done:Math.min(total,new Set(m.completed||[]).size),total};}catch(_){return {done:0,total:227};}})();
    const enrolledCourses=visibleToLearner(user);
    const assignmentCount=state.assignments.filter(a=>a.status==='published'&&enrolled(user.id,a.courseId)).length;
    const submitted=state.submissions.filter(s=>s.userId===user.id).length;
    const bars=enrolledCourses.map(c=>{const total=expectedAgendaCount(c);const done=Math.min(total,new Set((academic.completedMeetings||[]).filter(k=>String(k).startsWith(`${c.id}|`))).size);return {name:c.name,pct:percent(done,total),done,total,modules:moduleProgressFor(c.id)};});
    return pageHead('LEARNING ANALYTICS','Analitik belajar.','Ringkasan aktivitas belajar yang tercatat pada aplikasi ini. Data belum terhubung ke sistem akademik kampus.') + `<div class="academic-stat-grid">${stat('MATA KULIAH AKTIF',enrolledCourses.length,'Enrollment aktif')}${stat('AGENDA DITANDAI',meetingDone,'Checklist RPS pribadi')}${stat('JAVA WEB LAB',`${jwp.done}/${jwp.total}`,'Learning Steps selesai')}${stat('SUBMISSION',submitted,`Dari ${assignmentCount} tugas dan asesmen aktif`)}</div><section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">COURSE PROGRESS</p><h2>Progres per mata kuliah</h2></div></div>${bars.map(b=>`<div class="rp-progress-row"><div><strong>${safe(b.name)}</strong><span>${b.done}/${b.total} agenda · ${b.pct}%${b.modules?` · modul ${b.modules.done}/${b.modules.total} langkah`:''}</span></div><div class="rp-progress-track"><i style="width:${b.pct}%"></i></div></div>`).join('')}</section>`;
  }

  function renderLibrary(user) {
    const notes=state.notes.filter(n=>n.userId===user.id);
    const bookmarks=state.bookmarks.filter(b=>b.userId===user.id);
    return pageHead('PERSONAL LIBRARY','Personal library.','Simpan catatan belajar dan bookmark materi penting.') + `<div class="rp-two-col"><section class="academic-panel"><p class="academic-kicker">CATATAN PRIBADI</p><h2>Buat catatan</h2><form class="rp-form-stack" data-rp-submit="note"><label>Judul<input class="academic-input" name="title" required placeholder="Contoh: Catatan pertemuan 1"></label><label>Mata kuliah<select class="academic-select" name="courseId">${courseOptions(visibleToLearner(user)[0]?.id||'')}</select></label><label>Isi catatan<textarea class="academic-textarea" name="content" rows="5" required placeholder="Tulis hal penting yang ingin disimpan..."></textarea></label><button class="rp-button rp-button-primary" type="submit">Simpan catatan</button></form>${notes.map(n=>`<article class="rp-note"><div><b>${safe(n.title)}</b><small>${safe(courseById(n.courseId).name)} · ${fmtDate((n.createdAt||'').slice(0,10))}</small><p>${safe(n.content)}</p></div><button class="rp-icon-action" data-rp-delete-note="${safe(n.id)}" type="button" aria-label="Hapus catatan">×</button></article>`).join('')}</section><section class="academic-panel"><p class="academic-kicker">BOOKMARKS</p><h2>Materi tersimpan</h2>${bookmarks.length?bookmarks.map(b=>{const m=state.materials.find(x=>x.id===b.materialId);return m?`<div class="rp-event-row"><strong>${safe(m.title)}</strong><small>${safe(courseById(m.courseId).name)}</small></div>`:''}).join(''):empty('Belum ada bookmark','Simpan materi dari halaman Materi Pembelajaran.')}</section></div>`;
  }

  function renderHistory(user) {
    const list=state.history.filter(h=>h.userId===user.id).slice(0,60);
    return pageHead('LEARNING HISTORY','Learning history.','Riwayat halaman dan aktivitas belajar yang tercatat pada akun ini.') + (list.length?`<div class="rp-list">${list.map(h=>`<article class="rp-list-card"><div><h3>${safe(h.title)}</h3><small>${safe(h.page)} · ${new Date(h.at).toLocaleString('id-ID')}</small></div>${pill('Dikunjungi')}</article>`).join('')}</div>`:empty('Belum ada riwayat','Aktivitas Anda akan tercatat setelah menjelajahi portal.'));
  }

  function renderAchievements(user) {
    const done=window.JWL_APP_API?.getProgress?.('JWP')?.completed?.length||0;
    const submissions=state.submissions.filter(s=>s.userId===user.id).length;
    const notes=state.notes.filter(n=>n.userId===user.id).length;
    const visitedWorkspace=state.history.some(item=>item.userId===user.id&&item.page!=='achievements');
    const items=[['First Steps','Mengunjungi ruang akademik','✓',visitedWorkspace],['Code Explorer','Menyelesaikan satu langkah Java Web','⌘',done>=1],['Consistent Learner','Menyelesaikan enam langkah Java Web','✦',done>=6],['Active Contributor','Mengirim satu tugas atau asesmen','↑',submissions>=1],['Knowledge Keeper','Menyimpan tiga catatan belajar','▤',notes>=3]];
    return pageHead('ACHIEVEMENT CENTER','Milestone belajar.','Pencapaian berdasarkan aktivitas yang benar-benar tercatat.') + `<div class="rp-achievement-grid">${items.map(([name,desc,icon,earned])=>`<article class="rp-achievement ${earned?'earned':''}"><span>${icon}</span><div><b>${safe(name)}</b><p>${safe(desc)}</p></div>${pill(earned?'Unlocked':'Locked',earned?'success':'neutral')}</article>`).join('')}</div>`;
  }

  function renderLecturerDashboard(user) {
    const list=assignedCourses(user), courseIds=new Set(list.map(course=>course.id));
    const workflow=portalActivity(user,list);
    const enrollments=[
      ...state.enrollments.filter(item=>courseIds.has(item.courseId)&&item.status==='active'&&userById(item.userId)?.status==='active'),
      ...(workflow.academic.academicEnrollments || []).filter(item=>item.status==='active').map(item=>({userId:item.learner_id,courseId:item.course_id}))
    ];
    const students=new Set(enrollments.map(item=>item.userId));
    const assignments=new Map((workflow.lms.assignments || []).map(item=>[item.id,item]));
    const submissions=[
      ...state.submissions.filter(item=>courseIds.has(item.courseId)).map(item=>({
        ...item, learnerName:userById(item.userId)?.name, page:'lecturer-grades', graded:Boolean(getGrade(item.userId,item.itemId)),
        assignmentTitle:(state.assignments.find(entry=>entry.id===item.itemId)||state.assessments.find(entry=>entry.id===item.itemId))?.title
      })),
      ...(workflow.lms.submissions || []).map(item=>({
        ...item, submissionId:item.id, itemId:item.assignmentId, page:'lms-assignments',
        offeringId:item.offeringId || assignments.get(item.assignmentId)?.offeringId,
        graded:item.status==='graded' && !item.revisionRequested
      }))
    ];
    const pending=submissions.filter(item=>!item.graded&&!item.revisionRequested)
      .sort((a,b)=>dashboardTimestamp(b.submittedAt)-dashboardTimestamp(a.submittedAt));
    const publishedAssignments=workflow.tasks;
    const publishedAssessments=state.assessments.filter(item=>courseIds.has(item.courseId)&&item.status==='published');
    const publishedMaterials=state.materials.filter(item=>courseIds.has(item.courseId)&&item.status==='published');
    const recentAnnouncements=state.announcements.filter(item=>item.authorId===user.id||item.courseId==='all'||courseIds.has(item.courseId));
    const greetingHour=new Date().getHours(), greetingName=user.name.trim().split(/\s+/).filter(Boolean).slice(-2).join(' ')||user.name;
    const greeting=greetingHour<11?'Selamat pagi':greetingHour<15?'Selamat siang':greetingHour<18?'Selamat sore':'Selamat malam';
    const dateLabel=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
    const gradedCount=submissions.filter(item=>item.graded).length;
    const heroCourse=list[0]||null, reviewedPct=percent(gradedCount,submissions.length);
    const courseReviewBars=list.map(course=>{
      const courseSubmissions=submissions.filter(item=>item.courseId===course.id);
      return {label:course.code||course.name,value:percent(courseSubmissions.filter(item=>item.graded).length,courseSubmissions.length)};
    });
    const heroVisual=renderEditorialHeroVisual({courseTitle:heroCourse?.name||'Ruang pengajaran',courseMeta:heroCourse?`${heroCourse.code||'Kode tidak tercantum'} · ${heroCourse.sks} SKS`:'Belum ada mata kuliah ditugaskan',progress:reviewedPct,done:gradedCount,total:submissions.length,metric:`${students.size} mahasiswa`,upNextTitle:pending.length?`${pending.length} pengumpulan menunggu penilaian`:'Antrean penilaian kosong',upNextMeta:`${list.length} mata kuliah diampu`,visualBars:courseReviewBars,visualBarsLabel:'Pengumpulan dinilai per mata kuliah',tag:'Ringkasan pengajaran',progressLabel:'PENGUMPULAN DINILAI',detailLabel:'pengumpulan dinilai',metricLabel:'Mahasiswa aktif',nextLabel:'Tindak lanjut'});
    const courseCards=list.map((course,index)=>{
      const courseEnrollments=enrollments.filter(item=>item.courseId===course.id), courseSubmissions=submissions.filter(item=>item.courseId===course.id);
      const done=courseSubmissions.filter(item=>item.graded).length;
      const courseStudentCount=new Set(courseEnrollments.map(item=>item.userId)).size;
      const pct=courseSubmissions.length?percent(done,courseSubmissions.length):0;
      const initials=String(course.name||'AH').split(/\s+/).slice(0,2).map(word=>word[0]||'').join('').toUpperCase();
      return `<article class="ed-course-card lh-reveal lh-tilt" style="--ed-delay:${index*85}ms"><div class="ed-course-top"><span class="ed-course-code">${safe(course.code||'KODE BELUM TERSEDIA')}</span><span class="ed-course-index">${String(index+1).padStart(2,'0')} / ${String(list.length).padStart(2,'0')}</span></div>
        <div class="ed-course-visual ed-course-art-${index%4+1}"><span class="ed-course-art-label">${safe(course.code||'MATA KULIAH')}</span><span class="ed-course-art-core">${safe(initials)}</span></div>
        <h3 class="ed-course-title">${safe(course.name)}</h3><p class="ed-course-meta">${courseStudentCount} mahasiswa aktif · ${safe(course.sks)} SKS</p>
        <div class="ed-course-foot"><span>Pengumpulan dinilai</span><strong>${pct}%</strong></div><div class="ed-progress-track"><i data-lh-progress="${pct}" style="width:0%"></i></div>
        <button type="button" class="ed-course-link" data-rp-open-course="${safe(course.id)}">Buka ruang pengajaran <span>↗</span></button></article>`;
    }).join('');
    const pendingMarkup=pending.length && activityApi
      ? `<ul class="p1-activity-list">${pending.slice(0,4).map(item=>activityRow({
        ...item, title:item.learnerName||'Mahasiswa', kind:'Terkumpul', detail:item.assignmentTitle||'Tugas',
        timestamp:activityApi.instant(item.submittedAt)
      },workflow)).join('')}</ul>`
      : '<p>Belum ada pengumpulan yang menunggu penilaian.</p>';
    const activity=[];
    submissions.forEach(item=>activity.push({...item,kind:'Tugas dikumpulkan',title:item.learnerName||'Mahasiswa',detail:item.assignmentTitle||'Pekerjaan akademik',at:item.submittedAt,icon:'↑'}));
    recentAnnouncements.forEach(item=>activity.push({kind:'Pengumuman',title:item.title,detail:item.message,courseId:item.courseId,at:item.createdAt,icon:'✳',page:'lecturer-announcements'}));
    publishedMaterials.forEach(item=>activity.push({kind:'Materi dipublikasikan',title:item.title,detail:'Materi tersedia untuk mahasiswa.',courseId:item.courseId,at:item.createdAt,icon:'▧',page:'lecturer-materials'}));
    activity.sort((a,b)=>dashboardTimestamp(b.at)-dashboardTimestamp(a.at));
    const activityMarkup=activity.length?`<div class="lh-activity-list">${activity.slice(0,4).map((item,index)=>`<button type="button" class="lh-activity-item lh-reveal" style="--item-delay:${index*60}ms" data-rp-go="${safe(item.page)}"><span class="lh-activity-icon">${ico(item.icon)}</span><span class="lh-activity-copy"><small>${safe(item.kind)} · ${safe(item.courseId==='all'?'Semua mata kuliah':item.courseId?courseById(item.courseId).name:'Akademik')}</small><strong>${safe(item.title)}</strong><em>${safe(item.detail||'Buka untuk melihat detail.')}</em></span><span class="lh-activity-date">${safe(dashboardActivityTime(item.at))}</span><span class="lh-activity-arrow">↗</span></button>`).join('')}</div>`:`<div class="lh-empty-state"><span>✧</span><strong>Belum ada aktivitas terbaru.</strong><p>Pengumpulan tugas, materi, dan pengumuman akan muncul setelah ada aktivitas tercatat.</p></div>`;
    const now=Date.now();
    const upcoming=activityApi ? workflow.range(activityApi.dateKey(now),activityApi.dateKey(now+activityApi.dayLength*27)).slice(0,4) : [];
    const agendaMarkup=upcoming.length
      ? `<ul class="p1-activity-list">${upcoming.map(item=>activityRow(item,workflow)).join('')}</ul>`
      : '<p>Belum ada agenda pada 28 hari ke depan.</p>';
    return `<div class="lh-dashboard lh-lecturer-dashboard ed-editorial-dashboard" data-lh-dashboard="lecturer">
      <section class="lh-hero ed-hero lh-reveal"><div class="ed-hero-copy"><div class="ed-eyebrow"><span class="ed-eyebrow-line"></span> ACADEMIC HUB / RUANG PENGAJARAN</div><p class="ed-welcome">${safe(greeting)}, ${safe(greetingName)}.</p>
        <h1 class="ed-hero-title">Ringkasan<br>pengajaran <span>Anda.</span></h1><p class="ed-hero-description">Pantau mata kuliah yang diampu, aktivitas kelas, materi terbit, dan pekerjaan penilaian.</p>
        <div class="ed-hero-actions">${pending.length ? '<button type="button" class="ed-button-primary" data-rp-go="lms-assignments">Buka antrean penilaian</button>' : '<button type="button" class="ed-button-primary" data-rp-go="lecturer-courses">Lihat mata kuliah</button>'}<button type="button" class="ed-button-secondary" data-rp-go="teaching-calendar">Buka kalender pengajaran</button></div>
        ${activityStatus(true)}
        <div class="ed-hero-foot"><div><strong>${list.length.toString().padStart(2,'0')}</strong><span>Mata kuliah diampu</span></div><div><strong>${students.size}</strong><span>Mahasiswa aktif</span></div><div><strong>${pending.length}</strong><span>Menunggu penilaian</span></div></div><div class="ed-hero-date">${safe(dateLabel)} <span>·</span> ${publishedMaterials.length} materi dipublikasikan</div></div>${heroVisual}</section>
      <div class="ed-ticker" aria-label="Bagian pengajaran"><div class="ed-ticker-track"><span>MATA KULIAH</span><b>✳</b><span>MAHASISWA</span><b>✳</b><span>MATERI</span><b>✳</b><span>PENILAIAN</span><b>✳</b><span>MATA KULIAH</span><b>✳</b><span>MAHASISWA</span><b>✳</b><span>MATERI</span><b>✳</b><span>PENILAIAN</span><b>✳</b></div></div>
      <section class="ed-section" id="teaching-overview"><div class="ed-section-heading lh-reveal"><div><div class="ed-section-kicker">RINGKASAN / 01</div><h2>Ringkasan<br>pengajaran</h2></div><p>Pantau mata kuliah, mahasiswa aktif, materi terbit, dan pengumpulan yang menunggu penilaian.</p></div>
        <div class="ed-stats-grid"><article class="ed-stat lh-reveal" style="--ed-delay:40ms"><div class="ed-stat-label">Mata kuliah diampu</div><div class="ed-stat-value"><span data-lh-count="${list.length}">0</span></div><div class="ed-stat-note">Dalam penugasan Anda</div></article>
          <article class="ed-stat lh-reveal" style="--ed-delay:110ms"><div class="ed-stat-label">Mahasiswa aktif</div><div class="ed-stat-value"><span data-lh-count="${students.size}">0</span></div><div class="ed-stat-note">Pendaftaran aktif</div></article>
          <article class="ed-stat lh-reveal" style="--ed-delay:180ms"><div class="ed-stat-label">Item pembelajaran terbit</div><div class="ed-stat-value"><span data-lh-count="${publishedMaterials.length+publishedAssignments.length+publishedAssessments.length}">0</span></div><div class="ed-stat-note">Materi, tugas, dan asesmen</div></article>
          <article class="ed-stat lh-reveal" style="--ed-delay:250ms"><div class="ed-stat-label">Menunggu penilaian</div><div class="ed-stat-value"><span data-lh-count="${pending.length}">0</span></div><div class="ed-stat-note">Pengumpulan yang belum dinilai</div></article></div>
      </section>
      <section class="ed-section ed-courses-section" id="teaching-courses"><div class="ed-section-heading lh-reveal"><div><div class="ed-section-kicker">MATA KULIAH / 02</div><h2>Mata kuliah<br>yang diampu</h2></div><p>Pilih mata kuliah untuk mengelola materi, tugas, asesmen, dan aktivitas kelas.</p></div>
        <div class="ed-course-grid" data-count="${list.length}">${courseCards||`<div class="lh-empty-state"><strong>Belum ada mata kuliah ditugaskan.</strong><p>Hubungi administrator untuk mendapatkan penugasan mata kuliah.</p></div>`}</div>
        <div class="ed-feature-band lh-reveal"><div><div class="ed-feature-tag">PENGELOLAAN KELAS / 03</div><h3>Materi, tugas,<br>dan penilaian</h3><p>Kelola sumber belajar, periksa tugas mahasiswa, dan atur jadwal penilaian.</p></div>
          <div class="ed-feature-actions"><button type="button" class="ed-feature-action" data-rp-go="lms-materials"><span><strong>Repositori berkas</strong><small>Kelola materi dan berkas mata kuliah.</small></span><b>↗</b></button><button type="button" class="ed-feature-action" data-rp-go="lms-assignments"><span><strong>Tugas dan pengumpulan</strong><small>Buat tugas dan periksa pekerjaan mahasiswa.</small></span><b>↗</b></button><button type="button" class="ed-feature-action" data-rp-go="lecturer-assessments"><span><strong>Jadwal asesmen</strong><small>Atur tanggal dan bobot penilaian.</small></span><b>↗</b></button></div>
        </div>
      </section>
      <section class="ed-section" id="teaching-planner"><div class="ed-section-heading lh-reveal"><div><div class="ed-section-kicker">AGENDA PENGAJARAN / 04</div><h2>Jadwal dan<br>tenggat pengajaran</h2></div><p>Periksa agenda akademik, tenggat tugas, dan jadwal asesmen.</p></div>
        <div class="ed-planner-grid"><article class="ed-panel lh-reveal"><div class="ed-panel-head"><div><small>KALENDER PENGAJARAN</small><h3>Agenda mendatang</h3></div><button type="button" class="ed-panel-link" data-rp-go="teaching-calendar">Buka kalender ↗</button></div>${agendaMarkup}</article>
          <article class="ed-panel ed-focus-panel lh-reveal" style="--ed-delay:100ms"><div class="ed-panel-head"><div><small>TINDAK LANJUT</small><h3>Pengumpulan menunggu penilaian</h3></div>${refreshActivityButton}</div>
            ${pendingMarkup}<div class="p1-activity-controls">
              <button type="button" class="p1-control" data-rp-go="lms-assignments">Buka daftar penilaian</button>
              <button type="button" class="p1-control" data-rp-go="lecturer-gradebook">Buka buku nilai</button>
            </div></article></div>
      </section>
      <section class="ed-section ed-gallery-section" id="teaching-progress"><div class="ed-gallery-intro lh-reveal"><div><div class="ed-section-kicker">FITUR PENGAJARAN / 05</div><h2>Pengelolaan<br>perkuliahan</h2></div><p>Akses kurikulum, data mahasiswa, penilaian, dan analitik kelas.</p></div>
        <div class="ed-gallery-stage"><button type="button" class="ed-gallery-card lh-reveal" data-rp-go="lecturer-curriculum"><span class="ed-gallery-art ed-art-blue"><i></i><b>01 / KURIKULUM</b></span><span class="ed-gallery-caption"><strong>Kurikulum mata kuliah</strong><small>${list.length} mata kuliah diampu</small></span></button>
          <button type="button" class="ed-gallery-card lh-reveal" data-rp-go="lecturer-students" style="--ed-delay:70ms"><span class="ed-gallery-art ed-art-green"><i></i><b>02 / MAHASISWA</b></span><span class="ed-gallery-caption"><strong>Daftar mahasiswa</strong><small>${students.size} mahasiswa aktif</small></span></button>
          <button type="button" class="ed-gallery-card lh-reveal" data-rp-go="lecturer-grades" style="--ed-delay:140ms"><span class="ed-gallery-art ed-art-orange"><i></i><b>03 / PENILAIAN</b></span><span class="ed-gallery-caption"><strong>Penilaian tugas</strong><small>${pending.length} pengumpulan menunggu penilaian</small></span></button>
          <button type="button" class="ed-gallery-card lh-reveal" data-rp-go="lecturer-analytics" style="--ed-delay:210ms"><span class="ed-gallery-art ed-art-violet"><i></i><b>04 / ANALITIK</b></span><span class="ed-gallery-caption"><strong>Analitik kelas</strong><small>Lihat aktivitas pengajaran</small></span></button></div>
      </section>
      <section class="ed-section ed-activity-section"><div class="ed-section-heading lh-reveal"><div><div class="ed-section-kicker">AKTIVITAS KELAS / 06</div><h2>Aktivitas terbaru</h2></div><p>Aktivitas yang tercatat pada mata kuliah yang Anda ampu.</p></div><article class="ed-panel lh-reveal">${activityMarkup}</article></section>
    </div>`;
  }

  function renderLecturerCourses(user) {
    const list=assignedCourses(user);
    return pageHead('TEACHING COURSES','My teaching courses.','Pilih mata kuliah untuk mengelola kurikulum, pertemuan, materi, tugas, asesmen, dan mahasiswa.') + (list.length?`<div class="rp-card-grid">${list.map(c=>`<article class="rp-card"><div class="rp-card-top"><span>${safe(c.code||'KODE BELUM TERSEDIA')}</span>${pill(`${c.sks} SKS`)}</div><h3>${safe(c.name)}</h3><p>${safe(c.lecturer)}</p><div class="rp-card-meta"><span>${expectedAgendaCount(c)} agenda RPS</span><span>${getCourseMaterials(c.id).length} materi terbit</span></div><button class="rp-button rp-button-primary" type="button" data-rp-open-course="${safe(c.id)}">Buka Teaching Workspace →</button></article>`).join('')}</div>`:empty('Belum ada mata kuliah ditugaskan','Hubungi administrator untuk mendapatkan penugasan mata kuliah.'));
  }

  function renderLecturerCourse(route,user) {
    const c=courseById(route.courseId); if(!courses().some(x=>x.id===route.courseId)||(user.role==='lecturer'&&!assignedCourses(user).some(x=>x.id===c.id))) return renderForbidden();
    const meetings=agendaSlots(c);
    return pageHead('TEACHING WORKSPACE',c.name,`${c.sks} SKS · ${c.lecturer} · ${expectedAgendaCount(c)} agenda RPS`,button('Kembali ke mata kuliah','go-courses')) + `<section class="rp-course-hero"><div><p class="academic-kicker">${safe(c.code||'KODE TIDAK TERCANTUM')}</p><h2>${safe(c.name)}</h2><p>${safe(c.cpmk)}</p></div><div>${pill('Teaching access','success')}<strong>${expectedAgendaCount(c)}</strong><small>agenda RPS</small></div></section><div class="rp-course-shortcuts">${[['lecturer-curriculum','Curriculum & CPMK'],['lecturer-meetings','Meeting Planner'],['lms-materials','File Repository'],['lms-assignments','Assignments & Review'],['lecturer-assessments','Assessment Schedule'],['lecturer-students','Students'],['lecturer-grades','Official Grades']].map(([p,l])=>`<button type="button" class="rp-shortcut" data-rp-go="${p}">${l} →</button>`).join('')}</div><div class="rp-two-col"><section class="academic-panel"><p class="academic-kicker">CURRICULUM</p><h2>CPMK & CPL</h2><p>${safe(c.cpmk)}</p><small>CPL: ${safe(c.cpl)}</small></section><section class="academic-panel"><p class="academic-kicker">COURSE ACTIVITY</p><h2>Aktivitas terkelola</h2><div class="rp-mini-stats"><span><b>${getCourseMaterials(c.id).length}</b>Materi terbit</span><span><b>${getCourseAssignments(c.id).length}</b>Tugas</span><span><b>${getCourseAssessments(c.id).length}</b>Asesmen</span><span><b>${state.enrollments.filter(e=>e.courseId===c.id&&e.status==='active').length}</b>Mahasiswa</span></div></section></div><section class="academic-panel"><p class="academic-kicker">RPS MEETING PLAN</p><h2>Rencana pertemuan</h2><div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Pertemuan</th><th>Minggu</th><th>Topik</th><th>Metode</th><th>Penilaian</th><th>Bobot RPS</th></tr></thead><tbody>${meetings.map(slot=>{const first=slot.entries[0];const topic=slot.entries.length?slot.entries.map(m=>`<div><b>${safe(m[3])}</b><small>${safe(m[7]||'')}</small>${slot.duplicate?'<small>Nomor pertemuan ganda pada RPS; kedua entri dipertahankan.</small>':''}</div>`).join(''):'<span class="academic-tag">Belum terpetakan pada sumber RPS</span>';return `<tr><td>${slot.meetingNo}</td><td>${safe(slot.week??'—')}</td><td>${topic}</td><td>${safe(first?.[4]||'—')}</td><td>${safe(first?.[5]||'—')}</td><td>${safe(first?.[6]||'—')}</td></tr>`}).join('')}</tbody></table></div></section>`;
  }

  function renderLecturerCurriculum(user) {
    const list=assignedCourses(user);
    return pageHead('CURRICULUM MANAGEMENT','Curriculum & CPMK.','Tinjau capaian pembelajaran dan struktur pertemuan berdasarkan RPS yang tersedia.') + (list.length?list.map(c=>`<section class="academic-panel"><p class="academic-kicker">${safe(c.code||'KODE BELUM TERSEDIA')} · ${c.sks} SKS</p><h2>${safe(c.name)}</h2><h3 class="academic-subheading">CPMK</h3><p>${safe(c.cpmk)}</p><h3 class="academic-subheading">CPL</h3><p>${safe(c.cpl)}</p>${c.notes?`<div class="rp-note-alert">Catatan sumber: ${safe(c.notes)}</div>`:''}<p class="rp-muted">${agendaSlots(c).filter(slot=>slot.mapped).length} entri sumber terpetakan dari ${expectedAgendaCount(c)} slot agenda RPS.</p></section>`).join(''):empty('Belum ada mata kuliah ditugaskan','Hubungi administrator untuk mendapatkan penugasan mata kuliah.'));
  }

  function renderLecturerMeetings(user) {
    const list=assignedCourses(user);
    if(!list.length) return pageHead('MEETING PLANNER','Meeting planner.','Rencana pertemuan mengacu pada agenda RPS.') + empty('Belum ada mata kuliah ditugaskan','Hubungi administrator untuk mendapatkan penugasan mata kuliah.');
    return pageHead('MEETING PLANNER','Meeting planner.','Rencana pertemuan mengacu pada agenda RPS. Catatan ruang dan tanggal aktual dapat ditambahkan secara terpisah.') + `<div class="rp-toolbar"><label>Mata kuliah<select class="academic-select" id="rpMeetingCourse">${courseOptions(list[0]?.id||'')}</select></label></div>${list.map(c=>`<section class="academic-panel"><p class="academic-kicker">${safe(c.name)}</p><h2>${expectedAgendaCount(c)} agenda RPS</h2><div class="rp-meeting-list">${agendaSlots(c).map(slot=>{const first=slot.entries[0];return `<div><span class="rp-meeting-number">${slot.meetingNo}</span><div><b>${slot.entries.length?slot.entries.map(m=>safe(m[3])).join(' / '):'Agenda belum terpetakan'}</b><small>Minggu ${safe(slot.week??'—')} · ${safe(first?.[2]||'Belum ditentukan')} · ${safe(first?.[4]||'Perlu konfirmasi sumber')}</small>${slot.duplicate?'<small>Nomor pertemuan duplikat pada RPS.</small>':''}</div><span>${safe(first?.[6]||'—')}</span></div>`}).join('')}</div></section>`).join('')}`;
  }

  function renderLecturerMaterials(user) {
    const list=state.materials.filter(m=>assignedCourses(user).some(c=>c.id===m.courseId));
    if(!assignedCourses(user).length) return pageHead('TEACHING ACCESS','Belum ada course.','Akun dosen belum memiliki penugasan mata kuliah.') + empty('Belum ada mata kuliah ditugaskan','Hubungi administrator untuk mendapatkan penugasan mata kuliah.');
    return pageHead('CONTENT DELIVERY','Learning materials.','Buat, kelola, dan publikasikan materi untuk mahasiswa pada mata kuliah yang Anda ampu.') + `<section class="academic-panel"><p class="academic-kicker">CREATE MATERIAL</p><h2>Tambah materi pembelajaran</h2><form class="rp-form-grid" data-rp-submit="material"><label>Mata kuliah<select class="academic-select" name="courseId">${courseOptions(assignedCourses(user)[0]?.id||'')}</select></label><label>Pertemuan / minggu<input class="academic-input" name="week" placeholder="Contoh: Pertemuan 3"></label><label class="rp-span-2">Judul materi<input class="academic-input" name="title" required placeholder="Judul materi"></label><label class="rp-span-2">Deskripsi<textarea class="academic-textarea" name="description" rows="3" placeholder="Ringkasan materi dan arahan belajar"></textarea></label><label class="rp-span-2">URL materi (opsional)<input class="academic-input" name="url" type="url" placeholder="https://... atau tautan file"></label><label>Status<select class="academic-select" name="status"><option value="draft">Draft</option><option value="published">Publikasikan</option></select></label><div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Simpan materi</button></div></form></section><section class="academic-panel"><p class="academic-kicker">MATERIAL LIBRARY</p><h2>Materi terkelola (${list.length})</h2>${list.length?`<div class="rp-list">${list.map(m=>`<div class="rp-course-row"><div><b>${safe(m.title)}</b><small>${safe(courseById(m.courseId).name)} · ${safe(m.week||'Materi')} · ${m.status==='published'?'Terbit':'Draft'}</small></div><div class="rp-row-actions">${pill(m.status==='published'?'Published':'Draft',m.status==='published'?'success':'warning')}<button class="rp-button rp-button-small" data-rp-toggle-material="${safe(m.id)}" type="button">${m.status==='published'?'Tarik':'Publikasikan'}</button><button class="rp-icon-action" data-rp-delete-material="${safe(m.id)}" type="button">×</button></div></div>`).join('')}</div>`:empty('Belum ada materi','Gunakan formulir di atas untuk menambahkan materi pertama.')}</section>`;
  }

  function renderLecturerAssignments(user, route = {}) {
    const list=state.assignments.filter(a=>assignedCourses(user).some(c=>c.id===a.courseId)&&(!route.itemId||route.itemId===a.id));
    if(!assignedCourses(user).length) return pageHead('TEACHING ACCESS','Belum ada course.','Akun dosen belum memiliki penugasan mata kuliah.') + empty('Belum ada mata kuliah ditugaskan','Hubungi administrator untuk mendapatkan penugasan mata kuliah.');
    return pageHead('ASSIGNMENT MANAGEMENT','Assignment manager.','Buat tugas dan proyek, atur tenggat, lalu pantau submission mahasiswa.') + `<section class="academic-panel"><p class="academic-kicker">CREATE ASSIGNMENT</p><h2>Buat tugas / proyek</h2><form class="rp-form-grid" data-rp-submit="create-assignment"><label>Mata kuliah<select class="academic-select" name="courseId">${courseOptions(assignedCourses(user)[0]?.id||'')}</select></label><label>Jenis<select class="academic-select" name="type"><option>Tugas</option><option>Proyek</option><option>Praktikum</option><option>Presentasi</option></select></label><label class="rp-span-2">Judul tugas<input class="academic-input" name="title" required></label><label class="rp-span-2">Instruksi<textarea class="academic-textarea" name="description" rows="3"></textarea></label><label>Deadline<input class="academic-input" name="dueDate" type="date"></label><label>Skor maksimum<input class="academic-input" name="points" type="number" min="1" max="1000" value="100"></label><label>Status<select class="academic-select" name="status"><option value="draft">Draft</option><option value="published">Publikasikan</option></select></label><div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Simpan tugas</button></div></form></section><section class="academic-panel"><p class="academic-kicker">ASSIGNMENT LIST</p><h2>Daftar tugas (${list.length})</h2>${list.length?`<div class="rp-list">${list.map(a=>{const subs=state.submissions.filter(s=>s.kind==='assignment'&&s.itemId===a.id);return `<article class="rp-list-card"><div><p class="academic-kicker">${safe(courseById(a.courseId).name)} · ${safe(a.type)}</p><h3>${safe(a.title)}</h3><p>${safe(a.description||'')}</p><div class="rp-inline-meta"><span>Deadline: ${fmtDate(a.dueDate)}</span><span>${subs.length} submission</span>${pill(a.status==='published'?'Published':'Draft',a.status==='published'?'success':'warning')}</div></div><div class="rp-list-actions"><button class="rp-button rp-button-small" data-rp-toggle-assignment="${safe(a.id)}" type="button">${a.status==='published'?'Unpublish':'Publish'}</button><button class="rp-icon-action" data-rp-delete-assignment="${safe(a.id)}" type="button">×</button></div></article>`}).join('')}</div>`:empty('Belum ada tugas','Tugas yang dibuat akan tampil pada daftar ini.')}</section>`;
  }

  function renderLecturerAssessments(user, route = {}) {
    const list=state.assessments.filter(a=>assignedCourses(user).some(c=>c.id===a.courseId)&&(!route.itemId||route.itemId===a.id));
    if(!assignedCourses(user).length) return pageHead('TEACHING ACCESS','Belum ada course.','Akun dosen belum memiliki penugasan mata kuliah.') + empty('Belum ada mata kuliah ditugaskan','Hubungi administrator untuk mendapatkan penugasan mata kuliah.');
    return pageHead('ASSESSMENT BUILDER','Assessment builder.','Buat komponen evaluasi, tentukan jadwal dan bobot, lalu publikasikan kepada mahasiswa.') + `<section class="academic-panel"><p class="academic-kicker">CREATE ASSESSMENT</p><h2>Buat asesmen</h2><form class="rp-form-grid" data-rp-submit="create-assessment"><label>Mata kuliah<select class="academic-select" name="courseId">${courseOptions(assignedCourses(user)[0]?.id||'')}</select></label><label>Jenis<select class="academic-select" name="type"><option>Kuis</option><option>UTS</option><option>UAS</option><option>Praktikum</option><option>Presentasi</option><option>Proyek</option></select></label><label class="rp-span-2">Nama asesmen<input class="academic-input" name="title" required></label><label class="rp-span-2">Instruksi<textarea class="academic-textarea" name="instructions" rows="3"></textarea></label><label>Tanggal (opsional)<input class="academic-input" name="date" type="date"></label><label>Bobot (%)<input class="academic-input" name="weight" type="number" min="0" max="100" step="0.1" placeholder="Belum ditentukan"></label><label>Status<select class="academic-select" name="status"><option value="draft">Draft</option><option value="published">Publikasikan</option></select></label><div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Simpan asesmen</button></div></form></section><section class="academic-panel"><p class="academic-kicker">ASSESSMENT LIST</p><h2>Daftar asesmen (${list.length})</h2>${list.length?`<div class="rp-list">${list.map(a=>`<div class="rp-course-row"><div><b>${safe(a.title)}</b><small>${safe(courseById(a.courseId).name)} · ${safe(a.type)} · Bobot ${safe(a.weight||'—')}%</small></div><div class="rp-row-actions">${pill(a.status==='published'?'Published':'Draft',a.status==='published'?'success':'warning')}<button class="rp-button rp-button-small" data-rp-toggle-assessment="${safe(a.id)}" type="button">${a.status==='published'?'Unpublish':'Publish'}</button><button class="rp-icon-action" data-rp-delete-assessment="${safe(a.id)}" type="button">×</button></div></div>`).join('')}</div>`:empty('Belum ada asesmen','Asesmen yang dibuat akan tampil di sini.')}</section>`;
  }

  function renderLecturerStudents(user) {
    const courseIds=assignedCourses(user).map(c=>c.id);
    const enrollments=state.enrollments.filter(e=>courseIds.includes(e.courseId)&&e.status==='active');
    const unique=[...new Set(enrollments.map(e=>e.userId))].map(userById).filter(Boolean);
    return pageHead('STUDENT MANAGEMENT','Student management.','Lihat mahasiswa terdaftar dan mata kuliah yang mereka ikuti.') + `<div class="academic-stat-grid">${stat('MAHASISWA AKTIF',unique.length,'Mahasiswa unik')}${stat('ENROLLMENT',enrollments.length,'Relasi mahasiswa–mata kuliah')}${stat('MATA KULIAH',courseIds.length,'Course dalam cakupan akun')}${stat('SUBMISSION',state.submissions.filter(s=>courseIds.includes(s.courseId)).length,'Tugas dan asesmen masuk')}</div><div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Mahasiswa</th><th>ID</th><th>Email</th><th>Mata kuliah</th><th>Status</th></tr></thead><tbody>${unique.map(u=>`<tr><td><b>${safe(u.name)}</b></td><td>${safe(u.studentId||'—')}</td><td>${safe(u.email)}</td><td>${enrollments.filter(e=>e.userId===u.id).map(e=>safe(courseById(e.courseId).name)).join('<br>')}</td><td>${pill('Aktif','success')}</td></tr>`).join('')||'<tr><td colspan="5">Belum ada mahasiswa terdaftar.</td></tr>'}</tbody></table></div>`;
  }

  function renderLecturerAttendance(user) {
    const list=assignedCourses(user); if(!list.length) return pageHead('ATTENDANCE MANAGEMENT','Attendance management.','Catat kehadiran mahasiswa per mata kuliah dan pertemuan.') + empty('Belum ada mata kuliah ditugaskan','Hubungi administrator untuk mendapatkan penugasan mata kuliah.'); const selected=list[0]?.id||''; const course=courseById(selected); const students=learners().filter(u=>enrolled(u.id,selected));
    return pageHead('ATTENDANCE MANAGEMENT','Attendance management.','Catat kehadiran mahasiswa per mata kuliah dan pertemuan. Data ini merupakan catatan demo lokal.') + `<section class="academic-panel"><div class="rp-toolbar"><label>Mata kuliah<select class="academic-select" id="rpAttendanceCourse">${courseOptions(selected)}</select></label><label>Pertemuan<select class="academic-select" id="rpAttendanceWeek">${(course?.meetings||[]).map(m=>`<option value="${safe(m[0])}">Pertemuan ${safe(m[0])} · Minggu ${safe(m[1]??'—')}</option>`).join('')}</select></label></div><div id="rpAttendanceTable">${renderAttendanceTable(selected,course?.meetings?.[0]?.[0]||1,students)}</div></section>`;
  }
  function renderAttendanceTable(courseId,meetingNo,students) {
    return `<div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Mahasiswa</th><th>Status kehadiran</th></tr></thead><tbody>${students.map(u=>{const rec=state.attendance.find(a=>a.userId===u.id&&a.courseId===courseId&&Number(a.meetingNo)===Number(meetingNo));return `<tr><td><b>${safe(u.name)}</b><small>${safe(u.studentId||u.email)}</small></td><td><select class="academic-select" data-rp-attendance-user="${safe(u.id)}" data-course-id="${safe(courseId)}" data-meeting-no="${safe(meetingNo)}"><option value="unmarked" ${!rec?'selected':''}>Belum dicatat</option><option value="present" ${rec?.status==='present'?'selected':''}>Hadir</option><option value="late" ${rec?.status==='late'?'selected':''}>Terlambat</option><option value="absent" ${rec?.status==='absent'?'selected':''}>Tidak hadir</option></select></td></tr>`}).join('')||'<tr><td colspan="2">Belum ada mahasiswa pada mata kuliah ini.</td></tr>'}</tbody></table></div>`;
  }

  function renderLecturerGrades(user) {
    const list=state.assessments.filter(a=>a.status==='published'&&assignedCourses(user).some(c=>c.id===a.courseId)).concat(state.assignments.filter(a=>a.status==='published'&&assignedCourses(user).some(c=>c.id===a.courseId)).map(a=>({...a,type:'Tugas',kind:'assignment'})));
    const selected=list.find(x=>x.id===state.selectedGradeItemId)||list[0];
    const submissions=selected?state.submissions.filter(s=>s.itemId===selected.id&&s.kind===(selected.kind||'assessment')):[];
    return pageHead('GRADE MANAGEMENT','Grade management.','Periksa submission dan input nilai mahasiswa. Nilai hanya terlihat oleh mahasiswa pemiliknya.') + `<section class="academic-panel"><div class="rp-toolbar"><label>Komponen penilaian<select class="academic-select" id="rpGradeItem">${list.map(a=>`<option value="${safe(a.id)}" ${selected?.id===a.id?'selected':''} data-kind="${safe(a.kind||'assessment')}">${safe(a.title)} · ${safe(courseById(a.courseId).name)}</option>`).join('')}</select></label></div>${selected?`<div class="rp-list">${submissions.map(s=>{const u=userById(s.userId);const g=getGrade(s.userId,s.itemId);return `<article class="rp-list-card"><div><h3>${safe(u?.name||'Mahasiswa')}</h3><p>${safe(s.answer||'Tidak ada jawaban teks')} ${s.url?`· ${safe(s.url)}`:''}</p><small>Dikirim ${new Date(s.submittedAt).toLocaleString('id-ID')}</small></div><form class="rp-grade-form" data-rp-submit="grade"><input type="hidden" name="userId" value="${safe(s.userId)}"><input type="hidden" name="itemId" value="${safe(s.itemId)}"><input type="hidden" name="courseId" value="${safe(s.courseId)}"><input type="hidden" name="kind" value="${safe(s.kind)}"><label>Nilai<input class="academic-input" name="score" type="number" min="0" max="100" step="0.1" required value="${safe(g?.score??'')}"></label><label>Feedback<input class="academic-input" name="feedback" value="${safe(g?.feedback||'')}" placeholder="Feedback"></label><button class="rp-button rp-button-primary" type="submit">Simpan nilai</button></form></article>`}).join('')||empty('Belum ada submission','Submission mahasiswa akan muncul setelah tugas atau asesmen dikumpulkan.')}</div>`:empty('Belum ada komponen penilaian','Buat dan publikasikan tugas atau asesmen terlebih dahulu.')}</section>`;
  }

  function renderLecturerAnalytics(user) {
    const ids=assignedCourses(user).map(c=>c.id);const en=state.enrollments.filter(e=>ids.includes(e.courseId)&&e.status==='active');const subs=state.submissions.filter(s=>ids.includes(s.courseId));const graded=subs.filter(s=>getGrade(s.userId,s.itemId)).length;const avg=state.grades.filter(g=>ids.includes(g.courseId));
    return pageHead('STUDENT ANALYTICS','Student performance analytics.','Ringkasan aktivitas mahasiswa, submission, penilaian, dan kehadiran dalam cakupan mata kuliah Anda.') + `<div class="academic-stat-grid">${stat('ENROLLMENT',en.length,'Relasi mahasiswa–course')}${stat('SUBMISSION',subs.length,'Tugas dan asesmen terkumpul')}${stat('SUDAH DINILAI',graded,`${subs.length-graded} menunggu penilaian`)}${stat('RATA-RATA NILAI',avg.length?(avg.reduce((n,g)=>n+Number(g.score),0)/avg.length).toFixed(1):'—','Rata-rata komponen tercatat')}</div><section class="academic-panel"><p class="academic-kicker">BY COURSE</p><h2>Ringkasan per mata kuliah</h2>${assignedCourses(user).map(c=>{const es=state.enrollments.filter(e=>e.courseId===c.id&&e.status==='active').length;const ss=state.submissions.filter(s=>s.courseId===c.id).length;const gs=state.grades.filter(g=>g.courseId===c.id);return `<div class="rp-progress-row"><div><strong>${safe(c.name)}</strong><span>${es} mahasiswa · ${ss} submission · ${gs.length} nilai</span></div><div class="rp-progress-track"><i style="width:${percent(gs.length,Math.max(1,ss))}%"></i></div></div>`}).join('')}</section>`;
  }

  function renderLecturerAnnouncements(user) {
    const list=state.announcements.filter(a=>a.authorId===user.id||assignedCourses(user).some(c=>c.id===a.courseId));
    const events=state.calendarEvents.filter(e=>e.authorId===user.id);
    if(!assignedCourses(user).length) return pageHead('TEACHING ACCESS','Belum ada course.','Akun dosen belum memiliki penugasan mata kuliah.') + empty('Belum ada mata kuliah ditugaskan','Hubungi administrator untuk mendapatkan penugasan mata kuliah.');
    return pageHead('COMMUNICATION','Announcements & calendar.','Sampaikan informasi perkuliahan dan tambahkan agenda akademik untuk mahasiswa.') + `<section class="academic-panel"><p class="academic-kicker">NEW ANNOUNCEMENT</p><h2>Buat pengumuman</h2><form class="rp-form-grid" data-rp-submit="announcement"><label>Mata kuliah<select class="academic-select" name="courseId"><option value="all">Semua mata kuliah saya</option>${courseOptions(assignedCourses(user)[0]?.id||'')}</select></label><label class="rp-span-2">Judul<input class="academic-input" name="title" required></label><label class="rp-span-2">Pesan<textarea class="academic-textarea" name="message" rows="4" required></textarea></label><div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Publikasikan pengumuman</button></div></form></section><section class="academic-panel"><p class="academic-kicker">ACADEMIC CALENDAR</p><h2>Tambahkan agenda</h2><form class="rp-form-grid" data-rp-submit="calendar-event"><label>Mata kuliah<select class="academic-select" name="courseId"><option value="all">Semua mata kuliah saya</option>${courseOptions(assignedCourses(user)[0]?.id||'')}</select></label><label>Tanggal<input class="academic-input" name="date" type="date" required></label><label class="rp-span-2">Nama agenda<input class="academic-input" name="title" required></label><label class="rp-span-2">Catatan<textarea class="academic-textarea" name="description" rows="2"></textarea></label><div class="rp-form-end"><button class="rp-button rp-button-secondary" type="submit">Tambahkan ke kalender</button></div></form>${events.length?events.map(e=>`<div class="rp-event-row"><strong>${safe(e.title)}</strong><small>${fmtDate(e.date)} · ${safe(e.courseId==='all'?'Semua mata kuliah':courseById(e.courseId).name)}</small></div>`).join(''):''}</section><section class="academic-panel"><p class="academic-kicker">PUBLISHED</p><h2>Pengumuman sebelumnya</h2>${list.length?list.map(a=>`<article class="rp-note"><div><b>${safe(a.title)}</b><small>${safe(a.courseId==='all'?'Semua mata kuliah':courseById(a.courseId).name)} · ${fmtDate((a.createdAt||'').slice(0,10))}</small><p>${safe(a.message)}</p></div></article>`).join(''):empty('Belum ada pengumuman','Pengumuman yang Anda buat akan muncul di sini.')}</section>`;
  }

  function renderAdminDashboard(user) {
    const active=state.users.filter(u=>u.status==='active');
    return pageHead('SYSTEM ADMINISTRATION','Administration dashboard.','Kelola identitas pengguna, hak akses, struktur mata kuliah, enrollment, dan konfigurasi semester.') + `<div class="rp-welcome-strip"><div><p class="academic-kicker">ADMINISTRATOR WORKSPACE</p><strong>Pusat administrasi akademik.</strong><span>Perubahan data disimpan pada database SQLite lokal melalui server aplikasi.</span></div>${pill('Akses administrator','success')}</div><div class="academic-stat-grid">${stat('TOTAL USERS',state.users.length,'Seluruh akun terdaftar')}${stat('ACTIVE USERS',active.length,'Akun berstatus aktif')}${stat('COURSES',courses().length,'Mata kuliah terdaftar')}${stat('ENROLLMENTS',state.enrollments.filter(e=>e.status==='active').length,'Relasi aktif mahasiswa–course')}</div><div class="rp-card-grid rp-admin-shortcuts">${[['admin-users','Pengelolaan pengguna','Kelola akun learner, lecturer, dan administrator.'],['admin-roles','Peran & hak akses','Tinjau pembagian tanggung jawab dan akses.'],['admin-courses','Pengelolaan mata kuliah','Kelola katalog dan informasi mata kuliah.'],['admin-semesters','Pengelolaan semester','Atur semester aktif dan periode akademik.'],['admin-enrollments','Pengelolaan enrollment','Hubungkan mahasiswa ke mata kuliah.'],['admin-teaching-assignments','Penugasan dosen','Tetapkan mata kuliah yang dikelola setiap dosen.'],['admin-audit','Riwayat audit','Telusuri perubahan yang tercatat.']].map(([p,t,d])=>`<button class="rp-admin-shortcut" type="button" data-rp-go="${p}"><b>${t}</b><span>${d}</span><i>Buka modul →</i></button>`).join('')}</div>`;
  }

  function renderAdminUsers(user) {
    return pageHead('IDENTITY MANAGEMENT','User management.','Buat dan kelola akun pengguna. Password disimpan sebagai hash di backend; role menentukan izin yang diperiksa server.') + `<section class="academic-panel"><p class="academic-kicker">CREATE USER</p><h2>Tambah pengguna</h2><form class="rp-form-grid" data-rp-submit="create-user"><label>Nama lengkap<input class="academic-input" name="name" required></label><label>Email<input class="academic-input" name="email" type="email" required></label><label>Role<select class="academic-select" name="role"><option value="learner">Learner</option><option value="lecturer">Lecturer</option><option value="admin">Administrator</option></select></label><label>ID akademik (opsional)<input class="academic-input" name="academicId" placeholder="NIM / NIDN / ID"></label><label class="rp-span-2">Password awal<input class="academic-input" name="password" minlength="10" placeholder="Minimal 10 karakter" required></label><div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Buat akun</button></div></form></section><section class="academic-panel"><p class="academic-kicker">DIRECTORY</p><h2>Daftar pengguna (${state.users.length})</h2><div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Pengguna</th><th>Role</th><th>ID</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${state.users.map(u=>`<tr><td><b>${safe(u.name)}</b><small>${safe(u.email)}</small></td><td><select class="academic-select rp-user-role-select" data-rp-user-role="${safe(u.id)}"><option value="learner" ${u.role==='learner'?'selected':''}>Learner</option><option value="lecturer" ${u.role==='lecturer'?'selected':''}>Lecturer</option><option value="admin" ${u.role==='admin'?'selected':''}>Administrator</option></select></td><td>${safe(u.studentId||u.employeeId||'—')}</td><td>${pill(u.status==='active'?'Aktif':'Nonaktif',u.status==='active'?'success':'warning')}</td><td><div class="rp-row-actions"><button class="rp-button rp-button-small" data-rp-toggle-user="${safe(u.id)}" type="button">${u.status==='active'?'Nonaktifkan':'Aktifkan'}</button>${u.id!=='demo-admin'?`<button class="rp-icon-action" data-rp-delete-user="${safe(u.id)}" type="button">×</button>`:''}</div></td></tr>`).join('')}</tbody></table></div></section>`;
  }

  function renderAdminRoles() {
    const rows=[['Dashboard','✓','✓','✓'],['Mengikuti pembelajaran','✓','—','—'],['Membuat materi','—','✓','—'],['Mengelola tugas & asesmen','—','✓','—'],['Input nilai & kehadiran','—','✓','—'],['Mengelola akun','—','—','✓'],['Mengatur role & enrollment','—','—','✓'],['Konfigurasi semester & sistem','—','—','✓']];
    return pageHead('ACCESS CONTROL','Roles & permissions.','Matriks tanggung jawab untuk tiga portal. Backend lokal memeriksa izin pada endpoint terkait. Sebelum deployment kampus, lakukan audit keamanan dan uji otorisasi menyeluruh.') + `<section class="academic-panel"><p class="academic-kicker">ROLE MATRIX</p><h2>Permission overview</h2><div class="rp-table-wrap"><table class="rp-table rp-permission-table"><thead><tr><th>Capability</th><th>Learner</th><th>Lecturer</th><th>Administrator</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${safe(r[0])}</td>${r.slice(1).map(v=>`<td>${v==='✓'?'<b class="rp-check">✓</b>':'<span class="rp-dash">—</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section><div class="rp-note-alert">Prinsip least privilege: Learner hanya melihat data miliknya dan materi pada enrollment aktif; Lecturer mengelola course yang ditugaskan; Administrator mengelola konfigurasi platform. Matriks ini merupakan ringkasan hak akses utama, bukan editor izin yang dapat dikonfigurasi. Backend lokal memeriksa izin pada endpoint terkait.</div>`;
  }

  function renderAdminCourses() {
    const first=courses()[0];
    return pageHead('ACADEMIC STRUCTURE','Course management.','Kelola katalog mata kuliah yang digunakan bersama oleh seluruh portal.') + `<section class="academic-panel"><p class="academic-kicker">CREATE COURSE</p><h2>Tambah mata kuliah</h2><form class="rp-form-grid" data-rp-submit="create-course"><label>Kode mata kuliah<input class="academic-input" name="code" placeholder="Contoh: IFK0001"></label><label>Nama mata kuliah<input class="academic-input" name="name" required></label><label>SKS<input class="academic-input" name="sks" type="number" min="1" max="8" value="3"></label><label>Dosen pengampu<input class="academic-input" name="lecturer" placeholder="Nama dosen"></label><label class="rp-span-2">CPMK<textarea class="academic-textarea" name="cpmk" rows="2"></textarea></label><label class="rp-span-2">CPL<input class="academic-input" name="cpl"></label><div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Tambah mata kuliah</button></div></form></section><section class="academic-panel"><p class="academic-kicker">EDIT COURSE</p><h2>Perbarui informasi mata kuliah</h2><form class="rp-form-grid" data-rp-submit="update-course"><label class="rp-span-2">Pilih mata kuliah<select class="academic-select" name="courseId" id="rpCourseEditSelect">${courses().map(c=>`<option value="${safe(c.id)}">${safe(c.name)}</option>`).join('')}</select></label><label>Kode<input class="academic-input" name="code" value="${safe(first.code||'')}"></label><label>Nama<input class="academic-input" name="name" value="${safe(first.name)}" required></label><label>SKS<input class="academic-input" name="sks" type="number" min="1" max="8" value="${safe(first.sks)}"></label><label>Dosen<input class="academic-input" name="lecturer" value="${safe(first.lecturer||'')}"></label><label class="rp-span-2">CPMK<textarea class="academic-textarea" name="cpmk" rows="2">${safe(first.cpmk||'')}</textarea></label><label class="rp-span-2">CPL<input class="academic-input" name="cpl" value="${safe(first.cpl||'')}"></label><div class="rp-form-end"><button class="rp-button rp-button-secondary" type="submit">Simpan perubahan</button></div></form></section><section class="academic-panel"><p class="academic-kicker">COURSE CATALOG</p><h2>Daftar mata kuliah (${courses().length})</h2><div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Mata kuliah</th><th>Kode</th><th>SKS</th><th>Dosen</th><th>Sumber</th></tr></thead><tbody>${courses().map(c=>`<tr><td><b>${safe(c.name)}</b><small>${safe(c.cpmk||'')}</small></td><td>${safe(c.code||'—')}</td><td>${safe(c.sks)}</td><td>${safe(c.lecturer||'Belum ditentukan')}</td><td>${safe(c.source||'Data tambahan')}</td></tr>`).join('')}</tbody></table></div></section>`;
  }

  function renderAdminSemesters() {
    const s=state.semester;
    return pageHead('ACADEMIC CONFIGURATION','Semester management.','Atur label semester aktif dan periode kalender. Tanggal tidak diisi otomatis.') + `<section class="academic-panel"><p class="academic-kicker">ACTIVE SEMESTER</p><h2>Konfigurasi semester</h2><form class="rp-form-grid" data-rp-submit="semester"><label class="rp-span-2">Nama semester<input class="academic-input" name="name" value="${safe(s.name)}" required></label><label>Tahun akademik<input class="academic-input" name="academicYear" value="${safe(s.academicYear)}" placeholder="2026/2027"></label><label>Periode<select class="academic-select" name="term"><option ${s.term==='Ganjil'?'selected':''}>Ganjil</option><option ${s.term==='Genap'?'selected':''}>Genap</option><option ${s.term==='Antara'?'selected':''}>Antara</option></select></label><label>Status<select class="academic-select" name="status"><option ${s.status==='Aktif'?'selected':''}>Aktif</option><option ${s.status==='Arsip'?'selected':''}>Arsip</option><option ${s.status==='Persiapan'?'selected':''}>Persiapan</option></select></label><label>Tanggal mulai<input class="academic-input" type="date" name="startDate" value="${safe(s.startDate)}"></label><label>Tanggal selesai<input class="academic-input" type="date" name="endDate" value="${safe(s.endDate)}"></label><div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Simpan konfigurasi</button></div></form></section>`;
  }

  function renderAdminEnrollments() {
    const list=state.enrollments;
    return pageHead('ACADEMIC RELATIONSHIPS','Enrollment management.','Hubungkan akun learner dengan mata kuliah yang dapat mereka akses.') + `<section class="academic-panel"><p class="academic-kicker">NEW ENROLLMENT</p><h2>Daftarkan mahasiswa</h2><form class="rp-form-grid" data-rp-submit="enrollment"><label>Mahasiswa<select class="academic-select" name="userId">${learnerOptions()}</select></label><label>Mata kuliah<select class="academic-select" name="courseId">${courseOptions(courses()[0]?.id||'')}</select></label><div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Tambahkan enrollment</button></div></form></section><section class="academic-panel"><p class="academic-kicker">ENROLLMENT DIRECTORY</p><h2>Relasi aktif (${list.filter(e=>e.status==='active').length})</h2><div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Mahasiswa</th><th>Mata kuliah</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${list.map(e=>`<tr><td>${safe(userById(e.userId)?.name||'User tidak ditemukan')}</td><td>${safe(courseById(e.courseId).name)}</td><td>${fmtDate((e.enrolledAt||'').slice(0,10))}</td><td>${pill(e.status==='active'?'Aktif':'Nonaktif',e.status==='active'?'success':'warning')}</td><td><button class="rp-button rp-button-small" data-rp-delete-enrollment="${safe(e.id)}" type="button">Hapus</button></td></tr>`).join('')||'<tr><td colspan="5">Belum ada enrollment.</td></tr>'}</tbody></table></div></section>`;
  }

  function renderAdminTeachingAssignments() {
    const lecturers=state.users.filter(u=>u.role==='lecturer'&&u.status==='active');
    return pageHead('ACADEMIC RESPONSIBILITY','Lecturer assignments.','Tetapkan mata kuliah yang dapat dikelola oleh setiap akun dosen.') + `<section class="academic-panel"><p class="academic-kicker">ASSIGN COURSE TO LECTURER</p><h2>Penugasan dosen</h2><form class="rp-form-grid" data-rp-submit="teaching-assignment"><label>Dosen<select class="academic-select" name="lecturerId">${lecturers.map(u=>`<option value="${safe(u.id)}">${safe(u.name)} · ${safe(u.email)}</option>`).join('')}</select></label><label>Mata kuliah<select class="academic-select" name="courseId">${courseOptions(courses()[0]?.id||'')}</select></label><div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Tetapkan mata kuliah</button></div></form></section><section class="academic-panel"><p class="academic-kicker">ASSIGNMENT DIRECTORY</p><h2>Daftar penugasan</h2><div class="rp-table-wrap"><table class="rp-table"><thead><tr><th>Dosen</th><th>Mata kuliah</th><th>SKS</th><th>Aksi</th></tr></thead><tbody>${state.teachingAssignments.map(a=>`<tr><td>${safe(userById(a.lecturerId)?.name||'Dosen tidak ditemukan')}</td><td>${safe(courseById(a.courseId).name)}</td><td>${safe(courseById(a.courseId).sks)}</td><td><button class="rp-button rp-button-small" type="button" data-rp-delete-teaching-assignment="${safe(a.id)}">Hapus</button></td></tr>`).join('')||'<tr><td colspan="4">Belum ada penugasan dosen.</td></tr>'}</tbody></table></div><p class="rp-muted">Akun Dosen Demo disediakan sebagai akun demonstrasi dengan akses ke seluruh tujuh mata kuliah. Akun dosen lain hanya mendapat course yang ditetapkan di atas.</p></section>`;
  }

  function renderAdminAudit() {
    return pageHead('SYSTEM TRACEABILITY','Audit trail.','Riwayat perubahan data yang dicatat oleh backend untuk seluruh portal.') + (state.audit.length?`<div class="rp-list">${state.audit.slice(0,100).map(a=>`<article class="rp-list-card"><div><p class="academic-kicker">${safe(a.action)} · ${safe(a.entity)}</p><h3>${safe(a.detail||'Perubahan data')}</h3><small>${safe(a.actor)} · ${roleLabel(a.role)} · ${new Date(a.at).toLocaleString('id-ID')}</small></div></article>`).join('')}</div>`:empty('Belum ada aktivitas audit','Aksi perubahan akan tercatat setelah pengguna mengelola data.'));
  }

  function renderAdminSettings() {
    return pageHead('SYSTEM SETTINGS','System settings & backup.','Kelola backup database, pulihkan data akademik, dan periksa status penyimpanan backend.') + `<section class="academic-panel"><p class="academic-kicker">DATA PORTABILITY</p><h2>Backup & restore</h2><p class="rp-muted">Backup mencakup metadata akun, enrollment, materi, tugas, asesmen, submission, nilai, kehadiran, kalender, catatan, Java Web progress, checklist pribadi, dan konfigurasi. Password hash tidak disertakan.</p><div class="rp-quick-actions">${button('Unduh backup JSON','export-backup','primary')}<label class="rp-file-button">Import backup JSON<input type="file" id="rpImportFile" accept="application/json"></label></div></section><section class="academic-panel"><p class="academic-kicker">DATABASE STATUS</p><h2>Database lokal</h2><p>Jumlah catatan audit: <b>${state.audit.length}</b>. Penyimpanan: <code>SQLite database</code> melalui backend API.</p><div class="rp-note-alert">Data tersimpan pada SQLite di folder data. Server hanya terikat ke komputer lokal (127.0.0.1). Untuk penggunaan kampus/multi-perangkat diperlukan deployment HTTPS, database terpusat, dan audit keamanan sebelum produksi.</div><button type="button" class="rp-button rp-button-danger" data-rp-action="reset-data">Reset data demo</button></section>`;
  }

  function renderAccountSecurity(user) {
    return pageHead('ACCOUNT SECURITY','Password & account security.','Perbarui password akun Anda. Password baru minimal 10 karakter dan disimpan sebagai hash di backend.') + `<section class="academic-panel"><p class="academic-kicker">CHANGE PASSWORD</p><h2>${safe(user.email)}</h2><form class="rp-form-grid" data-rp-submit="change-password"><label class="rp-span-2">Password saat ini<input class="academic-input" type="password" name="currentPassword" autocomplete="current-password" required></label><label>Password baru<input class="academic-input" type="password" name="newPassword" minlength="10" autocomplete="new-password" required></label><label>Ulangi password baru<input class="academic-input" type="password" name="confirmPassword" minlength="10" autocomplete="new-password" required></label><div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Perbarui password</button></div></form><div class="rp-note-alert">Jangan gunakan password demo untuk akun pribadi. Setelah perubahan, sesi lain pada akun ini akan dikeluarkan.</div></section>`;
  }

  function renderForbidden() {
    return pageHead('ACCESS RESTRICTED','Akses tidak tersedia.','Akun Anda tidak memiliki izin untuk membuka halaman ini.') + `<section class="academic-panel">${empty('Pembatasan akses aktif','Kembali ke dashboard portal Anda atau hubungi administrator untuk perubahan hak akses.')}</section>`;
  }

  function pageAllowed(role,page) {
    if (page === 'teaching-calendar') return role === 'lecturer';
    if (page === 'course-lessons') return ['learner','lecturer','admin'].includes(role);
    const pages={
      learner:new Set(['dashboard','my-learning','courses','course','curriculum','planner','materials','assignments','assessments','calendar','grades','attendance','analytics','achievements','library','history','account-security','lms-classroom','lms-assignments','lms-quizzes','lms-discussions','lms-library','lms-notifications']),
      lecturer:new Set(['dashboard','lecturer-courses','lecturer-course','lecturer-curriculum','lecturer-meetings','lecturer-materials','lecturer-assignments','lecturer-assessments','lecturer-students','lecturer-attendance','lecturer-grades','lecturer-analytics','lecturer-announcements','account-security','lms-teaching','lms-materials','lms-assignments','lms-question-bank','lms-quizzes','lms-discussions','lms-notifications']),
      admin:new Set(['dashboard','admin-users','admin-roles','admin-courses','admin-semesters','admin-enrollments','admin-teaching-assignments','admin-audit','admin-settings','account-security','lms-overview','lms-files','lms-notifications'])
    };
    return pages[role]?.has(page) || false;
  }

  function recordVisit(route,user) {
    if (user.role !== 'learner') return;
    const key=`${user.id}|${route.page}|${route.courseId||''}`;
    if(key===lastVisitKey) return;
    lastVisitKey=key;
    state.history.unshift({id:id('hist'),userId:user.id,page:route.page,title:pageTitle(route.page),at:nowISO()});
    state.history=state.history.slice(0,200);
    save();
  }
  function pageTitle(page) {
    if (page === 'teaching-calendar') return 'Kalender Pengajaran';
    if (page === 'course-lessons') return 'Materi per Pertemuan';
    const labels={dashboard:'Dashboard',courses:'Course Catalog',course:'Course Workspace','my-learning':'My Learning',curriculum:'Curriculum Mapping',planner:'Meeting Planner',materials:'Legacy Learning Materials',assignments:'Legacy Assignment Center',assessments:'Assessment Schedule',calendar:'Academic Calendar',grades:'Grade Tracker',attendance:'Attendance Record',analytics:'Learning Analytics',achievements:'Achievement Center',library:'Personal Library',history:'Learning History','lecturer-courses':'My Teaching Courses','lecturer-course':'Teaching Workspace','lecturer-curriculum':'Curriculum & CPMK','lecturer-meetings':'Meeting Planner','lecturer-materials':'Legacy Learning Materials','lecturer-assignments':'Legacy Assignment Manager','lecturer-assessments':'Assessment Schedule','lecturer-students':'Student Management','lecturer-attendance':'Attendance Management','lecturer-grades':'Official Grade Management','lecturer-analytics':'Student Analytics','lecturer-announcements':'Announcements','admin-users':'User Management','admin-roles':'Roles & Permissions','admin-courses':'Course Management','admin-semesters':'Semester Management','admin-enrollments':'Enrollment Management','admin-teaching-assignments':'Lecturer Assignments','admin-audit':'Audit Trail','admin-settings':'System Settings','account-security':'Account Security','lms-classroom':'Virtual Classroom','lms-teaching':'Teaching Workspace','lms-materials':'File Repository','lms-assignments':'Assignment & Review','lms-question-bank':'Question Bank','lms-quizzes':'Online Quiz','lms-discussions':'Discussion Forum','lms-library':'Resource Library','lms-notifications':'Notifications','lms-overview':'LMS Overview','lms-files':'LMS File Repository'};
    return labels[page]||page;
  }

  function render(route) {
    const user=currentUser();
    if(!user){ syncShell('guest',route); return renderLogin(); }
    const role=user.role;
    if(!pageAllowed(role,route.page)) { syncShell(role,route); return renderForbidden(); }
    if(role==='learner'&&route.page==='course'&&(!courses().some(c=>c.id===route.courseId)||!enrolled(user.id,route.courseId))) { syncShell(role,route); return renderForbidden(); }
    recordNavigationVisit(route,user);
    syncShell(role,route);
    recordVisit(route,user);
    if(route.page==='account-security') return renderAccountSecurity(user);
    if(role==='learner') {
      switch(route.page) {
        case 'dashboard': return renderWelcome(user);
        case 'my-learning': return renderMyLearning(user);
        case 'materials': return renderLearnerMaterials(user);
        case 'assignments': return renderLearnerAssignments(user, route);
        case 'assessments': return renderLearnerAssessments(user, route);
        case 'calendar': return renderLearnerCalendar(user, route);
        case 'grades': return renderLearnerGrades(user);
        case 'attendance': return renderLearnerAttendance(user);
        case 'analytics': return renderLearnerAnalytics(user);
        case 'achievements': return renderAchievements(user);
        case 'library': return renderLibrary(user);
        case 'history': return renderHistory(user);
        default: return BASE.render(route);
      }
    }
    if(role==='lecturer') {
      switch(route.page) {
        case 'dashboard': return renderLecturerDashboard(user);
        case 'lecturer-courses': return renderLecturerCourses(user);
        case 'lecturer-course': return renderLecturerCourse(route,user);
        case 'lecturer-curriculum': return renderLecturerCurriculum(user);
        case 'lecturer-meetings': return renderLecturerMeetings(user);
        case 'teaching-calendar': return renderActivityCalendar(user, route);
        case 'lecturer-materials': return renderLecturerMaterials(user);
        case 'lecturer-assignments': return renderLecturerAssignments(user, route);
        case 'lecturer-assessments': return renderLecturerAssessments(user, route);
        case 'lecturer-students': return renderLecturerStudents(user);
        case 'lecturer-attendance': return renderLecturerAttendance(user);
        case 'lecturer-grades': return renderLecturerGrades(user);
        case 'lecturer-analytics': return renderLecturerAnalytics(user);
        case 'lecturer-announcements': return renderLecturerAnnouncements(user);
      }
    }
    if(role==='admin') {
      switch(route.page) {
        case 'dashboard': return renderAdminDashboard(user);
        case 'admin-users': return renderAdminUsers(user);
        case 'admin-roles': return renderAdminRoles();
        case 'admin-courses': return renderAdminCourses();
        case 'admin-semesters': return renderAdminSemesters();
        case 'admin-enrollments': return renderAdminEnrollments();
        case 'admin-teaching-assignments': return renderAdminTeachingAssignments();
        case 'admin-audit': return renderAdminAudit();
        case 'admin-settings': return renderAdminSettings();
      }
    }
    return renderForbidden();
  }

  async function login(email,password) {
    try {
      await window.AH_API.login(email, password);
      location.reload();
      return {ok:true};
    } catch (error) {
      return {ok:false,message:error.message || 'Email/password tidak cocok atau akun sedang nonaktif.'};
    }
  }
  async function submitPortalLogin(form, email, password, trigger) {
    const panel = form.closest('.rp-login-wrap');
    if (form.getAttribute('aria-busy') === 'true') return;
    const error = panel.querySelector(trigger?.hasAttribute('data-rp-demo-user') ? '[data-rp-demo-error]' : '#rpLoginError');
    const status = panel.querySelector('[data-rp-login-status]');
    const label = trigger?.querySelector('[data-rp-signin-label]');
    const originalLabel = label?.textContent;
    const buttons = Array.from(panel.querySelectorAll('button:not(:disabled)'));
    panel.querySelectorAll('.rp-error').forEach(message => { message.textContent = ''; });
    form.setAttribute('aria-busy', 'true');
    buttons.forEach(button => { button.disabled = true; });
    status.textContent = 'Sedang masuk…';
    if (label) label.textContent = 'Memuat…';

    const result = await login(email, password);
    if (result.ok) return;
    form.removeAttribute('aria-busy');
    buttons.forEach(button => { button.disabled = false; });
    if (label) label.textContent = originalLabel;
    status.textContent = '';
    error.textContent = result.message;
    if (document.activeElement === document.body) error.focus();
  }
  async function logout() {
    try { await window.AH_API.logout(); } catch (error) { console.error('Logout failed:', error); }
    location.reload();
  }
  function getFormData(form) { return Object.fromEntries(new FormData(form).entries()); }
  async function handleSubmit(form) {
    const kind=form.dataset.rpSubmit; const v=getFormData(form); const user=currentUser();
    if(!user) return;
    if(kind==='change-password') {
      if(v.newPassword !== v.confirmPassword) { alert('Konfirmasi password baru tidak cocok.'); return; }
      try { await window.AH_API.changePassword(v.currentPassword, v.newPassword); form.reset(); log('CHANGE_PASSWORD','account-security','Password diperbarui'); alert('Password berhasil diperbarui.'); navigate('account-security',{push:false}); }
      catch(error) { alert(`Perubahan password gagal: ${error.message}`); }
      return;
    }
    if(kind==='create-user') {
      try {
        const result = await window.AH_API.createUser({ name:v.name, email:v.email, role:v.role, academicId:v.academicId, password:v.password });
        state.users.push(result.user);
        log('CREATE','user',`${result.user.name} · ${roleLabel(result.user.role)}`);
        navigate('admin-users',{push:false});
        alert('Akun berhasil dibuat. Sampaikan password awal secara aman kepada pengguna.');
      } catch(error) { alert(`Pembuatan akun gagal: ${error.message}`); }
      return;
    }
    if(kind==='assignment'||kind==='assessment') {
      const itemId=v.itemId; const source=kind==='assignment'?state.assignments:state.assessments; const item=source.find(x=>x.id===itemId); if(!item) return;
      if(!v.answer?.trim()) { alert('Isi jawaban atau catatan pengerjaan terlebih dahulu.'); return; }
      const old=getSubmission(user.id,kind,itemId);
      if(old) Object.assign(old,{answer:v.answer,url:v.url||'',submittedAt:nowISO()});
      else state.submissions.push({id:id('sub'),userId:user.id,courseId:item.courseId,kind,itemId,answer:v.answer,url:v.url||'',submittedAt:nowISO()});
      log('SUBMIT',kind,`${user.name} mengirim ${item.title}`); navigate(kind==='assignment'?'assignments':'assessments',{push:false,itemId,courseId:item.courseId});
    } else if(kind==='note') {
      state.notes.unshift({id:id('note'),userId:user.id,courseId:v.courseId,title:v.title,content:v.content,createdAt:nowISO()}); log('CREATE','note',v.title); navigate('library',{push:false});
    } else if(kind==='material') {
      if(!assignedCourses(user).some(c=>c.id===v.courseId)) return;
      if(v.url && !/^https?:\/\//i.test(v.url)){alert('URL materi harus menggunakan http:// atau https://.');return;}
      state.materials.unshift({id:id('mat'),courseId:v.courseId,week:v.week,title:v.title,description:v.description,url:v.url,status:v.status,authorId:user.id,createdAt:nowISO()}); log('CREATE','material',v.title); navigate('lecturer-materials',{push:false});
    } else if(kind==='create-assignment') {
      if(!assignedCourses(user).some(c=>c.id===v.courseId)) return;
      state.assignments.unshift({id:id('asg'),courseId:v.courseId,type:v.type,title:v.title,description:v.description,dueDate:v.dueDate,points:Number(v.points||100),status:v.status,authorId:user.id,createdAt:nowISO()}); log('CREATE','assignment',v.title); navigate('lecturer-assignments',{push:false});
    } else if(kind==='create-assessment') {
      if(!assignedCourses(user).some(c=>c.id===v.courseId)) return;
      state.assessments.unshift({id:id('asm'),courseId:v.courseId,type:v.type,title:v.title,instructions:v.instructions,date:v.date,weight:v.weight,status:v.status,authorId:user.id,createdAt:nowISO()}); log('CREATE','assessment',v.title); navigate('lecturer-assessments',{push:false});
    } else if(kind==='grade') {
      const score=Number(v.score); if(!Number.isFinite(score)||score<0||score>100){alert('Nilai harus 0–100.');return;}
      const item=[...state.assignments,...state.assessments].find(x=>x.id===v.itemId); if(!item) return;
      if(user.role==='lecturer'&&!assignedCourses(user).some(c=>c.id===item.courseId)) return;
      const old=getGrade(v.userId,v.itemId); const grade={userId:v.userId,itemId:v.itemId,courseId:item.courseId,itemTitle:item.title,score,feedback:v.feedback||'',updatedAt:nowISO(),graderId:user.id};
      if(old) Object.assign(old,grade); else state.grades.push(grade);
      log('GRADE','grade',`${user.name} memberi nilai ${score} kepada ${userById(v.userId)?.name||'mahasiswa'}`); navigate('lecturer-grades',{push:false});
    } else if(kind==='calendar-event') {
      if(v.courseId!=='all'&&!assignedCourses(user).some(c=>c.id===v.courseId)) return;
      state.calendarEvents.unshift({id:id('evt'),courseId:v.courseId,title:v.title,description:v.description,date:v.date,authorId:user.id,createdAt:nowISO()}); log('CREATE','calendar-event',v.title); navigate('lecturer-announcements',{push:false});
    } else if(kind==='announcement') {
      if(!assignedCourses(user).length || (v.courseId!=='all'&&!assignedCourses(user).some(c=>c.id===v.courseId))) return;
      state.announcements.unshift({id:id('ann'),courseId:v.courseId,title:v.title,message:v.message,authorId:user.id,createdAt:nowISO()}); log('PUBLISH','announcement',v.title); navigate('lecturer-announcements',{push:false});
    } else if(kind==='create-course') {
      const course={id:`CRS${Date.now().toString().slice(-5)}`,name:v.name,code:v.code,sks:Number(v.sks||3),lecturer:v.lecturer||'Belum ditentukan',program:DATA.program,semester:DATA.semester,cpmk:v.cpmk||'',cpl:v.cpl||'',source:'Data tambahan administrator',notes:'Ditambahkan melalui preview lokal.',meetings:[]};
      DATA.courses.push(course); state.extraCourses.push(course); log('CREATE','course',course.name); navigate('admin-courses',{push:false});
    } else if(kind==='update-course') {
      const c=courseById(v.courseId); const updates={code:v.code,name:v.name,sks:Number(v.sks||3),lecturer:v.lecturer,cpmk:v.cpmk,cpl:v.cpl}; Object.assign(c,updates); if(state.extraCourses.some(x=>x.id===c.id)){Object.assign(state.extraCourses.find(x=>x.id===c.id),updates);} else {state.courseOverrides[c.id]=updates;} log('UPDATE','course',c.name); navigate('admin-courses',{push:false});
    } else if(kind==='semester') {
      state.semester={...state.semester,...v}; log('UPDATE','semester',v.name); navigate('admin-semesters',{push:false});
    } else if(kind==='teaching-assignment') {
      if(!v.lecturerId||!v.courseId) return;
      if(!state.teachingAssignments.some(a=>a.lecturerId===v.lecturerId&&a.courseId===v.courseId)) state.teachingAssignments.push({id:id('teach'),lecturerId:v.lecturerId,courseId:v.courseId,assignedAt:nowISO()});
      log('ASSIGN','lecturer-course',`${userById(v.lecturerId)?.name} · ${courseById(v.courseId).name}`); navigate('admin-teaching-assignments',{push:false});
    } else if(kind==='enrollment') {
      if(!v.userId||!v.courseId) return;
      const existing=state.enrollments.find(e=>e.userId===v.userId&&e.courseId===v.courseId);
      if(existing) existing.status='active'; else state.enrollments.push({id:id('enr'),userId:v.userId,courseId:v.courseId,status:'active',enrolledAt:nowISO()});
      log('CREATE','enrollment',`${userById(v.userId)?.name} · ${courseById(v.courseId).name}`); navigate('admin-enrollments',{push:false});
    }
    save();
  }

  async function handleAction(action, element) {
    const user=currentUser(); if(action==='logout'){logout();return;}
    if(action==='continue-jwp'){window.JWL_APP_API?.continueLearning();return;}
    if(action==='index-jwp'){window.JWL_APP_API?.showIndex();return;}
    if(action==='reset-data') { if(!confirm('Reset data akademik demo pada database? Akun pengguna tetap dipertahankan.')) return; try { await window.AH_API.resetDemo(); location.reload(); } catch(error) { alert(`Reset gagal: ${error.message}`); } return; }
    const go={ 'go-materials':'lecturer-materials','go-assignments':'lecturer-assignments','go-assessments':'lecturer-assessments','go-grades':'lecturer-grades','go-courses':'lecturer-courses' };
    if(go[action]) { navigate(go[action]); return; }
    if(action==='export-backup') { try { const payload=await window.AH_API.backup(); const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}); const url=URL.createObjectURL(blob); const a=document.createElement('a');a.href=url;a.download=`academic-hub-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(url);log('EXPORT','backup','Backup JSON diekspor'); } catch(error) { alert(`Backup gagal: ${error.message}`); } return; }
  }

  function bindContainer(container,api) {
    activeApi=api;
    if(container.dataset.rolePortalBound==='1') return;
    container.dataset.rolePortalBound='1';
    container.addEventListener('submit',async event=>{
      const form=event.target.closest('form'); if(!form) return;
      if (form.hasAttribute('data-rp-calendar')) {
        event.preventDefault();
        const filters = getFormData(form);
        const from = activityApi.instant(filters.startDate);
        const until = activityApi.instant(filters.endDate);
        const campusOnly = filters.activityKind === activityApi.campusKind;
        const invalidDates = from === null || until === null || until < from;
        if (invalidDates || (!campusOnly && until - from > 91 * activityApi.dayLength)) {
          const issue = form.querySelector('[data-rp-calendar-error]');
          issue.hidden = false;
          issue.textContent = invalidDates ? 'Masukkan rentang tanggal berurutan.' : 'Pilih rentang maksimal 92 hari atau jenis Agenda kampus.';
          return;
        }
        navigate(activeApi.currentRoute.page, {...filters, push:false, focus:false});
        container.querySelector('[data-rp-calendar] select')?.focus();
        return;
      }
      if (form.id === 'rpLoginForm') {
        event.preventDefault();
        const { email, password } = getFormData(form);
        await submitPortalLogin(form, email, password, event.submitter);
        return;
      }
      if(form.dataset.rpSubmit){event.preventDefault();handleSubmit(form);}
    });
    container.addEventListener('click',async event=>{
      const reveal = event.target.closest('[data-rp-reveal-password]');
      if (reveal) {
        const input = container.querySelector('#rpLoginPassword');
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        reveal.textContent = show ? 'Sembunyikan' : 'Tampilkan';
        reveal.setAttribute('aria-label', `${reveal.textContent} kata sandi`);
        return;
      }
      if (event.target.closest('[data-rp-retry-login]')) {
        location.reload();
        return;
      }
      const demo = event.target.closest('[data-rp-demo-user]');
      if (demo) {
        const accounts = {
          'demo-learner': ['learner@academichub.local', 'learner123'],
          'demo-lecturer': ['lecturer@academichub.local', 'lecturer123'],
          'demo-admin': ['admin@academichub.local', 'admin123']
        };
        const credentials = accounts[demo.dataset.rpDemoUser];
        const form = container.querySelector('#rpLoginForm');
        if (credentials && form) await submitPortalLogin(form, ...credentials, demo);
        return;
      }
      const filter = event.target.closest('[data-rp-week-filter]');
      if (filter) {
        weekFilter = filter.dataset.rpWeekFilter;
        const panel = filter.closest('#p1-week');
        updateWeekFilter(panel);
        if (weekFilter === 'history') {
          const history = panel.querySelector('details[data-rp-week-group="history"]');
          if (history) history.open = true;
        }
        return;
      }
      if (event.target.closest('[data-rp-continue-java]')) {
        activeApi.continueLearning();
        return;
      }
      const campusRange = event.target.closest('[data-rp-campus-range]');
      if (campusRange) {
        const options = campusRange.dataset.rpCampusRange === 'semester'
          ? { startDate:campusCalendar.startDate, endDate:campusCalendar.endDate, activityKind:activityApi.campusKind }
          : {};
        navigate(activeApi.currentRoute.page, { ...options, push:false, focus:false });
        container.querySelector('[data-rp-campus-range]')?.focus();
        return;
      }
      const refresh=event.target.closest('[data-rp-refresh-agenda]');
      if (refresh) {
        refresh.disabled = true;
        refresh.textContent = 'Memuat…';
        const previous = activeApi.currentRoute;
        const sources = [lmsView(), window.JWL_ACADEMIC_MANAGEMENT];
        const results = await Promise.allSettled(sources.filter(source=>source?.refresh).map(source=>source.refresh()));
        if (activeApi.currentRoute === previous) {
          activeApi.refresh();
          const button = container.querySelector('[data-rp-refresh-agenda]');
          if (results.some(result=>result.status==='rejected') && !container.querySelector('.p1-activity-notice')) {
            const notice = document.createElement('p');
            notice.className = 'p1-activity-notice';
            notice.setAttribute('role','status');
            notice.textContent = 'Sebagian data gagal dimuat. Coba segarkan lagi.';
            button?.after(notice);
          }
          button?.focus();
        }
        return;
      }
      const nav=event.target.closest('[data-rp-go]');
      if (nav) {
        const {rpGo, rpCourse, rpItem, rpSubmission} = nav.dataset;
        navigate(rpGo, {courseId:rpCourse,itemId:rpItem,submissionId:rpSubmission});
        return;
      }
      const open=event.target.closest('[data-rp-open-course]');if(open){const role=currentUser()?.role; navigate(role==='lecturer'?'lecturer-course':'course',{courseId:open.dataset.rpOpenCourse});return;}
      const bookmark=event.target.closest('[data-rp-bookmark]');if(bookmark){const materialId=bookmark.dataset.rpBookmark;const idx=state.bookmarks.findIndex(b=>b.userId===currentUser()?.id&&b.materialId===materialId);if(idx>=0)state.bookmarks.splice(idx,1);else state.bookmarks.push({id:id('bm'),userId:currentUser().id,materialId});save();navigate('materials',{push:false});return;}
      const deleteNote=event.target.closest('[data-rp-delete-note]');if(deleteNote){state.notes=state.notes.filter(n=>n.id!==deleteNote.dataset.rpDeleteNote);log('DELETE','note',deleteNote.dataset.rpDeleteNote);save();navigate('library',{push:false});return;}
      const userDelete=event.target.closest('[data-rp-delete-user]');if(userDelete){if(!confirm('Hapus akun pengguna ini? Data terkait akan ikut dihapus sesuai relasi database.'))return;try{await window.AH_API.deleteUser(userDelete.dataset.rpDeleteUser);location.reload();}catch(error){alert(`Penghapusan akun gagal: ${error.message}`);}return;}
      const del=event.target.closest('[data-rp-delete-material],[data-rp-delete-assignment],[data-rp-delete-assessment],[data-rp-delete-enrollment],[data-rp-delete-teaching-assignment]');if(del){if(!confirm('Hapus data ini?'))return;let key='',arr='';if(del.dataset.rpDeleteMaterial){key=del.dataset.rpDeleteMaterial;arr='materials';}else if(del.dataset.rpDeleteAssignment){key=del.dataset.rpDeleteAssignment;arr='assignments';}else if(del.dataset.rpDeleteAssessment){key=del.dataset.rpDeleteAssessment;arr='assessments';}else if(del.dataset.rpDeleteEnrollment){key=del.dataset.rpDeleteEnrollment;arr='enrollments';}else if(del.dataset.rpDeleteTeachingAssignment){key=del.dataset.rpDeleteTeachingAssignment;arr='teachingAssignments';}const item=state[arr].find(x=>x.id===key);state[arr]=state[arr].filter(x=>x.id!==key);log('DELETE',arr,item?.name||item?.title||key);save();const page=currentUser()?.role==='admin'?(arr==='teachingAssignments'?'admin-teaching-assignments':'admin-enrollments'):(arr==='materials'?'lecturer-materials':arr==='assignments'?'lecturer-assignments':'lecturer-assessments');navigate(page,{push:false});return;}
      const userToggle=event.target.closest('[data-rp-toggle-user]');if(userToggle){const target=state.users.find(x=>x.id===userToggle.dataset.rpToggleUser);if(!target)return;try{await window.AH_API.updateUser(target.id,{status:target.status==='active'?'inactive':'active'});location.reload();}catch(error){alert(`Perubahan status gagal: ${error.message}`);}return;}
      const toggle=event.target.closest('[data-rp-toggle-material],[data-rp-toggle-assignment],[data-rp-toggle-assessment]');if(toggle){let arr='',key='';if(toggle.dataset.rpToggleMaterial){arr='materials';key=toggle.dataset.rpToggleMaterial;}else if(toggle.dataset.rpToggleAssignment){arr='assignments';key=toggle.dataset.rpToggleAssignment;}else if(toggle.dataset.rpToggleAssessment){arr='assessments';key=toggle.dataset.rpToggleAssessment;}const item=state[arr].find(x=>x.id===key);if(item){item.status=item.status==='published'?'draft':'published';log('UPDATE',arr,`${item.title||item.name} → ${item.status}`);save();navigate(arr==='materials'?'lecturer-materials':arr==='assignments'?'lecturer-assignments':'lecturer-assessments',{push:false});}return;}
      const actionButton=event.target.closest('[data-rp-action]');if(actionButton){handleAction(actionButton.dataset.rpAction,actionButton);return;}
    });
    container.addEventListener('change',async event=>{
      const attendance=event.target.closest('[data-rp-attendance-user]');if(attendance){const {rpAttendanceUser:userId,courseId,meetingNo}=attendance.dataset;state.attendance=state.attendance.filter(a=>!(a.userId===userId&&a.courseId===courseId&&Number(a.meetingNo)===Number(meetingNo)));if(attendance.value!=='unmarked')state.attendance.push({id:id('att'),userId,courseId,meetingNo:Number(meetingNo),status:attendance.value,updatedAt:nowISO(),lecturerId:currentUser()?.id});log('UPDATE','attendance',`${userById(userId)?.name} · ${attendance.value}`);save();return;}
      if(event.target.id==='rpAttendanceCourse'||event.target.id==='rpAttendanceWeek'){const courseId=$('#rpAttendanceCourse',container).value;const course=courseById(courseId);const meetingNo=Number($('#rpAttendanceWeek',container).value||1);const students=learners().filter(u=>enrolled(u.id,courseId));$('#rpAttendanceTable',container).innerHTML=renderAttendanceTable(courseId,meetingNo,students);return;}
      if(event.target.id==='rpGradeItem'){state.selectedGradeItemId=event.target.value;save();navigate('lecturer-grades',{push:false});return;}
      if(event.target.id==='rpCourseEditSelect'){const c=courseById(event.target.value);const form=event.target.closest('form');if(form&&c){for(const field of ['code','name','sks','lecturer','cpmk','cpl']){const input=form.elements[field];if(input)input.value=c[field]??'';}}return;}
      if(event.target.matches('[data-rp-user-role]')){const u=userById(event.target.dataset.rpUserRole);if(u){try{await window.AH_API.updateUser(u.id,{role:event.target.value});location.reload();}catch(error){alert(`Perubahan role gagal: ${error.message}`);location.reload();}}return;}
      if(event.target.id==='rpImportFile'&&event.target.files?.[0]){const file=event.target.files[0];const reader=new FileReader();reader.onload=async()=>{try{const data=JSON.parse(reader.result);if(!confirm('Pulihkan data akademik dari backup ini? Data akademik saat ini akan diganti.'))return;const result=await window.AH_API.importBackup(data);if(result.temporaryCredentials?.length){const list=result.temporaryCredentials.map(x=>`${x.email} : ${x.password}`).join('\n');alert(`Backup berhasil dipulihkan. Password sementara akun yang belum ada di database ini:\n\n${list}\n\nSimpan informasi ini secara aman. Pengguna dapat mengganti password melalui menu Account Security.`);}else{alert('Backup berhasil dipulihkan ke database.');}location.reload();}catch(err){alert(`Import gagal: ${err.message}`);}};reader.readAsText(file);}
      if(event.target.id==='rpMaterialFilter'){const selected=event.target.value;container.querySelectorAll('.rp-list-card').forEach(card=>{card.hidden=selected!=='all'&&!card.textContent.includes(courseById(selected).name);});}
    });
  }

  function bind(container,api) {
    bindContainer(container,api);
    const user=currentUser();
    if(!user) return;
    const page=api.currentRoute?.page;
    if (page === 'dashboard' && (user.role === 'learner' || user.role === 'lecturer')) window.AH_LIVING_DASHBOARD?.mount(container, user.role);
    if(user.role==='learner' && !['dashboard','my-learning','materials','assignments','assessments','calendar','grades','analytics','achievements','library','history'].includes(page)) BASE.bind(container,api);
  }

  function contextLabel(route) {
    const user=currentUser(); if(!user) return 'Masuk';
    return route.page==='dashboard'?roleLabel(user.role):pageTitle(route.page);
  }
  function isRouteValid(route) {
    const user=currentUser();
    if(!user) return route.page==='dashboard';
    return pageAllowed(user.role,route.page) || (route.page==='course'&&user.role==='learner');
  }

  // Delegate sidebar navigation because role-specific links are regenerated on every route render.
  const editorialNav=document.getElementById('editorialNav');
  if(editorialNav && !editorialNav.dataset.rolePortalBound) {
    editorialNav.dataset.rolePortalBound='1';
    editorialNav.addEventListener('click',event=>{
      const btn=event.target.closest('[data-academic-page]');
      if(btn){navigate(btn.dataset.academicPage);document.getElementById('sidebar')?.classList.remove('open');document.getElementById('sidebarBackdrop')?.classList.remove('show');}
    });
  }
  const sidebar=document.getElementById('sidebar');
  ensureCompactNavFlyout();
  if(sidebar && !sidebar.dataset.navigationBound) {
    sidebar.dataset.navigationBound='1';
    sidebar.addEventListener('click', event => {
      const user = currentUser();
      const role = user?.role || 'guest';
      const shell = document.getElementById('appShell');
      const workspace = NAV_PREFS?.resolveActiveWorkspace?.(shell)
        || (shell?.classList.contains('route-jwl') ? 'jwl' : 'academic');
      if (compactNavFlyout?.classList.contains('is-open') && !event.target.closest('[data-nav-toggle-group]')) closeCompactNavFlyout();
      const nav = event.target.closest('.academic-nav');
      const modeToggle = event.target.closest('#sidebarModeToggle');
      if (modeToggle) {
        const result = NAV_PREFS?.toggleSidebarMode?.(user?.id || 'guest', role, workspace);
        if (!result) {
          setNavStatus('Preferensi sidebar tidak dapat diperbarui.');
          return;
        }
        if (workspace === 'jwl') {
          // Refresh only the active workspace renderer. The shared mode DOM is
          // applied by AH_NAV_PREFERENCES, not independently by either portal.
          window.JWL_APP_API?.refreshNavigation?.();
        } else {
          refreshAcademicNavigation();
        }
        setNavStatus(result.saved
          ? `Sidebar ${result.sidebarMode === 'compact' ? 'Compact' : 'Expanded'} diterapkan.`
          : 'Mode sidebar berubah, tetapi preferensi gagal disimpan.');
        return;
      }
      const resetButton = event.target.closest('[data-nav-reset]');
      if (resetButton) {
        if (!window.confirm('Reset preferensi navigasi pada workspace ini? Data akademik, tema, motion, dan progres belajar tidak akan dihapus.')) return;
        NAV_PREFS?.reset(user?.id || 'guest', role, workspace);
        if (workspace === 'academic') {
          NAV_PREFS?.activate?.(workspace, user?.id || 'guest', role);
          refreshAcademicNavigation();
        } else {
          window.JWL_APP_API?.refreshNavigation?.();
        }
        setNavStatus('Preferensi navigasi workspace ini dikembalikan ke pengaturan awal.');
        return;
      }
      const groupToggle = event.target.closest('[data-nav-toggle-group]');
      if (groupToggle && nav) {
        const group = groupToggle.closest('[data-nav-group]');
        const items = group?.querySelector('.academic-nav-group-items');
        const compactDesktop = document.getElementById('appShell')?.classList.contains('nav-compact') && window.matchMedia('(min-width: 781px)').matches;
        if (compactDesktop) {
          openCompactNavFlyout(groupToggle, group, items, event);
          return;
        }
        const expanded = groupToggle.getAttribute('aria-expanded') !== 'true';
        setAcademicGroupExpanded(groupToggle, items, expanded);
        const prefs = readNavigationPreferences(user, role, 'academic');
        prefs.expandedGroups[groupToggle.dataset.navToggleGroup] = expanded;
        writeNavigationPreferences(user, role, 'academic', prefs);
        return;
      }
      const pinButton = event.target.closest('[data-nav-pin]');
      if (pinButton && nav) {
        const page = pinButton.dataset.navPin;
        const prefs = readNavigationPreferences(user, role, 'academic');
        if (prefs.pinned.includes(page)) prefs.pinned = prefs.pinned.filter(item => item !== page);
        else {
          if (prefs.pinned.length >= 5) { setNavStatus('Pinned Navigation maksimal lima halaman. Lepas salah satu sematan terlebih dahulu.'); return; }
          prefs.pinned.push(page);
        }
        writeNavigationPreferences(user, role, 'academic', prefs);
        refreshAcademicNavigation();
        return;
      }
      const unpinButton = event.target.closest('[data-nav-unpin]');
      if (unpinButton && nav) {
        const prefs = readNavigationPreferences(user, role, 'academic');
        prefs.pinned = prefs.pinned.filter(item => item !== unpinButton.dataset.navUnpin);
        writeNavigationPreferences(user, role, 'academic', prefs);
        refreshAcademicNavigation();
        return;
      }
      const moveButton = event.target.closest('[data-nav-move]');
      if (moveButton && nav) { movePinned(role, user, moveButton.dataset.navPage, moveButton.dataset.navMove); return; }
      const pageButton = event.target.closest('[data-academic-page]');
      if (pageButton) {
        navigate(pageButton.dataset.academicPage, { courseId:pageButton.dataset.courseId || undefined });
        if (window.matchMedia('(max-width: 780px)').matches) { sidebar.classList.remove('open'); document.getElementById('sidebarBackdrop')?.classList.remove('show'); }
        return;
      }
      const action = event.target.closest('[data-role-action]');
      if (action?.dataset.roleAction === 'continue-jwp') { window.JWL_APP_API?.continueLearning(); return; }
    });
    sidebar.addEventListener('dragstart', event => {
      const row = event.target.closest('[data-nav-pinned-row]');
      if (!row) return;
      row.classList.add('is-dragging');
      event.dataTransfer?.setData('text/plain', row.dataset.navPinnedRow);
      if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move';
    });
    sidebar.addEventListener('dragover', event => {
      const row = event.target.closest('[data-nav-pinned-row]');
      if (!row) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    });
    sidebar.addEventListener('drop', event => {
      const row = event.target.closest('[data-nav-pinned-row]');
      if (!row) return;
      event.preventDefault();
      const fromPage = event.dataTransfer?.getData('text/plain');
      const toPage = row.dataset.navPinnedRow;
      const user = currentUser();
      if (!user || !fromPage || fromPage === toPage) return;
      const prefs = readNavigationPreferences(user, user.role, 'academic');
      const from = prefs.pinned.indexOf(fromPage), to = prefs.pinned.indexOf(toPage);
      if (from < 0 || to < 0) return;
      const [item] = prefs.pinned.splice(from, 1);
      prefs.pinned.splice(to, 0, item);
      writeNavigationPreferences(user, user.role, 'academic', prefs);
      refreshAcademicNavigation();
      setNavStatus('Urutan pinned navigation diperbarui.');
    });
    sidebar.addEventListener('dragend', () => sidebar.querySelectorAll('.is-dragging').forEach(row => row.classList.remove('is-dragging')));
  }
  const masthead=document.querySelector('.masthead-actions');
  if (masthead && !masthead.dataset.rolePortalBound) {
    masthead.dataset.rolePortalBound = '1';
    masthead.addEventListener('click', event => {
      const action = event.target.closest('#roleAccountMenu [data-rp-action]')?.dataset.rpAction;
      if (action === 'account-security') navigate('account-security');
      if (action === 'logout') void logout();
    });
    masthead.addEventListener('focusout', event => {
      const menu = event.target.closest('#roleAccountMenu');
      if (menu?.open && !menu.contains(event.relatedTarget)) menu.open = false;
    });
    document.body.addEventListener('click', event => {
      const menu = document.getElementById('roleAccountMenu');
      if (menu?.open && !menu.contains(event.target)) menu.open = false;
    });
    masthead.addEventListener('keydown', event => {
      const menu = event.target.closest('#roleAccountMenu');
      if (event.key !== 'Escape' || !menu?.open) return;
      event.preventDefault();
      menu.open = false;
      menu.querySelector('summary').focus({ preventScroll: true });
    });
  }

  HUB.render=render;
  HUB.bind=bind;
  HUB.contextLabel=contextLabel;
  HUB.isRouteValid=isRouteValid;
  window.JWL_ROLE_PORTAL={getUser:currentUser,getState:()=>clone(state),getNavigationEntries,logout,
    syncAuthenticatedShell(route) {
      const user = currentUser();
      if (user) syncShell(user.role, route);
    },
    closeCompactNavFlyout,version:'0.4.1',mode:'sqlite-api'};
})();

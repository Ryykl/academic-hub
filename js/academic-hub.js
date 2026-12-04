(async () => {
  'use strict';
  const D = window.ACADEMIC_DATA;
  if (!D || !Array.isArray(D.courses)) return;
  const BOOT = await window.AH_BACKEND_READY;
  const STORAGE_KEY = 'jwlAcademicHub_state_v1';
  const $ = (selector, root) => root.querySelector(selector);
  const $$ = (root, selector) => Array.from(root.querySelectorAll(selector));
  const safe = window.AH_ESCAPE_HTML;
  const encodePath = value => String(value ?? '').split('/').map(encodeURIComponent).join('/');
  const emptyState = () => ({ completedMeetings: [], tasks: [], resources: [], events: [], grades: {}, notes: {} });
  let state = { ...emptyState(), ...(BOOT?.authenticated && BOOT.user?.role === 'learner' ? (BOOT.learnerSpace || {}) : {}) };
  let search = '';

  const courses = D.courses;
  const totalSKS = courses.reduce((sum, c) => sum + Number(c.sks || 0), 0);
  const agendaApi = window.AH_RPS_AGENDA;
  const agendaSlots = course => agendaApi ? agendaApi.slots(course) : (course.meetings || []).map(row => ({ courseId:course.id, meetingNo:Number(row[1]), entries:[row], mapped:true, duplicate:false, week:row[0], topic:[row[3]], sourceRowCount:1 }));
  const agendaExpected = course => agendaApi ? agendaApi.expectedCount(course) : (course.meetings || []).length;
  const agendaSummary = course => agendaApi ? agendaApi.summary(course) : { expected:agendaExpected(course), mapped:(course.meetings || []).length, missing:[], duplicate:[], sourceRows:(course.meetings || []).length };
  const totalRpsMeetings = courses.reduce((sum, c) => sum + agendaExpected(c), 0);
  const courseById = id => courses.find(c => c.id === id) || courses[0];
  const meetingKey = (courseId, meetingNo) => `${courseId}|${meetingNo}`;
  let saveQueue = Promise.resolve();
  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (BOOT?.authenticated && BOOT.user?.role === 'learner') {
        const snapshot = JSON.parse(JSON.stringify(state));
        saveQueue = saveQueue.then(() => window.AH_API.saveLearnerSpace(snapshot)).catch(error => console.error('Learner workspace sync failed:', error));
      }
      return true;
    } catch (_) { return false; }
  };
  function javaWebProgress() {
    try {
      const meta = window.JWL_APP_API?.getProgress?.('JWP') || {};
      const total = Array.isArray(window.JWL_COURSE_DATA) ? window.JWL_COURSE_DATA.reduce((n, chapter) => n + (Array.isArray(chapter.steps) ? chapter.steps.length : 0), 0) : 227;
      const completed = Array.isArray(meta.completed) ? new Set(meta.completed.map(String)).size : 0;
      const done = Math.min(completed, total);
      return { done, total, pct: total ? Math.round(done / total * 100) : 0 };
    } catch (_) { return { done: 0, total: 227, pct: 0 }; }
  }
  function moduleProgress(courseId) {
    return courseId === 'JWP' ? null : window.JWL_APP_API?.getModuleProgress?.(courseId) || null;
  }
  function rpsProgress(course) {
    const slots = agendaSlots(course);
    const done = slots.filter(slot => state.completedMeetings.includes(meetingKey(course.id, slot.meetingNo))).length;
    const total = agendaExpected(course);
    return { done, total, pct: total ? Math.round(done / total * 100) : 0 };
  }
  function slotSourceMarkup(slot, field) {
    if (!slot.entries.length) return '<span class="academic-tag">Belum terpetakan pada data RPS</span>';
    return slot.entries.map(row => `<div><strong>${safe(row[3] || 'Topik tidak tercantum')}</strong>${field === 'outcome' && row[7] ? `<small class="academic-cell-note">${safe(row[7])}</small>` : ''}${slot.duplicate ? '<small class="academic-cell-note">Entri bernomor sama pada RPS; dipertahankan tanpa koreksi otomatis.</small>' : ''}</div>`).join('');
  }
  function pageTitle(route) {
    const names = { dashboard:'Ringkasan Semester', courses:'Mata Kuliah', course:'Ruang Mata Kuliah', curriculum:'Pemetaan Kurikulum', planner:'Rencana Pertemuan', materials:'Materi Pembelajaran', assignments:'Tugas & Proyek', assessments:'Penilaian', calendar:'Kalender Akademik', grades:'Rekap Nilai', analytics:'Analitik Belajar' };
    return names[route.page] || 'Ruang Akademik';
  }
  function head(kicker, title, description, action = '') {
    return `<header class="academic-page-head"><div><p class="academic-kicker">${safe(kicker)}</p><h1>${safe(title)}</h1><p class="academic-lead">${safe(description)}</p></div>${action ? `<div class="academic-head-action">${action}</div>` : ''}</header>`;
  }
  function stat(label, value, note) {
    return `<section class="academic-stat"><span>${safe(label)}</span><strong>${safe(value)}</strong><small>${safe(note)}</small></section>`;
  }
  function courseSelect(selected, id = 'academicCourseSelect', all = false) {
    return `<select class="academic-select" id="${id}">${all ? '<option value="all">Semua mata kuliah</option>' : ''}${courses.map(c => `<option value="${c.id}" ${selected === c.id ? 'selected' : ''}>${safe(c.name)}</option>`).join('')}</select>`;
  }
  function courseCard(c) {
    const rp = rpsProgress(c);
    const agendaInfo = agendaSummary(c);
    const jp = c.id === 'JWP' ? javaWebProgress() : null;
    const mp = moduleProgress(c.id);
    const pct = jp ? jp.pct : mp ? mp.pct : rp.pct;
    const progressLabel = jp ? `Java Web Lab · ${jp.done}/${jp.total} langkah` : mp ? `Modul belajar · ${mp.done}/${mp.total} langkah` : `Agenda RPS · ${rp.done}/${rp.total} ditandai selesai`;
    const extra = `<p class="academic-course-extra">${agendaInfo.mapped} entri sumber terpetakan dari ${agendaInfo.expected} slot agenda</p>`;
    return `<button class="academic-course-card" type="button" data-open-course="${c.id}"><span class="academic-course-meta"><span>${safe(c.code || 'KODE TIDAK TERCANTUM')}</span><span>${c.sks} SKS</span></span><strong>${safe(c.name)}</strong><small>${safe(c.lecturer)}</small><span class="academic-course-progress-label">${progressLabel}</span><span class="academic-progress"><i style="width:${pct}%"></i></span>${extra}</button>`;
  }
  function renderDashboard() {
    const doneAgenda = new Set(state.completedMeetings).size;
    const pendingTasks = state.tasks.filter(t => t.status !== 'Selesai').length;
    const jwp = javaWebProgress();
    const taskList = state.tasks.filter(t => t.status !== 'Selesai').slice(0, 4);
    return head(`SEMESTER ${D.semester} · ${String(D.program || '').toUpperCase()}`, 'Ruang akademik semester ini.', 'Ringkasan mata kuliah, capaian pembelajaran, materi, tugas, penilaian, dan progres dalam satu ruang.') +
      `<div class="academic-stat-grid">${stat('MATA KULIAH', courses.length, 'Mata kuliah dalam katalog')}${stat('BEBAN STUDI', `${totalSKS} SKS`, 'Total beban studi semester ini')}${stat('AGENDA RPS', totalRpsMeetings, 'Pertemuan yang dipetakan dari RPS')}${stat('AGENDA DITANDAI', `${doneAgenda}/${totalRpsMeetings}`, 'Checklist pribadi di Rencana Pertemuan')}</div>` +
      `<div class="academic-dashboard-grid"><section class="academic-panel academic-panel-wide"><div class="academic-panel-heading"><div><p class="academic-kicker">KATALOG SEMESTER</p><h2>Mata kuliah Anda</h2></div><button class="academic-text-action" type="button" data-go-page="courses">Lihat semua →</button></div><div class="academic-course-grid">${courses.map(courseCard).join('')}</div></section><section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">TITIK KONTROL</p><h2>Agenda akademik</h2></div></div><div class="academic-milestone"><span>08</span><div><strong>UTS</strong><small>Minggu akademik 8 · tanggal belum tersedia</small></div></div><div class="academic-milestone"><span>16</span><div><strong>UAS</strong><small>Minggu akademik 16 · tanggal belum tersedia</small></div></div><div class="academic-milestone"><span>${jwp.total}</span><div><strong>Java Web learning steps</strong><small>${jwp.done} dari ${jwp.total} langkah tersedia selesai</small></div></div><div class="academic-note">Minggu UTS/UAS ditampilkan sebagai penanda RPS. Tanggal aktual belum diisi.</div></section><section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">TINDAKAN BERIKUTNYA</p><h2>Tugas yang belum selesai</h2></div><button class="academic-text-action" type="button" data-go-page="assignments">Kelola →</button></div>${taskList.length ? taskList.map(t => `<div class="academic-list-row"><span class="academic-list-mark">○</span><div><strong>${safe(t.title)}</strong><small>${safe(courseById(t.courseId).name)} · ${safe(t.dueDate || 'Deadline belum diatur')}</small></div></div>`).join('') : '<p class="academic-empty-inline">Belum ada tugas pribadi. Tambahkan tugas melalui Tugas & Proyek.</p>'}</section><section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">LANJUTKAN BELAJAR</p><h2>Java Web Programming</h2></div></div><p class="academic-panel-copy">Ruang belajar interaktif yang sudah ada tetap dipertahankan: 21 chapter, ${jwp.total} Learning Steps, editor kode, live preview, dan Knowledge Check.</p><div class="academic-inline-actions"><button class="academic-primary-button" type="button" data-action="continue-jwp">Lanjutkan Java Web</button><button class="academic-secondary-button" type="button" data-action="index-jwp">Buka indeks</button></div></section></div>`;
  }
  function renderCourses() {
    const list = courses.filter(c => `${c.name} ${c.lecturer} ${c.code}`.toLowerCase().includes(search.toLowerCase()));
    return head('KATALOG SEMESTER', 'Mata kuliah.', 'Pilih mata kuliah untuk melihat CPMK, CPL, rencana pertemuan, penilaian, dan ruang belajarnya.') +
      `<div class="academic-toolbar"><input class="academic-input" id="academicCourseSearch" type="search" placeholder="Cari mata kuliah atau dosen…" value="${safe(search)}"><span class="academic-muted">${list.length} dari ${courses.length} mata kuliah</span></div><div class="academic-course-grid academic-course-grid-large">${list.map(courseCard).join('') || '<p class="academic-empty">Mata kuliah tidak ditemukan.</p>'}</div>`;
  }
  function renderCourse(route) {
    const c = courseById(route.courseId || 'JWP');
    const rp = rpsProgress(c);
    const jp = c.id === 'JWP' ? javaWebProgress() : null;
    const isJwp = c.id === 'JWP';
    const mp = moduleProgress(c.id);
    const chapterCount = Array.isArray(window.JWL_COURSE_DATA) ? window.JWL_COURSE_DATA.length : 21;
    const stepCount = Array.isArray(window.JWL_COURSE_DATA) ? window.JWL_COURSE_DATA.reduce((n, ch) => n + (Array.isArray(ch.steps) ? ch.steps.length : 0), 0) : 227;
    return head('RUANG MATA KULIAH', c.name, `${c.sks} SKS · ${c.lecturer} · Semester ${c.semester}`,
      `<button class="academic-primary-button" type="button" data-go-page="course-lessons" data-go-course="${safe(c.id)}">Materi per pertemuan</button>
       <button class="academic-secondary-button" type="button" data-go-page="courses">← Kembali ke katalog</button>`) +
      `<section class="academic-course-hero"><div><p class="academic-kicker">${safe(c.code || 'KODE MATA KULIAH TIDAK TERCANTUM')}</p><h2>${safe(c.name)}</h2><p>${safe(c.lecturer)} · ${c.sks} SKS</p></div><div class="academic-course-hero-stats"><span><strong>${agendaExpected(c)}</strong><small>agenda RPS</small></span>${mp ? `<span><strong>${mp.chapters}</strong><small>bab modul</small></span><span><strong>${mp.done}/${mp.total}</strong><small>langkah selesai</small></span>` : ''}${isJwp ? `<span><strong>${chapterCount}</strong><small>chapter</small></span><span><strong>${stepCount}</strong><small>langkah tersedia</small></span>` : `<span><strong>${rp.done}/${rp.total}</strong><small>agenda selesai</small></span>`}</div></section>` +
      `<div class="academic-detail-grid"><section class="academic-panel"><p class="academic-kicker">CAPAIAN PEMBELAJARAN MATA KULIAH</p><h2>CPMK</h2><p class="academic-panel-copy">${safe(c.cpmk)}</p><h3 class="academic-subheading">CPL pada RPS</h3><p class="academic-panel-copy">${safe(c.cpl)}</p></section><section class="academic-panel"><p class="academic-kicker">AKSES PEMBELAJARAN</p><h2>Ruang belajar</h2>${isJwp ? `<p class="academic-panel-copy">Lanjutkan pembelajaran melalui materi, latihan kode, pratinjau langsung, kuis, dan progres setiap bab.</p><div class="academic-inline-actions"><button class="academic-primary-button" type="button" data-action="continue-jwp">Lanjutkan belajar</button><button class="academic-secondary-button" type="button" data-action="index-jwp">Buka indeks kurikulum</button></div>` : mp ? `<p class="academic-panel-copy">${mp.chapters} bab modul tersedia. Progres: ${mp.done}/${mp.total} langkah.</p><div class="academic-inline-actions"><button class="academic-primary-button" type="button" data-modules="continue" data-modules-course="${safe(c.id)}">${mp.done ? 'Lanjutkan belajar' : 'Mulai belajar'}</button><button class="academic-secondary-button" type="button" data-modules="index" data-modules-course="${safe(c.id)}">Daftar modul</button><button class="academic-secondary-button" type="button" data-go-page="planner">Rencana pertemuan</button></div>` : `<p class="academic-panel-copy">Struktur materi untuk mata kuliah ini mengikuti RPS. Materi ajar dosen dapat ditambahkan ketika file atau tautannya tersedia.</p><div class="academic-inline-actions"><button class="academic-primary-button" type="button" data-go-page="planner">Buka rencana pertemuan</button><button class="academic-secondary-button" type="button" data-go-page="materials">Kelola materi</button></div>`}</section></div>` +
      `<section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">PETA PEMBELAJARAN</p><h2>Pokok bahasan dan kemampuan akhir</h2></div><button class="academic-text-action" type="button" data-go-page="planner">Buka rencana pertemuan →</button></div><div class="academic-table-wrap"><table class="academic-table"><thead><tr><th>Minggu</th><th>Pertemuan</th><th>Bahan kajian</th><th>Kemampuan akhir yang diharapkan</th></tr></thead><tbody>${agendaSlots(c).map(slot => `<tr><td>${safe(slot.week ?? '—')}</td><td>${slot.meetingNo}</td><td>${slotSourceMarkup(slot, 'topic')}</td><td>${slot.entries.length ? slot.entries.map(row => safe(row[7] || '—')).join('<br>') : '<span class="academic-tag">Belum terpetakan pada sumber RPS</span>'}</td></tr>`).join('')}</tbody></table></div></section>` +
      (c.notes ? `<div class="academic-source-note academic-warning">Catatan verifikasi sumber: ${safe(c.notes)}</div>` : '') +
      (isJwp ? `<div class="academic-source-note academic-warning"><strong>Perlu konfirmasi RPS:</strong> identitas mata kuliah menyebut Java Web Programming, tetapi CPMK/CPL pada dokumen membahas prosedur penelitian dan proposal penelitian, sedangkan pokok bahasan pertemuan membahas pemrograman web. Data sumber tidak diubah.</div>` : '');
  }
  function renderCurriculum(route) {
    const c = courseById(route.courseId || 'JWP');
    const summary = agendaSummary(c);
    const sourceNotes = Array.isArray(c.rpsMappingNotes) ? c.rpsMappingNotes : [];
    const mappingNote = `<div class="academic-source-note ${summary.missing.length || summary.duplicate.length ? 'academic-warning' : ''}"><strong>${summary.mapped} entri sumber terpetakan dari ${summary.expected} slot agenda.</strong> Slot tanpa topik tidak diisi dengan materi rekaan. ${summary.duplicate.length ? `Nomor pertemuan duplikat: ${summary.duplicate.join(', ')}. ` : ''}${summary.missing.length ? `Nomor tanpa entri topik terpisah: ${summary.missing.join(', ')}.` : ''}</div>`;
    return head('PETA KURIKULUM', 'Capaian dan kemampuan akhir.', 'Pemetaan CPMK, CPL, dan kemampuan akhir yang diharapkan berdasarkan redaksi RPS; slot agenda dihitung dari bobot SKS.') +
      `<div class="academic-toolbar">${courseSelect(c.id)}</div><section class="academic-panel"><p class="academic-kicker">${safe(c.name)}</p><h2>CPMK</h2><p class="academic-panel-copy">${safe(c.cpmk)}</p><h3 class="academic-subheading">CPL pada RPS</h3><p class="academic-panel-copy">${safe(c.cpl)}</p></section><section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">PER PERTEMUAN</p><h2>Kemampuan akhir yang diharapkan</h2></div><span class="academic-muted">${summary.expected} agenda · ${summary.sourceRows} baris sumber</span></div><div class="academic-table-wrap"><table class="academic-table"><thead><tr><th>Minggu</th><th>Pertemuan</th><th>Bahan kajian</th><th>Kemampuan akhir</th></tr></thead><tbody>${agendaSlots(c).map(slot => `<tr><td>${safe(slot.week ?? '—')}</td><td>${slot.meetingNo}</td><td>${slotSourceMarkup(slot, 'topic')}</td><td>${slot.entries.length ? slot.entries.map(row => safe(row[7] || '—')).join('<br>') : '<span class="academic-tag">Belum terpetakan pada sumber RPS</span>'}</td></tr>`).join('')}</tbody></table></div></section>${mappingNote}${sourceNotes.length ? `<div class="academic-source-note academic-warning"><strong>Catatan rekonsiliasi sumber</strong><ul>${sourceNotes.map(note => `<li>${safe(note)}</li>`).join('')}</ul></div>` : ''}${c.notes ? `<div class="academic-source-note academic-warning">${safe(c.notes)}</div>` : ''}`;
  }
  function renderPlanner(route) {
    const selected = route.courseId || 'all';
    const list = courses.filter(c => selected === 'all' || c.id === selected);
    const rows = list.flatMap(c => agendaSlots(c).map(slot => ({ c, slot })));
    return head('PERENCANAAN BELAJAR', 'Rencana pertemuan.', 'Pantau bahan kajian, metode pembelajaran, mode pertemuan, dan checklist pribadi. Nomor minggu mengikuti RPS.') +
      `<div class="academic-toolbar">${courseSelect(selected, 'academicCourseSelect', true)}<span class="academic-muted">${rows.length} agenda ditampilkan</span></div><section class="academic-panel"><div class="academic-table-wrap"><table class="academic-table"><thead><tr><th>Minggu</th><th>Mata kuliah</th><th>Pertemuan</th><th>Mode</th><th>Bahan kajian</th><th>Metode</th><th>Status pribadi</th></tr></thead><tbody>${rows.map(({c,slot}) => { const key = meetingKey(c.id,slot.meetingNo); const done = state.completedMeetings.includes(key); const first = slot.entries[0]; const topic = slot.entries.length ? slot.entries.map(row => `<div><strong>${safe(row[3])}</strong>${slot.duplicate ? '<small class="academic-cell-note">Nomor 10 tercantum dua kali pada RPS.</small>' : ''}</div>`).join('') : '<span class="academic-tag">Belum terpetakan pada data RPS</span>'; const method = slot.entries.length ? [...new Set(slot.entries.map(row => row[4]).filter(Boolean))].map(safe).join('<br>') : '—'; return `<tr><td>${safe(slot.week ?? '—')}</td><td><strong>${safe(c.name)}</strong></td><td>${slot.meetingNo}</td><td><span class="academic-tag">${safe(first?.[2] || 'Belum ditentukan')}</span></td><td>${topic}</td><td>${method}</td><td><label class="academic-check-label"><input type="checkbox" data-meeting-done="${safe(key)}" ${done?'checked':''}> ${done?'Selesai':'Belum'}</label></td></tr>`; }).join('')}</tbody></table></div></section><p class="academic-footnote">Checklist ini adalah catatan pribadi, bukan bukti kehadiran resmi kampus. Nomor minggu dan pertemuan dipertahankan sebagaimana tertulis di RPS.</p>`;
  }
  function renderMaterials() {
    const sourceRows = courses.map(c => `<tr><td><strong>${safe(c.name)}</strong></td><td>RPS · ${safe(c.source)}</td><td><span class="academic-tag academic-tag-available">Sumber tersedia</span></td><td><a class="academic-link" href="sources/rps/${encodePath(c.source)}" target="_blank" rel="noopener">Buka PDF ↗</a></td></tr>`).join('');
    const resourceRows = state.resources.map((r,i) => `<tr><td><strong>${safe(courseById(r.courseId).name)}</strong></td><td>${safe(r.title)}</td><td><span class="academic-tag">Tautan pribadi</span></td><td><a class="academic-link" href="${safe(r.url)}" target="_blank" rel="noopener">Buka ↗</a> <button class="academic-inline-remove" type="button" data-resource-delete="${i}">Hapus</button></td></tr>`).join('');
    return head('PUSAT MATERI', 'Materi pembelajaran.', 'RPS asli disediakan sebagai sumber struktur. Tambahkan tautan slide, modul, atau referensi dosen ketika tersedia.') +
      `<section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">TAMBAH REFERENSI</p><h2>Simpan tautan materi</h2></div></div><div class="academic-form-grid"><label>Mata kuliah${courseSelect('JWP','resourceCourse')}</label><label>Nama materi<input class="academic-input" id="resourceTitle" placeholder="Contoh: Slide pertemuan 1"></label><label>URL materi<input class="academic-input" id="resourceUrl" type="url" placeholder="https://…"></label></div><button class="academic-primary-button" type="button" id="resourceAdd">Simpan tautan</button></section><section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">DOKUMEN SUMBER</p><h2>Dokumen RPS sumber</h2></div></div><div class="academic-table-wrap"><table class="academic-table"><thead><tr><th>Mata kuliah</th><th>Dokumen</th><th>Status</th><th>Akses</th></tr></thead><tbody>${sourceRows}${resourceRows}</tbody></table></div></section><p class="academic-footnote">File RPS disertakan dalam folder <code>sources/rps</code>. Tautan materi tambahan disimpan pada akun Anda. File sumber tetap berada di lokasi asal dan tidak diunggah ke server.</p>`;
  }
  function rpsActivityRows() {
    return courses.flatMap(c => c.meetings.filter(m => /praktikum|project|proyek|tugas|praktik/i.test(`${m[3]} ${m[4]} ${m[7]}`)).map(m => ({ c, m })));
  }
  function renderAssignments() {
    const candidates = rpsActivityRows();
    return head('AKTIVITAS AKADEMIK', 'Tugas dan proyek.', 'Kelola pekerjaan pribadi. Aktivitas di bawah diidentifikasi dari metode atau pokok bahasan RPS dan bukan otomatis deadline resmi.') +
      `<section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">TUGAS PRIBADI</p><h2>Tambah tugas</h2></div><span class="academic-muted">tersimpan pada akun</span></div><div class="academic-form-grid"><label>Mata kuliah${courseSelect('JWP','taskCourse')}</label><label>Nama tugas<input class="academic-input" id="taskTitle" placeholder="Nama tugas atau proyek"></label><label>Deadline<input class="academic-input" id="taskDue" type="date"></label></div><label class="academic-field-wide">Catatan<textarea class="academic-textarea" id="taskNote" rows="2" placeholder="Instruksi, link, atau catatan pribadi"></textarea></label><button class="academic-primary-button" type="button" id="taskAdd">Tambah tugas</button></section><section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">DAFTAR TUGAS</p><h2>Daftar tugas</h2></div><span class="academic-muted">${state.tasks.length} tugas pribadi</span></div>${state.tasks.length ? `<div class="academic-table-wrap"><table class="academic-table"><thead><tr><th>Tugas</th><th>Mata kuliah</th><th>Deadline</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${state.tasks.map((t,i)=>`<tr><td><strong>${safe(t.title)}</strong>${t.note?`<small class="academic-cell-note">${safe(t.note)}</small>`:''}</td><td>${safe(courseById(t.courseId).name)}</td><td>${safe(t.dueDate || 'Belum diatur')}</td><td><select class="academic-select academic-status" data-task-status="${i}"><option ${t.status==='Belum mulai'?'selected':''}>Belum mulai</option><option ${t.status==='Dikerjakan'?'selected':''}>Dikerjakan</option><option ${t.status==='Selesai'?'selected':''}>Selesai</option></select></td><td><button class="academic-inline-remove" type="button" data-task-delete="${i}">Hapus</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="academic-empty-inline">Belum ada tugas pribadi. Tambahkan melalui form di atas.</p>'}</section><section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">INDIKASI DARI RPS</p><h2>Aktivitas praktik dan proyek</h2></div><span class="academic-muted">${candidates.length} agenda teridentifikasi</span></div><div class="academic-table-wrap"><table class="academic-table"><thead><tr><th>Mata kuliah</th><th>Minggu</th><th>Aktivitas</th><th>Metode</th></tr></thead><tbody>${candidates.map(({c,m})=>`<tr><td>${safe(c.name)}</td><td>${m[0]??'—'}</td><td><strong>${safe(m[3])}</strong><small class="academic-cell-note">${safe(m[7])}</small></td><td>${safe(m[4])}</td></tr>`).join('')}</tbody></table></div></section>`;
  }
  function renderAssessments(route) {
    const c = courseById(route.courseId || 'JWP');
    return head('EVALUASI PEMBELAJARAN', 'Penilaian.', 'Bentuk penilaian dan bobot ditampilkan sesuai tabel RPS. Bobot yang tidak tercantum tidak diisi dengan asumsi.') +
      `<div class="academic-toolbar">${courseSelect(c.id)}</div><section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">${safe(c.name)}</p><h2>Komponen penilaian pada RPS</h2></div></div><div class="academic-table-wrap"><table class="academic-table"><thead><tr><th>Minggu</th><th>Pertemuan</th><th>Bahan kajian</th><th>Bentuk penilaian</th><th>Bobot</th></tr></thead><tbody>${agendaSlots(c).map(slot=>slot.entries.length ? slot.entries.map(m=>`<tr><td>${safe(m[0]??'—')}</td><td>${slot.meetingNo}</td><td><strong>${safe(m[3])}</strong></td><td>${safe(m[5])}</td><td>${m[6] && m[6] !== 'Tidak tercantum' ? safe(m[6]) : '<span class="academic-tag">Tidak tercantum</span>'}</td></tr>`).join('') : `<tr><td>—</td><td>${slot.meetingNo}</td><td><span class="academic-tag">Topik belum terpetakan</span></td><td>—</td><td>—</td></tr>`).join('')}<tr><td>8</td><td>UTS</td><td>Ujian Tengah Semester</td><td>Tidak dirinci</td><td><span class="academic-tag">Bobot tidak tercantum</span></td></tr><tr><td>16</td><td>UAS</td><td>Ujian Akhir Semester</td><td>Tidak dirinci</td><td><span class="academic-tag">Bobot tidak tercantum</span></td></tr></tbody></table></div></section><div class="academic-source-note">Skema bobot akhir perlu mengikuti ketentuan dosen atau sistem akademik. Nilai pada halaman Rekap Nilai merupakan catatan pribadi, bukan nilai resmi kampus.</div>`;
  }
  function renderCalendar() {
    const weeks = Array.from({length:21},(_,i)=>i+1);
    const events = state.events;
    return head('PENGATURAN WAKTU', 'Kalender akademik.', 'Garis waktu minggu perkuliahan mengikuti angka minggu pada RPS. Tanggal aktual harus diisi dari jadwal resmi.') +
      `<section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">AGENDA PRIBADI</p><h2>Tambah agenda bertanggal</h2></div></div><div class="academic-form-grid"><label>Nama agenda<input class="academic-input" id="eventTitle" placeholder="Contoh: UTS Jaringan Komputer"></label><label>Tanggal<input class="academic-input" id="eventDate" type="date"></label><label>Mata kuliah${courseSelect('JWP','eventCourse')}</label></div><button class="academic-primary-button" type="button" id="eventAdd">Simpan agenda</button></section><section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">MINGGU AKADEMIK</p><h2>Timeline RPS · minggu 1–21</h2></div></div><div class="academic-week-list">${weeks.map(w=>{const rows=courses.flatMap(c=>c.meetings.filter(m=>Number(m[0])===w).map(m=>({c,m})));const exam=w===8?'UTS':w===16?'UAS':'';return `<div class="academic-week-row"><span class="academic-week-number">${String(w).padStart(2,'0')}</span><div class="academic-week-content"><strong>Minggu ${w}${exam?` · ${exam}`:''}</strong>${rows.length?rows.map(({c,m})=>`<small><b>${safe(c.name)}</b> — ${safe(m[3])}</small>`).join(''):'<small>Tidak ada agenda pertemuan yang terpetakan pada minggu ini.</small>'}</div></div>`}).join('')}</div></section><section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">AGENDA BERTANGGAL</p><h2>Agenda pribadi Anda</h2></div></div>${events.length?`<div class="academic-list">${events.map((e,i)=>({e,i})).sort((a,b)=>(a.e.date||'').localeCompare(b.e.date||'')).map(({e,i})=>`<div class="academic-list-row"><span class="academic-list-mark">${safe((e.date||'—').slice(8,10))}</span><div><strong>${safe(e.title)}</strong><small>${safe(e.date||'Tanggal belum diatur')} · ${safe(courseById(e.courseId).name)}</small></div><button class="academic-inline-remove" type="button" data-event-delete="${i}">Hapus</button></div>`).join('')}</div>`:'<p class="academic-empty-inline">Belum ada agenda pribadi yang ditambahkan.</p>'}</section><p class="academic-footnote">UTS minggu 8 dan UAS minggu 16 ditampilkan sebagai penanda umum dari struktur data RPS yang tersedia. Cocokkan kembali dengan kalender resmi kelas.</p>`;
  }
  function renderGrades() {
    const components = ['Tugas / Praktik','Kuis','UTS','UAS'];
    return head('HASIL PEMBELAJARAN', 'Rekap nilai.', 'Catat nilai pribadi per mata kuliah. Bobot akhir tidak dihitung jika skema pembobotan lengkap belum tersedia.') +
      `<div class="academic-source-note academic-warning">Nilai yang dicatat di sini adalah catatan pribadi. RPS yang diberikan belum menyediakan seluruh bobot akhir untuk menghitung nilai akhir secara akurat.</div><section class="academic-panel"><div class="academic-table-wrap"><table class="academic-table"><thead><tr><th>Mata kuliah</th><th>Komponen</th><th>Nilai (0–100)</th><th>Status</th></tr></thead><tbody>${courses.flatMap(c=>components.map(comp=>{const key=`${c.id}|${comp}`;const val=state.grades[key]??'';return `<tr><td><strong>${safe(c.name)}</strong></td><td>${comp}</td><td><input class="academic-grade-input" type="number" min="0" max="100" step="0.01" data-grade-key="${safe(key)}" value="${safe(val)}" placeholder="—"></td><td>${val===''?'<span class="academic-tag">Belum diinput</span>':'<span class="academic-tag academic-tag-available">Tersimpan pada akun</span>'}</td></tr>`})).join('')}</tbody></table></div></section>`;
  }
  function renderAnalytics() {
    const doneAgenda = new Set(state.completedMeetings).size;
    const enteredGrades = Object.values(state.grades).filter(v=>v!=='' && v!==null && v!==undefined).length;
    const jwp = javaWebProgress();
    const taskDone = state.tasks.filter(t=>t.status==='Selesai').length;
    return head('TINJAUAN PERKEMBANGAN', 'Analitik belajar.', 'Ringkasan berdasarkan checklist RPS, progres lesson engine Java Web, tugas pribadi, dan nilai yang lo input.') +
      `<div class="academic-stat-grid">${stat('AGENDA RPS SELESAI', `${doneAgenda}/${totalRpsMeetings}`, 'Checklist Rencana Pertemuan')}${stat('JAVA WEB LEARNING', `${jwp.done}/${jwp.total}`, 'Langkah tersedia di lesson engine')}${stat('TUGAS SELESAI', `${taskDone}/${state.tasks.length}`, 'Tugas pribadi')}${stat('NILAI TERCATAT', enteredGrades, 'Komponen nilai diinput')}</div><section class="academic-panel"><div class="academic-panel-heading"><div><p class="academic-kicker">PROGRES PER MATA KULIAH</p><h2>Ringkasan checklist agenda RPS</h2></div></div>${courses.map(c=>{const rp=rpsProgress(c);const jp=c.id==='JWP'?javaWebProgress():null;return `<div class="academic-progress-row"><div><strong>${safe(c.name)}</strong><small>${rp.done}/${rp.total} agenda RPS ditandai selesai${jp?` · Java Web lesson ${jp.done}/${jp.total} langkah`:''}</small></div><span>${rp.pct}%</span><i><b style="width:${rp.pct}%"></b></i></div>`}).join('')}</section><div class="academic-source-note">Analitik ini menggunakan data lokal di browser. Checklist bukan bukti kehadiran, dan nilai belum diverifikasi terhadap sistem akademik kampus.</div>`;
  }

  const renderers = { dashboard:renderDashboard, courses:renderCourses, course:renderCourse, curriculum:renderCurriculum, planner:renderPlanner, materials:renderMaterials, assignments:renderAssignments, assessments:renderAssessments, calendar:renderCalendar, grades:renderGrades, analytics:renderAnalytics };
  function render(route) {
    const page = renderers[route.page] ? route.page : 'dashboard';
    return `<div class="academic-view academic-page-${page}">${renderers[page](route)}</div>`;
  }
  function contextLabel(route) { return pageTitle(route); }
  function isRouteValid(route) {
    return route?.type === 'academic' && Boolean(renderers[route.page || 'dashboard']) && (!route.courseId || courses.some(c=>c.id===route.courseId));
  }
  function bind(container, api) {
    if (!container) return;
    $$ (container, '[data-open-course]').forEach(btn => btn.addEventListener('click', () => api.navigateAcademic('course', { courseId: btn.dataset.openCourse })));
    $$(container, '[data-go-page]').forEach(btn => btn.addEventListener('click', () => api.navigateAcademic(btn.dataset.goPage, {
      courseId: btn.dataset.goCourse || (btn.dataset.goPage === 'planner' ? api.currentRoute?.courseId : null)
    })));
    $$(container, '[data-modules]').forEach(btn => btn.addEventListener('click', () => api.openCourseModules?.(btn.dataset.modulesCourse, btn.dataset.modules)));
    $$(container, '[data-action="continue-jwp"]').forEach(btn => btn.addEventListener('click', () => api.continueLearning()));
    $$(container, '[data-action="index-jwp"]').forEach(btn => btn.addEventListener('click', () => api.showIndex()));
    $('#academicCourseSearch', container)?.addEventListener('input', event => {
      search = event.target.value;
      const start = event.target.selectionStart;
      container.innerHTML = render({type:'academic',page:'courses'});
      bind(container, api);
      const input = $('#academicCourseSearch', container);
      input?.focus(); input?.setSelectionRange(start,start);
    });
    $('#academicCourseSelect', container)?.addEventListener('change', event => api.navigateAcademic(container.querySelector('.academic-page-curriculum') ? 'curriculum' : 'planner', { courseId: event.target.value === 'all' ? null : event.target.value }));
    $$ (container, '[data-meeting-done]').forEach(input => input.addEventListener('change', () => {
      const key = input.dataset.meetingDone;
      state.completedMeetings = input.checked ? [...new Set([...state.completedMeetings,key])] : state.completedMeetings.filter(x=>x!==key);
      save();
      const label = input.closest('label'); if (label) label.lastChild.textContent = input.checked ? ' Selesai' : ' Belum';
    }));
    $('#taskAdd', container)?.addEventListener('click', () => {
      const title = $('#taskTitle',container)?.value.trim();
      if (!title) { $('#taskTitle',container)?.focus(); return; }
      state.tasks.push({ title, courseId: $('#taskCourse',container).value, dueDate: $('#taskDue',container).value, note: $('#taskNote',container).value.trim(), status:'Belum mulai' });
      save(); api.refresh();
    });
    $$ (container, '[data-task-status]').forEach(select => select.addEventListener('change', () => { state.tasks[Number(select.dataset.taskStatus)].status=select.value; save(); }));
    $$ (container, '[data-task-delete]').forEach(btn => btn.addEventListener('click', () => { state.tasks.splice(Number(btn.dataset.taskDelete),1); save(); api.refresh(); }));
    $('#resourceAdd',container)?.addEventListener('click', () => {
      const title=$('#resourceTitle',container).value.trim(), url=$('#resourceUrl',container).value.trim();
      if(!title || !url) { alert('Isi nama materi dan URL.'); return; }
      try { new URL(url); } catch (_) { alert('URL belum valid.'); return; }
      state.resources.push({courseId:$('#resourceCourse',container).value,title,url}); save(); api.refresh();
    });
    $$ (container, '[data-resource-delete]').forEach(btn=>btn.addEventListener('click',()=>{state.resources.splice(Number(btn.dataset.resourceDelete),1);save();api.refresh();}));
    $('#eventAdd',container)?.addEventListener('click',()=>{
      const title=$('#eventTitle',container).value.trim(); if(!title){$('#eventTitle',container).focus();return;}
      state.events.push({title,date:$('#eventDate',container).value,courseId:$('#eventCourse',container).value});save();api.refresh();
    });
    $$ (container, '[data-event-delete]').forEach(btn=>btn.addEventListener('click',()=>{state.events.splice(Number(btn.dataset.eventDelete),1);save();api.refresh();}));
    $$ (container, '[data-grade-key]').forEach(input=>input.addEventListener('change',()=>{const n=input.value===''?'':Number(input.value);if(n!=='' && (n<0||n>100)){alert('Nilai harus berada pada rentang 0–100.');input.value=state.grades[input.dataset.gradeKey]??'';return;}state.grades[input.dataset.gradeKey]=n;save();}));
  }
  window.JWL_ACADEMIC_HUB = { render, bind, contextLabel, isRouteValid, getSummary:()=>({courses:courses.length,totalSKS,totalRpsMeetings,completedMeetings:state.completedMeetings.length}) };
})();

(async () => {
  'use strict';
  await window.AH_BACKEND_READY;
  const HUB = window.JWL_ACADEMIC_HUB;
  const PORTAL = window.JWL_ROLE_PORTAL;
  if (!HUB || !PORTAL || !window.AH_API) return;

  const base = { render: HUB.render, bind: HUB.bind, contextLabel: HUB.contextLabel, isRouteValid: HUB.isRouteValid };
  const esc = window.AH_ESCAPE_HTML;
  const fmtDate = value => value ? new Date(`${value}T00:00:00`).toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'}) : 'Belum ditentukan';
  const fmtStamp = value => value ? new Date(value).toLocaleString('id-ID') : '—';
  const days = {1:'Senin',2:'Selasa',3:'Rabu',4:'Kamis',5:'Jumat',6:'Sabtu',7:'Minggu'};
  const money = value => Number(value||0).toLocaleString('id-ID',{maximumFractionDigits:2});
  const blank = () => ({defaultTermId:null,terms:[],offerings:[],registrations:[],academicEnrollments:[],rooms:[],schedules:[],advisors:[],gradeScales:[],gradeComponents:[],gradeEntries:[],finalGrades:[],users:[],courses:[]});
  let data = blank();
  let loadError = '';
  let gradebookTermId = '';
  let gradeNotice = null;
  let gradeCorrectionNotice = '';
  const gradePreviews = new WeakMap();
  const gradeMappings = new WeakMap();
  const role = () => PORTAL.getUser()?.role || 'guest';
  const user = () => PORTAL.getUser();
  const currentRoute = () => window.JWL_APP_API?.getRoute?.() || {page:'dashboard'};
  const currentPage = () => currentRoute().page || 'dashboard';
  const routes = {
    learner: ['learner-krs','learner-schedule','learner-transcript'],
    lecturer: ['lecturer-gradebook','lecturer-advising'],
    admin: ['admin-academic-terms','admin-offerings','admin-scheduling','admin-registrations','admin-advisors','admin-grade-scales']
  };
  const labels = {
    'learner-krs':'KRS / Registrasi Mata Kuliah','learner-schedule':'Jadwal Perkuliahan','learner-transcript':'KHS & Transkrip Akademik',
    'lecturer-gradebook':'Gradebook & Nilai Akhir','lecturer-advising':'Dosen Wali & Advisee',
    'admin-academic-terms':'Periode Akademik & KRS','admin-offerings':'Penawaran Kelas','admin-scheduling':'Jadwal & Ruang',
    'admin-registrations':'Persetujuan KRS','admin-advisors':'Penugasan Dosen Wali','admin-grade-scales':'Skala Nilai & Bobot Mutu'
  };
  const pageHead = (eyebrow,title,desc) => `<header class="rp-page-head"><div><p class="academic-kicker">${esc(eyebrow)}</p><h1>${esc(title)}</h1><p class="academic-lead">${esc(desc)}</p></div></header>`;
  const panel = (eyebrow,title,body,extra='') => `<section class="academic-panel am-panel"><p class="academic-kicker">${esc(eyebrow)}</p><h2>${esc(title)}</h2>${extra}${body}</section>`;
  const empty = (title,desc) => `<div class="rp-empty"><strong>${esc(title)}</strong><p>${esc(desc)}</p></div>`;
  const btn = (label,attrs='',kind='secondary') => `<button type="button" class="rp-button rp-button-${kind}" ${attrs}>${label}</button>`;
  const pill = (label,kind='neutral') => `<span class="rp-pill rp-pill-${kind}">${esc(label)}</span>`;
  const input = (label,name,type='text',extra='') => `<label>${esc(label)}<input class="academic-input" name="${esc(name)}" type="${type}" ${extra}></label>`;
  const select = (label,name,options,extra='') => `<label>${esc(label)}<select class="academic-input" name="${esc(name)}" ${extra}>${options}</select></label>`;
  const option = (value,label,selected='') => `<option value="${esc(value)}" ${selected===value?'selected':''}>${esc(label)}</option>`;
  const table = (headers,rows) => `<div class="rp-table-wrap"><table class="rp-table"><thead><tr>${headers.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows || `<tr><td colspan="${headers.length}">Belum ada data.</td></tr>`}</tbody></table></div>`;
  const termOptions = (selected='') => data.terms.map(t=>option(t.id,`${t.name} · ${t.status}`,selected)).join('');
  const courseOptions = (selected='') => data.courses.map(c=>option(c.id,`${c.code || 'Tanpa kode'} · ${c.name} (${c.sks} SKS)`,selected)).join('');
  const lecturerOptions = (selected='') => data.users.filter(u=>u.role==='lecturer'&&u.status==='active').map(u=>option(u.id,`${u.name} · ${u.employee_id||u.email}`,selected)).join('');
  const learnerOptions = (selected='') => data.users.filter(u=>u.role==='learner'&&u.status==='active').map(u=>option(u.id,`${u.name} · ${u.student_id||u.email}`,selected)).join('');
  const offeringOptions = (selected='') => data.offerings.map(o=>option(o.id,`${o.course_name} · Kelas ${o.section} · ${o.term_name}`,selected)).join('');
  const roomOptions = (selected='') => data.rooms.filter(r=>r.status==='active').map(r=>option(r.id,`${r.code} · ${r.name}`,selected)).join('');
  const refresh = async () => { data = await window.AH_API.request('/api/academic/overview'); loadError=''; return data; };
  const navigate = (page, courseId) => window.JWL_APP_API?.navigateAcademic(page,{push:false,focus:false,courseId});
  const notify = async (message, page) => { await refresh(); alert(message); navigate(page); };
  const dayOptions = Object.entries(days).map(([v,l])=>option(v,l)).join('');
  const statusLabel = value => ({pending:'Menunggu',approved:'Disetujui',rejected:'Ditolak',cancelled:'Dibatalkan',draft:'Draft',open:'Dibuka',closed:'Ditutup',active:'Aktif',archived:'Arsip'}[value] || value || '—');
  const statusKind = value => value==='approved'||value==='active'||value==='open'?'success':value==='pending'||value==='draft'?'warning':'neutral';
  const gradeLabel = status => ({
    pending:'Menunggu publikasi', published:'Terbit', draft:'Draf', ready:'Siap disimpan', missing:'Belum dinilai',
    unchanged:'Sudah sama', locked:'Nilai akhir terkunci', incomplete:'Belum siap'
  })[status] || 'Belum siap';
  const gradeNumber = value => value == null ? 'Belum tersedia' : money(value);
  const gradeFraction = (score, maximum) => score == null ? 'Belum dinilai' : `${money(score)} / ${money(maximum)}`;
  const gradeCourseLabel = offer => `${offer.course_name} · Kelas ${offer.section}`;
  const gradeRequest = (path, options) => window.AH_API.request(`/api/academic/${path}`,options);
  const gradeDetail = (label, value) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`;
  const gradeAction = (label, action, options='') => btn(label,`data-am-grade-task="${action}" ${options}`,'secondary');

  function navGroups(roleName) {
    const groups = {
      learner: [['REGISTRASI & AKADEMIK',[['learner-krs','▤','KRS / Registrasi'],['learner-schedule','◷','Jadwal Kuliah'],['learner-transcript','◩','KHS & Transkrip']]]],
      lecturer: [['PENGELOLAAN AKADEMIK',[['lecturer-gradebook','◩','Gradebook & Nilai Akhir'],['lecturer-advising','♙','Dosen Wali & Advisee']]]],
      admin: [['ACADEMIC MANAGEMENT',[['admin-academic-terms','▤','Periode Akademik & KRS'],['admin-offerings','▦','Penawaran Kelas'],['admin-scheduling','◷','Jadwal & Ruang'],['admin-registrations','✓','Persetujuan KRS'],['admin-advisors','♙','Penugasan Dosen Wali'],['admin-grade-scales','◩','Skala Nilai']]]]
    };
    return groups[roleName] || [];
  }

  function syncNav(route) {
    const nav = document.querySelector('.academic-nav');
    const who = user();
    if (!nav || !who) return;
    const extra = navGroups(who.role).map(([heading,items])=>`<p class="academic-nav-heading am-nav-heading">${heading}</p>${items.map(([page,icon,label])=>`<button class="academic-nav-link" type="button" data-academic-page="${page}" aria-current="${route.page===page?'page':'false'}"><span aria-hidden="true">${icon}</span> ${label}</button>`).join('')}`).join('');
    const firstPage=navGroups(who.role)[0]?.[1]?.[0]?.[0];
    if (!nav.dataset.amNav || nav.dataset.amRole!==who.role || !nav.querySelector(`[data-academic-page="${firstPage}"]`)) {
      nav.querySelectorAll('.am-nav-heading,.am-nav-link').forEach(el=>el.remove());
      nav.insertAdjacentHTML('beforeend',extra);
      nav.dataset.amNav='1'; nav.dataset.amRole=who.role;
    } else {
      nav.querySelectorAll('.am-nav-link').forEach(el=>el.classList.toggle('active',el.dataset.academicPage===route.page));
      nav.querySelectorAll('.am-nav-link').forEach(el=>el.setAttribute('aria-current',el.dataset.academicPage===route.page?'page':'false'));
    }
  }

  const readinessLabels = {
    active: 'Status semester', offerings: 'Penawaran kelas', lecturer: 'Dosen pengampu',
    timetable: 'Jadwal kelas', quota: 'Kuota kelas', sks: 'Batas SKS', gradeScale: 'Skala nilai'
  };
  const readinessLinks = {
    offerings: ['admin-offerings', 'Kelola kelas'], lecturer: ['admin-offerings', 'Tetapkan dosen'],
    timetable: ['admin-scheduling', 'Atur jadwal'], quota: ['admin-offerings', 'Atur kuota'],
    gradeScale: ['admin-grade-scales', 'Atur skala nilai']
  };
  const krsFeedback = {};
  let selectedKrsTerm = '';
  let selectedScheduleTerm = '';

  function feedbackContent(page) {
    const feedback = krsFeedback[page];
    return `<p class="am-krs-feedback" data-am-feedback tabindex="-1" role="status" ${feedback?'':'hidden'}>${esc(feedback || '')}</p>`;
  }

  function showKrsFeedback(page, message) {
    krsFeedback[page] = message;
    const status = document.querySelector('[data-am-feedback]');
    if (!status) return;
    status.hidden = false;
    status.textContent = message;
    status.focus({preventScroll: false});
  }

  function readinessChecklist(termId) {
    const checks = data.termReadiness?.find(item => item.termId === termId)?.checks || [];
    if (!checks.length) return empty('Kesiapan belum tersedia','Muat ulang data semester untuk memeriksa kesiapan.');
    return `<ul class="am-krs-checklist">${checks.map(check => {
      const link = readinessLinks[check.key];
      const stateText = {ready:'Siap', missing:'Perlu diperiksa', optional:'Opsional'}[check.status];
      const action = check.status === 'missing' && link
        ? btn(link[1],`data-am-action="krs-open-page" data-page="${link[0]}"`,'secondary') : '';
      return `<li><div><strong>${esc(readinessLabels[check.key] || check.key)}</strong><span>${esc(stateText)}</span></div>
        <p>${esc(check.detail)}</p>${check.classes?.length ? `<ul>${check.classes.map(name => `<li>${esc(name)}</li>`).join('')}</ul>` : ''}${action}</li>`;
    }).join('')}</ul>`;
  }

  function renderAdminTerms() {
    const terms = data.terms.map(t => `<section class="academic-panel am-panel am-krs-term">
      <header><h2>${esc(t.name)}</h2><p>${esc(t.academic_year)} · ${esc(t.term)} · ${esc(t.program)}</p>
      <p>${esc(statusLabel(t.status))} · ${t.registration_open ? 'KRS dibuka' : 'KRS ditutup'}</p>
      <p>Periode kuliah ${fmtDate(t.start_date)} sampai ${fmtDate(t.end_date)}</p></header>
      <h3>Checklist sebelum membuka KRS</h3>
      ${readinessChecklist(t.id)}
      <form class="rp-form-grid" data-am-submit="term-update">
        <input type="hidden" name="termId" value="${esc(t.id)}">
        ${select('Status semester','status',option('draft','Draf',t.status)+option('active','Aktif',t.status)+option('archived','Arsip',t.status))}
        ${input('Batas SKS (opsional)','maxSks','number',`min="1" max="60" value="${esc(t.max_sks ?? '')}"`)}
        ${input('Tanggal mulai','startDate','date',`value="${esc(t.start_date)}"`)}
        ${input('Tanggal selesai','endDate','date',`value="${esc(t.end_date)}"`)}
        <div class="rp-form-end"><button class="rp-button rp-button-secondary" type="submit">Simpan pengaturan semester</button></div>
      </form>
      ${btn(t.registration_open?'Tutup KRS':'Buka KRS',`data-am-action="toggle-registration" data-id="${esc(t.id)}" data-open="${t.registration_open?0:1}" ${t.status!=='active'&&!t.registration_open?'disabled':''}`,'primary')}
    </section>`).join('');
    return pageHead('REGISTRASI','Periode akademik & KRS','Periksa kesiapan tiap semester, lalu tentukan kapan mahasiswa dapat mengajukan kelas.')+
      feedbackContent('admin-academic-terms')+
      (terms||empty('Belum ada periode','Tambahkan periode untuk menyiapkan penawaran kelas dan KRS.'))+
      panel('','Tambah periode akademik',`<form class="rp-form-grid" data-am-submit="term-create">${input('Nama periode','name','text','required placeholder="Contoh: Semester Ganjil Sistem Informasi"')}${input('Tahun akademik','academicYear','text','required placeholder="Contoh: 2026/2027"')}${select('Periode','term',option('','Pilih periode')+option('Ganjil','Ganjil')+option('Genap','Genap')+option('Antara','Antara'),'required')}${input('Label semester','semesterLabel','text','required placeholder="Contoh: III"')}${input('Program studi','program','text','required placeholder="Contoh: Sistem Informasi"')}${input('Batas SKS (opsional)','maxSks','number','min="1" max="60"')}${input('Tanggal mulai','startDate','date')}${input('Tanggal selesai','endDate','date')}${select('Status','status',option('draft','Draf')+option('active','Aktif')+option('archived','Arsip'))}<div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Buat periode</button></div></form>`);
  }

  function renderAdminOfferings() {
    const rows=data.offerings.map(o=>`<tr><td><b>${esc(o.course_name)}</b><small>${esc(o.course_code||'Kode tidak tercantum')} · ${o.sks} SKS</small></td><td>${esc(o.term_name)}</td><td>${esc(o.section)}</td><td>${esc(o.lecturer_name||'Belum ditetapkan')}</td><td>${o.capacity??'Tidak dibatasi'}</td><td>${pill(statusLabel(o.status),statusKind(o.status))}</td><td><select class="academic-input am-compact" data-am-offering-status="${esc(o.id)}"><option value="draft" ${o.status==='draft'?'selected':''}>Draft</option><option value="open" ${o.status==='open'?'selected':''}>Open</option><option value="closed" ${o.status==='closed'?'selected':''}>Closed</option></select><form class="am-offering-edit" data-am-submit="offering-update"><input type="hidden" name="offeringId" value="${esc(o.id)}"><select class="academic-input am-compact" name="lecturerId"><option value="">Tanpa dosen</option>${lecturerOptions(o.lecturer_id||'')}</select><input class="academic-input am-compact" type="number" name="capacity" min="1" placeholder="Kapasitas" value="${o.capacity??''}"><button class="rp-button rp-button-small" type="submit">Simpan</button></form></td></tr>`).join('');
    return pageHead('ACADEMIC STRUCTURE','Penawaran kelas.','Buat kelas per mata kuliah dan periode. Dosen harus sudah ditugaskan pada mata kuliah melalui Lecturer Assignments.')+
      panel('CREATE COURSE OFFERING','Tambah penawaran kelas',`<form class="rp-form-grid" data-am-submit="offering-create">${select('Periode akademik','termId',termOptions())}${select('Mata kuliah','courseId',courseOptions())}${select('Dosen pengampu','lecturerId','<option value="">Pilih dosen</option>'+lecturerOptions())}${input('Section / kelas','section','text','required placeholder="Contoh: A"')}${input('Kapasitas kelas (opsional)','capacity','number','min="1" placeholder="Kosong = tidak dibatasi"')}${select('Status awal','status',option('draft','Draft')+option('open','Open untuk KRS')+option('closed','Closed'))}<div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Buat kelas</button></div></form>`)+
      panel('COURSE OFFERINGS','Daftar penawaran kelas',table(['Mata kuliah','Periode','Kelas','Dosen','Kapasitas','Status & pengampu'],rows),'<p class="rp-muted">Kelas yang dibuka untuk KRS harus memiliki dosen pengampu. Jadwal dan kapasitas ruang akan divalidasi saat penjadwalan.</p>');
  }

  function renderAdminScheduling() {
    const offeringRows=data.offerings.map(o=>option(o.id,`${o.course_name} · ${o.section} · ${o.term_name}`)).join('');
    const roomRows=data.rooms.map(r=>`<tr><td><b>${esc(r.code)}</b><small>${esc(r.name)}</small></td><td>${r.capacity??'Tidak ditentukan'}</td><td>${esc(r.location||'—')}</td><td><select class="academic-input am-compact" data-am-room-status="${esc(r.id)}"><option value="active" ${r.status==='active'?'selected':''}>Aktif</option><option value="inactive" ${r.status==='inactive'?'selected':''}>Nonaktif</option></select></td></tr>`).join('');
    const scheduleRows=data.schedules.map(s=>`<tr><td><b>${esc(s.course_name)}</b><small>Kelas ${esc(s.section)}</small></td><td>${days[s.day_of_week]}</td><td>${esc(s.start_time)}–${esc(s.end_time)}</td><td>${esc(s.room_code)} · ${esc(s.room_name)}</td><td>${fmtDate(s.start_date)} – ${fmtDate(s.end_date)}</td><td>${btn('Hapus',`data-am-action="delete-schedule" data-id="${esc(s.id)}"`,'small')}</td></tr>`).join('');
    return pageHead('ACADEMIC OPERATIONS','Jadwal & ruang.','Kelola ruang dan jadwal kelas. Backend memeriksa bentrok ruang serta dosen pada hari, waktu, dan rentang tanggal yang sama.')+
      `<div class="rp-two-col">${panel('ROOM REGISTER','Tambah ruang',`<form class="rp-form-grid" data-am-submit="room-create">${input('Kode ruang','code','text','required placeholder="R.201"')}${input('Nama ruang','name','text','required placeholder="Ruang kelas 201"')}${input('Kapasitas (opsional)','capacity','number','min="1" placeholder="Kosong = belum ditentukan"')}${input('Lokasi','location','text','placeholder="Gedung A"')}${select('Jenis ruang','roomType',option('Classroom','Classroom')+option('Laboratory','Laboratory')+option('Meeting Room','Meeting Room')+option('Other','Other'))}<div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Simpan ruang</button></div></form>`)}${panel('ROOM DIRECTORY','Daftar ruang',table(['Kode / nama','Kapasitas','Lokasi','Status'],roomRows))}</div>`+
      panel('SCHEDULE BUILDER','Tambah jadwal kelas',`<form class="rp-form-grid" data-am-submit="schedule-create">${select('Penawaran kelas','offeringId','<option value="">Pilih kelas</option>'+offeringRows)}${select('Hari','dayOfWeek',dayOptions)}${input('Waktu mulai','startTime','time','required')}${input('Waktu selesai','endTime','time','required')}${select('Ruang','roomId','<option value="">Pilih ruang</option>'+roomOptions())}${input('Tanggal mulai (opsional)','startDate','date')}${input('Tanggal selesai (opsional)','endDate','date')}${input('Catatan','notes','text','placeholder="Misalnya: pertemuan tatap muka"')}<div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Simpan jadwal</button></div></form>`)+
      panel('TIMETABLE','Jadwal terdaftar',table(['Mata kuliah','Hari','Waktu','Ruang','Rentang tanggal','Aksi'],scheduleRows),'<p class="rp-muted">Tanggal kosong berarti jadwal berulang tanpa batas tanggal khusus. Sistem memeriksa konflik ruang dan dosen; konflik jadwal mahasiswa diperiksa saat KRS disetujui.</p>');
  }

  function renderAdminRegistrations() {
    const pending = data.registrations.filter(r => r.status === 'pending');
    const history = data.registrations.filter(r => r.status !== 'pending');
    const pendingRows = pending.map(req => {
      const offering = data.offerings.find(o => o.id === req.offering_id);
      const review = req.decisionEligibility;
      return `<li class="am-krs-row am-krs-review"><div><h3>${esc(req.learner_name)}</h3>
        <p>${esc(req.student_id || 'NIM belum tersedia')}</p>
        <p>${esc(req.course_name)} · Kelas ${esc(req.section)} · ${req.sks} SKS</p><p>${esc(req.term_name)}</p>
        </div><div><p>Diajukan ${esc(fmtStamp(req.requested_at))}</p>${offering ? `<p>${esc(seatSummary(offering))}</p>` : ''}
        ${review?.reason ? `<p><strong>${esc(review.reason)}</strong></p>` : ''}
        </div><form data-am-submit="registration-decision">
          <input name="requestId" type="hidden" value="${esc(req.id)}">
          <label>Catatan keputusan<textarea class="academic-input" name="note" rows="2" maxlength="500" aria-describedby="decision-help-${esc(req.id)}"></textarea></label>
          <small id="decision-help-${esc(req.id)}">Wajib untuk penolakan. Mahasiswa dapat membaca catatan ini.</small>
          <div class="rp-row-actions"><button class="rp-button rp-button-primary" type="submit" name="decision" value="approved" ${review?.canApprove === false ? 'disabled' : ''}>Setujui KRS</button>
          <button class="rp-button rp-button-secondary" type="submit" name="decision" value="rejected">Tolak KRS</button></div>
        </form>
      </li>`;
    }).join('');
    const rows = history.map(r => `<tr><td>${esc(r.learner_name)}</td><td><b>${esc(r.course_name)}</b><small>${esc(r.term_name)} · Kelas ${esc(r.section)}</small></td>
      <td>${esc(statusLabel(r.status))}</td><td>${esc(r.decided_at ? fmtStamp(r.decided_at) : 'Belum ada keputusan')}</td>
      <td>${esc(r.decision_note || 'Tanpa catatan')}</td></tr>`).join('');
    return pageHead('REGISTRASI','Persetujuan KRS','Tinjau kuota, batas SKS, dan jadwal sebelum menetapkan keputusan.')+
      feedbackContent('admin-registrations')+
      panel('','Menunggu persetujuan',pendingRows ? `<ul class="am-krs-list">${pendingRows}</ul>` : empty('Antrean kosong','Pengajuan baru akan muncul di sini.'))+
      panel('','Riwayat pengajuan',rows ? table(['Mahasiswa','Mata kuliah','Status','Waktu keputusan','Catatan'],rows) : empty('Belum ada riwayat','Keputusan dan pembatalan akan muncul di sini.'));
  }

  function renderAdminAdvisors() {
    const rows=data.advisors.map(a=>`<tr><td><b>${esc(a.lecturer_name)}</b></td><td>${esc(a.learner_name)}<small>${esc(a.student_id||'')}</small></td><td>${esc(a.term_name)}</td><td>${btn('Hapus',`data-am-action="delete-advisor" data-id="${esc(a.id)}"`,'small')}</td></tr>`).join('');
    return pageHead('ACADEMIC SUPPORT','Penugasan dosen wali.','Tetapkan dosen wali per mahasiswa dan periode akademik. Dosen wali merupakan kapabilitas tambahan pada akun Lecturer, bukan role login terpisah.')+
      panel('ADVISOR ASSIGNMENT','Tetapkan dosen wali',`<form class="rp-form-grid" data-am-submit="advisor-create">${select('Periode akademik','termId',termOptions())}${select('Dosen wali','lecturerId','<option value="">Pilih dosen</option>'+lecturerOptions())}${select('Mahasiswa','learnerId','<option value="">Pilih mahasiswa</option>'+learnerOptions())}<div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Tetapkan dosen wali</button></div></form>`)+
      panel('ADVISOR DIRECTORY','Daftar penugasan',table(['Dosen wali','Mahasiswa','Periode','Aksi'],rows));
  }

  function renderAdminGradeScales() {
    const rows=data.gradeScales.map(s=>`<tr><td>${esc(s.term_name||s.term_id)}</td><td><b>${esc(s.letter)}</b></td><td>${money(s.min_score)}–${money(s.max_score)}</td><td>${money(s.grade_point)}</td><td>${s.is_passing?'Lulus':'Tidak lulus'}</td><td>${btn('Hapus',`data-am-action="delete-scale" data-id="${esc(s.id)}"`,'small')}</td></tr>`).join('');
    return pageHead('ASSESSMENT POLICY','Skala nilai & bobot mutu.','Konfigurasikan rentang huruf mutu dan grade point berdasarkan kebijakan resmi institusi. Sistem tidak mengasumsikan skala nilai tertentu.')+
      panel('GRADE SCALE CONFIGURATION','Tambah rentang nilai',`<form class="rp-form-grid" data-am-submit="scale-create">${select('Periode akademik','termId',termOptions())}${input('Huruf mutu','letter','text','required maxlength="5" placeholder="A"')}${input('Nilai minimum','minScore','number','required min="0" max="100" step="0.01"')}${input('Nilai maksimum','maxScore','number','required min="0" max="100" step="0.01"')}${input('Grade point','gradePoint','number','required min="0" max="10" step="0.01"')}${select('Status kelulusan','isPassing',option('1','Lulus')+option('0','Tidak lulus'))}${input('Urutan tampilan','sortOrder','number','min="0" value="0"')}<div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Simpan skala</button></div></form><p class="rp-note-alert">Rentang nilai tidak boleh saling tumpang tindih. Pastikan seluruh nilai akhir yang mungkin muncul masuk ke salah satu rentang. Skala harus ditetapkan sebelum dosen dapat memublikasikan nilai akhir.</p>`)+
      panel('CURRENT SCALE','Skala nilai terdaftar',table(['Periode','Huruf','Rentang nilai','Grade point','Kelulusan','Aksi'],rows))+
      panel('NILAI AKHIR','Publikasi dan koreksi',`<p data-am-grade-correction-status role="status" tabindex="-1" ${gradeCorrectionNotice ? '' : 'hidden'}>${esc(gradeCorrectionNotice)}</p>` + (data.finalGrades.length
        ? table(['Mahasiswa','Semester dan kelas','Nilai','Status','Aksi'],data.finalGrades.map(renderAdminFinal).join(''))
        : empty('Belum ada nilai final','Nilai yang diterbitkan dosen muncul di sini.')));
  }

  function renderAdminFinal(finalGrade) {
    const offer = data.offerings.find(item => item.id === finalGrade.offering_id);
    const correction = finalGrade.reopened_at
      ? `<small>${esc(fmtStamp(finalGrade.reopened_at))} · ${esc(finalGrade.reopen_reason || 'Koreksi dibuka')}</small>`
      : '';
    const action = finalGrade.status === 'published'
      ? `<details><summary>Buka koreksi</summary><form class="am-grades-reopen" data-am-submit="grade-reopen"><input type="hidden" name="finalGradeId" value="${esc(finalGrade.id)}"><label>Alasan koreksi<textarea class="academic-input" name="reason" maxlength="500" rows="2" required></textarea></label><button class="rp-button rp-button-secondary" type="submit">Buka koreksi nilai</button><p role="status" class="am-grades-message"></p></form></details>`
      : 'Menunggu dosen';
    return `<tr><td>${esc(finalGrade.learner_name || finalGrade.learner_id)}</td><td><b>${esc(offer ? gradeCourseLabel(offer) : finalGrade.course_name)}</b><small>${esc(finalGrade.term_name || offer?.term_name || '')}</small></td><td>${money(finalGrade.numeric_score)} · ${esc(finalGrade.letter_grade)}</td><td>${esc(gradeLabel(finalGrade.status))}${correction}</td><td>${action}</td></tr>`;
  }

  function scheduleDates(schedule) {
    if (schedule.start_date && schedule.end_date) return `${fmtDate(schedule.start_date)} sampai ${fmtDate(schedule.end_date)}`;
    if (schedule.start_date) return `Mulai ${fmtDate(schedule.start_date)}`;
    if (schedule.end_date) return `Sampai ${fmtDate(schedule.end_date)}`;
    return 'Berulang selama periode';
  }

  function seatSummary(offering) {
    const {effective_capacity: capacity, approved_count: approved, pending_count: pending, seats_available: available} = offering;
    if (capacity === null) return `Kursi tidak dibatasi · ${approved} terdaftar · ${pending} menunggu`;
    return `${available} dari ${capacity} kursi tersedia · ${approved} terdaftar · ${pending} menunggu`;
  }

  function ownRegistration(req) {
    const approved = req.status === 'approved';
    const status = req.status === 'pending' ? 'Menunggu persetujuan' : statusLabel(req.status);
    return `<li class="am-krs-row">
      <div><h4>${esc(req.course_name)} · Kelas ${esc(req.section)}</h4><p>${esc(req.term_name)} · ${req.sks} SKS</p></div>
      <div><p><strong>${esc(status)}</strong></p><p>Diajukan ${esc(fmtStamp(req.requested_at))}</p>
      ${req.decided_at ? `<p>Keputusan ${esc(fmtStamp(req.decided_at))}</p>` : ''}
      ${req.decision_note ? `<p>${esc(req.decision_note)}</p>` : ''}</div>
      ${req.status==='pending' ? btn('Batalkan pengajuan',`data-am-action="cancel-krs" data-id="${esc(req.id)}"`,'secondary') : ''}
      ${approved ? btn('Lihat jadwal',`data-am-action="krs-open-page" data-page="learner-schedule" data-term="${esc(req.term_id)}"`,'secondary') : ''}
    </li>`;
  }

  function offeringKrsCard(offering, request) {
    const slots = data.schedules.filter(s => s.offering_id === offering.id);
    let action = '';
    if (request?.status === 'pending') action = '<p><strong>Menunggu persetujuan</strong></p>';
    else if (request?.status === 'approved') action = '<p><strong>Disetujui</strong></p>';
    else if (offering.eligibility?.canApply) action = btn('Ajukan KRS',`data-am-action="krs-request" data-id="${esc(offering.id)}"`,'primary');
    else action = `<p><strong>${esc(offering.eligibility?.reason || 'Pengajuan belum tersedia.')}</strong></p>`;
    return `<li class="am-krs-row"><div><h4>${esc(offering.course_name)} · Kelas ${esc(offering.section)}</h4>
      <p>${offering.sks} SKS · ${esc(offering.lecturer_name || 'Dosen belum ditetapkan')}</p></div>
      <div><p>${esc(seatSummary(offering))}</p>
      ${slots.length ? `<ul class="am-krs-slots">${slots.map(slot => `<li>${esc(days[slot.day_of_week])}, ${esc(slot.start_time)}–${esc(slot.end_time)} · ${esc(slot.room_code)}</li>`).join('')}</ul>` : '<p>Belum ada jadwal kelas.</p>'}</div>
      ${action}
    </li>`;
  }

  function termChoice(id, terms, selected) {
    return terms.length > 1 ? `<label class="am-select-label">Filter semester
      <select class="academic-input" id="${id}" data-am-krs-filter>${option('','Semua semester',selected)}${terms.map(t => option(t.id,t.name,selected)).join('')}</select></label>` : '';
  }

  function renderLearnerKrs() {
    const offers = data.offerings.filter(o => o.status === 'open' && o.term_status === 'active' && o.registration_open);
    const termIds = new Set([...offers.map(o => o.term_id), ...data.registrations.map(r => r.term_id)]);
    const terms = data.terms.filter(term => termIds.has(term.id) || term.status === 'active');
    const groups = terms.filter(t => !selectedKrsTerm || t.id === selectedKrsTerm).map(term => {
      const available = offers.filter(o => o.term_id === term.id);
      const requests = data.registrations.filter(r => r.term_id === term.id);
      const load = data.termCredits?.find(t => t.termId === term.id);
      const credits = load ? `<dl class="am-krs-load"><div><dt>KRS disetujui</dt><dd>${load.approvedSks} SKS</dd></div><div><dt>Menunggu persetujuan</dt><dd>${load.pendingSks} SKS</dd></div>
        ${load.legacySks ? `<div><dt>Keikutsertaan lama</dt><dd>${load.legacySks} SKS</dd></div>` : ''}
        <div><dt>Batas semester</dt><dd>${load.maxSks === null ? 'Belum ditetapkan' : `${load.maxSks} SKS`}</dd></div></dl>` : '';
      return `<section class="academic-panel am-panel am-krs-term"><h2>${esc(term.name)}</h2>${credits}
        <h3>Kelas tersedia</h3>
        ${available.length ? `<ul class="am-krs-list">${available.map(o => offeringKrsCard(o,requests.find(r => r.offering_id === o.id))).join('')}</ul>` : '<p>Belum ada kelas yang dapat diajukan.</p>'}
        <h3>Status pengajuan</h3>
        ${requests.length ? `<ul class="am-krs-list">${requests.map(ownRegistration).join('')}</ul>` : '<p>Belum ada pengajuan pada semester ini.</p>'}
      </section>`;
    }).join('');
    return pageHead('REGISTRASI','KRS / registrasi mata kuliah','Periksa kuota dan jadwal, lalu ajukan kelas. Kelas masuk ke jadwal perkuliahan setelah KRS disetujui.')+
      feedbackContent('learner-krs')+
      termChoice('amKrsTermFilter',terms,selectedKrsTerm)+
      (groups || empty('Belum ada kelas yang dibuka','Kelas akan muncul saat periode KRS dibuka.'));
  }

  function renderLearnerSchedule() {
    const active = data.academicEnrollments.filter(e => e.status === 'active');
    const terms = data.terms.filter(term => active.some(enrollment => enrollment.term_id === term.id));
    const groups = terms.filter(t => !selectedScheduleTerm || t.id === selectedScheduleTerm).map(term => {
      const classes = active.filter(e => e.term_id === term.id);
      const ids = new Set(classes.map(e => e.offering_id));
      const slots = data.schedules.filter(s => ids.has(s.offering_id)).sort((a,b) => a.day_of_week-b.day_of_week || a.start_time.localeCompare(b.start_time));
      const unscheduled = classes.filter(e => !slots.some(s => s.offering_id === e.offering_id));
      return `<section class="academic-panel am-panel am-krs-term"><h2>${esc(term.name)}</h2>
        ${slots.length ? `<ul class="am-krs-list">${slots.map(s => `<li class="am-krs-row">
          <div><h3>${esc(s.course_name)} · Kelas ${esc(s.section)}</h3><p>${esc(s.lecturer_name || 'Dosen belum ditetapkan')}</p></div>
          <div><p><strong>${esc(days[s.day_of_week])}, ${esc(s.start_time)}–${esc(s.end_time)}</strong></p><p>${esc(scheduleDates(s))}</p></div>
          <div><p>${esc(s.room_code)} · ${esc(s.room_name)}</p>${s.notes ? `<p>${esc(s.notes)}</p>` : ''}</div>
        </li>`).join('')}</ul>` : '<p>Belum ada jadwal kelas pada semester ini.</p>'}
        ${unscheduled.length ? `<h3>Kelas dengan jadwal belum ditetapkan</h3><ul>${unscheduled.map(e => `<li>${esc(e.course_name)} · Kelas ${esc(e.section)}</li>`).join('')}</ul>` : ''}
      </section>`;
    }).join('');
    return pageHead('JADWAL','Jadwal perkuliahan','Jadwal dari KRS yang disetujui, dengan jam sesuai waktu kampus.')+
      termChoice('amScheduleTermFilter',terms,selectedScheduleTerm)+
      (groups || empty('Belum ada jadwal terdaftar','Ajukan kelas melalui KRS. Jadwal tersedia setelah pengajuan disetujui dan jadwal kelas ditetapkan.'))+
      btn('Lihat status KRS','data-am-action="krs-open-page" data-page="learner-krs"','secondary');
  }

  function renderLearnerTranscript(route) {
    const finals=data.finalGrades.filter(f=>f.status==='published');
    const group={}; finals.forEach(f=>{(group[f.term_id] ||= {name:f.term_name,year:f.academic_year,term:f.term_kind,rows:[]}).rows.push(f);});
    const allCredits=finals.reduce((sum,f)=>sum+Number(f.sks||0),0);
    const passedCredits=finals.reduce((sum,f)=>{const scale=data.gradeScales.find(s=>s.term_id===f.term_id&&s.letter===f.letter_grade);return sum+(scale&&scale.is_passing?Number(f.sks||0):0);},0);
    const allPoints=finals.reduce((sum,f)=>sum+Number(f.grade_point||0)*Number(f.sks||0),0);
    const ipk=allCredits?allPoints/allCredits:null;
    const termCards=Object.entries(group).map(([id,g])=>{
      const credits=g.rows.reduce((s,x)=>s+Number(x.sks||0),0);
      const points=g.rows.reduce((s,x)=>s+Number(x.grade_point||0)*Number(x.sks||0),0);
      const ips=credits?points/credits:null;
      const passed=g.rows.reduce((sum,x)=>{const scale=data.gradeScales.find(s=>s.term_id===x.term_id&&s.letter===x.letter_grade);return sum+(scale&&scale.is_passing?Number(x.sks||0):0);},0);
      const rows=g.rows.map(x=>`<tr><td><b>${esc(x.course_name)}</b><small>${x.sks} SKS</small></td><td>${money(x.numeric_score)}</td><td>${esc(x.letter_grade)}</td><td>${money(x.grade_point)}</td><td>${x.sks}</td></tr>`).join('');
      return panel('KARTU HASIL STUDI',g.name,`<div class="am-summary-strip"><span>IPS <b>${ips===null?'—':ips.toFixed(2)}</b></span><span>SKS tercatat <b>${credits}</b></span><span>SKS lulus <b>${passed}</b></span></div>${table(['Mata kuliah','Nilai angka','Huruf','Mutu','SKS'],rows)}`);
    }).join('');
    return pageHead('ACADEMIC RECORDS','KHS & transkrip akademik.','Hanya nilai akhir yang sudah dipublikasikan dosen yang dihitung. IPK di bawah ini merupakan akumulasi data nilai yang tersedia pada database, bukan klaim transkrip historis lengkap. Kebijakan pengulangan mata kuliah belum diterapkan.')+
      `<div class="academic-stat-grid">${statCard('IPK DATA TERSEDIA',ipk===null?'—':ipk.toFixed(2),`${allCredits} SKS dengan nilai final`)}${statCard('NILAI FINAL',finals.length,'Mata kuliah dipublikasikan')}${statCard('SKS LULUS',passedCredits,'Berdasarkan skala kelulusan aktif')}${statCard('TOTAL SKS',allCredits,'SKS pada nilai final yang tersedia')}</div>`+
      panel('KOMPONEN PENILAIAN','Rincian nilai per kelas',`<div class="am-grades-workspace" data-am-learner-grades data-final-grade-id="${esc(route.itemId || '')}" aria-busy="true"><p role="status">Memuat rincian nilai…</p></div>`)+
      (termCards||empty('Belum ada KHS','Nilai akhir akan muncul setelah dosen menginput komponen penilaian, melengkapi nilai, dan memublikasikan hasilnya.'))+
      `<p class="rp-note-alert">Riwayat semester sebelum data ini tidak dimasukkan secara otomatis. Untuk transkrip kumulatif yang valid, data nilai semester terdahulu harus diimpor atau dicatat terlebih dahulu.</p>`;
  }
  function statCard(label,value,note){return `<section class="academic-stat"><span>${esc(label)}</span><strong>${esc(value)}</strong><small>${esc(note)}</small></section>`;}

  function renderLecturerGradebook(route) {
    const offers = data.offerings;
    const requested = offers.find(offer => offer.id === route.courseId);
    const semesters = [...new Map(offers.map(offer => [offer.term_id, offer.term_name])).entries()];
    const termId = requested?.term_id || (semesters.some(([id]) => id === gradebookTermId) ? gradebookTermId : semesters[0]?.[0]);
    const classes = offers.filter(offer => offer.term_id === termId);
    const selected = requested || classes[0];
    const heading = pageHead('PENILAIAN','Buku nilai & nilai akhir','Catat nilai komponen, pindahkan skor tugas atau kuis, lalu periksa kesiapan publikasi.');
    if (!selected) return heading + empty('Belum ada kelas','Administrator menetapkan penawaran kelas dan dosen pengampu.');
    gradebookTermId = termId;
    const components = data.gradeComponents.filter(component => component.offering_id === selected.id);
    const students = data.academicEnrollments.filter(student => student.offering_id === selected.id && student.status === 'active');
    const finals = data.finalGrades.filter(finalGrade => finalGrade.offering_id === selected.id);
    const classSelect = `<div class="rp-form-grid"><label class="am-select-label">Semester<select id="amGradeTermSelect" class="academic-input">${semesters.map(([id,name]) => option(id,name,termId)).join('')}</select></label><label class="am-select-label">Kelas<select id="amOfferingSelect" class="academic-input">${classes.map(offer => option(offer.id,gradeCourseLabel(offer),selected.id)).join('')}</select></label></div>`;
    const message = gradeNotice?.offeringId === selected.id ? gradeNotice.message : '';
    const componentForm = `<form class="rp-form-grid" data-am-submit="component-create"><input type="hidden" name="offeringId" value="${esc(selected.id)}">${input('Nama komponen','name','text','required placeholder="Tugas / UTS / UAS"')}${input('Bobot (%)','weight','number','required min="0.01" max="100" step="0.01"')}${input('Skor maksimum','maxScore','number','required min="0.01" step="0.01" value="100"')}<label>Rubrik atau kriteria (opsional)<textarea class="academic-input" name="rubric" rows="2" maxlength="2000"></textarea></label><div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit">Tambah komponen</button></div><p class="rp-span-2 am-grades-message" data-am-grade-form-status role="status"></p></form>`;
    return heading + `<div class="am-grades-workspace" data-am-gradebook="${esc(selected.id)}">
      <p class="am-grades-message" data-am-grade-notice role="status" tabindex="-1" ${message ? '' : 'hidden'}>${esc(message)}</p>
      ${panel('CAKUPAN','Semester dan kelas',classSelect+`<p class="am-grades-summary">${students.length} mahasiswa dengan KRS disetujui</p>`)}
      ${panel('SUMBER SKOR','Transfer skor dari LMS',renderGradeTransfer(selected,components))}
      ${panel('NILAI AKHIR','Kesiapan publikasi',`<div data-am-grade-readiness="${esc(selected.id)}" aria-busy="true"><p role="status">Memeriksa kesiapan nilai…</p></div>`)}
      ${panel('PENGATURAN','Tambah komponen penilaian',finals.some(item=>item.status==='published') ? '<p>Komponen terkunci setelah nilai akhir terbit.</p>' : componentForm)}
      ${components.map(component => renderGradeComponent(component,students,finals)).join('')}
    </div>`;
  }

  function renderGradeComponent(component, students, finals) {
    const rows = students.map(student => {
      const entry = data.gradeEntries.find(grade => grade.component_id === component.id && grade.learner_id === student.learner_id);
      const locked = finals.some(grade => grade.learner_id === student.learner_id && grade.status === 'published');
      const controls = locked
        ? `<p>${esc(gradeFraction(entry?.score,component.max_score))} · Nilai akhir terkunci</p>${entry?.feedback ? `<p>${esc(entry.feedback)}</p>` : ''}`
        : `<form class="am-grade-entry" data-am-submit="grade-entry"><input type="hidden" name="componentId" value="${esc(component.id)}"><input type="hidden" name="learnerId" value="${esc(student.learner_id)}">
          ${input('Skor','score','number',`min="0" max="${esc(component.max_score)}" step="0.01" value="${esc(entry?.score ?? '')}" required`)}
          ${input('Umpan balik','feedback','text',`value="${esc(entry?.feedback || '')}" maxlength="2000"`)}
          <button class="rp-button rp-button-secondary" type="submit">Simpan nilai</button><p class="am-grades-message" data-am-grade-form-status role="status"></p></form>`;
      return `<li><div><h3>${esc(student.learner_name)}</h3>${student.student_id ? `<p>${esc(student.student_id)}</p>` : ''}</div>${controls}</li>`;
    }).join('');
    return panel(`BOBOT ${money(component.weight)}%`,component.name,rows
      ? `<p class="am-grades-summary">Skor maksimum ${money(component.max_score)}.</p><ul class="am-grades-list am-grades-manual">${rows}</ul>`
      : empty('Belum ada mahasiswa','Peserta muncul setelah KRS untuk kelas ini disetujui.'));
  }

  function renderGradeTransfer(offering, components) {
    if (!components.length) return empty('Tambahkan komponen penilaian','Buat komponen yang akan menerima skor tugas atau kuis.');
    return `<form class="rp-form-grid" data-am-submit="grade-preview" data-offering-id="${esc(offering.id)}" data-term-id="${esc(offering.term_id)}">
      ${select('Tugas atau kuis','gradeSource',option('','Memuat tugas dan kuis…'),'required disabled')}
      ${select('Komponen tujuan','componentId',option('','Pilih komponen')+components.map(component=>option(component.id,`${component.name} · ${money(component.weight)}%`)).join(''),'required')}
      <div class="rp-form-end"><button class="rp-button rp-button-primary" type="submit" disabled>Lihat pratinjau</button></div>
      <p class="rp-span-2 am-grades-message" data-am-grade-mapping role="status"></p>
      <p class="rp-span-2 am-grades-message" data-am-grade-preview-status role="status"></p>
      <div class="rp-span-2" data-am-grade-preview-result></div>
    </form>`;
  }

  function gradeFormMessage(element, message) {
    element.textContent = message;
  }

  async function loadGradeOptions(form) {
    const source = form.elements.gradeSource;
    const result = form.querySelector('[data-am-grade-preview-result]');
    const status = form.querySelector('[data-am-grade-preview-status]');
    const submit = form.querySelector('[type="submit"]');
    source.disabled = true;
    submit.disabled = true;
    result.replaceChildren();
    gradeFormMessage(status,'Memuat tugas dan kuis…');
    try {
      const { sources = [], mappings = [] } = await gradeRequest(`grade-transfer-options/${encodeURIComponent(form.dataset.offeringId)}`);
      if (!form.isConnected) return;
      source.innerHTML = option('','Pilih sumber skor') + ['assignment','quiz'].map(type => {
        const choices = sources.filter(item => item.type === type);
        if (!choices.length) return '';
        const groupName = type === 'assignment' ? 'Tugas' : 'Kuis';
        return `<optgroup label="${groupName}">${choices.map(item=>`<option value="${esc(`${item.type}|${item.id}`)}">${esc(item.title)} · maks. ${money(item.maxScore)}</option>`).join('')}</optgroup>`;
      }).join('');
      source.disabled = !sources.length;
      submit.disabled = !sources.length;
      gradeMappings.set(form,new Map(mappings.map(mapping=>[mapping.component_id,mapping])));
      showGradeMapping(form);
      gradeFormMessage(status,sources.length ? '' : 'Belum ada tugas atau kuis terbit yang dapat dipakai untuk kelas ini.');
    } catch (error) {
      if (!form.isConnected) return;
      gradeFormMessage(status,error.message || 'Daftar tugas dan kuis gagal dimuat.');
      result.innerHTML = gradeAction('Muat ulang daftar','reload-sources');
    }
  }

  function showGradeMapping(form) {
    const current = gradeMappings.get(form)?.get(form.elements.componentId.value);
    const source = form.elements.gradeSource;
    if (current && !source.value) {
      const value = `${current.source_type}|${current.source_id}`;
      if ([...source.options].some(option=>option.value === value)) source.value = value;
    }
    gradeFormMessage(form.querySelector('[data-am-grade-mapping]'),current ? `Sumber terakhir untuk komponen ini · ${current.source_title}` : '');
  }

  function renderTransferPreview(preview) {
    const { counts, rows, component, source } = preview;
    const roster = rows.map(row => {
      const feedback = row.feedback === row.oldFeedback
        ? (row.feedback ? gradeDetail('Umpan balik',row.feedback) : '')
        : gradeDetail('Umpan balik saat ini',row.oldFeedback || 'Belum tersedia') + gradeDetail('Umpan balik usulan',row.feedback || 'Belum tersedia');
      return `<li>
        <div class="am-grades-row-head"><div><h3>${esc(row.learnerName)}</h3>${row.studentId ? `<p>${esc(row.studentId)}</p>` : ''}</div><strong>${esc(gradeLabel(row.status))}</strong></div>
        <dl>${gradeDetail('Skor LMS',gradeFraction(row.sourceScore,row.sourceMax))}
        ${gradeDetail('Nilai saat ini',gradeFraction(row.oldScore,component.maxScore))}
        ${gradeDetail('Nilai usulan',gradeFraction(row.proposedScore,component.maxScore))}
        ${gradeDetail('Kontribusi',row.contribution == null ? 'Belum tersedia' : `${money(row.contribution)} poin`)}</dl>
        ${row.reason ? `<p>${esc(row.reason)}</p>` : ''}
        ${feedback ? `<dl class="am-grades-feedback">${feedback}</dl>` : ''}
      </li>`;
    }).join('');
    return `<section class="am-grades-preview" aria-labelledby="amGradePreviewHeading">
      <h3 id="amGradePreviewHeading" tabindex="-1">Pratinjau transfer nilai</h3>
      <p>${esc(source.title)} · Komponen ${esc(component.name)} · Bobot ${money(component.weight)}%</p>
      <p class="am-grades-summary">${counts.ready} siap disimpan · ${counts.unchanged} sudah sama · ${counts.missing} belum dinilai · ${counts.locked} terkunci</p>
      ${roster ? `<ul class="am-grades-list">${roster}</ul>` : '<p>Belum ada peserta dengan KRS disetujui.</p>'}
      ${counts.ready ? gradeAction(`Simpan ${counts.ready} nilai ke buku nilai`,'apply-transfer') : '<p>Tidak ada perubahan untuk disimpan.</p>'}
    </section>`;
  }

  async function previewGradeTransfer(form) {
    const [sourceType, ...sourceId] = form.elements.gradeSource.value.split('|');
    const payload = {
      termId: form.dataset.termId, offeringId: form.dataset.offeringId, componentId: form.elements.componentId.value,
      sourceType, sourceId: sourceId.join('|')
    };
    const controls = Array.from(form.querySelectorAll('select, [type="submit"]'));
    const result = form.querySelector('[data-am-grade-preview-result]');
    const status = form.querySelector('[data-am-grade-preview-status]');
    gradePreviews.delete(form);
    result.replaceChildren();
    gradeFormMessage(status,'Menghitung pratinjau transfer…');
    controls.forEach(control => { control.disabled = true; });
    try {
      const preview = await gradeRequest('grade-transfer/preview',{method:'POST',body:payload});
      if (!form.isConnected) return;
      gradePreviews.set(form,{...payload,previewToken:preview.previewToken});
      gradeFormMessage(status,'');
      result.innerHTML = renderTransferPreview(preview);
      result.querySelector('h3')?.focus();
    } catch (error) {
      if (form.isConnected) gradeFormMessage(status,error.message || 'Pratinjau transfer gagal dimuat.');
    } finally {
      controls.forEach(control => { control.disabled = false; });
    }
  }

  function confirmGradeChange(offeringId, message) {
    gradeNotice = { offeringId, message };
    navigate('lecturer-gradebook',offeringId);
    document.querySelector('[data-am-grade-notice]')?.focus();
  }

  async function applyGradeTransfer(button) {
    const form = button.closest('form');
    const payload = gradePreviews.get(form);
    if (!payload) return;
    const status = form.querySelector('[data-am-grade-preview-status]');
    const controls = Array.from(form.querySelectorAll('select, button'));
    let previewAgain = false;
    controls.forEach(control => { control.disabled = true; });
    gradeFormMessage(status,'Menyimpan skor ke buku nilai…');
    try {
      const result = await gradeRequest('grade-transfer/apply',{method:'POST',body:payload});
      const count = result.applied;
      const message = result.replayed ? 'Transfer ini sudah diproses.' : `${count} nilai disimpan ke buku nilai.`;
      gradePreviews.delete(form);
      form.querySelector('[data-am-grade-preview-result]').replaceChildren();
      gradeFormMessage(status,message);
      try {
        await refresh();
        if (form.isConnected) confirmGradeChange(payload.offeringId,message);
      } catch {
        if (form.isConnected) gradeFormMessage(status,`${message} Muat ulang kelas untuk melihat nilai terbaru.`);
      }
    } catch (error) {
      if (!form.isConnected) return;
      if (error.status === 409) {
        gradePreviews.delete(form);
        form.querySelector('[data-am-grade-preview-result]').replaceChildren();
        gradeFormMessage(status,'Nilai atau sumber skor berubah. Buat pratinjau baru sebelum menyimpan.');
        previewAgain = true;
      } else {
        gradeFormMessage(status,error.message || 'Transfer gagal. Coba simpan lagi.');
      }
    } finally {
      controls.forEach(control => { control.disabled = false; });
      if (previewAgain && form.isConnected) form.querySelector('[type="submit"]').focus();
      else if (form.isConnected && gradePreviews.has(form)) button.focus();
    }
  }

  function renderGradeReadiness(readiness) {
    const {counts, rows, weightTotal, scaleReady, offeringId} = readiness;
    const reasons = [];
    if (Math.abs(weightTotal - 100) >= 0.00001) reasons.push('Atur bobot komponen hingga berjumlah 100%.');
    if (!scaleReady) reasons.push('Administrator perlu mengatur skala nilai semester.');
    if (!rows.length) reasons.push('Belum ada mahasiswa yang terdaftar di kelas ini.');
    const scaleLabel = scaleReady ? 'Tersedia' : 'Belum tersedia';
    const roster = rows.map(row => {
      const correction = row.reopenedAt ? `<p>Koreksi dibuka ${esc(fmtStamp(row.reopenedAt))}${row.reopenedByName ? ` · ${esc(row.reopenedByName)}` : ''}${row.reopenReason ? ` · ${esc(row.reopenReason)}` : ''}</p>` : '';
      const label = row.status === 'ready' ? 'Siap diterbitkan' : gradeLabel(row.status);
      return `<li><div class="am-grades-row-head"><div><h3>${esc(row.learnerName)}</h3>${row.studentId ? `<p>${esc(row.studentId)}</p>` : ''}</div><strong>${esc(label)}</strong></div>
        <dl>${gradeDetail('Nilai akhir',gradeNumber(row.projectedScore))}</dl>
        ${row.reason ? `<p>${esc(row.reason)}</p>` : ''}
        ${row.missingComponents?.length ? `<p>Belum lengkap · ${esc(row.missingComponents.map(value=>value.name || value).join(', '))}</p>` : ''}
        ${correction}</li>`;
    }).join('');
    return `<dl class="am-grades-facts">${gradeDetail('Total bobot',`${money(weightTotal)}%`)}${gradeDetail('Skala nilai',scaleLabel)}${gradeDetail('Siap diterbitkan',counts.ready)}${gradeDetail('Belum siap',counts.incomplete)}${gradeDetail('Sudah terbit',counts.published)}</dl>
      ${reasons.length ? `<ul class="am-grades-checks">${reasons.map(reason=>`<li>${esc(reason)}</li>`).join('')}</ul>` : ''}
      ${roster ? `<details><summary>Rincian per mahasiswa</summary><ul class="am-grades-list">${roster}</ul></details>` : ''}
      ${counts.ready && !reasons.length ? `<div class="am-grades-publish">${gradeAction(`Publikasikan ${counts.ready} nilai akhir`,'publish-grades',`data-id="${esc(offeringId)}" data-count="${esc(counts.ready)}"`)}</div>` : ''}
      <p role="status" class="am-grades-message"></p>`;
  }

  async function loadGradeReadiness(element) {
    element.setAttribute('aria-busy','true');
    element.innerHTML = '<p role="status">Memeriksa kesiapan nilai…</p>';
    try {
      const result = await gradeRequest(`grade-publication/${encodeURIComponent(element.dataset.amGradeReadiness)}`);
      if (element.isConnected) element.innerHTML = renderGradeReadiness(result);
    } catch (error) {
      if (element.isConnected) element.innerHTML = `<p role="status">${esc(error.message || 'Kesiapan nilai gagal dimuat.')}</p>${gradeAction('Muat ulang kesiapan','reload-readiness')}`;
    } finally {
      element.setAttribute('aria-busy','false');
    }
  }

  async function publishGradebook(button) {
    const { id } = button.dataset;
    if (!confirm('Terbitkan seluruh nilai akhir yang siap di kelas ini? Hasil dapat dilihat mahasiswa di KHS. Administrator dapat membuka koreksi jika diperlukan.')) return;
    const section = button.closest('[data-am-grade-readiness]');
    const status = section.querySelector('[role="status"]');
    button.disabled = true;
    gradeFormMessage(status,'Menerbitkan nilai…');
    try {
      const result = await gradeRequest('finalize-grades',{method:'POST',body:{offeringId:id}});
      const message = `${result.published} nilai diterbitkan. ${result.incomplete.length} mahasiswa masih perlu ditinjau.`;
      try {
        await refresh();
        if (section.isConnected) confirmGradeChange(id,message);
      } catch {
        if (section.isConnected) gradeFormMessage(status,`${message} Muat ulang kelas untuk melihat status terbaru.`);
      }
    } catch (error) {
      if (section.isConnected) gradeFormMessage(status,error.message || 'Nilai gagal diterbitkan.');
    } finally {
      button.disabled = false;
    }
  }

  function renderLearnerGradeDetails(offerings, finalGradeId) {
    if (!offerings.length) return empty('Belum ada rincian nilai','Rincian muncul untuk kelas dengan KRS yang telah disetujui.');
    return offerings.map(offer => {
      const final = offer.finalGrade;
      const targeted = finalGradeId && finalGradeId === (offer.finalGradeId || final?.id);
      const expanded = targeted || offerings.length === 1;
      const status = final ? `${gradeLabel(offer.status)} · ${money(final.numericScore)} · ${final.letterGrade}` : gradeLabel(offer.status);
      const components = offer.components.map(component => `<li>
        <div class="am-grades-row-head"><h3>${esc(component.name)}</h3><strong>${esc(gradeLabel(component.status))}</strong></div>
        <dl>${gradeDetail('Bobot',`${money(component.weight)}%`)}
        ${gradeDetail('Skor maksimum',money(component.maxScore))}
        ${gradeDetail('Skor',component.status === 'pending' ? 'Menunggu publikasi' : gradeFraction(component.score,component.maxScore))}
        ${gradeDetail('Kontribusi',component.contribution == null ? 'Belum tersedia' : `${money(component.contribution)} poin`)}</dl>
        ${component.rubric ? `<p class="am-grades-feedback"><strong>Rubrik</strong><br>${esc(component.rubric)}</p>` : ''}
        ${component.sourceTitle ? `<p>Sumber · ${esc(component.sourceTitle)}</p>` : ''}
        ${component.feedback ? `<p class="am-grades-feedback"><strong>Umpan balik</strong><br>${esc(component.feedback)}</p>` : ''}
      </li>`).join('');
      return `<details class="am-grades-learner-class" ${expanded ? 'open' : ''} ${targeted ? 'data-am-grade-target' : ''}><summary><b>${esc(offer.courseName)} · Kelas ${esc(offer.section)}</b><span>${esc(offer.termName)} · ${esc(status)}</span></summary>
        ${final?.publishedAt ? `<p>Terbit ${esc(fmtStamp(final.publishedAt))}</p>` : ''}
        ${components ? `<ul class="am-grades-list">${components}</ul>` : '<p>Dosen belum menetapkan komponen penilaian.</p>'}</details>`;
    }).join('');
  }

  async function loadLearnerGradeDetails(element) {
    element.setAttribute('aria-busy','true');
    element.innerHTML = '<p role="status">Memuat rincian nilai…</p>';
    try {
      const {offerings = []} = await gradeRequest('my-grade-details');
      if (element.isConnected) {
        element.innerHTML = renderLearnerGradeDetails(offerings,element.dataset.finalGradeId);
        element.querySelector('[data-am-grade-target] summary')?.focus();
      }
    } catch (error) {
      if (element.isConnected) element.innerHTML = `<p role="status">${esc(error.message || 'Rincian nilai gagal dimuat.')}</p>${gradeAction('Muat ulang rincian','reload-learner-grades')}`;
    } finally {
      element.setAttribute('aria-busy','false');
    }
  }

  async function reopenGrade(form) {
    const {finalGradeId,reason} = Object.fromEntries(new FormData(form).entries());
    const submit = form.querySelector('[type="submit"]');
    const status = form.querySelector('[role="status"]');
    if (!reason.trim()) {
      gradeFormMessage(status,'Isi alasan koreksi.');
      form.elements.reason.focus();
      return;
    }
    submit.disabled = true;
    gradeFormMessage(status,'Membuka koreksi nilai…');
    try {
      await gradeRequest(`final-grades/${encodeURIComponent(finalGradeId)}/reopen`,{method:'POST',body:{reason}});
      gradeCorrectionNotice = 'Koreksi dibuka. Dosen dapat memperbarui nilai dan menerbitkannya kembali.';
      try {
        await refresh();
        if (form.isConnected) {
          navigate('admin-grade-scales');
          document.querySelector('[data-am-grade-correction-status]')?.focus();
        }
      } catch {
        if (form.isConnected) gradeFormMessage(status,`${gradeCorrectionNotice} Muat ulang halaman untuk melihat status terbaru.`);
      }
    } catch (error) {
      if (form.isConnected) gradeFormMessage(status,error.message || 'Koreksi nilai belum dapat dibuka.');
    } finally {
      submit.disabled = false;
    }
  }

  async function saveGradeForm(form, path, method, body, message) {
    const offeringId = form.closest('[data-am-gradebook]').dataset.amGradebook;
    const submit = form.querySelector('[type="submit"]');
    const status = form.querySelector('[data-am-grade-form-status]');
    submit.disabled = true;
    gradeFormMessage(status,'Menyimpan…');
    try {
      await window.AH_API.request(path,{method,body});
      try {
        await refresh();
        if (form.isConnected) confirmGradeChange(offeringId,message);
      } catch {
        if (form.isConnected) gradeFormMessage(status,`${message} Muat ulang kelas untuk melihat nilai terbaru.`);
      }
    } catch (error) {
      if (form.isConnected) gradeFormMessage(status,error.message || 'Penyimpanan gagal. Coba lagi.');
    } finally {
      submit.disabled = false;
    }
  }

  function renderLecturerAdvising() {
    const rows=data.advisors.map(a=>{
      const enrols=data.adviseeAcademicEnrollments?.filter(e=>e.learner_id===a.learner_id&&e.term_id===a.term_id)||[];
      const finals=data.adviseeFinalGrades?.filter(f=>f.learner_id===a.learner_id&&f.term_id===a.term_id)||[];
      return `<tr><td><b>${esc(a.learner_name)}</b><small>${esc(a.student_id||'')}</small></td><td>${esc(a.term_name)}</td><td>${enrols.length} mata kuliah</td><td>${finals.length} nilai final</td></tr>`;
    }).join('');
    return pageHead('ACADEMIC ADVISING','Dosen wali & advisee.','Pantau mahasiswa bimbingan akademik yang ditetapkan Administrator. Akses terbatas pada mahasiswa yang secara eksplisit ditugaskan kepada Anda.')+
      panel('ADVISEE MONITORING','Daftar mahasiswa bimbingan',rows?table(['Mahasiswa','Periode','KRS disetujui','Nilai final'],rows):empty('Belum ada mahasiswa bimbingan','Administrator belum menetapkan mahasiswa bimbingan akademik untuk akun Anda.'));
  }

  function render(route) {
    const who=user();
    const baseHtml=base.render(route); // keeps the original shell, role header and navigation lifecycle intact
    syncNav(route);
    if(!who || !routes[who.role]?.includes(route.page)) return baseHtml;
    if(loadError) return pageHead('AKADEMIK','Data akademik belum tersedia',loadError)+
      feedbackContent(route.page)+btn('Coba lagi','data-am-action="refresh-academic"','primary');
    switch(route.page) {
      case 'admin-academic-terms': return renderAdminTerms();
      case 'admin-offerings': return renderAdminOfferings();
      case 'admin-scheduling': return renderAdminScheduling();
      case 'admin-registrations': return renderAdminRegistrations();
      case 'admin-advisors': return renderAdminAdvisors();
      case 'admin-grade-scales': return renderAdminGradeScales();
      case 'learner-krs': return renderLearnerKrs();
      case 'learner-schedule': return renderLearnerSchedule();
      case 'learner-transcript': return renderLearnerTranscript(route);
      case 'lecturer-gradebook': return renderLecturerGradebook(route);
      case 'lecturer-advising': return renderLecturerAdvising();
      default: return baseHtml;
    }
  }

  function pageAllowed(roleName,page) { return routes[roleName]?.includes(page) || base.isRouteValid({type:'academic',page}) && base.isRouteValid({type:'academic',page}); }
  function contextLabel(route) { return labels[route.page] || base.contextLabel(route); }
  function isRouteValid(route) { return Boolean(routes[user()?.role]?.includes(route.page) || base.isRouteValid(route)); }

  async function submitForm(form, submitter) {
    if (form.dataset.amSubmit === 'grade-preview') return previewGradeTransfer(form);
    if (form.dataset.amSubmit === 'grade-reopen') return reopenGrade(form);
    const values=Object.fromEntries(new FormData(form).entries());
    const type=form.dataset.amSubmit;
    let path='',method='POST',body=values,message='Data berhasil disimpan.';
    if(type==='term-create'){path='/api/academic/terms';body={...values,maxSks:values.maxSks||null};message='Periode akademik berhasil dibuat.';}
    else if(type==='term-update'){path=`/api/academic/terms/${encodeURIComponent(values.termId)}`;method='PUT';body={status:values.status,maxSks:values.maxSks||null,startDate:values.startDate,endDate:values.endDate};message='Pengaturan semester disimpan.';}
    else if(type==='registration-decision'){
      const decision=submitter?.value || '';
      if(!['approved','rejected'].includes(decision)) return;
      if(decision==='rejected' && !values.note?.trim()){
        showKrsFeedback(currentPage(),'Isi alasan penolakan untuk mahasiswa.');
        form.elements.namedItem('note')?.focus();
        return;
      }
      path=`/api/academic/registrations/${encodeURIComponent(values.requestId)}/decision`;
      body={decision,note:values.note};
      message=decision==='approved'?'KRS disetujui. Mahasiswa dapat memeriksa status kelas di Jadwal Perkuliahan.':'KRS ditolak. Alasan tersedia untuk mahasiswa.';
    }
    else if(type==='offering-create'){path='/api/academic/offerings';body={...values,capacity:values.capacity||null};message='Penawaran kelas berhasil dibuat.';}
    else if(type==='offering-update'){path=`/api/academic/offerings/${encodeURIComponent(values.offeringId)}`;method='PUT';body={lecturerId:values.lecturerId,capacity:values.capacity||null};message='Penawaran kelas berhasil diperbarui.';}
    else if(type==='room-create'){path='/api/academic/rooms';body={...values,capacity:values.capacity||null};message='Ruang berhasil ditambahkan.';}
    else if(type==='schedule-create'){path='/api/academic/schedules';body={...values,dayOfWeek:Number(values.dayOfWeek)};message='Jadwal berhasil disimpan.';}
    else if(type==='advisor-create'){path='/api/academic/advisors';message='Dosen wali berhasil ditetapkan.';}
    else if(type==='scale-create'){path='/api/academic/grade-scales';body={...values,minScore:Number(values.minScore),maxScore:Number(values.maxScore),gradePoint:Number(values.gradePoint),sortOrder:Number(values.sortOrder||0),isPassing:values.isPassing==='1'};message='Skala nilai berhasil ditambahkan.';}
    else if(type==='component-create'){path='/api/academic/grade-components';body={...values,weight:Number(values.weight),maxScore:Number(values.maxScore)};message='Komponen penilaian berhasil dibuat.';}
    else if(type==='grade-entry'){path='/api/academic/grade-entries';body={...values,score:Number(values.score)};message='Nilai mahasiswa berhasil disimpan.';}
    else return;
    if (type === 'component-create' || type === 'grade-entry') return saveGradeForm(form,path,method,body,message);
    const page=currentPage();
    const inline=Boolean(document.querySelector('[data-am-feedback]'));
    const submits=[...form.querySelectorAll('[type="submit"]:not(:disabled)')];
    submits.forEach(button=>{button.disabled=true;});
    try {
      await window.AH_API.request(path,{method,body});
      await refresh();
      const route=currentRoute();
      if(route.page !== page) return;
      if(!inline) alert(message);
      navigate(page,route.courseId);
      if(inline) showKrsFeedback(page,message);
    } catch(error) {
      if(inline&&currentPage()===page) showKrsFeedback(page,error.message||'Operasi gagal. Coba lagi.');
      else if(currentPage()===page) alert(error.message||'Operasi gagal.');
    } finally { submits.forEach(button=>{button.disabled=false;}); }
  }

  async function action(button) {
    const actionName=button.dataset.amAction, id=button.dataset.id;
    if(actionName==='krs-open-page'){
      if(button.dataset.page==='learner-schedule') selectedScheduleTerm=button.dataset.term||'';
      window.JWL_APP_API?.navigateAcademic(button.dataset.page,{push:true});
      return;
    }
    const page=currentPage();
    const inline=Boolean(document.querySelector('[data-am-feedback]'));
    let message='';
    button.disabled=true;
    try {
      if(actionName==='refresh-academic') message='Data akademik berhasil dimuat.';
      else if(actionName==='toggle-registration'){
        const opening=button.dataset.open==='1';
        const missing=data.termReadiness?.find(item=>item.termId===id)?.checks.filter(check=>check.status==='missing') || [];
        if(opening&&missing.length&&!confirm(`Masih perlu diperiksa: ${missing.map(check=>readinessLabels[check.key]).join(', ')}. Buka KRS sekarang?`)) return;
        await window.AH_API.request(`/api/academic/terms/${encodeURIComponent(id)}`,{method:'PUT',body:{registrationOpen:opening}});
        message=opening?'KRS dibuka untuk kelas yang tersedia.':'KRS ditutup. Pengajuan yang menunggu tetap dapat ditinjau.';
      }
      else if(actionName==='cancel-krs'){
        if(!confirm('Batalkan pengajuan KRS ini?')) return;
        await window.AH_API.request(`/api/academic/registrations/${encodeURIComponent(id)}/cancel`,{method:'POST',body:{}});
        message='Pengajuan KRS dibatalkan.';
      }
      else if(actionName==='krs-request'){
        await window.AH_API.request('/api/academic/registrations',{method:'POST',body:{offeringId:id}});
        message='Pengajuan diterima. Statusnya menunggu persetujuan.';
      }
      else if(actionName==='delete-schedule') { if(!confirm('Hapus jadwal ini?')) return; await window.AH_API.request(`/api/academic/schedules/${encodeURIComponent(id)}`,{method:'DELETE'}); }
      else if(actionName==='delete-advisor') { if(!confirm('Hapus penugasan dosen wali ini?')) return; await window.AH_API.request(`/api/academic/advisors/${encodeURIComponent(id)}`,{method:'DELETE'}); }
      else if(actionName==='delete-scale') { if(!confirm('Hapus skala nilai ini?')) return; await window.AH_API.request(`/api/academic/grade-scales/${encodeURIComponent(id)}`,{method:'DELETE'}); }
      else return;
      await refresh();
      const route=currentRoute();
      if(route.page !== page) return;
      navigate(route.page||'dashboard',route.courseId);
      if(inline&&message) showKrsFeedback(page,message);
    } catch(error) {
      if(inline&&currentPage()===page) showKrsFeedback(page,error.message||'Operasi gagal. Coba lagi.');
      else if(currentPage()===page) alert(error.message||'Operasi gagal.');
    } finally { button.disabled=false; }
  }

  function bind(container,api) {
    base.bind(container,api);
    const transfer = container.querySelector('form[data-am-submit="grade-preview"]');
    const readiness = container.querySelector('[data-am-grade-readiness]');
    const learnerGrades = container.querySelector('[data-am-learner-grades]');
    if (transfer) void loadGradeOptions(transfer);
    if (readiness) void loadGradeReadiness(readiness);
    if (learnerGrades) void loadLearnerGradeDetails(learnerGrades);
    if(container.dataset.amBound==='1') return;
    container.dataset.amBound='1';
    container.addEventListener('submit',event=>{
      const form=event.target.closest('form[data-am-submit]'); if(!form) return;
      event.preventDefault(); submitForm(form,event.submitter);
    });
    container.addEventListener('click',event=>{
      const gradeTask = event.target.closest('[data-am-grade-task]');
      if (gradeTask) {
        switch (gradeTask.dataset.amGradeTask) {
          case 'reload-sources': return void loadGradeOptions(gradeTask.closest('form'));
          case 'apply-transfer': return void applyGradeTransfer(gradeTask);
          case 'reload-readiness': return void loadGradeReadiness(gradeTask.closest('[data-am-grade-readiness]'));
          case 'publish-grades': return void publishGradebook(gradeTask);
          case 'reload-learner-grades': return void loadLearnerGradeDetails(gradeTask.closest('[data-am-learner-grades]'));
        }
      }
      const button=event.target.closest('[data-am-action]'); if(button) action(button);
    });
    container.addEventListener('change',event=>{
      const filter=event.target.closest('[data-am-krs-filter]');
      if(filter) {
        if(filter.id==='amKrsTermFilter') selectedKrsTerm=filter.value;
        else selectedScheduleTerm=filter.value;
        navigate(currentPage());
        document.getElementById(filter.id)?.focus();
        return;
      }
      const status=event.target.closest('[data-am-offering-status]');
      if(status) window.AH_API.request(`/api/academic/offerings/${encodeURIComponent(status.dataset.amOfferingStatus)}`,{method:'PUT',body:{status:status.value}}).then(async()=>{await refresh();navigate('admin-offerings');}).catch(err=>{alert(err.message);refresh().then(()=>navigate('admin-offerings'));});
      const roomStatus=event.target.closest('[data-am-room-status]');
      if(roomStatus) window.AH_API.request(`/api/academic/rooms/${encodeURIComponent(roomStatus.dataset.amRoomStatus)}`,{method:'PUT',body:{status:roomStatus.value}}).then(async()=>{await refresh();navigate('admin-scheduling');}).catch(err=>{alert(err.message);refresh().then(()=>navigate('admin-scheduling'));});
      const form = event.target.closest('form[data-am-submit="grade-preview"]');
      if (form && event.target.name === 'componentId') showGradeMapping(form);
      if (form && gradePreviews.delete(form)) {
        form.querySelector('[data-am-grade-preview-result]').replaceChildren();
        gradeFormMessage(form.querySelector('[data-am-grade-preview-status]'),'Pilihan berubah. Buat pratinjau baru.');
      }
      if (event.target.id === 'amGradeTermSelect') {
        gradebookTermId = event.target.value;
        const first = data.offerings.find(offer => offer.term_id === gradebookTermId);
        navigate('lecturer-gradebook',first?.id);
        document.querySelector('#amOfferingSelect')?.focus();
      }
      if (event.target.id === 'amOfferingSelect') {
        navigate('lecturer-gradebook',event.target.value);
        document.querySelector('#amOfferingSelect')?.focus();
      }
    });
  }

  window.AH_ACADEMIC_READY = (async () => {
    try {
      const boot=await window.AH_BACKEND_READY;
      if(boot?.authenticated) await refresh();
      return true;
    } catch(error) { loadError=error.message; return false; }
  })();

  HUB.render=render;
  HUB.bind=bind;
  HUB.contextLabel=contextLabel;
  HUB.isRouteValid=isRouteValid;
  window.JWL_ACADEMIC_MANAGEMENT={version:'0.4.0',refresh,getData:()=>JSON.parse(JSON.stringify(data)),getError:()=>loadError,getRoutes:()=>routes};
})();

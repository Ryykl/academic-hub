window.AH_LMS_READY = (async () => {
  'use strict';
  const boot = await window.AH_BACKEND_READY;
  if (window.AH_ACADEMIC_READY) await window.AH_ACADEMIC_READY;
  const HUB = window.JWL_ACADEMIC_HUB;
  const PORTAL = window.JWL_ROLE_PORTAL;
  if (!HUB || !PORTAL || !window.AH_API) return;
  const base = { render: HUB.render, bind: HUB.bind, contextLabel: HUB.contextLabel, isRouteValid: HUB.isRouteValid };
  const esc = window.AH_ESCAPE_HTML;
  const dateTime = new Intl.DateTimeFormat('id-ID', {dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Jakarta'});
  function fmt(value, missing='Belum ditentukan') {
    if (!value) return missing;
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? 'Waktu tidak valid' : `${dateTime.format(parsed)} WIB`;
  }
  const toWib = value => value ? new Date(`${value}+07:00`).toISOString() : '';
  const bytes = n => n < 1024 ? `${n} B` : n < 1048576 ? `${(n/1024).toFixed(1)} KB` : `${(n/1048576).toFixed(2)} MB`;
  const user = () => PORTAL.getUser();
  const route = () => window.JWL_APP_API?.getRoute?.() || {page:'dashboard'};
  const go = (page, options={}) => window.JWL_APP_API?.navigateAcademic(page,options);
  const blank = () => ({courses:[],offerings:[],materials:[],assignments:[],submissions:[],questions:[],quizzes:[],discussions:[],notifications:[],files:[],attempts:[],bookmarks:[]});
  let data = blank();
  let loadError = '';
  let activeAttempt = null;
  let quizTimer = null;
  let queueFilter = {offeringId:'',assignmentId:'',status:'ready'};
  let pendingMessage = null;
  const pageMap = {
    learner:['lms-classroom','lms-assignments','lms-quizzes','lms-discussions','lms-library','lms-notifications'],
    lecturer:['lms-teaching','lms-materials','lms-assignments','lms-question-bank','lms-quizzes','lms-discussions','lms-notifications'],
    admin:['lms-overview','lms-files','lms-notifications']
  };
  const navLabels = {
    'lms-classroom':'Virtual Classroom','lms-teaching':'Teaching Workspace','lms-materials':'File Repository',
    'lms-assignments':'Assignment & Review','lms-question-bank':'Question Bank','lms-quizzes':'Online Quiz',
    'lms-discussions':'Discussion Forum','lms-library':'Resource Library','lms-notifications':'Notifications',
    'lms-overview':'LMS Overview','lms-files':'LMS File Repository'
  };
  // Navigation is rendered once by the role portal accordion. This cleanup only removes
  // stale injected sections left by an already-open v0.8.9 page during hot reload.
  const navGroups = () => document.querySelectorAll('.academic-nav [data-lms-nav-section]').forEach(node => node.remove());
  async function refresh(){
    const u=user(); if(!u){data=blank();return data;}
    try{data={...blank(),...await window.AH_API.request('/api/lms/overview')};loadError='';return data;}
    catch(error){loadError=error.message;throw error;}
  }
  const courseName = id => data.courses.find(c=>c.id===id)?.name || id || 'Mata kuliah';
  const courseSelect = (name='courseId', selected='') => { selected=selected||route().courseId||''; return `<label>Mata kuliah<select class="academic-select" name="${name}" required>${data.courses.map(c=>`<option value="${esc(c.id)}" ${selected===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>`; };
  const option = (value,label,selected) => `<option value="${esc(value)}"${value===selected?' selected':''}>${esc(label)}</option>`;
  const offeringName = offering => [offering.termName, `Kelas ${offering.section}`].filter(Boolean).join(' · ');
  function contextName(record) {
    const offering = data.offerings.find(entry=>entry.id===record.offeringId);
    return `${courseName(record.courseId)} · ${offering ? offeringName(offering) : record.offeringId ? 'Kelas terjadwal' : 'Seluruh peserta mata kuliah'}`;
  }
  function offeringOptions(courseId, selected='') {
    return option('','Seluruh peserta mata kuliah',selected) +
      data.offerings.filter(entry=>entry.courseId===courseId)
        .map(entry=>option(entry.id,offeringName(entry),selected)).join('');
  }
  const offeringSelect = (courseId,selected='') => `<label>Kelas<select class="academic-select" name="offeringId">${offeringOptions(courseId,selected)}</select></label>`;
  const head = (eyebrow,title,desc,actions='') => `<header class="rp-page-head"><div>${eyebrow ? `<p class="academic-kicker">${esc(eyebrow)}</p>` : ''}<h1>${esc(title)}</h1><p class="academic-lead">${esc(desc)}</p></div>${actions?`<div class="rp-page-actions">${actions}</div>`:''}</header>`;
  const panel = (kicker,title,body) => `<section class="academic-panel lms-panel">${kicker ? `<p class="academic-kicker">${esc(kicker)}</p>` : ''}<h2>${esc(title)}</h2>${body}</section>`;
  const empty = (title,desc) => `<div class="rp-empty"><strong>${esc(title)}</strong><p>${esc(desc)}</p></div>`;
  const pill = (text,kind='neutral') => `<span class="rp-pill rp-pill-${kind}">${esc(text)}</span>`;
  const btn = (text,action,id,kind='secondary') => `<button class="rp-button rp-button-${kind}" type="button" data-lms-action="${action}" data-id="${esc(id)}">${esc(text)}</button>`;
  const fileLink = id => id ? `<a class="lms-file-link" href="/api/lms/files/${encodeURIComponent(id)}" target="_blank" rel="noopener">Unduh lampiran</a>` : '';
  const fileInput = (name='file') => `<label class="lms-file-input">Lampiran (opsional, maks. 4 MB)<input class="academic-input" type="file" name="${name}" accept=".pdf,.docx,.pptx,.xlsx,.txt,.csv,.png,.jpg,.jpeg,.webp"></label>`;
  const formMessage = '<p class="lms-span-2 lms-form-message" role="status" aria-live="polite"></p>';
  const submissionForm = (assignment,label) => `<form class="lms-form lms-submit-form" data-lms-form="submission">
    <input type="hidden" name="assignmentId" value="${esc(assignment.id)}">
    <label class="lms-span-2">Jawaban atau catatan<textarea class="academic-textarea" name="textContent" rows="3" maxlength="10000"></textarea></label>
    ${fileInput()}${formMessage}
    <div class="lms-span-2"><button class="rp-button rp-button-primary" type="submit">${esc(label)}</button></div>
  </form>`;
  const unread = () => data.notifications.filter(n=>!n.readAt).length;
  const refreshThenGo = async (page,message='',options={},origin=route()) => {
    try { await refresh(); }
    catch (error) { if (!message) throw error; }
    if (JSON.stringify(origin) !== JSON.stringify(route())) return;
    if (message) pendingMessage={page,message};
    go(page,{...origin,push:false,announceText:message,...options});
  };
  async function uploadFile(file,courseId,visibility='course',offeringId=null){
    if(!file)return null;
    if(file.size>4*1024*1024)throw new Error('Ukuran file maksimal 4 MB.');
    const base64=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]||'');reader.onerror=()=>reject(new Error('File tidak dapat dibaca.'));reader.readAsDataURL(file);});
    const result=await window.AH_API.request('/api/lms/files',{method:'POST',body:{courseId,offeringId,filename:file.name,mimeType:file.type||'application/octet-stream',dataBase64:base64,visibility}});
    return result.file;
  }
  function renderClassroom(role){
    const courses=data.courses;
    if(role==='learner'){
      const materialCount=data.materials.length, assignmentCount=data.assignments.length, quizCount=data.quizzes.length;
      return head('LEARNER WORKSPACE','Virtual classroom.','Semua materi, tugas, kuis, dan diskusi dari mata kuliah yang Anda ikuti.')+
        `<div class="academic-stat-grid"><section class="academic-stat"><span>MATERI TERSEDIA</span><strong>${materialCount}</strong><small>Materi yang dipublikasikan</small></section><section class="academic-stat"><span>TUGAS AKTIF</span><strong>${assignmentCount}</strong><small>Pengumpulan dibuka</small></section><section class="academic-stat"><span>ONLINE QUIZ</span><strong>${quizCount}</strong><small>Kuis yang tersedia</small></section><section class="academic-stat"><span>NOTIFIKASI</span><strong>${unread()}</strong><small>Belum dibaca</small></section></div>`+
        `<div class="lms-course-grid">${courses.map(c=>{const mats=data.materials.filter(x=>x.courseId===c.id).length,as=data.assignments.filter(x=>x.courseId===c.id).length,qs=data.quizzes.filter(x=>x.courseId===c.id).length,ds=data.discussions.filter(x=>x.courseId===c.id).length;return `<article class="academic-panel lms-course-card"><p class="academic-kicker">${esc(c.code||'MATA KULIAH')} · ${c.sks} SKS</p><h2>${esc(c.name)}</h2><div class="lms-metric-row"><span>${mats} materi</span><span>${as} tugas</span><span>${qs} kuis</span><span>${ds} diskusi</span></div><div class="lms-actions">${btn('Lihat materi','course-materials',c.id)}${btn('Lihat tugas','select-course-assignments',c.id)}${btn('Lihat kuis','course-quizzes',c.id)}${btn('Buka diskusi','course-discussions',c.id)}</div></article>`}).join('')||empty('Belum ada kelas aktif','Mata kuliah akan muncul setelah KRS disetujui.')}</div>`;
    }
    const recent = data.materials.slice(0,5);
    return head('LECTURER WORKSPACE','Teaching workspace.','Kelola kelas digital, materi, tugas, kuis, dan interaksi mahasiswa.')+
      `<div class="academic-stat-grid"><section class="academic-stat"><span>MATA KULIAH</span><strong>${courses.length}</strong><small>Penugasan yang dapat diakses</small></section><section class="academic-stat"><span>MATERI</span><strong>${data.materials.length}</strong><small>Draft dan publikasi</small></section><section class="academic-stat"><span>SUBMISSION</span><strong>${data.submissions.length}</strong><small>Pengumpulan mahasiswa</small></section><section class="academic-stat"><span>PERLU REVIEW</span><strong>${data.attempts.filter(a=>a.status==='needs_review').length}</strong><small>Jawaban uraian kuis</small></section></div>`+
      panel('MY TEACHING COURSES','Kelas yang dikelola',courses.map(c=>`<div class="lms-row"><div><b>${esc(c.name)}</b><small>${c.sks} SKS · ${esc(c.code||'Kode belum tersedia')}</small></div><div class="lms-actions">${btn('Kelola materi','select-course-materials',c.id)}${btn('Kelola tugas','select-course-assignments',c.id)}</div></div>`).join('')||empty('Belum ada mata kuliah','Administrator perlu menetapkan penugasan mata kuliah.'))+
      panel('RECENT MATERIALS','Materi terbaru',recent.map(m=>`<div class="lms-row"><div><b>${esc(m.title)}</b><small>${esc(courseName(m.courseId))} · ${m.status==='published'?'Published':'Draft'}</small></div>${pill(m.status==='published'?'Terbit':'Draft',m.status==='published'?'success':'warning')}</div>`).join('')||empty('Belum ada materi','Buat materi pertama melalui File Repository.'));
  }
  function renderMaterials(){
    const {courseId,itemId}=route(); const materials=data.materials.filter(item=>(!courseId||item.courseId===courseId) && (!itemId||item.id===itemId));
    const rows=materials.map(m=>`<article class="lms-content-card"><div class="lms-card-heading"><div><p class="academic-kicker">${esc(courseName(m.courseId))} · ${esc(m.weekLabel||'Materi')}</p><h3>${esc(m.title)}</h3></div>${pill(m.status==='published'?'Published':'Draft',m.status==='published'?'success':'warning')}</div><p>${esc(m.description)}</p><div class="lms-actions">${fileLink(m.fileId)}${m.externalUrl?`<a class="lms-file-link" href="${esc(m.externalUrl)}" target="_blank" rel="noopener">Buka tautan ↗</a>`:''}${btn(m.status==='published'?'Tarik publikasi':'Publikasikan','toggle-material',m.id)}${btn('Hapus','delete-material',m.id)}</div></article>`).join('');
    if (itemId) return head('',materials[0]?.title || 'Materi tidak tersedia','Materi pembelajaran',btn('Semua materi','select-course-materials',courseId))+rows;
    return head('CONTENT DELIVERY','File repository & learning materials.','Unggah materi dan publikasikan ke mahasiswa pada mata kuliah yang Anda ampu.')+
      panel('UPLOAD MATERIAL','Tambah materi pembelajaran',`<form class="lms-form" data-lms-form="material">${courseSelect()}<label>Pertemuan / minggu<input class="academic-input" name="weekLabel" maxlength="80" placeholder="Contoh: Pertemuan 03"></label><label class="lms-span-2">Judul materi<input class="academic-input" name="title" required maxlength="180"></label><label class="lms-span-2">Deskripsi<textarea class="academic-textarea" name="description" rows="3" maxlength="5000"></textarea></label><label class="lms-span-2">URL eksternal (opsional, HTTPS)<input class="academic-input" name="externalUrl" type="url" placeholder="https://..."></label>${fileInput()}<label>Status<select class="academic-select" name="status"><option value="draft">Simpan sebagai draft</option><option value="published">Publikasikan sekarang</option></select></label><div class="lms-span-2"><button class="rp-button rp-button-primary" type="submit">Simpan materi</button></div></form>`)+
      panel('MATERIAL LIBRARY',`Materi terkelola (${materials.length})`,rows||empty('Belum ada materi','Unggah file atau tautan materi pertama.'));
  }
  const assignmentStatus = {draft:'Draf',published:'Terbit',closed:'Ditutup'};
  const submissionLabels = {
    not_submitted:'Belum dikumpulkan', submitted:'Terkumpul', resubmitted:'Terkumpul',
    revision_requested:'Revisi diminta', graded:'Sudah dinilai'
  };
  const submissionStatus = submission => submission?.revisionRequested
    ? 'revision_requested' : submission?.status || 'not_submitted';
  const statusPill = status => pill(submissionLabels[status] || 'Belum dikumpulkan',
    status==='graded' ? 'success' : status==='revision_requested' ? 'warning' : 'neutral');
  const dueText = assignment => assignment.dueAt ? `Tenggat ${fmt(assignment.dueAt)}` : 'Tanpa tenggat';

  function submissionDetails(submission,assignment) {
    const revision = submission.revisionRequested ? `<div class="lms-submission-state">
      <strong>Revisi diminta</strong>
      <p class="lms-user-text">${esc(submission.revisionReason)}</p>
      <p>Tenggat revisi ${fmt(submission.revisionDueAt)}</p>
    </div>` : '';
    const history = (submission.history||[]).slice().sort((a,b)=>b.version-a.version);
    const revisions = (submission.revisionHistory||[]).filter(entry=>entry.resolvedAt);
    return `<div class="lms-submission">
      <div>
        <p>Dikirim ${fmt(submission.submittedAt)} · ${statusPill(submissionStatus(submission))}</p>
        ${submission.textContent ? `<p class="lms-user-text">${esc(submission.textContent)}</p>` : ''}
        ${fileLink(submission.fileId)}
        ${submissionStatus(submission)==='graded' && submission.score!=null
          ? `<p>Nilai <strong>${esc(submission.score)}/${esc(assignment.maxScore)}</strong></p>
             ${submission.feedback ? `<p class="lms-user-text">${esc(submission.feedback)}</p>` : ''}`
          : '<p>Belum dinilai</p>'}
        ${revision}
      </div>
      ${history.length ? `<details class="lms-disclosure">
        <summary>Riwayat pengumpulan (${history.length})</summary>
        <ol class="lms-submission-history">${history.map(entry=>`<li>
          <strong>Versi ${esc(entry.version)}</strong> · ${fmt(entry.submittedAt)}
          ${entry.textContent ? `<p class="lms-user-text">${esc(entry.textContent)}</p>` : ''}
          ${fileLink(entry.fileId)}
          ${entry.score!=null ? `<p>Nilai ${esc(entry.score)}/${esc(assignment.maxScore)}</p>` : ''}
          ${entry.feedback ? `<p class="lms-user-text">${esc(entry.feedback)}</p>` : ''}
        </li>`).join('')}</ol>
      </details>` : ''}
      ${revisions.length ? `<details class="lms-disclosure">
        <summary>Riwayat permintaan revisi (${revisions.length})</summary>
        <ol class="lms-submission-history">${revisions.map(entry=>`<li>
          <strong>Diminta ${fmt(entry.requestedAt)}</strong><p class="lms-user-text">${esc(entry.reason)}</p>
          <p>Tenggat ${fmt(entry.dueAt)} · Ditanggapi ${fmt(entry.resolvedAt)}</p>
        </li>`).join('')}</ol>
      </details>` : ''}
    </div>`;
  }

  function projectWorkspace(assignment) {
    const sqlTask = /sql|database|basis data/i.test(`${assignment.title} ${assignment.instructions||''}`);
    const files = sqlTask
      ? {'sik.sql':'-- Tempel atau tulis isi sik.sql di sini, atau pakai tombol Impor file.\n-- Ctrl+Enter menjalankan file SQL yang sedang dibuka.\ncreate database if not exists sik;\nuse sik;\n','index.html':'<!doctype html>\n<html lang="id">\n<head>\n  <meta charset="utf-8">\n  <title>Rekam Medis</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Rekam Medis</h1>\n</body>\n</html>\n','style.css':'body { font-family: system-ui, sans-serif; margin: 2rem; }\n'}
      : {'index.html':'<!doctype html>\n<html lang="id">\n<head>\n  <meta charset="utf-8">\n  <title>Proyek</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Proyek</h1>\n  <script src="script.js"></script>\n</body>\n</html>\n','style.css':'body { font-family: system-ui, sans-serif; margin: 2rem; }\n','script.js':'// Tulis kode JavaScript di sini.\n'};
    const starter = /rekam medis/i.test(assignment.title) ? window.AH_STARTERS?.rekamMedis : null;
    const markup = window.JWL_MULTI_FILE_PLAYGROUND?.render({files: starter || files, entry:'index.html', sql:true,
      task:'Kerjakan proyek langsung di sini. Draf tersimpan otomatis di perangkat ini dan belum dikirim ke dosen.',
      note:'File .jsp dan .java bisa diedit dan disalin, tetapi tidak dijalankan di browser. SQL dan HTML/CSS/JS bisa dijalankan.'}, starter ? `lms-task:${assignment.id}:rm1` : `lms-task:${assignment.id}`);
    return markup ? `<details class="lms-disclosure" open><summary>Workspace proyek (SQL, HTML, CSS)</summary>${markup}</details>` : '';
  }

  function renderLearnerTask(assignment) {
    const submission = data.submissions.find(item=>item.assignmentId===assignment.id);
    const status = assignment.learnerStatus || submissionStatus(submission);
    const canSubmit = assignment.canSubmit ?? (assignment.status==='published' &&
      status!=='graded' && (!assignment.dueAt || Date.parse(assignment.dueAt)>=Date.now() || assignment.allowLate));
    const label = status==='revision_requested' ? 'Kirim revisi' : submission ? 'Kirim ulang tugas' : 'Kirim tugas';
    const closed = assignment.dueState==='overdue' ? 'Tenggat pengumpulan sudah lewat.' : 'Pengumpulan ditutup.';
    return head('',assignment.title,contextName(assignment),btn('Kembali ke daftar tugas','close-assignment',assignment.courseId))+
      `<section class="academic-panel lms-panel lms-task-detail">
        <div class="lms-metric-row"><span>${dueText(assignment)}</span><span>Skor maksimum ${esc(assignment.maxScore)}</span>${statusPill(status)}</div>
        ${assignment.instructions ? `<h2>Instruksi</h2><p class="lms-user-text">${esc(assignment.instructions)}</p>` : ''}
        ${fileLink(assignment.attachmentFileId)}
        ${projectWorkspace(assignment)}
        ${submission ? submissionDetails(submission,assignment) : ''}
        ${canSubmit ? submissionForm(assignment,label) : status==='graded' ? '' : `<p class="lms-muted">${closed}</p>`}
      </section>`;
  }

  function renderReview(submission,assignment) {
    const canGrade = !submission.revisionRequested;
    const canRequestRevision = assignment.status==='published' && !submission.revisionRequested;
    const gradeForm = canGrade ? `<form class="lms-form" data-lms-form="grade-submission">
      <input type="hidden" name="submissionId" value="${esc(submission.id)}">
      <label>Skor dari ${esc(assignment.maxScore)}<input class="academic-input" type="number" name="score" min="0" max="${esc(assignment.maxScore)}" step="0.01" value="${esc(submission.score ?? '')}" required></label>
      <label>Umpan balik (opsional)<textarea class="academic-textarea" name="feedback" rows="2" maxlength="3000">${esc(submission.feedback)}</textarea></label>
      ${formMessage}
      <div class="lms-span-2"><button class="rp-button rp-button-primary" type="submit">Simpan nilai</button></div>
    </form>` : '';
    const revisionForm = canRequestRevision ? `<details class="lms-disclosure">
      <summary>Minta revisi</summary>
      <form class="lms-form" data-lms-form="request-revision">
        <input type="hidden" name="submissionId" value="${esc(submission.id)}">
        <label class="lms-span-2">Alasan revisi<textarea class="academic-textarea" name="reason" rows="3" maxlength="3000" required></textarea></label>
        <label>Tenggat revisi (WIB)<input class="academic-input" type="datetime-local" name="dueAt" required></label>
        ${formMessage}
        <div class="lms-span-2"><button class="rp-button rp-button-primary" type="submit">Kirim permintaan revisi</button></div>
      </form>
    </details>` : '';
    return head('',`Pengumpulan ${submission.learnerName}`,`${assignment.title} · ${contextName(assignment)}`,
      btn('Kembali ke antrean','close-review',assignment.id))+
      `<section class="academic-panel lms-panel lms-task-detail"><h2>Jawaban mahasiswa</h2>
        ${submissionDetails(submission,assignment)}${gradeForm}${revisionForm}
      </section>`;
  }

  function renderAssignmentForm() {
    const courseId = route().courseId || data.courses[0]?.id;
    if (!courseId) return empty('Belum ada mata kuliah yang diampu','Minta administrator menambahkan penugasan dosen.');
    return `<form class="lms-form" data-lms-form="assignment">
      ${courseSelect()}${offeringSelect(courseId)}
      <label class="lms-span-2">Judul tugas<input class="academic-input" name="title" required maxlength="180"></label>
      <label class="lms-span-2">Instruksi<textarea class="academic-textarea" name="instructions" rows="4" required maxlength="8000"></textarea></label>
      <label>Tenggat (WIB)<input class="academic-input" type="datetime-local" name="dueAt"></label>
      <label>Skor maksimum<input class="academic-input" type="number" name="maxScore" min="1" max="1000" value="100" required></label>
      ${fileInput('attachment')}
      <label class="lms-check"><input type="checkbox" name="allowLate" value="1"> Izinkan pengumpulan terlambat</label>
      <label>Status publikasi<select class="academic-select" name="status"><option value="draft">Draf</option><option value="published">Publikasikan</option></select></label>
      ${formMessage}
      <div class="lms-span-2"><button class="rp-button rp-button-primary" type="submit">Simpan tugas</button></div>
    </form>`;
  }

  function renderAssignmentCard(assignment) {
    const submissions = data.submissions.filter(item=>item.assignmentId===assignment.id);
    const ready = submissions.filter(item=>['submitted','resubmitted'].includes(submissionStatus(item))).length;
    const canChangeClass = assignment.status==='draft' && !submissions.length && !assignment.attachmentFileId;
    return `<article class="lms-content-card lms-task-card">
      <div class="lms-card-heading">
        <div><p class="lms-muted">${esc(contextName(assignment))}</p><h3>${esc(assignment.title)}</h3></div>
        ${pill(assignmentStatus[assignment.status],assignment.status==='published'?'success':'neutral')}
      </div>
      <p class="lms-user-text">${esc(assignment.instructions)}</p>
      <div class="lms-metric-row"><span>${dueText(assignment)}</span><span>${submissions.length} terkumpul</span><span>${ready} perlu dinilai</span></div>
      <div class="lms-actions">${fileLink(assignment.attachmentFileId)}
        ${btn('Lihat pengumpulan','open-assignment',assignment.id)}
        ${btn(assignment.status==='published'?'Tutup tugas':'Publikasikan','toggle-assignment',assignment.id)}
        ${btn('Hapus tugas','delete-assignment',assignment.id)}
      </div>
      ${canChangeClass ? `<details class="lms-disclosure"><summary>Ubah kelas draf</summary>
        <form class="lms-form" data-lms-form="edit-assignment-offering">
          <input type="hidden" name="assignmentId" value="${esc(assignment.id)}">
          ${offeringSelect(assignment.courseId,assignment.offeringId || '')}${formMessage}
          <div class="lms-span-2"><button class="rp-button rp-button-primary" type="submit">Simpan kelas</button></div>
        </form>
      </details>` : ''}
    </article>`;
  }

  function renderReviewQueue(assignments,selectedAssignment) {
    const {offeringId,assignmentId,status} = queueFilter;
    const visible = new Map(assignments.map(item=>[item.id,item]));
    const rows = data.submissions.filter(item=>{
      const assignment = visible.get(item.assignmentId);
      const current = submissionStatus(item);
      if (!assignment || (assignmentId && !selectedAssignment && assignmentId!==assignment.id)) return false;
      if (!selectedAssignment && (offeringId==='course-wide' ? Boolean(assignment.offeringId) : offeringId && offeringId!==assignment.offeringId)) return false;
      return !status || (status==='ready' ? ['submitted','resubmitted'].includes(current) : current===status);
    }).sort((a,b)=>Date.parse(a.submittedAt)-Date.parse(b.submittedAt));
    const offerings = data.offerings.filter(item=>assignments.some(assignment=>assignment.offeringId===item.id));
    return `<section class="academic-panel lms-panel lms-task-detail">
      <h2>Antrean penilaian tugas</h2>
      <form class="lms-form lms-queue-filter" data-lms-form="review-filter">
        ${selectedAssignment ? '' : `<label>Kelas<select class="academic-select" name="offeringId">
          ${option('','Semua kelas',offeringId)}
          ${option('course-wide','Tugas tingkat mata kuliah',offeringId)}
          ${offerings.map(item=>option(item.id,`${courseName(item.courseId)} · ${offeringName(item)}`,offeringId)).join('')}
        </select></label>`}
        ${selectedAssignment ? '' : `<label>Tugas<select class="academic-select" name="assignmentId">
          ${option('','Semua tugas',assignmentId)}
          ${assignments.map(item=>option(item.id,`${item.title} · ${contextName(item)}`,assignmentId)).join('')}
        </select></label>`}
        <label>Status<select class="academic-select" name="status">
          ${option('ready','Perlu dinilai',status)}
          ${option('revision_requested','Menunggu revisi',status)}
          ${option('graded','Riwayat penilaian',status)}
          ${option('','Semua status',status)}
        </select></label>
        <div class="lms-actions"><button class="rp-button rp-button-primary" type="submit">Terapkan filter</button></div>
        <p class="lms-span-2 lms-muted lms-result-count" id="lmsReviewCount" tabindex="-1">${rows.length} pengumpulan</p>
      </form>
      ${rows.map(item=>{
        const assignment = visible.get(item.assignmentId);
        return `<div class="lms-row">
          <div><strong>${esc(item.learnerName)}</strong>
            <small>${esc(assignment.title)} · ${esc(contextName(assignment))}</small>
            <small>Dikirim ${fmt(item.submittedAt)} · ${statusPill(submissionStatus(item))}</small>
          </div>
          ${btn(item.status==='graded'?'Lihat penilaian':'Buka pengumpulan','open-review',item.id)}
        </div>`;
      }).join('') || empty('Tidak ada pengumpulan untuk filter ini','Ubah kelas, tugas, atau status untuk melihat pengumpulan lain.')}
    </section>`;
  }

  function renderAssignments(role) {
    const {courseId,itemId,submissionId} = route();
    const assignments = data.assignments.filter(item=>!courseId || item.courseId===courseId);
    const assignment = assignments.find(item=>item.id===itemId);
    if (role==='learner' && assignment) return renderLearnerTask(assignment);
    if (role==='lecturer' && submissionId) {
      const submission = data.submissions.find(item=>item.id===submissionId);
      const target = assignments.find(item=>item.id===submission?.assignmentId);
      if (submission && target) return renderReview(submission,target);
    }
    if ((itemId && !assignment) || submissionId) {
      return head('','Tugas tidak tersedia','Tugas atau pengumpulan ini tidak tersedia untuk kelas Anda.',
        btn('Kembali ke daftar tugas','close-assignment',courseId));
    }
    if (role==='lecturer') {
      if (assignment) return head('',assignment.title,contextName(assignment),btn('Semua tugas','close-assignment',courseId))+
        renderAssignmentCard(assignment)+panel('','Pratinjau workspace mahasiswa',projectWorkspace(assignment))+renderReviewQueue([assignment],assignment);
      return head('','Tugas dan penilaian','Buka pengumpulan atau terbitkan tugas untuk kelas yang Anda ampu.')+
        renderReviewQueue(assignments)+
        panel('','Tugas terbit dan draf',assignments.map(renderAssignmentCard).join('')||empty('Belum ada tugas','Buat tugas untuk kelas yang Anda ampu.'))+
        panel('','Buat tugas',renderAssignmentForm());
    }
    const rows = assignments.map(item=>{
      const previous = data.submissions.find(entry=>entry.assignmentId===item.id);
      const status = item.learnerStatus || submissionStatus(previous);
      return `<article class="lms-content-card lms-task-card"><div class="lms-card-heading">
        <div><p class="lms-muted">${esc(contextName(item))}</p><h3>${esc(item.title)}</h3></div>${statusPill(status)}
      </div>
      <div class="lms-metric-row"><span>${dueText(item)}</span>${status==='revision_requested' && item.effectiveDueAt
        ? `<span>Tenggat revisi ${fmt(item.effectiveDueAt)}</span>` : ''}</div>
      ${btn('Buka tugas','open-assignment',item.id)}</article>`;
    }).join('');
    return head('','Tugas LMS','Lihat tenggat, kirim jawaban, dan periksa umpan balik dosen.')+
      `<div class="lms-content-list">${rows||empty('Belum ada tugas','Tugas yang dipublikasikan dosen akan muncul di sini.')}</div>`;
  }
  function renderQuestionBank(){
    const courseId=route().courseId; const questions=data.questions.filter(q=>!courseId||q.courseId===courseId);
    const rows=questions.map(q=>`<article class="lms-content-card"><div class="lms-card-heading"><div><p class="academic-kicker">${esc(courseName(q.courseId))} · ${esc(q.questionType)} · ${q.points} poin</p><h3>${esc(q.prompt)}</h3></div>${btn('Hapus soal','delete-question',q.id)}</div>${q.options?.length?`<ol>${q.options.map(o=>`<li>${esc(o.text)} ${q.answerKey===o.id?pill('Kunci','success'):''}</li>`).join('')}</ol>`:''}${q.questionType==='true_false'?`<p>Kunci: ${esc(q.answerKey)}</p>`:''}${q.questionType==='short_answer'?`<p>Jawaban acuan: ${esc(q.answerKey)}</p>`:''}${q.explanation?`<p class="lms-muted">Pembahasan: ${esc(q.explanation)}</p>`:''}</article>`).join('');
    return head('ASSESSMENT DESIGN','Question bank.','Bangun bank soal per mata kuliah untuk digunakan ulang pada Online Quiz.')+
      panel('CREATE QUESTION','Tambah soal',`<form class="lms-form" data-lms-form="question">${courseSelect()}<label>Jenis soal<select class="academic-select" name="questionType"><option value="single_choice">Pilihan ganda</option><option value="true_false">Benar / Salah</option><option value="short_answer">Uraian singkat</option></select></label><label class="lms-span-2">Pertanyaan<textarea class="academic-textarea" name="prompt" rows="3" required maxlength="3000"></textarea></label><label class="lms-span-2">Pilihan jawaban (satu per baris; untuk pilihan ganda)<textarea class="academic-textarea" name="optionsText" rows="4" placeholder="Pilihan A\nPilihan B\nPilihan C"></textarea></label><label>Kunci jawaban<input class="academic-input" name="answerKey" required placeholder="A / true / jawaban acuan"></label><label>Poin<input class="academic-input" name="points" type="number" min="0.1" max="100" step="0.1" value="1" required></label><label class="lms-span-2">Pembahasan (opsional)<textarea class="academic-textarea" name="explanation" rows="2"></textarea></label><div class="lms-span-2"><button class="rp-button rp-button-primary" type="submit">Simpan soal</button></div></form>`)+
      panel('QUESTION LIBRARY',`Bank soal (${questions.length})`,rows||empty('Belum ada soal','Tambahkan soal pertama untuk membuat kuis.'));
  }
  function renderQuizForm() {
    const courseId = route().courseId || data.courses[0]?.id;
    if (!courseId) return empty('Belum ada mata kuliah yang diampu','Minta administrator menambahkan penugasan dosen.');
    return `<form class="lms-form" data-lms-form="quiz">
      ${courseSelect()}${offeringSelect(courseId)}
      <label class="lms-span-2">Judul kuis<input class="academic-input" name="title" required maxlength="180"></label>
      <label class="lms-span-2">Instruksi<textarea class="academic-textarea" name="instructions" rows="2"></textarea></label>
      <label>Durasi (menit)<input class="academic-input" type="number" name="durationMinutes" min="1" max="240" value="20"></label>
      <label>Batas percobaan<input class="academic-input" type="number" name="attemptsAllowed" min="1" max="10" value="1"></label>
      <label>Mulai tersedia (WIB)<input class="academic-input" type="datetime-local" name="availableFrom"></label>
      <label>Tenggat (WIB)<input class="academic-input" type="datetime-local" name="dueAt"></label>
      <label class="lms-check"><input type="checkbox" name="shuffleQuestions" value="1"> Acak urutan soal</label>
      <label>Status publikasi<select class="academic-select" name="status"><option value="draft">Draf</option><option value="published">Publikasikan</option></select></label>
      <fieldset class="lms-span-2 lms-quiz-questions">
        <legend>Pilih soal dari mata kuliah</legend>
        <div class="lms-question-picker">${data.questions.map(q=>`<label data-question-course="${esc(q.courseId)}"${q.courseId!==courseId?' hidden':''}>
          <input type="checkbox" name="questionIds" value="${esc(q.id)}"${q.courseId!==courseId?' disabled':''}>
          <span><strong>${esc(q.prompt)}</strong><small>${esc(q.points)} poin</small></span>
        </label>`).join('')}
        <p class="lms-muted" data-no-course-questions${data.questions.some(q=>q.courseId===courseId)?' hidden':''}>Belum ada soal di bank soal mata kuliah ini.</p></div>
      </fieldset>${formMessage}
      <div class="lms-span-2"><button class="rp-button rp-button-primary" type="submit">Buat kuis</button></div>
    </form>`;
  }

  function quizOfferingEditor(quiz) {
    if (quiz.status!=='draft' || data.attempts.some(attempt=>attempt.quizId===quiz.id)) return '';
    return `<details class="lms-disclosure"><summary>Ubah kelas draf</summary>
      <form class="lms-form" data-lms-form="edit-quiz-offering">
        <input type="hidden" name="quizId" value="${esc(quiz.id)}">
        ${offeringSelect(quiz.courseId,quiz.offeringId || '')}${formMessage}
        <div class="lms-span-2"><button class="rp-button rp-button-primary" type="submit">Simpan kelas</button></div>
      </form>
    </details>`;
  }

  function renderQuizzes(role){
    const {courseId,itemId}=route();
    const quizzes=data.quizzes.filter(q=>(!courseId||q.courseId===courseId) && (!itemId||q.id===itemId));
    const close = itemId ? btn('Kembali ke daftar kuis','close-quiz',courseId) : '';
    if (itemId && !quizzes.length) return head('','Kuis tidak tersedia','Kuis ini tidak tersedia untuk kelas Anda.',close);
    if(role==='lecturer'){
      const rows=quizzes.map(q=>`<article class="lms-content-card"><div class="lms-card-heading"><div><p class="lms-muted">${esc(contextName(q))} · ${q.durationMinutes} menit</p><h3>${esc(q.title)}</h3></div>${pill(assignmentStatus[q.status],q.status==='published'?'success':'neutral')}</div><p class="lms-user-text">${esc(q.instructions)}</p><div class="lms-metric-row"><span>${q.questions.length} soal</span><span>${q.attemptsAllowed} percobaan</span><span>${dueText(q)}</span></div><div class="lms-actions">${btn(q.status==='published'?'Tutup kuis':'Publikasikan','toggle-quiz',q.id)}${btn('Hapus kuis','delete-quiz',q.id)}</div>${quizOfferingEditor(q)}${data.attempts.filter(a=>a.quizId===q.id).map(a=>`<div class="lms-submission"><div><b>${esc(a.learnerName)}</b><small>${fmt(a.submittedAt||a.startedAt)} · ${quizAttemptLabel(a.status)}</small>${a.status==='graded'?`<p>Nilai ${a.score}/${a.maxScore}</p>`:''}</div>${a.status==='needs_review'?`<div class="lms-review-list">${(a.answers||[]).filter(x=>x.awardedPoints===null).map(x=>`<form class="lms-form" data-lms-form="grade-quiz-answer"><input type="hidden" name="attemptId" value="${esc(a.id)}"><input type="hidden" name="questionId" value="${esc(x.questionId)}"><p class="lms-span-2">${esc(x.prompt)}<br>Jawaban ${esc(x.answer||'')}</p><label>Skor dari ${esc(x.points)}<input class="academic-input" type="number" name="score" min="0" max="${x.points}" step="0.01" required></label><label>Umpan balik (opsional)<input class="academic-input" name="feedback"></label>${formMessage}<div class="lms-span-2"><button class="rp-button rp-button-primary" type="submit">Simpan nilai</button></div></form>`).join('')}</div>`:''}</div>`).join('')}</article>`).join('');
      return head('',itemId ? quizzes[0].title : 'Kuis',itemId ? contextName(quizzes[0]) : 'Atur durasi, percobaan, dan kelas yang dapat mengerjakan kuis.',close)+
        panel('','Kuis dan hasil',rows||empty('Belum ada kuis','Buat kuis pertama menggunakan bank soal.'))+
        (itemId?'':panel('','Susun kuis baru',renderQuizForm()));
    }
    if(activeAttempt && (!itemId || activeAttempt.quizId===itemId)){
      const q=activeAttempt.questions||[];
      return head('ONLINE QUIZ',activeAttempt.title,'Kerjakan secara mandiri. Jawaban dikirim ke server dan dinilai otomatis untuk soal objektif.')+
        `<section class="academic-panel lms-attempt-panel"><div class="lms-card-heading"><div><p class="academic-kicker">ATTEMPT IN PROGRESS</p><h2>${esc(activeAttempt.title)}</h2></div>${pill(`${activeAttempt.durationMinutes} menit`,'warning')}<strong class="lms-countdown" id="lmsCountdown">--:--</strong></div><p>${esc(activeAttempt.instructions)}</p><form data-lms-form="quiz-submit"><input type="hidden" name="attemptId" value="${esc(activeAttempt.attemptId)}">${q.map((x,i)=>`<fieldset class="lms-question"><legend>${i+1}. ${esc(x.prompt)} <small>(${x.points} poin)</small></legend>${x.questionType==='short_answer'?`<textarea class="academic-textarea" name="q_${esc(x.id)}" rows="3" required></textarea>`:(x.options||[]).map(o=>`<label class="lms-option"><input type="radio" name="q_${esc(x.id)}" value="${esc(o.id)}" required><span>${esc(o.text)}</span></label>`).join('')}</fieldset>`).join('')}<button class="rp-button rp-button-primary" type="submit">Kirim jawaban kuis</button></form></section>`;
    }
    const rows=quizzes.map(q=>{
      const attempts = data.attempts.filter(item=>item.quizId===q.id);
      const active = attempts.find(item=>item.status==='in_progress');
      const availability = q.status==='closed' ? 'Kuis ditutup'
        : q.availableFrom && Date.parse(q.availableFrom)>Date.now() ? `Dibuka ${fmt(q.availableFrom)}`
        : q.dueAt && Date.parse(q.dueAt)<Date.now() ? 'Tenggat sudah lewat' : '';
      const action = active ? btn('Lanjutkan kuis','resume-quiz',active.id,'primary')
        : availability ? pill(availability)
        : attempts.length < q.attemptsAllowed ? btn('Mulai kuis','start-quiz',q.id,'primary')
        : pill('Batas percobaan tercapai','warning');
      return `<article class="lms-content-card lms-task-card"><div class="lms-card-heading"><div>
        <p class="lms-muted">${esc(contextName(q))}</p><h3>${esc(q.title)}</h3>
        </div></div>
        <p class="lms-user-text">${esc(q.instructions)}</p>
        <div class="lms-metric-row"><span>${q.questions.length} soal</span><span>${q.durationMinutes} menit</span><span>${q.attemptsAllowed} percobaan</span><span>${dueText(q)}</span></div>
        ${attempts.map(a=>`<p>Percobaan ${esc(a.attemptNo)} · ${quizAttemptLabel(a.status)}${a.status==='graded' && a.score!=null?` · Nilai ${a.score}/${a.maxScore}`:''}</p>`).join('')}
        <div class="lms-actions">${action}</div></article>`;
    }).join('');
    return head('',itemId ? quizzes[0].title : 'Kuis',itemId ? contextName(quizzes[0]) : 'Kerjakan kuis dengan durasi dan batas percobaan yang ditetapkan dosen.',close)+
      `<div class="${itemId?'lms-task-detail':'lms-content-list'}">${rows||empty('Belum ada kuis','Kuis yang dipublikasikan dosen akan muncul di sini.')}</div>`;
  }
  function quizAttemptLabel(status) {
    return {in_progress:'Sedang dikerjakan',needs_review:'Menunggu penilaian',graded:'Sudah dinilai',expired:'Waktu habis'}[status] || 'Percobaan tersimpan';
  }
  function renderDiscussions(){
    const {courseId,itemId}=route(); const discussions=data.discussions.filter(item=>(!courseId||item.courseId===courseId) && (!itemId||item.id===itemId));
    const rows=discussions.map(d=>`<article class="lms-content-card"><div class="lms-card-heading"><div><p class="academic-kicker">${esc(courseName(d.courseId))} · ${esc(d.authorName)} · ${fmt(d.createdAt)}</p><h3>${esc(d.title)}</h3></div><div>${d.isPinned?pill('Pinned','success'):''}${d.isLocked?pill('Locked','warning'):''}</div></div><p>${esc(d.body)}</p><div class="lms-post-list">${d.posts.map(p=>`<div class="lms-post"><b>${esc(p.authorName)} ${pill(p.authorRole)}</b><p>${esc(p.body)}</p><small>${fmt(p.createdAt)}</small></div>`).join('')}</div>${!d.isLocked||user()?.role!=='learner'?`<form class="lms-inline-reply" data-lms-form="reply"><input type="hidden" name="discussionId" value="${esc(d.id)}"><input class="academic-input" name="body" placeholder="Tulis balasan..." maxlength="6000" required><button class="rp-button rp-button-small" type="submit">Balas</button></form>`:''}${user()?.role==='lecturer'||user()?.role==='admin'?`<div class="lms-actions">${btn(d.isLocked?'Buka diskusi':'Kunci diskusi','toggle-discussion',d.id)}${btn(d.isPinned?'Lepas pin':'Pin diskusi','pin-discussion',d.id)}</div>`:''}</article>`).join('');
    if (itemId) return head('',discussions[0]?.title || 'Diskusi tidak tersedia','Forum mata kuliah',btn('Semua diskusi','course-discussions',courseId))+rows;
    return head('COURSE COMMUNITY','Discussion forum.','Diskusi terstruktur per mata kuliah antara mahasiswa dan dosen.')+
      panel('START A DISCUSSION','Buat topik diskusi',`<form class="lms-form" data-lms-form="discussion">${courseSelect()}<label class="lms-span-2">Judul topik<input class="academic-input" name="title" required maxlength="180"></label><label class="lms-span-2">Isi diskusi<textarea class="academic-textarea" name="body" rows="3" required maxlength="6000"></textarea></label><div class="lms-span-2"><button class="rp-button rp-button-primary" type="submit">Terbitkan diskusi</button></div></form>`)+
      panel('DISCUSSION THREADS',`Topik diskusi (${discussions.length})`,rows||empty('Belum ada diskusi','Mulai diskusi pertama untuk mata kuliah Anda.'));
  }
  function renderLibrary(){
    const {courseId,itemId}=route(); const materials=data.materials.filter(item=>(!courseId||item.courseId===courseId) && (!itemId||item.id===itemId));
    const rows=materials.map(m=>`<article class="lms-content-card"><p class="academic-kicker">${esc(courseName(m.courseId))} · ${esc(m.weekLabel||'Materi')}</p><h3>${esc(m.title)}</h3><p>${esc(m.description)}</p><div class="lms-actions">${fileLink(m.fileId)}${m.externalUrl?`<a class="lms-file-link" href="${esc(m.externalUrl)}" target="_blank" rel="noopener">Buka tautan ↗</a>`:''}${data.bookmarks.includes(m.id)?btn('Hapus bookmark','unbookmark',m.id):btn('Simpan bookmark','bookmark',m.id)}</div></article>`).join('');
    if (itemId) return head('',materials[0]?.title || 'Materi tidak tersedia','Materi pembelajaran',btn('Semua materi','course-materials',courseId))+rows;
    return head('PERSONAL RESOURCE LIBRARY','Learning resource library.','Materi terpublikasi yang dapat disimpan dan dibuka kembali.')+`<div class="lms-content-list">${rows||empty('Belum ada sumber belajar','Materi yang dipublikasikan dosen akan muncul di sini.')}</div>`;
  }
  const notificationKind = {
    assignment_revision:['Revisi diminta',0], assignment_due:['Tenggat tugas',1],
    assignment_grade:['Nilai tugas',2], quiz_grade:['Nilai kuis',2],
    final_grade_published:['Nilai akhir terbit',2], final_grade_reopened:['Nilai akhir dibuka kembali',2],
    assignment:['Tugas baru',3], submission:['Pengumpulan tugas',3],
    quiz:['Kuis baru',4], quiz_submission:['Jawaban kuis',4],
    material:['Materi',5], discussion:['Diskusi baru',5], discussion_reply:['Balasan diskusi',5]
  };

  function notificationTarget(note) {
    const id=note.targetId;
    if (!id) return null;
    const role=user()?.role;
    if (note.targetPage==='learner-transcript' && role==='learner') {
      return {page:'learner-transcript',options:{itemId:id},label:'Buka transkrip'};
    }
    if (note.targetPage==='lms-assignments') {
      const submission=data.submissions.find(item=>item.id===id);
      const assignment=data.assignments.find(item=>item.id===(submission?.assignmentId || id));
      if (!assignment || !pageMap[role]?.includes('lms-assignments')) return null;
      return {page:'lms-assignments', options:{
        courseId:assignment.courseId, itemId:assignment.id,
        submissionId:role==='lecturer' ? submission?.id : undefined
      }, label:role==='lecturer' && submission ? 'Buka pengumpulan' : 'Buka tugas'};
    }
    if (note.targetPage==='lms-quizzes' && pageMap[role]?.includes('lms-quizzes')) {
      const attempt=data.attempts.find(item=>item.id===id);
      const quiz=data.quizzes.find(item=>item.id===(attempt?.quizId || id));
      if (quiz) return {page:'lms-quizzes',options:{courseId:quiz.courseId,itemId:quiz.id},label:'Buka kuis'};
    }
    if (note.type==='material') {
      const material=data.materials.find(item=>item.id===id);
      const page=role==='lecturer' ? 'lms-materials' : 'lms-library';
      if (material && pageMap[role]?.includes(page)) return {page,options:{courseId:material.courseId,itemId:id},label:'Buka materi'};
    }
    if (note.targetPage==='lms-discussions' && pageMap[role]?.includes('lms-discussions')) {
      const discussion=data.discussions.find(item=>item.id===id);
      if (discussion) return {page:'lms-discussions',options:{courseId:discussion.courseId,itemId:id},label:'Buka diskusi'};
    }
    return null;
  }

  function renderNotifications(){
    const notices = data.notifications.slice().sort((a,b)=>Number(Boolean(a.readAt))-Number(Boolean(b.readAt)) ||
      (notificationKind[a.type]?.[1] ?? 6)-(notificationKind[b.type]?.[1] ?? 6) ||
      Date.parse(b.createdAt)-Date.parse(a.createdAt));
    const rows = notices.map(note=>{
      const destination=notificationTarget(note);
      return `<article class="lms-notification ${note.readAt?'is-read':'is-unread'}">
        <div><p class="lms-muted">${esc(notificationKind[note.type]?.[0] || 'Pemberitahuan')} · ${fmt(note.createdAt)}</p>
          <h2>${esc(note.title)}</h2><p class="lms-user-text">${esc(note.body)}</p>
          ${pill(note.readAt?'Dibaca':'Belum dibaca')}
        </div>
        <div class="lms-actions">
          ${destination ? btn(destination.label,'open-notification',note.id,'primary') : ''}
          ${note.readAt ? '' : btn('Tandai dibaca','read-notification',note.id)}
        </div>
      </article>`;
    }).join('');
    const unreadCount=unread();
    return head('','Notifikasi',unreadCount ? `${unreadCount} belum dibaca` : 'Semua notifikasi sudah dibaca.',
      unreadCount ? btn('Tandai semua dibaca','read-all','all') : '')+
      `<div class="lms-notification-list">${rows||empty('Tidak ada notifikasi','Pemberitahuan kelas akan muncul di sini.')}</div>`;
  }
  function renderAdmin(){
    return head('ACADEMIC ADMINISTRATION','LMS overview.','Ringkasan aktivitas learning management lintas mata kuliah.')+
      `<div class="academic-stat-grid"><section class="academic-stat"><span>MATERI</span><strong>${data.materials.length}</strong><small>Draft dan published</small></section><section class="academic-stat"><span>TUGAS</span><strong>${data.assignments.length}</strong><small>Assignment aktif dan draft</small></section><section class="academic-stat"><span>KUIS</span><strong>${data.quizzes.length}</strong><small>Quiz terdaftar</small></section><section class="academic-stat"><span>FILE</span><strong>${data.files.length}</strong><small>File repository</small></section></div>`+
      panel('LEARNING ACTIVITY','Aktivitas per mata kuliah',data.courses.map(c=>`<div class="lms-row"><div><b>${esc(c.name)}</b><small>${data.materials.filter(x=>x.courseId===c.id).length} materi · ${data.assignments.filter(x=>x.courseId===c.id).length} tugas · ${data.quizzes.filter(x=>x.courseId===c.id).length} kuis · ${data.discussions.filter(x=>x.courseId===c.id).length} diskusi</small></div></div>`).join(''));
  }
  function renderFiles(){
    const rows=data.files.map(f=>`<div class="lms-row"><div><b>${esc(f.originalName)}</b><small>${esc(courseName(f.courseId))} · ${bytes(f.sizeBytes)} · ${fmt(f.createdAt)}</small></div><div class="lms-actions"><a class="lms-file-link" href="/api/lms/files/${encodeURIComponent(f.id)}" target="_blank" rel="noopener">Unduh ↗</a>${user()?.role==='admin'?btn('Hapus','delete-file',f.id):''}</div></div>`).join('');
    return head('FILE STORAGE','File repository.','Kelola file pembelajaran yang telah diunggah. Batas unggah saat ini 4 MB per file.')+panel('STORED FILES',`File tersimpan (${data.files.length})`,rows||empty('Belum ada file','File yang diunggah dosen dan mahasiswa akan tercatat di sini.'));
  }
  function render(routeObj){
    const u=user();
    if(!u)return base.render(routeObj);
    const page=routeObj.page;
    if(pageMap[u.role]?.includes(page)){
      base.render(routeObj);
      navGroups();
      const message=pendingMessage?.page===page ? pendingMessage.message : '';
      pendingMessage=null;
      const notice=`<p class="lms-action-status" role="status" id="lmsActionStatus"${message?'':' hidden'}>${esc(message)}</p>`;
      if(loadError)return notice+head('','Data LMS belum tersedia',loadError,btn('Coba muat ulang','retry-lms',page));
      if(page==='lms-classroom'||page==='lms-teaching')return notice+renderClassroom(u.role);
      if(page==='lms-materials')return notice+renderMaterials();
      if(page==='lms-assignments')return notice+renderAssignments(u.role);
      if(page==='lms-question-bank')return notice+renderQuestionBank();
      if(page==='lms-quizzes')return notice+renderQuizzes(u.role);
      if(page==='lms-discussions')return notice+renderDiscussions();
      if(page==='lms-library')return notice+renderLibrary();
      if(page==='lms-notifications')return notice+renderNotifications();
      if(page==='lms-overview')return notice+renderAdmin();
      if(page==='lms-files')return notice+renderFiles();
    }
    const html=base.render(routeObj); navGroups(); return html;
  }
  function contextLabel(routeObj){return navLabels[routeObj.page]||base.contextLabel(routeObj);}
  function isRouteValid(routeObj){const role=user()?.role;return Boolean(pageMap[role]?.includes(routeObj.page)||base.isRouteValid(routeObj));}
  function showMessage(node,message,isError=false) {
    if (!node) return;
    node.hidden=false;
    node.textContent=message;
    node.classList.toggle('lms-error-text',isError);
  }

  async function handleForm(form){
    const kind=form.dataset.lmsForm; const fd=new FormData(form); const values=Object.fromEntries(fd.entries());
    const origin=route();
    if (kind==='review-filter') {
      queueFilter={offeringId:values.offeringId || '',assignmentId:values.assignmentId || '',status:values.status || ''};
      go(origin.page,{...origin,push:false,focus:false});
      requestAnimationFrame(()=>document.getElementById('lmsReviewCount')?.focus({preventScroll:true}));
      return;
    }
    const submit=form.querySelector('[type="submit"]');
    if (submit?.disabled) return;
    if(submit)submit.disabled=true;
    const message=form.querySelector('.lms-form-message') || document.getElementById('lmsActionStatus');
    form.setAttribute('aria-busy','true');
    showMessage(message,'Menyimpan…');
    try{
      if(kind==='material'){
        const file=form.elements.file?.files?.[0];const uploaded=await uploadFile(file,values.courseId,'course');
        await window.AH_API.request('/api/lms/materials',{method:'POST',body:{courseId:values.courseId,title:values.title,description:values.description,weekLabel:values.weekLabel,externalUrl:values.externalUrl,fileId:uploaded?.id||'',status:values.status}});
        await refreshThenGo('lms-materials');
      }else if(kind==='assignment'){
        const offeringId=values.offeringId || null;
        const file=form.elements.attachment?.files?.[0];
        const uploaded=await uploadFile(file,values.courseId,'course',offeringId);
        const result=await window.AH_API.request('/api/lms/assignments',{method:'POST',body:{courseId:values.courseId,offeringId,title:values.title,instructions:values.instructions,dueAt:toWib(values.dueAt),maxScore:Number(values.maxScore),attachmentFileId:uploaded?.id||'',allowLate:values.allowLate==='1',status:values.status}});
        await refreshThenGo('lms-assignments',values.status==='published'?'Tugas diterbitkan.':'Draf tugas tersimpan.',{courseId:values.courseId,itemId:result.id},origin);
      }else if(kind==='edit-assignment-offering'){
        await window.AH_API.request(`/api/lms/assignments/${encodeURIComponent(values.assignmentId)}`,{method:'PUT',body:{offeringId:values.offeringId || null}});
        await refreshThenGo('lms-assignments','Kelas tugas diperbarui.',{},origin);
      }else if(kind==='submission'){
        const assignment=data.assignments.find(a=>a.id===values.assignmentId);
        if (!assignment) throw new Error('Tugas tidak tersedia untuk akun ini.');
        const file=form.elements.file?.files?.[0];
        if (!file && !values.textContent.trim()) throw new Error('Isi jawaban atau unggah lampiran sebelum mengirim tugas.');
        const uploaded=await uploadFile(file,assignment.courseId,'submission',assignment.offeringId || null);
        await window.AH_API.request('/api/lms/submissions',{method:'POST',body:{assignmentId:values.assignmentId,textContent:values.textContent,fileId:uploaded?.id||''}});
        await refreshThenGo('lms-assignments','Jawaban tersimpan.',{itemId:assignment.id},origin);
      }else if(kind==='question'){
        const qtype=values.questionType;const optionsText=values.optionsText.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);let options=[];let answerKey=values.answerKey.trim();
        if(qtype==='single_choice'){
          options=optionsText.map((text,i)=>({id:String.fromCharCode(65+i),text}));
          if(!options.some(o=>o.id===answerKey.toUpperCase()))throw new Error('Kunci pilihan ganda harus berupa A, B, C, dan seterusnya.');
          answerKey=answerKey.toUpperCase();
        }
        await window.AH_API.request('/api/lms/questions',{method:'POST',body:{courseId:values.courseId,prompt:values.prompt,questionType:qtype,options,answerKey,points:Number(values.points),explanation:values.explanation}});
        await refreshThenGo('lms-question-bank');
      }else if(kind==='quiz'){
        const questionIds=fd.getAll('questionIds');
        if (!questionIds.length) throw new Error('Pilih sedikitnya satu soal dari mata kuliah ini.');
        const result=await window.AH_API.request('/api/lms/quizzes',{method:'POST',body:{courseId:values.courseId,offeringId:values.offeringId||null,title:values.title,instructions:values.instructions,durationMinutes:Number(values.durationMinutes),attemptsAllowed:Number(values.attemptsAllowed),availableFrom:toWib(values.availableFrom),dueAt:toWib(values.dueAt),shuffleQuestions:values.shuffleQuestions==='1',status:values.status,questionIds}});
        await refreshThenGo('lms-quizzes',values.status==='published'?'Kuis diterbitkan.':'Draf kuis tersimpan.',{courseId:values.courseId,itemId:result.id},origin);
      }else if(kind==='edit-quiz-offering'){
        await window.AH_API.request(`/api/lms/quizzes/${encodeURIComponent(values.quizId)}`,{method:'PUT',body:{offeringId:values.offeringId || null}});
        await refreshThenGo('lms-quizzes','Kelas kuis diperbarui.',{},origin);
      }else if(kind==='grade-submission'){
        await window.AH_API.request(`/api/lms/submissions/${encodeURIComponent(values.submissionId)}/grade`,{method:'POST',body:{score:Number(values.score),feedback:values.feedback}});
        await refreshThenGo('lms-assignments','Nilai tugas tersimpan.',{},origin);
      }else if(kind==='request-revision'){
        await window.AH_API.request(`/api/lms/submissions/${encodeURIComponent(values.submissionId)}/request-revision`,{method:'POST',body:{reason:values.reason,dueAt:toWib(values.dueAt)}});
        await refreshThenGo('lms-assignments','Permintaan revisi dikirim.',{},origin);
      }else if(kind==='grade-quiz-answer'){
        await window.AH_API.request(`/api/lms/attempts/${encodeURIComponent(values.attemptId)}/grade`,{method:'POST',body:{questionId:values.questionId,score:Number(values.score),feedback:values.feedback}});
        await refreshThenGo('lms-quizzes','Nilai jawaban tersimpan.',{},origin);
      }else if(kind==='quiz-submit'){
        const answers={};
        for(const q of activeAttempt.questions){const value=fd.get(`q_${q.id}`);answers[q.id]=value||'';}
        const result=await window.AH_API.request(`/api/lms/attempts/${encodeURIComponent(values.attemptId)}/submit`,{method:'POST',body:{answers}});
        activeAttempt=null;
        await refreshThenGo('lms-quizzes',result.message || 'Jawaban kuis tersimpan.',{},origin);
      }else if(kind==='discussion'){
        await window.AH_API.request('/api/lms/discussions',{method:'POST',body:{courseId:values.courseId,title:values.title,body:values.body}});
        await refreshThenGo('lms-discussions');
      }else if(kind==='reply'){
        await window.AH_API.request(`/api/lms/discussions/${encodeURIComponent(values.discussionId)}/posts`,{method:'POST',body:{body:values.body}});
        await refreshThenGo('lms-discussions');
      }
    }catch(error){showMessage(message,error.message||'Operasi LMS gagal.',true);}
    finally{if(submit)submit.disabled=false;form.removeAttribute('aria-busy');}
  }
  async function handleAction(action,id){
    const origin=route();
    try{
      if(action==='toggle-material'){const m=data.materials.find(x=>x.id===id);await window.AH_API.request(`/api/lms/materials/${encodeURIComponent(id)}`,{method:'PUT',body:{status:m.status==='published'?'draft':'published'}});await refreshThenGo('lms-materials');}
      else if(action==='delete-material'||action==='delete-assignment'||action==='delete-question'||action==='delete-quiz'){const kind=action.replace('delete-','');if(!confirm('Hapus konten ini?'))return;await window.AH_API.request(`/api/lms/${kind==='question'?'questions':kind==='quiz'?'quizzes':kind==='assignment'?'assignments':'materials'}/${encodeURIComponent(id)}`,{method:'DELETE'});await refreshThenGo(kind==='material'?'lms-materials':kind==='question'?'lms-question-bank':kind==='quiz'?'lms-quizzes':'lms-assignments','Konten dihapus.',{itemId:null},origin);}
      else if(action==='toggle-assignment'){const a=data.assignments.find(x=>x.id===id);const status=a.status==='published'?'closed':'published';await window.AH_API.request(`/api/lms/assignments/${encodeURIComponent(id)}`,{method:'PUT',body:{status}});await refreshThenGo('lms-assignments',status==='published'?'Tugas diterbitkan.':'Pengumpulan tugas ditutup.',{},origin);}
      else if(action==='toggle-quiz'){const q=data.quizzes.find(x=>x.id===id);const status=q.status==='published'?'closed':'published';await window.AH_API.request(`/api/lms/quizzes/${encodeURIComponent(id)}`,{method:'PUT',body:{status}});await refreshThenGo('lms-quizzes',status==='published'?'Kuis diterbitkan.':'Kuis ditutup.',{},origin);}
      else if(action==='start-quiz'){
        const result=await window.AH_API.request(`/api/lms/quizzes/${encodeURIComponent(id)}/attempts`,{method:'POST',body:{}});
        const quiz=data.quizzes.find(item=>item.id===id);
        activeAttempt={...result,quizId:id,title:quiz?.title || 'Kuis',instructions:quiz?.instructions||''};
        if (JSON.stringify(origin)===JSON.stringify(route())) go('lms-quizzes',{...origin,push:false,itemId:id});
      }
      else if(action==='resume-quiz'){
        const resumed=await window.AH_API.request(`/api/lms/attempts/${encodeURIComponent(id)}`);
        if(resumed.status!=='in_progress'){await refreshThenGo('lms-quizzes','Waktu untuk percobaan ini sudah berakhir.',{},origin);return;}
        const quizId=resumed.quizId || data.attempts.find(item=>item.id===id)?.quizId || origin.itemId;
        activeAttempt={...resumed,quizId};
        if (JSON.stringify(origin)===JSON.stringify(route())) go('lms-quizzes',{...origin,push:false,itemId:quizId});
      }
      else if(action==='open-assignment'){go('lms-assignments',{courseId:origin.courseId,itemId:id});}
      else if(action==='close-assignment'){go('lms-assignments',{courseId:id});}
      else if(action==='open-review'){go('lms-assignments',{courseId:origin.courseId,submissionId:id});}
      else if(action==='close-review'){go('lms-assignments',{courseId:origin.courseId,itemId:id});}
      else if(action==='course-materials'){go('lms-library',{courseId:id});}
      else if(action==='course-quizzes'||action==='close-quiz'){go('lms-quizzes',{courseId:id});}
      else if(action==='course-discussions'){go('lms-discussions',{courseId:id});}
      else if(action==='select-course-materials'){go('lms-materials',{courseId:id});}
      else if(action==='select-course-assignments'){go('lms-assignments',{courseId:id});}
      else if(action==='bookmark'){await window.AH_API.request(`/api/lms/materials/${encodeURIComponent(id)}/bookmark`,{method:'POST',body:{}});await refreshThenGo('lms-library');}
      else if(action==='unbookmark'){await window.AH_API.request(`/api/lms/materials/${encodeURIComponent(id)}/bookmark`,{method:'DELETE'});await refreshThenGo('lms-library');}
      else if(action==='read-notification'){
        await window.AH_API.request(`/api/lms/notifications/${encodeURIComponent(id)}/read`,{method:'POST',body:{}});
        await refreshThenGo('lms-notifications','Notifikasi ditandai sudah dibaca.',{},origin);
      }
      else if(action==='read-all'){
        await window.AH_API.request('/api/lms/notifications/read-all',{method:'POST',body:{}});
        await refreshThenGo('lms-notifications','Semua notifikasi ditandai sudah dibaca.',{},origin);
      }
      else if(action==='open-notification'){
        const note=data.notifications.find(item=>item.id===id);
        const destination=note && notificationTarget(note);
        if(!destination) throw new Error('Tujuan notifikasi sudah tidak tersedia.');
        if(!note.readAt){
          await window.AH_API.request(`/api/lms/notifications/${encodeURIComponent(id)}/read`,{method:'POST',body:{}});
          note.readAt=new Date().toISOString();
        }
        if(JSON.stringify(origin)===JSON.stringify(route())) go(destination.page,destination.options);
      }
      else if(action==='retry-lms'){await refreshThenGo(id,'',{},origin);}
      else if(action==='toggle-discussion'||action==='pin-discussion'){const d=data.discussions.find(x=>x.id===id);await window.AH_API.request(`/api/lms/discussions/${encodeURIComponent(id)}`,{method:'PUT',body:action==='toggle-discussion'?{isLocked:!d.isLocked}:{isPinned:!d.isPinned}});await refreshThenGo('lms-discussions');}
      else if(action==='delete-file'){if(!confirm('Hapus file yang tidak digunakan?'))return;await window.AH_API.request(`/api/lms/files/${encodeURIComponent(id)}`,{method:'DELETE'});await refreshThenGo('lms-files');}
    }catch(error){if(JSON.stringify(origin)===JSON.stringify(route()))showMessage(document.getElementById('lmsActionStatus'),error.message||'Tindakan tidak dapat diselesaikan.',true);}
  }
  function startCountdown(container){
    if(quizTimer)clearInterval(quizTimer);quizTimer=null;
    if(!activeAttempt||route().page!=='lms-quizzes'||!container.querySelector('#lmsCountdown'))return;
    const tick=()=>{
      const el=container.querySelector('#lmsCountdown');if(!el)return;
      const deadline=Date.parse(activeAttempt.endsAt) || Date.parse(activeAttempt.startedAt)+Number(activeAttempt.durationMinutes)*60000;
      const seconds=Math.max(0,Math.floor((deadline-Date.now())/1000));
      el.textContent=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
      if(seconds<=0){clearInterval(quizTimer);quizTimer=null;const form=container.querySelector('form[data-lms-form="quiz-submit"]');if(form){form.noValidate=true;handleForm(form);}}
    };
    quizTimer=setInterval(tick,1000);tick();
  }
  function changeCourse(event) {
    if (event.target.name!=='courseId') return;
    const form=event.target.closest('form[data-lms-form]');
    const offering=form?.elements.offeringId;
    if (!offering) return;
    const courseId=event.target.value;
    offering.innerHTML=offeringOptions(courseId);
    const questionRows=Array.from(form.querySelectorAll('[data-question-course]'));
    for (const row of questionRows) {
      row.hidden=row.dataset.questionCourse!==courseId;
      row.querySelector('input').disabled=row.hidden;
    }
    const emptyQuestions=form.querySelector('[data-no-course-questions]');
    if(emptyQuestions) emptyQuestions.hidden=questionRows.some(row=>!row.hidden);
  }
  function bind(container,api){
    base.bind(container,api);
    window.JWL_MULTI_FILE_PLAYGROUND?.bind(container);
    startCountdown(container);
    if(container.dataset.lmsBound==='1')return;
    container.dataset.lmsBound='1';
    container.addEventListener('submit',event=>{const form=event.target.closest('form[data-lms-form]');if(form){event.preventDefault();handleForm(form);}});
    container.addEventListener('click',async event=>{
      const button=event.target.closest('[data-lms-action]');
      if(!button || button.disabled)return;
      button.disabled=true;
      try { await handleAction(button.dataset.lmsAction,button.dataset.id); }
      finally { button.disabled=false; }
    });
    container.addEventListener('change',changeCourse);
  }
  HUB.render=render;HUB.bind=bind;HUB.contextLabel=contextLabel;HUB.isRouteValid=isRouteValid;
  window.JWL_LMS={version:'0.5.0',refresh,getData:()=>JSON.parse(JSON.stringify(data))};
  window.AH_LMS_VIEW=Object.freeze({refresh,getData:()=>data,getError:()=>loadError});
  if (boot?.authenticated) {
    try { await refresh(); }
    catch { return false; }
  }
  return true;
})();

window.AH_COURSE_LESSONS_READY = (async () => {
  'use strict';
  await window.AH_BACKEND_READY;
  await window.AH_ACADEMIC_READY;
  await window.AH_LMS_READY;
  const hub = window.JWL_ACADEMIC_HUB;
  const endpoint = '/api/course-lessons';
  if (!hub || !window.AH_API) return;

  const routeName = 'course-lessons';
  const base = { render: hub.render, bind: hub.bind, contextLabel: hub.contextLabel };
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
  const url = (courseId, meeting) => `${endpoint}/${encodeURIComponent(courseId)}/${meeting}`;
  const stamp = value => value ? new Date(value).toLocaleString('id-ID', {dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Jakarta'}) + ' WIB' : '';
  const decimal = value => Number(value).toLocaleString('id-ID', { maximumFractionDigits: 3 });
  const option = (id, label, current = null) => `<option value="${escape(id)}"${String(id) === String(current) ? ' selected' : ''}>${escape(label)}</option>`;
  const request = (path, body) => window.AH_API.request(path, body ? {method:'POST', body} : {});
  const states = new WeakMap();

  function renderHeader() {
    return `<section id="course-lessons-view" class="course-lessons" aria-labelledby="course-lesson-title">
      <header class="course-lesson-heading"><h1 id="course-lesson-title" tabindex="-1">Materi per pertemuan</h1>
      <p>Pilih mata kuliah untuk melihat topik RPS, materi dosen yang ditautkan, dan latihan tambahan yang tersedia.</p></header>
      <div id="course-lesson-catalog" aria-busy="true"><p role="status">Memuat daftar mata kuliah…</p></div>
      <div id="course-lesson-detail"></div>
    </section>`;
  }

  function describeMeeting(entry) {
    const status = entry.hasLesson ? 'Latihan tersedia'
      : entry.sourceRowCount > 1 ? 'Nomor berulang'
      : entry.sourceRowCount === 0 ? 'Topik belum terpetakan' : '';
    return `Pertemuan ${entry.meetingNo}${status ? ' · ' + status : ''}`;
  }

  function paintCatalog(view, catalog, route) {
    const holder = view.querySelector('#course-lesson-catalog');
    holder.setAttribute('aria-busy', 'false');
    if (!catalog.courses.length) {
      holder.innerHTML = '<p>Belum ada mata kuliah yang dapat kamu akses.</p>';
      return;
    }
    const chosen = catalog.courses.find(course => course.id === route.courseId)
      || catalog.courses.find(course => course.id === 'STAT2') || catalog.courses[0];
    const meeting = chosen.meetings.find(item => String(item.meetingNo) === String(route.itemId))
      || chosen.meetings.find(item => item.hasLesson) || chosen.meetings[0];
    const authored = chosen.meetings.filter(item => item.hasLesson).length;
    const linked = chosen.meetings.filter(item => item.linkedMaterialCount).length;
    holder.innerHTML = `<form class="course-lessons-selector" data-course-lesson-form="select">
      <label>Mata kuliah<select name="courseId">${catalog.courses.map(course => option(course.id, course.name, chosen.id)).join('')}</select></label>
      <label>Pertemuan<select name="meetingNo"${meeting ? '' : ' disabled'}>${chosen.meetings.map(item => option(item.meetingNo, describeMeeting(item), meeting?.meetingNo)).join('')}</select></label>
      <button class="course-lesson-action" type="submit"${meeting ? '' : ' disabled'}>Buka pertemuan</button>
      </form><p class="course-lesson-meta">${chosen.meetings.length} slot pertemuan · ${authored} dengan latihan tambahan · ${linked} dengan materi dosen yang ditautkan</p>
      ${meeting ? '' : '<p>Pemetaan RPS belum tersedia untuk mata kuliah ini.</p>'}`;
    return {course:chosen, meeting};
  }

  function renderSource(detail) {
    const {source} = detail;
    const href = source.url ? `<p><a href="${escape(source.url)}" target="_blank" rel="noopener">Buka ${escape(source.title)}${source.page ? `, halaman ${source.page}` : ''} (PDF)</a></p>` : '';
    return `<section class="course-lesson-section" aria-labelledby="course-rps-title"><h2 id="course-rps-title">Topik dari RPS</h2>${href}
      ${source.rows.length ? `<ul>${source.rows.map(row => `<li><strong>${escape(row.topic)}</strong>${row.week ? ` · Minggu ${escape(row.week)}` : ''}${row.learningOutcome ? `<p>${escape(row.learningOutcome)}</p>` : ''}</li>`).join('')}</ul>`
      : '<p>Topik pertemuan ini belum terpetakan dari RPS yang tersedia.</p>'}
      ${source.rows.length > 1 ? '<p>Nomor pertemuan ini muncul beberapa kali di RPS. Semua baris sumber ditampilkan.</p>' : ''}</section>`;
  }

  function renderMaterials(detail) {
    const linked = new Set(detail.materials.map(item => item.id));
    const available = detail.candidates.filter(item => !linked.has(item.id));
    return `<section class="course-lesson-section" aria-labelledby="course-material-title"><h2 id="course-material-title">Materi dosen</h2>
    ${detail.materials.length ? `<ul class="course-lesson-materials">${detail.materials.map(item => `<li><strong>${escape(item.title)}</strong>
      ${item.description ? `<p>${escape(item.description)}</p>` : ''}<div class="course-lesson-actions">
      ${item.attachmentUrl ? `<a href="${escape(item.attachmentUrl)}">Unduh lampiran</a>` : ''}
      ${item.externalUrl ? `<a href="${escape(item.externalUrl)}" target="_blank" rel="noopener">Buka referensi dosen</a>` : ''}
      ${item.canUnlink ? `<form data-course-lesson-form="unlink"><input type="hidden" name="materialId" value="${escape(item.id)}"><button class="course-lesson-action" type="submit" aria-label="Lepas tautan ${escape(item.title)}">Lepas tautan</button></form>` : ''}
      </div></li>`).join('')}</ul>` : '<p>Belum ada materi LMS yang ditautkan pada pertemuan ini.</p>'}
    ${detail.canManageMaterials ? `<nav class="course-lesson-actions" aria-label="Kelola materi LMS">
      <button type="button" class="course-lesson-action" data-course-lesson-lms>Buka ${detail.role === 'admin' ? 'ringkasan' : 'materi'} LMS</button>
      ${available.length ? `<form class="course-lessons-selector" data-course-lesson-form="link"><label>Pilih materi LMS yang sudah terbit<select name="materialId" required>${option('', 'Pilih materi')}${available.map(item => option(item.id,item.title)).join('')}</select></label><button class="course-lesson-action" type="submit">Tautkan materi</button></form>` : '<p>Materi yang bisa ditautkan akan muncul setelah dipublikasikan dari LMS.</p>'}</nav>` : ''}
    </section>`;
  }

  function renderFeedback(attempt) {
    const summary = attempt.type === 'quiz'
      ? `<strong>${attempt.score}/${attempt.maxScore}</strong> pertanyaan tepat · ${escape(stamp(attempt.submittedAt))}`
      : `<strong>${attempt.score}/${attempt.maxScore}</strong> kriteria tepat · Koefisien yang dikirim ${decimal(attempt.coefficient)} · ${escape(stamp(attempt.submittedAt))}`;
    return `<p>${summary}</p>
      <ul>${attempt.feedback.map(item => `<li><strong>${escape(item.criterion)} · ${item.correct ? 'Tepat' : 'Perlu ditinjau'}</strong><p>${escape(item.message)}</p></li>`).join('')}</ul>`;
  }

  function renderDataset(lesson) {
    if (!lesson.dataset) return '';
    return `<h3>Data sintetis</h3><p><a id="course-lesson-dataset" href="${escape(lesson.datasetUrl)}">Unduh data latihan CSV</a></p>
      <div class="course-lesson-table"><table><caption>Jam latihan dan skor kuis dari delapan peserta sintetis</caption><thead><tr><th scope="col">Peserta</th><th scope="col">Jam latihan</th><th scope="col">Skor kuis</th></tr></thead><tbody>
      ${lesson.dataset.rows.map(([name, hours, score]) => `<tr><th scope="row">${escape(name)}</th><td>${escape(hours)}</td><td>${escape(score)}</td></tr>`).join('')}</tbody></table></div>`;
  }

  function renderPracticeSection(lesson, canAttempt) {
    if (!lesson.practice) return '';
    if (lesson.practice.type === 'quiz') {
      const questions = lesson.practice.questions || [];
      return `<section class="course-lesson-section" aria-labelledby="course-exercise-title"><h2 id="course-exercise-title">Cek konsep</h2>
        ${lesson.practice.instruction ? `<p>${escape(lesson.practice.instruction)}</p>` : ''}
        <p class="course-lesson-meta">Hasil latihan masuk ke riwayat pribadi dan terpisah dari nilai resmi mata kuliah.</p>
        ${canAttempt ? `<form id="course-lesson-practice" class="course-lesson-quiz" data-course-lesson-form="attempt">
          ${questions.map((item, index) => `<fieldset class="course-lesson-question"><legend>${index + 1}. ${escape(item.prompt)}</legend>
            ${item.choices.map(([key, label]) => `<label class="course-lesson-choice"><input type="radio" name="${escape(item.id)}" value="${escape(key)}" required><span>${escape(label)}</span></label>`).join('')}
          </fieldset>`).join('')}
          <button class="course-lesson-action" type="submit">Periksa jawaban</button></form>`
        : '<p>Mahasiswa mengirim jawaban dari portal belajar.</p>'}
        <div id="course-lesson-history"></div></section>`;
    }
    return `<section class="course-lesson-section" aria-labelledby="course-exercise-title"><h2 id="course-exercise-title">Latihan interpretasi</h2>
      <p>${escape(lesson.practice.question)}</p><p class="course-lesson-meta">Hasil latihan masuk ke riwayat pribadi dan terpisah dari nilai resmi mata kuliah.</p>
      ${canAttempt ? `<form id="course-lesson-practice" class="course-lesson-practice" data-course-lesson-form="attempt"><label>Koefisien Pearson (r)<input name="coefficient" inputmode="decimal" placeholder="Tiga angka desimal" maxlength="40" required></label>
      <label>Interpretasi<select name="interpretation" required>${option('', 'Pilih interpretasi')}${lesson.practice.interpretations.map(([key, label]) => option(key, label)).join('')}</select></label>
      <label>Kesimpulan<select name="claim" required>${option('', 'Pilih kesimpulan')}${lesson.practice.claims.map(([key,label]) => option(key,label)).join('')}</select></label>
      <button class="course-lesson-action" type="submit">Periksa jawaban</button></form>` : '<p>Mahasiswa mengirim jawaban dari portal belajar.</p>'}
      <div id="course-lesson-history"></div></section>`;
  }

  function renderPilot(detail) {
    const {lesson, review} = detail;
    if (!lesson) return '<section class="course-lesson-section"><h2>Latihan tambahan</h2><p>Latihan belum tersedia untuk pertemuan ini.</p></section>';
    const canAttempt = detail.role === 'learner';
    const reviewLabel = review.approved ? `Ditinjau oleh ${review.reviewedBy || 'pengelola akademik'}`
      : review.reviewedAt ? 'Tinjauan tercatat. Latihan ini belum disetujui.' : 'Latihan tambahan ini belum ditinjau pengampu';
    return `<section class="course-lesson-section" aria-labelledby="course-pilot-title"><p class="course-lesson-meta">Latihan tambahan · Versi ${escape(lesson.version)}</p>
      <h2 id="course-pilot-title">${escape(lesson.title)}</h2><p>${escape(lesson.provenance)}</p><p><strong>${escape(reviewLabel)}</strong>${review.reviewedAt ? ` · ${escape(stamp(review.reviewedAt))}` : ''}</p>
      ${review.note ? `<p>${escape(review.note)}</p>` : ''}
      ${detail.canReview ? `<form class="course-lesson-review" data-course-lesson-form="approval"><fieldset><legend>Tinjau versi ${escape(lesson.version)}</legend><label>Keputusan<select name="approved">${option('false','Belum disetujui',String(review.approved))}${option('true','Sudah saya tinjau',String(review.approved))}</select></label><label>Catatan untuk mahasiswa<textarea name="note" maxlength="1000" rows="2">${escape(review.note)}</textarea></label><button class="course-lesson-action" type="submit">Simpan tinjauan</button></fieldset></form>` : ''}
      <p>${escape(lesson.objective)}</p>${lesson.sections.map(section => `<h3>${escape(section.title)}</h3><p>${escape(section.text)}</p>`).join('')}
      ${lesson.pptUrl ? `<p><a id="course-lesson-ppt" href="${escape(lesson.pptUrl)}">Unduh slide dosen (PPTX)</a></p>` : ''}
      ${lesson.formula ? `<p class="course-lesson-formula">${escape(lesson.formula)}</p>` : ''}
      ${renderDataset(lesson)}</section>
      ${renderPracticeSection(lesson, canAttempt)}`;
  }

  function paintHistory(view, detail, latest = null) {
    const holder = view.querySelector('#course-lesson-history');
    if (!holder || detail.role !== 'learner') return;
    const unit = detail.lesson?.practice?.type === 'quiz' ? 'pertanyaan' : 'kriteria';
    holder.innerHTML = `${renderFeedbackLatest(latest)}<h3>Riwayat latihan</h3>${detail.attempts.length
      ? detail.attempts.map(attempt => `<details><summary>${escape(stamp(attempt.submittedAt))} · ${attempt.score}/${attempt.maxScore} ${unit} · Versi ${escape(attempt.version)}</summary>${renderFeedback(attempt)}</details>`).join('')
      : '<p>Belum ada percobaan yang disimpan.</p>'}`;
  }

  function renderFeedbackLatest(latest) {
    return latest ? `<div class="course-lesson-result"><h3 tabindex="-1">Umpan balik percobaan ini</h3>${renderFeedback(latest)}</div>` : '';
  }

  function paintDetail(view, detail) {
    view.querySelector('#course-lesson-detail').innerHTML = `<p class="course-lesson-meta">${escape(detail.course.name)} · Pertemuan ${escape(detail.meetingNo)}</p>
      <p id="course-lesson-status" role="status" tabindex="-1"></p>${renderSource(detail)}${renderMaterials(detail)}${renderPilot(detail)}`;
    states.get(view).detail = detail;
    paintHistory(view, detail);
  }

  function showError(view, error) {
    const holder = view.querySelector('#course-lesson-detail');
    view.querySelector('#course-lesson-catalog').setAttribute('aria-busy','false');
    holder.innerHTML = `<p role="alert">${escape(error.message || 'Materi belum dapat dimuat.')}</p>
      <button type="button" class="course-lesson-action" data-course-lesson-reload>Coba lagi</button>`;
  }

  async function load(view, route) {
    try {
      const catalog = await request(endpoint);
      if (!view.isConnected) return;
      const selection = paintCatalog(view,catalog,route);
      if (!selection?.meeting) return;
      const holder = view.querySelector('#course-lesson-detail');
      holder.innerHTML = '<p role="status">Memuat pertemuan…</p>';
      const detail = await request(url(selection.course.id, selection.meeting.meetingNo));
      if (view.isConnected) paintDetail(view,detail);
    } catch (error) {
      if (view.isConnected) showError(view,error);
    }
  }

  function navigate(courseId, itemId = null) {
    window.JWL_APP_API?.navigateAcademic(routeName,{courseId,itemId,push:false,focus:false});
    document.querySelector('#course-lesson-title')?.focus();
  }

  function bindView(view, route) {
    states.set(view, {detail:null});
    void load(view,route);
    view.addEventListener('change', event => {
      if (event.target.closest('[data-course-lesson-form="select"]') && event.target.name === 'courseId') navigate(event.target.value);
    });
    view.addEventListener('click', event => {
      if (event.target.closest('[data-course-lesson-reload]')) void load(view,route);
      if (event.target.closest('[data-course-lesson-lms]')) {
        const detail = states.get(view).detail;
        const page = detail.role === 'admin' ? 'lms-overview' : 'lms-materials';
        window.JWL_APP_API?.navigateAcademic(page,{courseId:detail.course.id});
      }
    });
    view.addEventListener('submit', async event => {
      const form = event.target.closest('[data-course-lesson-form]');
      if (!form) return;
      event.preventDefault();
      const action = form.dataset.courseLessonForm;
      const body = Object.fromEntries(new FormData(form));
      if (action === 'select') { navigate(body.courseId,body.meetingNo); return; }
      const state = states.get(view);
      const detail = state.detail;
      const status = view.querySelector('#course-lesson-status');
      const button = form.querySelector('[type="submit"]');
      button.disabled = true;
      status.textContent = 'Menyimpan…';
      const path = url(detail.course.id,detail.meetingNo);
      let savedAttempt = false;
      try {
        if (action === 'attempt') {
          const isQuiz = detail.lesson?.practice?.type === 'quiz';
          const payload = isQuiz ? { answers: body } : body;
          const fingerprint = JSON.stringify(payload);
          if (fingerprint !== state.pendingInput) {
            state.pendingInput = fingerprint;
            state.pendingId = Array.from(window.crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2,'0')).join('');
          }
          const result = await request(`${path}/attempts`,{...payload,requestId:state.pendingId});
          state.pendingInput = null;
          detail.attempts = result.attempts;
          paintHistory(view,detail,result.attempt);
          const unit = isQuiz ? 'pertanyaan' : 'kriteria';
          status.textContent = `Percobaan disimpan. ${result.attempt.score} dari ${result.attempt.maxScore} ${unit} tepat.`;
          form.reset();
          savedAttempt = true;
        } else if (action === 'approval') {
          const data = await request(`${path}/approval`,{...body,approved:body.approved === 'true'});
          paintDetail(view,{...detail,review:data.review});
          view.querySelector('#course-lesson-status').textContent = 'Tinjauan disimpan.';
        } else {
          const data = await request(`${path}/materials`,{...body,linked:action === 'link'});
          paintDetail(view,data);
          view.querySelector('#course-lesson-status').textContent = action === 'link' ? 'Materi ditautkan.' : 'Tautan materi dilepas.';
        }
      } catch (error) {
        status.textContent = error.message || 'Perubahan belum dapat disimpan.';
      } finally {
        button.disabled = false;
        if (view.isConnected) view.querySelector(savedAttempt ? '.course-lesson-result h3' : '#course-lesson-status')?.focus();
      }
    });
  }

  hub.render = route => {
    const original = base.render(route);
    if (route.page !== routeName || !window.JWL_ROLE_PORTAL?.getUser()) return original;
    return renderHeader();
  };
  hub.bind = (container,api) => {
    base.bind(container,api);
    const view = container.querySelector('#course-lessons-view');
    if (view && !states.has(view)) bindView(view,api.currentRoute);
  };
  hub.contextLabel = route => route.page === routeName ? 'Materi per pertemuan' : base.contextLabel(route);
  window.JWL_COURSE_LESSONS = Object.freeze({routeName});
})();

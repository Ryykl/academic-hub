(() => {
  'use strict';

  const activityApi = window.AH_ACADEMIC_ACTIVITY;
  const campusCalendar = window.AH_UNPAM_CALENDAR;
  const safe = window.AH_ESCAPE_HTML;

  function render({ title, route, range, renderRow, heading, refreshActivityButton, notice }) {
    const now = Date.now();
    const start = route.startDate || activityApi.dateKey(now);
    const end = route.endDate || activityApi.dateKey(now + 27 * activityApi.dayLength);
    const kinds = ['Kuliah','Tenggat tugas','Tenggat revisi','Kuis dibuka','Tenggat kuis','Asesmen','Agenda'];
    if (campusCalendar) kinds.push(activityApi.campusKind);
    const filter = kinds.includes(route.activityKind) ? route.activityKind : '';
    const campusOnly = filter === activityApi.campusKind;
    const fullSemester = campusOnly && start === campusCalendar.startDate && end === campusCalendar.endDate;
    const campusSource = campusCalendar ? `<div class="p1-campus-source">
        <div><h2>${safe(campusCalendar.campus)} · ${safe(campusCalendar.semester)}</h2>
          <p>Tanggal mengikuti poster kampus dan bisa berubah.</p></div>
        <div class="p1-activity-controls">
          <button type="button" class="p1-control" data-rp-campus-range="${fullSemester ? 'upcoming' : 'semester'}">${fullSemester ? 'Lihat 28 hari ke depan' : 'Lihat satu semester'}</button>
          <a class="p1-control" href="${safe(campusCalendar.poster)}" target="_blank" rel="noopener" aria-label="Lihat poster asli kalender UNPAM di tab baru">Lihat poster asli</a>
        </div>
      </div>` : '';
    const grouped = new Map();
    range(start, end, campusOnly).filter(item => !filter || item.kind === filter).forEach(item => {
      const key = activityApi.dateKey(item.timestamp);
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key).push(item);
    });
    return heading +
      `<section id="p1-calendar" class="p1-activity-panel" aria-label="${title}">
        ${campusSource}
        <form class="p1-calendar-filter" data-rp-calendar><label>Dari<input class="academic-input" type="date" name="startDate" required value="${safe(start)}"></label>
          <label>Sampai<input class="academic-input" type="date" name="endDate" required value="${safe(end)}"></label>
          <label>Jenis agenda<select class="academic-select" name="activityKind"><option value="">Semua jenis</option>${kinds.map(kind => `<option ${kind === filter ? 'selected' : ''}>${kind}</option>`).join('')}</select></label>
          <button type="submit" class="p1-control">Terapkan filter</button>${campusOnly ? '' : refreshActivityButton}
          <p class="rp-error" data-rp-calendar-error role="alert" hidden></p>
        </form>
        ${campusOnly ? '' : notice}
        ${[...grouped].map(([key, items]) => `<section class="p1-activity-group"><h2>${safe(activityApi.formatDate(activityApi.instant(key)))}</h2><ul class="p1-activity-list">${items.map(renderRow).join('')}</ul></section>`).join('') || '<p>Belum ada agenda pada rentang tanggal ini.</p>'}
        </section>`;
  }

  window.AH_CALENDAR_VIEW = Object.freeze({ render });
})();

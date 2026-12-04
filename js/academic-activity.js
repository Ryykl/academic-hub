(() => {
  'use strict';

  const dayLength = 86_400_000;
  const timeZone = 'Asia/Jakarta';
  const campusKind = 'Agenda kampus';
  const dateKeyFormatter = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
  const dateFormatter = new Intl.DateTimeFormat('id-ID', { timeZone, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const timeFormatter = new Intl.DateTimeFormat('id-ID', { timeZone, hour: '2-digit', minute: '2-digit' });
  const statuses = { not_submitted: 'Belum dikumpulkan', submitted: 'Terkumpul', revision_requested: 'Revisi diminta', graded: 'Sudah dinilai' };

  function dateKey(instant) {
    const parts = dateKeyFormatter.formatToParts(instant);
    const read = part => parts.find(entry => entry.type === part).value;
    return `${read('year')}-${read('month')}-${read('day')}`;
  }

  function instant(value, deadline = false) {
    if (!value) return null;
    const raw = String(value).trim().replace(' ', 'T');
    const normalized = /^\d{4}-\d{2}-\d{2}$/.test(raw)
      ? `${raw}T${deadline ? '23:59:59.999' : '00:00:00'}+07:00`
      : /(?:Z|[+-]\d{2}:?\d{2})$/i.test(raw) ? raw : `${raw}+07:00`;
    const result = Date.parse(normalized);
    return Number.isFinite(result) ? result : null;
  }

  function formatDate(value) { return dateFormatter.format(value); }
  function formatTime(value) { return `${timeFormatter.format(value)} WIB`; }

  function taskList({ user, state, lms, courses, now = Date.now() }) {
    const visible = new Set(courses.map(course => course.id));
    const assignmentIds = new Set((lms.assignments || []).map(item => item.id));
    const ownSubmissions = new Map((lms.submissions || []).filter(item => item.learnerId === user.id).map(item => [item.assignmentId, item]));
    const tasks = (lms.assignments || []).filter(item => item.status === 'published' || (user.role === 'learner' && ownSubmissions.has(item.id))).map(item => {
      const submission = ownSubmissions.get(item.id);
      const status = item.learnerStatus || (submission?.revisionRequested ? 'revision_requested' : submission?.status === 'graded' ? 'graded' : submission ? 'submitted' : 'not_submitted');
      const deadline = user.role === 'learner' ? item.effectiveDueAt || submission?.revisionDueAt || item.dueAt : item.dueAt;
      const timestamp = instant(deadline, true);
      const needsWork = status === 'not_submitted' || status === 'revision_requested';
      const canSubmit = item.canSubmit ?? (item.status === 'published' && (item.allowLate || timestamp === null || timestamp >= now));
      return {
        id: `lms:${item.id}`, itemId: item.id, title: item.title, courseId: item.courseId, offeringId: item.offeringId,
        kind: status === 'revision_requested' ? 'Tenggat revisi' : 'Tenggat tugas', status: user.role === 'learner' ? statuses[status] : '',
        needsWork, canSubmit,
        detail: user.role === 'learner' && needsWork && !canSubmit ? 'Pengumpulan ditutup' : '',
        timestamp, dateOnly: /^\d{4}-\d{2}-\d{2}$/.test(deadline || ''),
        page: 'lms-assignments'
      };
    });
    for (const item of state.assignments || []) {
      if (!visible.has(item.courseId) || item.status !== 'published' || !item.id) continue;
      if (item.lmsAssignmentId && assignmentIds.has(item.lmsAssignmentId)) continue;
      const submission = (state.submissions || []).find(row => row.kind === 'assignment' && row.itemId === item.id && row.userId === user.id);
      const grade = (state.grades || []).find(row => row.itemId === item.id && row.userId === user.id);
      const status = grade ? 'graded' : submission ? 'submitted' : 'not_submitted';
      tasks.push({
        id: `portal:${item.id}`, itemId: item.id, title: item.title, courseId: item.courseId,
        kind: 'Tenggat tugas', status: user.role === 'learner' ? statuses[status] : '', needsWork: status === 'not_submitted',
        canSubmit: status === 'not_submitted', timestamp: instant(item.dueDate, true), dateOnly: /^\d{4}-\d{2}-\d{2}$/.test(item.dueDate || ''),
        page: user.role === 'learner' ? 'assignments' : 'lecturer-assignments'
      });
    }
    return [...new Map(tasks.map(task => [task.id, task])).values()];
  }

  function week(tasks, now = Date.now()) {
    const end = instant(dateKey(now)) + (7 * dayLength);
    const groups = { overdue: [], week: [], undated: [], later: [], history: [] };
    for (const item of tasks) {
      let group;
      if (!item.needsWork || !item.canSubmit) group = 'history';
      else if (item.timestamp === null) group = 'undated';
      else if (item.timestamp < now) group = 'overdue';
      else group = item.timestamp < end ? 'week' : 'later';
      groups[group].push(item);
    }
    Object.values(groups).forEach(rows => rows.sort((a,b) => (a.timestamp ?? Infinity) - (b.timestamp ?? Infinity) || a.title.localeCompare(b.title, 'id')));
    return groups;
  }

  function classDates(options, from, until) {
    const { academic, user } = options;
    const own = new Set((academic.academicEnrollments || []).filter(row => row.status === 'active' && row.learner_id === user.id).map(row => row.offering_id));
    const offerings = new Map((academic.offerings || []).filter(row => row.term_status !== 'archived' && (user.role === 'learner' ? own.has(row.id) : row.lecturer_id === user.id)).map(row => [row.id, row]));
    const terms = new Map((academic.terms || []).map(row => [row.id, row]));
    const rows = [];
    for (const schedule of academic.schedules || []) {
      const offering = offerings.get(schedule.offering_id);
      if (!offering) continue;
      const term = terms.get(offering.term_id);
      const starts = [schedule.start_date, term?.start_date].filter(Boolean).sort().at(-1);
      const ends = [schedule.end_date, term?.end_date].filter(Boolean).sort()[0];
      for (let day = from; day < until; day += dayLength) {
        const key = dateKey(day);
        const weekday = new Date(`${key}T00:00:00Z`).getUTCDay() || 7;
        if (weekday !== Number(schedule.day_of_week) || (starts && key < starts) || (ends && key > ends)) continue;
        const timestamp = instant(`${key}T${schedule.start_time}`);
        if (timestamp === null) continue;
        rows.push({ id: `class:${schedule.id}:${key}`, title: schedule.course_name || offering.course_name, courseId: offering.course_id,
          offeringId: offering.id, kind: 'Kuliah', timestamp, endTimestamp: instant(`${key}T${schedule.end_time}`), detail: schedule.room_code });
      }
    }
    return rows;
  }

  function campusDates(source, from, lastDay) {
    const rows = [];
    for (const [index, item] of (source?.events || []).entries()) {
      const startTimestamp = instant(item.date);
      const endTimestamp = instant(item.endDate || item.date);
      if (startTimestamp === null || endTimestamp === null || startTimestamp > lastDay || endTimestamp < from) continue;
      rows.push({
        id: `campus:${index}`,
        title: item.title,
        category: item.category,
        detail: item.detail,
        source: source.campus,
        kind: campusKind,
        timestamp: Math.max(from, startTimestamp),
        startTimestamp,
        endTimestamp: item.endDate ? endTimestamp : null,
        dateOnly: true
      });
    }
    return rows;
  }

  const byDateAndTitle = (a, b) => a.timestamp - b.timestamp || a.title.localeCompare(b.title, 'id');

  function calendar(options, tasks, fromDate, untilDate, campusOnly = false) {
    const { state, lms, courses, user, campusCalendar } = options;
    const from = instant(fromDate);
    const lastDay = instant(untilDate);
    if (from === null || lastDay === null || lastDay < from) return [];
    if (campusOnly) return campusDates(campusCalendar, from, lastDay).sort(byDateAndTitle);
    if (lastDay - from > 91 * dayLength) return [];
    const until = lastDay + dayLength;
    const visible = new Set(courses.map(course => course.id));
    const rows = [
      ...campusDates(campusCalendar, from, lastDay),
      ...classDates(options, from, until),
      ...tasks.filter(item => item.timestamp !== null)
    ];
    for (const item of state.calendarEvents || []) {
      if (item.courseId && item.courseId !== 'all' && !visible.has(item.courseId)) continue;
      rows.push({ id:`event:${item.id}`, title:item.title, courseId:item.courseId, kind:'Agenda', timestamp:instant(item.date), dateOnly:true, detail:item.description });
    }
    for (const item of state.assessments || []) {
      if (!visible.has(item.courseId) || item.status !== 'published') continue;
      rows.push({ id:`assessment:${item.id}`, itemId:item.id, title:item.title, courseId:item.courseId, kind:'Asesmen', timestamp:instant(item.date), dateOnly:true, page:user.role === 'learner' ? 'assessments' : 'lecturer-assessments' });
    }
    for (const item of lms.quizzes || []) {
      if (item.status !== 'published') continue;
      const shared = { itemId:item.id, title:item.title, courseId:item.courseId, offeringId:item.offeringId, page:'lms-quizzes' };
      if (item.availableFrom) rows.push({ ...shared, id:`quiz-open:${item.id}`, kind:'Kuis dibuka', timestamp:instant(item.availableFrom) });
      if (item.dueAt) rows.push({ ...shared, id:`quiz-due:${item.id}`, kind:'Tenggat kuis', timestamp:instant(item.dueAt, true) });
    }
    return [...new Map(rows.filter(item => item.timestamp !== null && item.timestamp >= from && item.timestamp < until).map(item => [item.id,item])).values()]
      .sort(byDateAndTitle);
  }

  window.AH_ACADEMIC_ACTIVITY = Object.freeze({ dayLength, campusKind, dateKey, instant, formatDate, formatTime, taskList, week, calendar });
})();

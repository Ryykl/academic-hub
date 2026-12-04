const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const context = vm.createContext({ window: {} });
const activitySource = fs.readFileSync(path.join(__dirname, '../js/academic-activity.js'), 'utf8');
vm.runInContext(activitySource, context, { filename: 'academic-activity.js' });
const activity = context.window.AH_ACADEMIC_ACTIVITY;
const ids = rows => Array.from(rows, row => row.id);

const beforeMidnight = Date.parse('2026-12-01T16:59:59Z');
const atMidnight = Date.parse('2026-12-01T17:00:00Z');
assert.equal(activity.dateKey(beforeMidnight), '2026-12-01');
assert.equal(activity.dateKey(atMidnight), '2026-12-02');
assert.equal(activity.instant('2026-12-02'), atMidnight);
assert.equal(activity.instant('2026-12-02', true), Date.parse('2026-12-02T16:59:59.999Z'));
assert.equal(activity.instant('2026-12-02T07:00'), Date.parse('2026-12-02T00:00:00Z'));
assert.equal(activity.instant('2026-12-02T07:00+08:00'), Date.parse('2026-12-01T23:00:00Z'));
assert.match(activity.formatTime(atMidnight), /WIB$/);
console.log('PASS Date boundaries and naive timestamps use Jakarta time, with explicit offsets respected');

function task(id, dueAt, values) {
  return { id, dueAt, status: 'published', title: 'Nama tugas sama', courseId: 'JWP', canSubmit: true, ...values };
}

const learner = { id: 'learner-one', role: 'learner' };
const teacher = { id: 'teacher-one', role: 'lecturer' };
const lms = {
  assignments: [
    task('open-overdue', '2026-12-01'),
    task('overdue-closed', '2026-12-01', { canSubmit: false }),
    task('submitted', '2026-12-02T08:00+07:00', { learnerStatus: 'submitted' }),
    task('revision', '2026-12-01', { effectiveDueAt: '2026-12-03T20:00+07:00', learnerStatus: 'revision_requested' }),
    task('upcoming', '2026-12-03', { offeringId: 'a' }),
    task('later', '2026-12-20'),
    task('undated', ''),
    task('draft', '2026-12-04', { status: 'draft' }),
  ],
  quizzes: [
    { id: 'quiz', title: 'Kuis SQL', courseId: 'JWP', status: 'published', availableFrom: '2026-12-02T01:00+07:00', dueAt: '2026-12-02T23:30+07:00', offeringId: 'a' },
    { id: 'draft-quiz', courseId: 'JWP', status: 'draft', dueAt: '2026-12-02' },
  ],
};
const portalTask = { title: 'Nama tugas sama', courseId: 'JWP', status: 'published', dueDate: '2026-12-03' };
const state = {
  assignments: [
    { ...portalTask, id: 'explicit-duplicate', lmsAssignmentId: 'upcoming' },
    { ...portalTask, id: 'same-name' },
    { ...portalTask, id: 'hidden-course', courseId: 'DSN' },
  ],
  calendarEvents: [
    { id: 'briefing', title: 'Arahan Lab', courseId: 'JWP', date: '2026-12-02T00:00+07:00' },
    { id: 'outside', title: 'Agenda mata kuliah lain', courseId: 'DSN', date: '2026-12-02' },
  ],
  assessments: [
    { id: 'assessment-one', title: 'Asesmen kelas', courseId: 'JWP', status: 'published', date: '2026-12-02' },
    { id: 'assessment-draft', courseId: 'JWP', status: 'draft', date: '2026-12-02' },
  ],
};

const offeredClass = { term_id: 'term', lecturer_id: teacher.id, course_id: 'JWP', course_name: 'Lab Java', term_status: 'active' };
const offers = [
  { ...offeredClass, id: 'a' },
  { ...offeredClass, id: 'b', lecturer_id: 'teacher-two' },
  { ...offeredClass, id: 'retired', term_id: 'old-term', term_status: 'archived' },
];
const academic = {
  terms: [{ id: 'term', start_date: '2026-12-02', end_date: '2026-12-08' }],
  offerings: offers,
  academicEnrollments: [
    { offering_id: 'a', learner_id: learner.id, status: 'active' },
    { offering_id: 'b', learner_id: 'learner-two', status: 'active' },
    { offering_id: 'retired', learner_id: learner.id, status: 'active' },
  ],
  schedules: offers.map(offer => ({
    id: 'schedule-' + offer.id, offering_id: offer.id, day_of_week: 3,
    start_time: '08:00', end_time: '10:00', room_code: 'Lab ' + offer.id,
  })),
};
const inputs = { user: learner, state, lms, courses: [{ id: 'JWP' }], academic };
const list = activity.taskList(inputs);
assert(ids(list).includes('lms:upcoming'));
assert(ids(list).includes('portal:same-name'));
assert(!ids(list).includes('portal:explicit-duplicate'));
assert(!ids(list).includes('portal:hidden-course'));
assert(!ids(list).includes('lms:draft'));
const revision = list.find(item => item.id === 'lms:revision');
assert.equal(revision.timestamp, Date.parse('2026-12-03T13:00:00Z'));
assert.equal(revision.kind, 'Tenggat revisi');
assert.equal(revision.status, 'Revisi diminta');
assert.equal(revision.itemId, 'revision');
assert.equal(revision.page, 'lms-assignments');
console.log('PASS Merge removes only explicit overlaps, keeps equal-title tasks and retains revision details and deep links');

const week = activity.week(list, atMidnight);
assert.deepEqual(ids(week.overdue), ['lms:open-overdue']);
assert.deepEqual(ids(week.undated), ['lms:undated']);
assert.deepEqual(ids(week.later), ['lms:later']);
assert.deepEqual(ids(week.history), ['lms:overdue-closed', 'lms:submitted']);
assert(ids(week.week).includes('lms:revision'));
assert(ids(week.week).includes('lms:upcoming'));
console.log('PASS Weekly queue distinguishes actionable overdue, current, future, undated and history');

const calendar = activity.calendar(inputs, list, '2026-12-02', '2026-12-09');
const classes = calendar.filter(item => item.kind === 'Kuliah');
assert.deepEqual(ids(classes), ['class:schedule-a:2026-12-02']);
assert.equal(classes[0].timestamp, Date.parse('2026-12-02T01:00:00Z'));
assert.equal(classes[0].detail, 'Lab a');
assert(ids(calendar).includes('quiz-open:quiz') && ids(calendar).includes('quiz-due:quiz') && ids(calendar).includes('event:briefing'));
assert(ids(calendar).includes('assessment:assessment-one') && !ids(calendar).includes('assessment:assessment-draft'));
assert(!ids(calendar).includes('event:outside') && !ids(calendar).includes('quiz-due:draft-quiz'));
assert.deepEqual(ids(activity.calendar({ ...inputs, user: teacher }, list, '2026-12-02', '2026-12-09')
  .filter(item => item.kind === 'Kuliah')), ['class:schedule-a:2026-12-02']);
assert.deepEqual(ids(activity.calendar(inputs, list, '2026-12-03', '2026-12-02')), []);
console.log('PASS Calendar limits schedules by section, teaching assignment and term and combines eligible dated activity');

const campusSource = fs.readFileSync(path.join(__dirname, '../js/unpam-calendar.js'), 'utf8');
vm.runInContext(campusSource, context, { filename: 'unpam-calendar.js' });
const campusCalendar = context.window.AH_UNPAM_CALENDAR;
const campusInputs = { ...inputs, campusCalendar };
const semester = activity.calendar(campusInputs, list, campusCalendar.startDate, campusCalendar.endDate, true);
assert.equal(semester.length, 76);
assert(semester.every(item => item.kind === activity.campusKind && item.source === 'UNPAM'));
assert.equal(activity.calendar(campusInputs, list, campusCalendar.startDate, campusCalendar.endDate).length, 0);
assert.deepEqual(Array.from(semester.filter(item => item.title === 'Pelaksanaan UTS susulan'), item => activity.dateKey(item.timestamp)),
  ['2026-10-29', '2026-10-31']);
assert.deepEqual(Array.from(semester.filter(item => item.title === 'Batas akhir Semester Gasal 2026/2027'), item => activity.dateKey(item.timestamp)),
  ['2027-02-05', '2027-02-06']);
assert(semester.some(item => item.title.startsWith('Cuti bersama') && activity.dateKey(item.timestamp) === '2026-12-24' && item.detail.includes('2025')));

const midExam = activity.calendar(campusInputs, list, '2026-12-16', '2026-12-17', true);
const uas = midExam.find(item => item.title === 'Pekan UAS');
assert.equal(activity.dateKey(uas.timestamp), '2026-12-16');
assert.equal(activity.dateKey(uas.startTimestamp), '2026-12-14');
assert.equal(activity.dateKey(uas.endTimestamp), '2026-12-19');
const crossYear = activity.calendar(campusInputs, list, '2027-01-02', '2027-01-03', true);
assert(crossYear.some(item => item.title === 'Pendaftaran UTS revisi dan UAS susulan atau revisi'));
assert(!activity.calendar(campusInputs, list, '2027-01-03', '2027-01-03', true)
  .some(item => item.title === 'Pendaftaran UTS revisi dan UAS susulan atau revisi'));
const combined = activity.calendar(campusInputs, list, '2026-12-02', '2026-12-09');
assert(combined.some(item => item.kind === 'Kuliah'));
assert(combined.some(item => item.kind === activity.campusKind));
console.log('PASS Campus dates work across the full semester, keep separate exam dates and retain visible overlapping ranges');

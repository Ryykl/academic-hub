'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const role = fs.readFileSync(path.join(root, 'js/role-portal.js'), 'utf8');
const slice = (start, end) => role.slice(role.indexOf(start), role.indexOf(end, role.indexOf(start)));
const learner = slice('  function renderWelcome(user) {', '  function renderMyLearning(user) {');
const lecturer = slice('  function renderLecturerDashboard(user) {', '  function renderLecturerCourses(user) {');
const checks = [
  ['Learner dashboard uses a functional Indonesian title', learner.includes('<h1>Dasbor belajar</h1>')],
  ['Learner dashboard shows the weekly work before the course list', learner.indexOf('${renderWeek(workflow)}') > -1 && learner.indexOf('${renderWeek(workflow)}') < learner.indexOf('id="courses"')],
  ['Learner dashboard has no decorative ticker or unsupported trend graphic', !learner.includes('ed-ticker') && !learner.includes('ed-stat-spark')],
  ['Learner dashboard displays recorded course and progress values immediately', learner.includes('${courses.length}') && learner.includes('${progress.pct}%')],
  ['Learner dashboard section titles and stats are localized', learner.includes('Ringkasan semester') && learner.includes('Beban studi') && learner.includes('Progres belajar')],
  ['Learner course action remains functional and localized', learner.includes('data-rp-open-course=') && learner.includes('Buka kelas')],
  ['Learner dashboard links to materials, the LMS, and assessments', learner.includes('data-rp-go="materials"') && learner.includes('data-rp-go="lms-assignments"') && learner.includes('data-rp-go="assessments"')],
  ['Learner agenda opens the calendar, planner and individual activity routes', learner.includes('data-rp-go="calendar"') && learner.includes('data-rp-go="planner"') && learner.includes('${activityAttributes(item)}')],
  ['Lecturer dashboard uses a role-specific teaching title', lecturer.includes('Ringkasan<br>pengajaran <span>Anda.</span>')],
  ['Lecturer dashboard hero description is operational, not motivational', lecturer.includes('Pantau mata kuliah yang diampu, aktivitas kelas, materi terbit, dan pekerjaan penilaian.')],
  ['Lecturer dashboard removes generic motivational headline', !lecturer.includes("Make room<br>for what's")],
  ['Lecturer dashboard ticker uses factual section labels', lecturer.includes('MATA KULIAH') && lecturer.includes('PENILAIAN') && !lecturer.includes('GUIDE WITH INTENTION')],
  ['Lecturer dashboard stats use Indonesian labels', lecturer.includes('Mata kuliah diampu') && lecturer.includes('Mahasiswa aktif') && lecturer.includes('Menunggu penilaian')],
  ['Lecturer dashboard course action remains functional and localized', lecturer.includes('data-rp-open-course=') && lecturer.includes('Buka ruang pengajaran')],
  ['Lecturer quick links remain connected to existing routes', lecturer.includes('data-rp-go="lms-materials"') && lecturer.includes('data-rp-go="lms-assignments"') && lecturer.includes('data-rp-go="lecturer-assessments"')],
  ['Lecturer dashboard opens the LMS review queue and the official gradebook', lecturer.includes('data-rp-go="lms-assignments">Buka daftar penilaian') && lecturer.includes('data-rp-go="lecturer-gradebook">Buka buku nilai')],
  ['Lecturer hero progress uses submission review semantics', lecturer.includes("progressLabel:'PENGUMPULAN DINILAI'") && lecturer.includes("metricLabel:'Mahasiswa aktif'")],
  ['Shared visual labels are contextual rather than learner-only', role.includes('options.progressLabel') && role.includes('options.metricLabel') && role.includes('options.nextLabel')],
];
let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (!ok) failed++;
}
console.log(`Dashboard copy cleanup: ${checks.length - failed}/${checks.length} PASS`);
if (failed) process.exit(1);

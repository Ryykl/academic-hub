const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
let checks = 0;
const assert = (condition, message) => {
  checks += 1;
  if (!condition) throw new Error(`FAIL ${message}`);
  console.log(`PASS ${message}`);
};
const match = read('js/course-data.js').match(/window\.JWL_COURSE_DATA\s*=\s*(\[[\s\S]*\])\s*;/);
assert(Boolean(match), 'Adaptive course data remains parseable');
const chapters = JSON.parse(match[1]);
const rolePortal = read('js/role-portal.js');
const app = read('js/app.js');
const backend = read('backend_server.py');
const progress = read('learning_progress.py');
assert(rolePortal.includes("stat('MODUL KURIKULUM',curriculumCount"), 'Learner dashboard reports curriculum modules separately from lecturer materials');
assert(rolePortal.includes('publishedMaterialCount} materi tambahan dosen dipublikasikan'), 'Published lecturer materials remain a separate metric');
assert(rolePortal.includes('window.JWL_COURSE_DATA.length'), 'Java Web course card derives module count from active curriculum data');
assert(rolePortal.includes('const curriculumTotal = curriculumSteps.length'), 'Learner progress total derives from actual Learning Steps');
assert(!rolePortal.includes('Math.min(12, meta.completed.length)'), 'Old fixed 12-step progress cap is removed');
assert(app.includes('normalizeCompletedKey') && app.includes('lastActiveStepId'), 'Learning progress migration supports stable step identifiers');
assert(app.includes('currentIndexForLegacy'), 'Legacy numeric progress is mapped through legacyIndex');
assert(app.includes('if (meta.chapterLastStep[id] !== undefined) continue;'), 'Legacy chapter-last-step pointers remain available for unchanged Modules 01–08');
assert(app.includes('chapter-path-profile') && app.includes('chapter.level'), 'Chapter detail displays difficulty, path length, and estimated time');
assert(backend.includes('learning_progress.save_operation') && progress.includes('lastActiveStepId') && progress.includes('chapterLastStepIds'), 'Backend progress operations preserve stable completion and navigation identifiers');
const expected = {9:11,10:11,11:10,12:10,13:11,14:11,15:13,16:12,17:12,18:12,19:9,20:16,21:16};
for (const [id, count] of Object.entries(expected)) {
  const chapter = chapters.find(item => item.id === Number(id));
  assert(chapter.steps.length === count, `Module ${id} has ${count} complexity-adjusted steps`);
  assert(Boolean(chapter.level) && Boolean(chapter.pathRationale), `Module ${id} documents its complexity rationale`);
}
const mod9 = chapters.find(item => item.id === 9);
const legacy4 = mod9.steps.findIndex(step => step.legacyIndex === 4);
assert(legacy4 > 4 && mod9.steps[legacy4].id === 'm09-s05', 'Legacy Module 09 step 05 maps to its original identity after inserted deep dives');
const normalized = new Set(['9:4'].map(key => {
  const [chapterId, legacyIndex] = key.split(':').map(Number);
  const chapter = chapters.find(item => item.id === chapterId);
  const index = chapter.steps.findIndex(step => step.legacyIndex === legacyIndex);
  return `${chapterId}:${chapter.steps[index].id}`;
}));
assert(normalized.has('9:m09-s05'), 'Legacy completed step resolves to the stable step key');
console.log(`CURRICULUM DASHBOARD + ADAPTIVE PATH: ${checks}/${checks} PASS`);

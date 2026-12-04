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
assert(Boolean(match), 'Course data array remains parseable');
const chapters = JSON.parse(match[1]);
assert(chapters.length === 21, 'All 21 chapter identities remain present');
assert(chapters.map(c => c.id).join(',') === Array.from({length:21},(_,i)=>i+1).join(','), 'Chapter IDs and order remain 01–21');
const byId = new Map(chapters.map(chapter => [chapter.id, chapter]));
const expected = new Map([[3,12],[4,10],[5,10],[6,10],[7,10]]);
for (const [id, count] of expected) {
  const chapter = byId.get(id);
  assert(Array.isArray(chapter?.steps) && chapter.steps.length === count, `Chapter ${id} retains ${count} reviewed Learning Steps`);
}
const adaptiveCounts = new Map([[9,11],[10,11],[11,10],[12,10],[13,11],[14,11],[15,13],[16,12],[17,12],[18,12],[19,9],[20,16],[21,16]]);
for (let id = 8; id <= 21; id++) {
  const chapter = byId.get(id);
  const expectedCount = id === 8 ? 9 : adaptiveCounts.get(id);
  assert(Array.isArray(chapter?.steps) && chapter.steps.length === expectedCount, `Chapter ${id} contains ${expectedCount} adaptive Learning Steps`);
}
const activeSteps = chapters.reduce((sum, chapter) => sum + (chapter.steps?.length || 0), 0);
assert(activeSteps === 227, 'Full curriculum contains 227 active Learning Steps');
const nine = [
  '1 · Orientasi dan konteks','2 · Learning Objectives','3 · Materi Dosen',
  '4 · Pelengkap RPS','5 · Demonstrasi','6 · Guided Practice',
  '7 · Independent Practice','8 · Knowledge Check','9 · Summary & Completion'
];
for (let id = 8; id <= 21; id++) {
  const components = new Set(byId.get(id).steps.map(step => step.component));
  assert(nine.every(label => components.has(label)), `Chapter ${id} has the complete nine-component design`);
}
for (let id = 9; id <= 21; id++) {
  const chapter = byId.get(id);
  assert(Boolean(chapter.level) && chapter.complexityScore >= 1 && chapter.complexityScore <= 4, `Chapter ${id} has an explicit complexity profile`);
  assert(Boolean(chapter.pathRationale) && chapter.estimatedMinutes > 0, `Chapter ${id} has a path rationale and estimated duration`);
  assert(chapter.steps.every(step => Boolean(step.id)), `Chapter ${id} has stable step identifiers`);
}
const steps = chapters.flatMap(chapter => chapter.steps || []);
const blocks = steps.flatMap(step => step.blocks || []);
const snippets = blocks.filter(block => block.type === 'snippet');
const quizzes = chapters.filter(chapter => chapter.id >= 3).flatMap(chapter => (chapter.steps || []).flatMap(step => step.blocks || []).filter(block => block.type === 'quiz'));
const multiFiles = blocks.filter(block => block.type === 'multi-file');
assert(snippets.length >= 68, 'All original source snippets and adaptive deep-dive examples remain in the full curriculum');
assert(snippets.filter(block => block.language === 'php').length === 24, 'All 24 PHP source snippets are preserved');
assert(snippets.filter(block => block.language === 'html').length >= 2, 'Original HTML source snippets remain present');
assert(snippets.every(block => block.execution === 'display-only' && block.sourceStatus && block.sourceRef), 'Source snippets retain explicit provenance and read-only status');
assert(quizzes.length === 19, 'All active modules 03–21 include knowledge checks');
assert(quizzes.every(block => Array.isArray(block.questions) && block.questions.length >= 4), 'Knowledge checks contain at least four questions');
assert(quizzes.every(block => block.questions.every(q => Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length)), 'All knowledge-check answer indices are valid');
assert(multiFiles.length >= 43, 'Multi-file practice workspaces are integrated throughout the curriculum');
for (let id = 9; id <= 19; id++) {
  const count = byId.get(id).steps.flatMap(step => step.blocks || []).filter(block => block.type === 'multi-file').length;
  assert(count >= 3, `Chapter ${id} has demonstration, guided, and independent multi-file practice`);
}
for (const id of [20,21]) {
  const external = byId.get(id).steps.flatMap(step => step.blocks || []).filter(block => block.type === 'multi-file' && block.mode === 'external');
  assert(external.length >= 2, `Chapter ${id} has Java/JSP external source workspaces`);
}
const app = read('js/app.js');
assert(app.includes("if (block.type === 'snippet') return renderSnippetBlock(block, key, index);"), 'Learning renderer retains source snippet support');
assert(app.includes("if (block.type === 'multi-file')"), 'Learning renderer supports reusable Multi-File blocks');
assert(app.includes('JWL_MULTI_FILE_PLAYGROUND?.bind'), 'Lesson event binding activates Multi-File controls');
assert(read('index.html').indexOf('js/multi-file-playground.js') < read('index.html').indexOf('js/app.js'), 'Multi-File runtime loads before the Learning Engine');
const mfp = read('js/multi-file-playground.js');
assert(mfp.includes("'java'") && mfp.includes("'jsp'"), 'External workspace accepts Java and JSP source files');
assert(mfp.includes('state.sourceOnly') && mfp.includes('Runtime eksternal diperlukan'), 'External source mode clearly separates editing from execution');
assert(mfp.includes('data-mfp-copy') && mfp.includes('copyActiveFile'), 'External source mode supports copying the active file');
assert(mfp.includes("if (state.sourceOnly) return;"), 'External Java/JSP workspace does not pretend to run in the browser');
assert(fs.existsSync(path.join(root,'docs/SOURCE_MAPPING_M01_21.md')), 'Complete source mapping document exists');
assert(fs.existsSync(path.join(root,'docs/SOURCE_AUDIT_M09_21.md')), 'Module 09–21 source audit document exists');
const pptDir = path.join(root,'sources/ppt/java-web');
assert(fs.readdirSync(pptDir).filter(name=>name.toLowerCase().endsWith('.pptx')).length === 21, 'All 21 original Java Web PPT sources are embedded');
console.log(`FULL CURRICULUM INTEGRATION: ${checks}/${checks} PASS`);

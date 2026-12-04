const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const courseSource = fs.readFileSync(path.join(root, 'js/course-data.js'), 'utf8');
const baseline = JSON.parse(fs.readFileSync(path.join(root, 'sources/learning_steps/baseline_v0.9.12_modules_01_08.json'), 'utf8'));
const match = courseSource.match(/window\.JWL_COURSE_DATA\s*=\s*(\[[\s\S]*\])\s*;/);
if (!match) throw new Error('Course data array not found');
const current = JSON.parse(match[1]).filter(chapter => chapter.id <= 8);
if (JSON.stringify(current) !== JSON.stringify(baseline.modules)) {
  throw new Error('Modules 01–08 differ from the v0.9.12 preservation baseline');
}
console.log('PASS Modules 01–08 are byte-structure equivalent to the v0.9.12 curriculum objects');

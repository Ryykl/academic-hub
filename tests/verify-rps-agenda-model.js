const assert = require('node:assert/strict');
global.window = global;
require('../js/academic-data.js');
require('../js/rps-agenda.js');
const fs = require('node:fs');
const courses = global.ACADEMIC_DATA.courses;
const academicHubSource = fs.readFileSync('js/academic-hub.js', 'utf8');
const rolePortalSource = fs.readFileSync('js/role-portal.js', 'utf8');
for (const course of courses) {
  assert.equal(global.AH_RPS_AGENDA.expectedCount(course), Number(course.sks) * 7,
    `${course.id}: agenda slots must follow 7 × SKS`);
}
const jwp = courses.find(course => course.id === 'JWP');
const slots = global.AH_RPS_AGENDA.slots(jwp);
const summary = global.AH_RPS_AGENDA.summary(jwp);
assert.equal(slots.length, 21, 'JWP 3 SKS must expose 21 agenda slots');
assert.equal(summary.sourceRows, 20, 'JWP source rows are preserved, including the duplicated source number');
assert.deepEqual(summary.missing, [7, 14], 'Unmapped RPS slots must remain visible');
assert.deepEqual(summary.duplicate, [10], 'Duplicated source meeting 10 must be flagged');
assert.equal(slots[9].entries.length, 2, 'Both meeting-10 source rows must be preserved');
assert.match(slots[20].entries[0][3], /CRUD/i, 'Meeting 21 CRUD source row must be present');
assert.match(academicHubSource, /agendaSlots\(c\)\.map\(slot/, 'Curriculum Mapping renders normalized agenda slots');
assert.match(rolePortalSource, /expectedAgendaCount\(c\)/, 'My Learning uses SKS-derived agenda counts');
for (const no of [5, 9, 11, 15, 18, 21]) {
  assert.ok(slots[no - 1].entries.length, `Restored merged-cell row for meeting ${no} must be present`);
}
console.log('RPS agenda model: PASS');
console.log(JSON.stringify({courses: courses.length, jwp: summary}, null, 2));

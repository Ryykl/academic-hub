'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '..', 'js', 'navigation-preferences.js'), 'utf8');
const values = new Map();
const localStorage = {
  getItem(key) { return values.has(key) ? values.get(key) : null; },
  setItem(key, value) { values.set(key, String(value)); },
  removeItem(key) { values.delete(key); }
};
const window = {};
vm.runInNewContext(source, { window, localStorage, encodeURIComponent, JSON, Object, Array, Set, String, Number });
const prefs = window.AH_NAV_PREFERENCES;
assert.ok(prefs, 'Navigation preferences API is exposed');
const keyA = prefs.key('user-a', 'learner', 'academic');
const keyB = prefs.key('user-a', 'lecturer', 'academic');
const keyJwl = prefs.key('user-a', 'learner', 'jwl');
assert.notEqual(keyA, keyB, 'Preferences are separated by role');
assert.notEqual(keyA, keyJwl, 'Academic and JWL preferences use separate workspaces');
let data = prefs.defaults();
data.pinned = ['dashboard','my-learning','planner','library','grades','sixth'];
data.sidebarMode = 'compact';
data.recentChapters = [1,2,3,4,5,6];
assert.equal(prefs.write('user-a','learner','academic',data), true, 'Preferences can be persisted');
let loaded = prefs.read('user-a','learner','academic');
assert.deepEqual(Array.from(loaded.pinned), ['dashboard','my-learning','planner','library','grades'], 'Pinned items are unique and capped at five');
assert.equal(loaded.sidebarMode, 'compact', 'Compact mode is retained');
assert.deepEqual(Array.from(prefs.read('user-a','learner','jwl').recentChapters), [], 'JWL workspace does not inherit Academic Hub recent chapters');
assert.deepEqual(Array.from(prefs.read('user-a','lecturer','academic').pinned), [], 'Role preferences do not leak');
loaded.recentChapters = [1,2,3,4,5,6];
prefs.write('user-a','learner','jwl',loaded);
assert.deepEqual(Array.from(prefs.read('user-a','learner','jwl').recentChapters), [1,2,3,4,5], 'Recently opened chapters are capped at five');
prefs.reset('user-a','learner','academic');
assert.deepEqual(Array.from(prefs.read('user-a','learner','academic').pinned), [], 'Reset clears only selected workspace preferences');
assert.deepEqual(Array.from(prefs.read('user-a','learner','jwl').recentChapters), [1,2,3,4,5], 'Reset does not clear JWL workspace preferences');
console.log('Navigation preferences verification: 11 assertions passed.');

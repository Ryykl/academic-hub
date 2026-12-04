'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const navSource = read('js/navigation-preferences.js');
const role = read('js/role-portal.js');
const app = read('js/app.js');
const html = read('index.html');

const store = new Map();
const classes = new Set();
const glyph = { textContent: '' };
const attributes = {};
const shell = {
  dataset: { activeWorkspace: 'academic' },
  classList: {
    toggle(name, force) { if (force) classes.add(name); else classes.delete(name); return classes.has(name); },
    contains(name) { return classes.has(name); }
  }
};
const toggle = {
  dataset: {},
  setAttribute(name, value) { attributes[name] = String(value); },
  removeAttribute(name) { delete attributes[name]; },
  querySelector(selector) { return selector === '.sidebar-mode-glyph' ? glyph : null; }
};
const visibilityAttributes = {};
const visibilityToggle = {
  setAttribute(name, value) { visibilityAttributes[name] = String(value); }
};
const elements = { appShell: shell, sidebarModeToggle: toggle, sidebarVisibilityToggle: visibilityToggle };
const document = { getElementById(id) { return elements[id] || null; } };
const localStorage = {
  getItem(key) { return store.has(key) ? store.get(key) : null; },
  setItem(key, value) { store.set(key, String(value)); },
  removeItem(key) { store.delete(key); }
};
const context = { window: {}, document, localStorage, encodeURIComponent, console };
vm.runInNewContext(navSource, context, { filename: 'navigation-preferences.js' });
const prefs = context.window.AH_NAV_PREFERENCES;
assert.ok(prefs, 'navigation preferences controller must load');
let flyoutCloseCount = 0;
context.window.JWL_ROLE_PORTAL = { closeCompactNavFlyout() { flyoutCloseCount++; } };

const checks = [];
const check = (name, fn) => { fn(); checks.push(name); console.log(`PASS ${name}`); };

check('Academic Hub and Java Web Lab have separate preference keys', () => {
  assert.notEqual(prefs.key('learner-1', 'learner', 'academic'), prefs.key('learner-1', 'learner', 'jwl'));
});
check('Workspace marker takes precedence over a stale route class', () => {
  classes.add('route-jwl');
  shell.dataset.activeWorkspace = 'academic';
  assert.equal(prefs.resolveActiveWorkspace(shell), 'academic');
  classes.delete('route-jwl');
});
check('Java Web Lab restores its own compact preference', () => {
  prefs.write('learner-1', 'learner', 'academic', { sidebarMode: 'expanded' });
  prefs.write('learner-1', 'learner', 'jwl', { sidebarMode: 'compact' });
  const active = prefs.activate('jwl', 'learner-1', 'learner');
  assert.equal(active.sidebarMode, 'compact');
  assert.equal(shell.dataset.activeWorkspace, 'jwl');
  assert.equal(classes.has('nav-compact'), true);
  assert.equal(attributes['aria-pressed'], 'true');
  assert.equal(attributes['aria-label'], 'Perluas sidebar');
  assert.equal(glyph.textContent, '›');
});
check('Repeated Java Web Lab toggles stay synchronized with stored state and control labels', () => {
  const expected = ['expanded', 'compact', 'expanded', 'compact', 'expanded', 'compact'];
  for (const mode of expected) {
    const result = prefs.toggleSidebarMode('learner-1', 'learner', 'jwl');
    assert.equal(result.sidebarMode, mode);
    assert.equal(prefs.read('learner-1', 'learner', 'jwl').sidebarMode, mode);
    assert.equal(classes.has('nav-compact'), mode === 'compact');
    assert.equal(attributes['aria-pressed'], String(mode === 'compact'));
    assert.equal(attributes['aria-label'], mode === 'compact' ? 'Perluas sidebar' : 'Ciutkan sidebar');
    assert.equal(glyph.textContent, mode === 'compact' ? '›' : '‹');
  }
});
check('Switching to Academic Hub restores only its own expanded preference', () => {
  const active = prefs.activate('academic', 'learner-1', 'learner');
  assert.equal(active.sidebarMode, 'expanded');
  assert.equal(shell.dataset.activeWorkspace, 'academic');
  assert.equal(classes.has('nav-compact'), false);
  assert.equal(prefs.read('learner-1', 'learner', 'jwl').sidebarMode, 'compact');
});
check('Changing Academic Hub does not overwrite Java Web Lab preference', () => {
  const result = prefs.toggleSidebarMode('learner-1', 'learner', 'academic');
  assert.equal(result.sidebarMode, 'compact');
  assert.equal(prefs.read('learner-1', 'learner', 'academic').sidebarMode, 'compact');
  assert.equal(prefs.read('learner-1', 'learner', 'jwl').sidebarMode, 'compact');
  prefs.activate('jwl', 'learner-1', 'learner');
  assert.equal(classes.has('nav-compact'), true);
});
check('Expanding the shared sidebar closes any compact flyout panel', () => {
  const before = flyoutCloseCount;
  prefs.applySidebarMode('expanded');
  assert.equal(flyoutCloseCount, before + 1);
});
check('Resetting one workspace leaves the other workspace preference intact', () => {
  prefs.reset('learner-1', 'learner', 'academic');
  assert.equal(prefs.read('learner-1', 'learner', 'academic').sidebarMode, 'expanded');
  assert.equal(prefs.read('learner-1', 'learner', 'jwl').sidebarMode, 'compact');
});
check('Desktop sidebar visibility persists per account, independently of compact mode', () => {
  prefs.write('learner-1', 'learner', 'academic', { sidebarMode: 'compact' });
  assert.equal(prefs.activate('academic', 'learner-1', 'learner').sidebarHidden, false);
  assert.equal(visibilityAttributes['aria-expanded'], 'true');
  const hidden = prefs.toggleSidebarVisibility('learner-1', 'learner');
  assert.equal(hidden.saved, true);
  assert.equal(prefs.read('learner-1', 'learner', 'academic').sidebarHidden, true);
  assert.equal(classes.has('nav-sidebar-hidden'), true);
  assert.equal(classes.has('nav-compact'), true);
  assert.equal(visibilityAttributes['aria-label'], 'Tampilkan sidebar');
  assert.equal(visibilityAttributes['aria-expanded'], 'false');
  prefs.activate('academic', 'learner-2', 'learner');
  assert.equal(classes.has('nav-sidebar-hidden'), false);
  prefs.activate('jwl', 'learner-1', 'learner');
  assert.equal(classes.has('nav-sidebar-hidden'), false);
  prefs.activate('academic', 'learner-1', 'learner');
  assert.equal(classes.has('nav-sidebar-hidden'), true);
  prefs.toggleSidebarVisibility('learner-1', 'learner');
  assert.equal(classes.has('nav-sidebar-hidden'), false);
  assert.equal(classes.has('nav-compact'), true);
  assert.equal(visibilityAttributes['aria-label'], 'Sembunyikan sidebar');
});
check('Role portal exposes its flyout close operation to the shared controller', () => {
  assert.match(role, /closeCompactNavFlyout,version:/);
  assert.match(navSource, /JWL_ROLE_PORTAL\?\.closeCompactNavFlyout\?\.\(\)/);
});
check('Only the shared preference controller directly applies nav-compact', () => {
  assert.match(navSource, /function applySidebarMode\(mode/);
  assert.match(navSource, /classList\?\.toggle\('nav-compact', compact\)/);
  assert.doesNotMatch(app, /classList\.toggle\('nav-compact'/);
  assert.doesNotMatch(role, /classList\.toggle\('nav-compact'/);
});
check('Role portal toggles through the shared controller and refreshes only the active workspace', () => {
  assert.match(role, /resolveActiveWorkspace\?\.\(shell\)/);
  assert.match(role, /toggleSidebarMode\?\.\(user\?\.id \|\| 'guest', role, workspace\)/);
  assert.match(role, /if \(workspace === 'jwl'\)[\s\S]*?JWL_APP_API\?\.refreshNavigation\?\.\(\)[\s\S]*?refreshAcademicNavigation\(\)/);
});
check('App router sets active workspace before rendering the destination', () => {
  const render = app.slice(app.indexOf('function render() {'));
  assert.ok(render.indexOf("dataset.activeWorkspace = isAcademic ? 'academic' : 'jwl'") < render.indexOf("window.JWL_ACADEMIC_HUB.render(route)"));
  assert.match(app, /AH_NAV_PREFERENCES\?\.activate\?\.\(workspace/);
});
check('Index shell declares the initial Academic Hub workspace', () => {
  assert.match(html, /id="appShell" data-active-workspace="academic"/);
});

console.log(`Workspace sidebar ownership verification: ${checks.length}/${checks.length} PASS`);

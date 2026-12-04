'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const role = fs.readFileSync(path.join(root, 'js', 'role-portal.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css', 'workspace-ui.css'), 'utf8');
const tips = fs.readFileSync(path.join(root, 'js', 'navigation-hover-tooltips.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const checks = [
  ['All role navigation groups have editorial glyphs', (role.match(/icon:'(?:⌂|▣|▤|☷|◩|⚿|▦|⌘|♙|⚙)'/g) || []).length >= 15],
  ['Accordion groups use accessible aria-expanded and aria-controls', /aria-expanded="\$\{expanded\?'true':'false'\}" aria-controls="\$\{panelId\}"/.test(role)],
  ['Accordion content is wrapped for smooth grid-row transitions', /academic-nav-group-inner/.test(role) && /grid-template-rows:\s*1fr/.test(css) && /grid-template-rows:\s*0fr/.test(css)],
  ['Submenu items use a subtle staggered slide/fade transition', /academic-nav-group-items\[aria-hidden=\"false\"\] \.nav-item-row:nth-child\(4\)/.test(css) && /compact-nav-flyout\.is-open \.nav-item-row:nth-child\(4\)/.test(css)],
  ['Closed accordion panels are inert and hidden from assistive technology', /aria-hidden="\$\{expanded\?'false':'true'\}" \$\{expanded\?'':'inert'\}/.test(role) && /setAcademicGroupExpanded/.test(role)],
  ['Expanded groups persist independently by group ID', /prefs\.expandedGroups\[groupToggle\.dataset\.navToggleGroup\]\s*=\s*expanded/.test(role)],
  ['Active route group continues to auto-expand', /if \(activeGroup && prefs\.expandedGroups\[activeGroup\.id\] === false\)/.test(role)],
  ['Compact mode opens a body-level floating accordion panel', /document\.body\.appendChild\(panel\)/.test(role) && /openCompactNavFlyout\(groupToggle, group, items, event\)/.test(role)],
  ['Compact flyout closes with Escape and outside click', /event\.key !== 'Escape'[\s\S]*?closeCompactNavFlyout/.test(role) && /document\.addEventListener\('pointerdown'[\s\S]*?closeCompactNavFlyout/.test(role)],
  ['Compact panel is viewport-clamped', /window\.innerWidth[\s\S]*?window\.innerHeight[\s\S]*?panel\.style\.left[\s\S]*?panel\.style\.top/.test(role)],
  ['Compact icon rail shows group glyphs and hides inline submenu', /nav-compact \.nav-group-icon/.test(css) && /nav-compact \.academic-nav-group-items \{\s*display: none\s*;?\s*\}/.test(css)],
  ['Floating panel contains accessible menu links and pin controls', /compact-nav-flyout \.academic-nav-link/.test(css) && /compact-nav-flyout \.nav-pin-toggle/.test(css)],
  ['Tooltips also support floating compact panel controls', /target\.closest\?\.\('#compactNavFlyout'\)/.test(tips) && /document\.addEventListener\('pointerover'/.test(tips)],
  ['All transitions remain disabled by the central motion policy when effective motion is off', /html\[data-motion-effective="off"\]/.test(fs.readFileSync(path.join(root, 'css', 'motion-control.css'), 'utf8'))],
  ['Navigation assets use cache keys', html.includes('workspace-ui.css?v=') && html.includes('role-portal.js?v=') && html.includes('navigation-hover-tooltips.js?v=')]
];
let failed = 0;
for (const [name, ok] of checks) { console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`); if (!ok) failed++; }
console.log(`Sidebar Accordion verification: ${checks.length - failed}/${checks.length} passed.`);
if (failed) process.exit(1);

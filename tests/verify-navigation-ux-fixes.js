'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css', 'workspace-ui.css'), 'utf8');
const role = fs.readFileSync(path.join(root, 'js', 'role-portal.js'), 'utf8');
const app = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
const navPrefs = fs.readFileSync(path.join(root, 'js', 'navigation-preferences.js'), 'utf8');
const checks = [
  ['Sidebar starts hidden with inline display lock before role authentication completes', /id="sidebar"[^>]*hidden[^>]*style="display:none!important"/.test(html)],
  ['Mobile sidebar opener starts hidden with inline display lock until authentication', /id="openIndex"[^>]*hidden[^>]*style="display:none!important"/.test(html)],
  ['Role portal explicitly hides sidebar for guests and restores it for authenticated users', /sidebar\.hidden = isGuest/.test(role)],
  ['Role portal hides the mobile sidebar opener for guests', /sidebarOpener\.hidden = isGuest/.test(role)],
  ['Guest state applies an inline important display lock to the sidebar', /sidebar\.style\.setProperty\('display', 'none', 'important'\)/.test(role)],
  ['Authenticated role removes the Guest display lock', /sidebar\.style\.removeProperty\('display'\)/.test(role)],
  ['Guest login renderer independently enforces the navigation-free shell', /function renderLogin\(\)[\s\S]*?guest-login-active[\s\S]*?sidebar\.hidden = true/.test(role)],
  ['Guest login state is represented on the body element', /classList\.toggle\('guest-login-active', isGuest\)/.test(role) && /classList\.add\('guest-login-active'\)/.test(role)],
  ['Guest login CSS hides the shell and resets workspace width', /body\.guest-login-active #appShell #sidebar[\s\S]*?display: none/.test(css) && /body\.guest-login-active #appShell \.workspace[\s\S]*?margin-left: 0/.test(css)],
  ['Guest CSS enforces the hidden sidebar state', /#sidebar\[hidden\], #openIndex\[hidden\], #sidebarBackdrop\[hidden\]\s*\{\s*display:\s*none/.test(css)],
  ['Sidebar mode control is positioned with the brand mark', /brand-symbol-wrap[\s\S]*?id="sidebarModeToggle"/.test(html)],
  ['Sidebar mode control is directly clickable and accessible', /id="sidebarModeToggle"[^>]*aria-label="Ciutkan sidebar"[^>]*aria-controls="sidebar"/.test(html)],
  ['Navigation Preferences no longer contains Expanded / Compact selectors', !/data-nav-mode=/.test(html)],
  ['Workspace marker is declared before route-specific rendering', /data-active-workspace="academic"/.test(html) && /dataset\.activeWorkspace = isAcademic \? 'academic' : 'jwl'/.test(app)],
  ['Reset Navigation Preferences remains available', /data-nav-reset/.test(html)],
  ['Sidebar mode is toggled directly from the logo-adjacent button through the shared controller', /closest\('#sidebarModeToggle'\)[\s\S]*?toggleSidebarMode\?\.\(user\?\.id \|\| 'guest', role, workspace\)/.test(role)],
  ['Shared controller updates accessible label, tooltip, pressed state, and glyph', /setAttribute\('aria-label', label\)/.test(navPrefs) && /setAttribute\('data-nav-tooltip', label\)/.test(navPrefs) && /setAttribute\('aria-pressed', String\(compact\)\)/.test(navPrefs) && /sidebar-mode-glyph/.test(navPrefs)],
  ['Guest sidebar is completely hidden', /portal-role-guest \#sidebar,[\s\S]*?portal-role-guest \.sidebar \{\s*display: none;\s*visibility: hidden;\s*\}/.test(css)],
  ['Guest workspace uses the full viewport width', /portal-role-guest \.workspace \{\s*width: 100%;\s*margin-left: 0;\s*\}/.test(css)],
  ['Academic navigation hides native scrollbars but remains vertically scrollable', /\.academic-nav[\s\S]*?overflow-x: hidden; overflow-y: auto[\s\S]*?scrollbar-width: none/.test(css)],
  ['Java Web Lab chapter navigation hides native scrollbars', /\.chapter-nav\[?[^\n]*\{[^}]*scrollbar-width: none/.test(css) && /chapter-nav::\-webkit-scrollbar/.test(css)],
  ['Horizontal overflow is explicitly prevented in side navigation', /\.academic-nav \{[\s\S]*?overflow-x: hidden/.test(css) && /\.chapter-nav \{ overflow-x: hidden/.test(css)],
  ['Guest hint is no longer injected into the sidebar', !/rpGuestHint/.test(role)]
];
let failed = 0;
for (const [name, pass] of checks) {
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name}`);
  if (!pass) failed++;
}
console.log(`Navigation UX verification: ${checks.length - failed}/${checks.length} passed.`);
if (failed) process.exit(1);

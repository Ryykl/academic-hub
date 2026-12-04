'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const css = fs.readFileSync(path.join(root, 'css', 'workspace-ui.css'), 'utf8');
const role = fs.readFileSync(path.join(root, 'js', 'role-portal.js'), 'utf8');
const app = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const tips = fs.readFileSync(path.join(root, 'js', 'navigation-hover-tooltips.js'), 'utf8');
const checks = [
  ['Navigation labels explicitly override the inherited 18px icon width', /\.academic-nav-link \.nav-link-label\s*\{[^}]*width:\s*auto/.test(css)],
  ['Navigation labels can grow to fill the available text area', /\.academic-nav-link \.nav-link-label\s*\{[^}]*flex:\s*1 1 auto/.test(css)],
  ['Navigation icons retain a fixed 18px width', /\.academic-nav-link \.nav-link-icon\s*\{[^}]*width:\s*18px/.test(css)],
  ['Menu links have a subtle hover transition', /\.academic-nav-link\s*\{[^}]*transition:[^}]*transform/.test(css)],
  ['Menu icons animate on hover', /\.academic-nav-link:hover \.nav-link-icon\s*\{[^}]*transform:/.test(css)],
  ['Active menu indicator transitions', /\.academic-nav-link\.active::before/.test(css) && /transition: opacity \.18s ease, transform \.18s/.test(css)],
  ['Java Web Lab chapter items have hover feedback', /\.chapter-link:hover/.test(css)],
  ['Floating tooltip is outside sidebar overflow context', /document\.body\.appendChild\(tooltip\)/.test(tips) && /position:\s*fixed/.test(css)],
  ['Tooltip appears with a short 65ms delay', /const delay = .*\? 0 : 65/.test(tips)],
  ['Tooltip supports keyboard focus', /addEventListener\('focusin'/.test(tips) && /addEventListener\('focusout'/.test(tips)],
  ['Tooltip only expands in compact desktop mode or for clipped/icon-only controls', /function compactDesktop\(\)/.test(tips) && /function shouldShow\(target\)/.test(tips)],
  ['Academic navigation items provide accessible tooltip labels', /data-nav-tooltip="\$\{label\}" aria-label="\$\{label\}"/.test(role)],
  ['Navigation groups provide full labels for compact mode', /data-nav-tooltip="\$\{safe\(group\.label\)\}" aria-label="\$\{safe\(group\.label\)\}"/.test(role)],
  ['Java Web Lab chapters provide full title tooltips', /data-nav-tooltip="\$\{safe\(chapter\.title\)\}" aria-label="\$\{safe\(chapter\.title\)\}"/.test(app)],
  ['Tooltip script is loaded with a cache-busted version', /navigation-hover-tooltips\.js\?v=0\.9\.2/.test(html)],
  ['Native title tooltip is not used for main academic nav items', !/data-academic-page="\$\{safe\(item\.page\)\}" title=/.test(role)],
  ['Motion Controller global policy remains the only reduced-motion authority', /html\[data-motion-effective="off"\]/.test(fs.readFileSync(path.join(root, 'css', 'motion-control.css'), 'utf8'))]
];
let failed = 0;
for (const [name, pass] of checks) {
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name}`);
  if (!pass) failed++;
}
console.log(`Navigation hover polish verification: ${checks.length - failed}/${checks.length} passed.`);
if (failed) process.exit(1);

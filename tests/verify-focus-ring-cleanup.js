const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const css = fs.readFileSync(path.join(root, 'css', 'app.css'), 'utf8');
const app = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const checks = [
  ['Programmatically focused page headings do not render a decorative outline', /#mainContent h1:focus\s*\{[^}]*outline:\s*none;[^}]*box-shadow:\s*none;/s.test(css)],
  ['Interactive controls retain visible keyboard focus indicators', /button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible, iframe:focus-visible/.test(css) && /outline:\s*2px solid/.test(css)],
  ['Guest login is excluded from programmatic destination focus', /function focusDestination\(\)\s*\{[\s\S]*?dataset\.portalRole === 'guest'[\s\S]*?guest-login-active[\s\S]*?requestAnimationFrame/.test(app)],
  ['Guest state is rechecked inside the queued animation frame', /requestAnimationFrame\(\(\) => \{\s*\/\/ Recheck[\s\S]*?dataset\.portalRole === 'guest'[\s\S]*?guest-login-active/.test(app)],
  ['App renderer and Role Portal are cache-busted', html.includes('app.js?v=') && html.includes('role-portal.js?v=')]
];
for (const [name, ok] of checks) console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
if (checks.some(([, ok]) => !ok)) process.exit(1);
console.log(`${checks.length}/${checks.length} focus-ring cleanup checks passed.`);

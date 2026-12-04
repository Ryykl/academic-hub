const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
const course = fs.readFileSync(path.join(root, 'js', 'course-data.js'), 'utf8');
const assert = (condition, message) => {
  if (!condition) throw new Error(`FAIL ${message}`);
  console.log(`PASS ${message}`);
};
const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const match = app.match(/function renderPhpPlaygroundBlock\(block, key, blockIndex\) \{[\s\S]*?\n  \}\n\n  function renderCodeBlock/);
assert(Boolean(match), 'PHP Playground renderer can be isolated for UI tests');
const rendererSource = match[0].split('\n\n  function renderCodeBlock')[0];
const render = new Function('safe', 'phpDrafts', `${rendererSource}; return renderPhpPlaygroundBlock;`)(safe, Object.create(null));
const consoleMarkup = render({
  type: 'php-playground', title: 'Praktik PHP', mode: 'console',
  task: 'Coba kode PHP', starter: '<?php echo "OK"; ?>'
}, '3:8', 2);
assert(consoleMarkup.includes('data-php-mode="console"'), 'Console block declares console mode');
assert(consoleMarkup.includes('data-php-run="3:8:php:2"'), 'Console block exposes its own PHP run control');
assert(consoleMarkup.includes('data-php-editor="3:8:php:2"'), 'Console block has an editable PHP textarea');
assert(!consoleMarkup.includes('data-run='), 'PHP Playground does not reuse the HTML/JavaScript run control');
const webMarkup = render({
  type: 'php-playground', title: 'Form simulator', mode: 'web', method: 'POST',
  requestFields: [{ name: 'nama', label: 'Nama', value: 'Budi' }],
  starter: '<?php echo $_POST["nama"] ?? ""; ?>'
}, '5:5', 1);
assert(webMarkup.includes('data-php-mode="web"'), 'Web block declares request-simulator mode');
assert(webMarkup.includes('<option value="POST" selected>'), 'Web block preserves the selected request method');
assert(webMarkup.includes('data-php-field="nama"'), 'Web block exposes editable request values');
assert(webMarkup.includes('Simulasi request form'), 'Web block explains the simulated request controls');
const inlineMarkup = render({
  type: 'php-playground', title: 'Coba langsung dari cuplikan', mode: 'web',
  task: 'Ubah kode sumber lalu jalankan.', starter: '<?php echo "<p>OK</p>"; ?>', inline: true
}, '3:7', 1);
assert(inlineMarkup.includes('php-playground-inline'), 'Inline Playground uses the integrated lesson-card style');
assert(inlineMarkup.includes('data-php-mode="web"') && !inlineMarkup.includes('php-request-panel'), 'Inline Web output does not show irrelevant GET/POST request controls');
assert(inlineMarkup.includes('data-php-run="3:7:php:1"'), 'Inline Playground retains the normal PHP execution action');
const unsafe = render({
  type: 'php-playground', title: '<img src=x onerror=alert(1)>', mode: 'console',
  task: '<script>alert(1)</script>', starter: '<?php echo "safe"; ?>'
}, '3:8', 3);
assert(!unsafe.includes('<img') && !unsafe.includes('<script>'), 'Playground labels and task text are escaped');
assert(app.includes("frame.setAttribute('sandbox', '')"), 'PHP Web output iframe is sandboxed');
assert(app.includes("script-src 'none'") && app.includes("connect-src 'none'"), 'PHP Web preview applies restrictive Content Security Policy');
assert(course.includes('"type": "php-playground"'), 'Course data includes executable PHP Playground blocks');
console.log('PHP Playground UI verification: 16/16 PASS');

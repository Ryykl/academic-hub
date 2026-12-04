const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
const courseSource = fs.readFileSync(path.join(root, 'js', 'course-data.js'), 'utf8');
const match = courseSource.match(/window\.JWL_COURSE_DATA\s*=\s*(\[[\s\S]*\])\s*;/);
if (!match) throw new Error('Course data array not found');
const chapters = JSON.parse(match[1]);
let checks = 0;
const assert = (condition, message) => {
  checks += 1;
  if (!condition) throw new Error(`FAIL ${message}`);
  console.log(`PASS ${message}`);
};
const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const snippetMatch = app.match(/function renderSnippetBlock\(block, key, blockIndex\) \{[\s\S]*?\n  \}\n\n  function renderPhpPlaygroundBlock/);
assert(Boolean(snippetMatch), 'Snippet renderer is available for direct testing');
const snippetSource = snippetMatch[0].split('\n\n  function renderPhpPlaygroundBlock')[0];
const phpCalls = [];
const browserCalls = [];
const renderPhp = (config, key, index) => {
  phpCalls.push({ config, key, index });
  return `<section class="mock-php-playground" data-php-mode="${config.mode}" data-method="${config.method || ''}" data-php-exercise="${key}:php:${index}"></section>`;
};
const renderBrowser = (config, key, index, options) => {
  browserCalls.push({ config, key, index, options });
  return `<section class="mock-browser-playground" data-language="${config.language}" data-exercise="${options.exerciseKey}"></section>`;
};
const renderSnippet = new Function('safe', 'richText', 'renderPhpPlaygroundBlock', 'renderCodeBlock', `${snippetSource}; return renderSnippetBlock;`)(safe, safe, renderPhp, renderBrowser);
const allSnippets = chapters.flatMap(chapter => (chapter.steps || []).flatMap((step, stepIndex) => (step.blocks || []).map((block, blockIndex) => ({ chapter, step, stepIndex, block, blockIndex })).filter(item => item.block.type === 'snippet')));
const snippets = allSnippets.filter(item => item.chapter.id >= 3 && item.chapter.id <= 7);
assert(snippets.length === 26, 'All 26 authored source snippets are included in the audit');
assert(snippets.filter(item => String(item.block.language).toLowerCase() === 'php').length === 24, 'All 24 PHP snippets are identified');
assert(snippets.filter(item => String(item.block.language).toLowerCase() === 'html').length === 2, 'Both HTML form snippets are identified');
for (const item of snippets) {
  phpCalls.length = 0;
  browserCalls.length = 0;
  const { block, chapter, stepIndex, blockIndex } = item;
  const markup = renderSnippet(block, `${chapter.id}:${stepIndex}`, blockIndex);
  assert(markup.includes('source-snippet-code'), `Chapter ${chapter.id} retains its read-only source snippet`);
  assert(markup.indexOf('</figure>') < markup.indexOf('mock-'), `Chapter ${chapter.id} places the editor after its source snippet`);
  if (String(block.language).toLowerCase() === 'php') {
    assert(phpCalls.length === 1, `Chapter ${chapter.id} PHP snippet receives an inline PHP Playground`);
    assert(phpCalls[0].config.starter === block.code, `Chapter ${chapter.id} PHP editor starts from an unchanged copy of the source`);
  } else {
    assert(browserCalls.length === 1, `Chapter ${chapter.id} ${block.language} snippet receives a browser Playground`);
    assert(browserCalls[0].config.starter === block.code, `Chapter ${chapter.id} browser editor starts from an unchanged copy of the source`);
  }
}
const chapter5 = snippets.filter(item => item.chapter.id === 5);
const getProcessor = chapter5.find(item => item.block.language === 'php' && item.block.code.includes('$_GET'));
const postProcessor = chapter5.find(item => item.block.language === 'php' && item.block.code.includes('$_POST'));
for (const item of [getProcessor, postProcessor]) {
  phpCalls.length = 0;
  renderSnippet(item.block, '5:5', item.blockIndex);
  const config = phpCalls[0].config;
  assert(config.mode === 'web', 'GET/POST processor snippets use PHP Web simulation mode');
  assert(config.requestFields.some(field => field.name === 'nama'), 'GET/POST processor exposes the referenced form field');
}
assert(phpCalls[0].config.method === 'POST', 'POST processor defaults to POST in its request simulator');
const echoSnippet = snippets.find(item => item.chapter.id === 3 && /Contoh echo/.test(item.block.caption));
phpCalls.length = 0;
renderSnippet(echoSnippet.block, '3:3', echoSnippet.blockIndex);
assert(phpCalls[0].config.mode === 'web', 'PHP examples that print HTML line breaks use Web preview mode');
const constantSnippet = snippets.find(item => item.chapter.id === 3 && /define\(\)/.test(item.block.caption));
phpCalls.length = 0;
renderSnippet(constantSnippet.block, '3:5', constantSnippet.blockIndex);
assert(phpCalls[0].config.mode === 'console', 'Plain PHP output uses Console mode');
const loopSnippet = snippets.find(item => item.chapter.id === 7 && /^For:/.test(item.block.caption));
phpCalls.length = 0;
renderSnippet(loopSnippet.block, '7:5', loopSnippet.blockIndex);
assert(phpCalls[0].config.mode === 'console', 'PHP loop examples without HTML markup use Console mode');

const previewMatch = app.match(/function buildCodePreviewDocument\(code, language\) \{[\s\S]*?\n  \}\n\n  function runExercise/);
assert(Boolean(previewMatch), 'Language-aware browser preview builder is available');
const previewSource = previewMatch[0].split('\n\n  function runExercise')[0];
const buildPreview = new Function(`${previewSource}; return buildCodePreviewDocument;`)();
const formPreview = buildPreview('<form action="metodegetproses.php" method="get"><input name="nama"><button>Proses</button></form>', 'html');
assert(formPreview.includes('Simulasi pengiriman form lokal') && formPreview.includes('preventDefault'), 'HTML form preview intercepts submission and shows local GET/POST simulation');
assert(formPreview.includes('</script>') && formPreview.includes('Query string'), 'HTML form bridge is a complete script and exposes GET query-string behavior');
const jsPreview = buildPreview('console.log("JavaScript OK");', 'javascript');
assert(jsPreview.includes('ah-js-output') && jsPreview.includes('console.log("JavaScript OK")'), 'JavaScript preview captures console output in the result pane');
assert(jsPreview.includes('</script>'), 'JavaScript preview has valid script closing tags');
const cssPreview = buildPreview('h2 { color: red; }', 'css');
assert(cssPreview.includes('Pratinjau CSS') && cssPreview.includes('h2 { color: red; }'), 'CSS preview wraps a stylesheet with a sample element');
assert(app.includes('frame.srcdoc = buildCodePreviewDocument(code, language);'), 'HTML/CSS/JavaScript execution uses the language-aware sandboxed preview');
assert(allSnippets.length === 68, 'Full curriculum includes 68 source snippets including adaptive deep dives');
const laterSnippets = allSnippets.filter(item => item.chapter.id >= 9);
assert(laterSnippets.filter(item => ['html','css','javascript','js'].includes(String(item.block.language).toLowerCase())).length > 0, 'Modules 09–19 include browser-executable source snippets');
for (const item of laterSnippets.filter(item => ['java','jsp'].includes(String(item.block.language).toLowerCase()))) {
  const blocks = item.step.blocks;
  const idx = blocks.indexOf(item.block);
  assert(blocks[idx + 1]?.type === 'multi-file' && blocks[idx + 1]?.mode === 'external', `Chapter ${item.chapter.id} pairs ${item.block.language} source with an adjacent external workspace`);
}
assert(app.includes("frame.setAttribute('sandbox', 'allow-scripts')"), 'Browser Playground remains sandboxed without same-origin access');
assert(app.includes('data-code-reset') && app.includes('data-code-copy'), 'Inline browser Playground includes reset and copy controls');
console.log(`\nINLINE CODE COVERAGE: ${checks}/${checks} PASS`);

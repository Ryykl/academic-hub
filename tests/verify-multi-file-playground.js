const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const assert = (ok, message) => { if (!ok) throw new Error(`FAIL ${message}`); console.log(`PASS ${message}`); };
const mfp = read('js/multi-file-playground.js');
const app = read('js/app.js');
const html = read('index.html');
const match = read('js/course-data.js').match(/window\.JWL_COURSE_DATA\s*=\s*(\[[\s\S]*\])\s*;/);
if (!match) throw new Error('Course data array not found');
const chapters = JSON.parse(match[1]);
assert(mfp.includes("version: '1.1.0'"), 'Multi-File Playground exposes version 1.1.0');
assert(mfp.includes("'java'") && mfp.includes("'jsp'") && mfp.includes("'properties'"), 'Java/JSP project extensions are allowed');
assert(mfp.includes("sourceOnly: block.mode === 'external'"), 'External source-only mode is selected from the block metadata');
assert(mfp.includes('Runtime eksternal diperlukan'), 'External workspace clearly explains the external runtime boundary');
assert(mfp.includes('data-mfp-copy') && mfp.includes('copyActiveFile'), 'External workspace provides copy-active-file action');
assert(mfp.includes('if (state.sourceOnly) return;'), 'External Java/JSP files cannot invoke the browser Run action');
assert(html.includes('css/multi-file-playground.css?v='), 'Multi-File Playground stylesheet is cache-busted');
assert(0 < html.indexOf('js/multi-file-playground.js?v=') && html.indexOf('js/multi-file-playground.js?v=') < html.indexOf('js/app.js?v='), 'Multi-File runtime loads before the Learning Engine');
assert(app.includes("if (block.type === 'multi-file')") && app.includes('JWL_MULTI_FILE_PLAYGROUND?.bind'), 'Learning Engine renders and binds Multi-File blocks');
for (let id=8; id<=19; id++) {
  const blocks = chapters.find(c=>c.id===id).steps.flatMap(s=>s.blocks||[]).filter(b=>b.type==='multi-file');
  assert(blocks.length>=3 && blocks.every(b=>b.mode!=='external'), `Module ${id} has browser multi-file practice`);
}
for (const id of [20,21]) {
  const blocks = chapters.find(c=>c.id===id).steps.flatMap(s=>s.blocks||[]).filter(b=>b.type==='multi-file' && b.mode==='external');
  assert(blocks.length>=2, `Module ${id} has editable external Java/JSP workspaces`);
  for (const block of blocks) {
    const names = Object.keys(block.files||{});
    assert(names.length>0 && names.includes(block.entry), `Module ${id} external workspace has a valid entry file`);
    assert(names.every(name=>/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}\.[A-Za-z0-9]{1,8}$/.test(name)), `Module ${id} workspace filenames are flat and safe`);
  }
}
console.log('MULTI-FILE PLAYGROUND: PASS');

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('intelligence.html', 'utf8');
const js = fs.readFileSync('js/intelligence.js', 'utf8');
const tutor = fs.readFileSync('js/tutor-view.js', 'utf8');
const courseData = fs.readFileSync('js/course-data.js', 'utf8');
assert.ok(html.includes('id="ai-module"'), 'Module focus selector exists');
assert.ok(html.includes('id="ai-step"'), 'Lesson step selector exists');
const scripts = ['js/course-data.js?', 'js/tutor-view.js?', 'js/intelligence.js?'].map(name => html.indexOf(name));
assert.ok(scripts[0] >= 0 && scripts[0] < scripts[1] && scripts[1] < scripts[2], 'Curriculum and shared tutor view load before the tutor UI');
assert.ok(courseData.includes('window.JWL_COURSE_DATA'), 'Course data exposes module list');
assert.ok(tutor.includes('window.JWL_COURSE_DATA') && js.includes('tutorView.createScope'), 'Tutor populates scope options from curriculum');
assert.ok(js.includes('...aiScope.read(), question') && tutor.includes('moduleId: module.value') && tutor.includes('stepId: step.value'), 'Chat and search send the selected module and step');
assert.ok(js.includes('moduleId:conversation.module_id') && js.includes('stepId:conversation.step_id'), 'Conversation history restores module and step scope');
assert.ok(js.includes("$('#ai-module').addEventListener('change'"), 'Changing module starts a new scoped conversation');
assert.ok(js.includes("tutorApi('/api/ai/search'"), 'Search can be sent without a chat session');
assert.ok(tutor.includes('source.sourceType') && tutor.includes('source.reference') && tutor.includes('item.sourceLink'), 'Retrieved source types, references, and exact viewers are shown');

function domNode(tagName) {
  return {
    tagName: tagName.toUpperCase(), children: [], listeners: {}, focused: false,
    append(...nodes) { this.children.push(...nodes); },
    replaceChildren(...nodes) { this.children = nodes; },
    querySelector(selector) {
      return this.children.find(node => selector[0] === '.' ? node.className === selector.slice(1) : node.tagName === selector.toUpperCase());
    },
    setAttribute() {},
    addEventListener(name, callback) { this.listeners[name] = callback; },
    focus() { this.focused = true; }
  };
}

async function verifyCitation() {
  const window = {};
  vm.runInNewContext(tutor, {window, document:{createElement:domNode, createTextNode:textContent=>({textContent})}});
  const article = domNode('article');
  const answer = window.AH_TUTOR_VIEW.element('p', 'Lihat [S2] dan [S1].', 'tutor-chat-text');
  article.append(answer);
  const locator = '/api/ai/sources/chunk.jwp-learning-m01-p3-c0';
  const calls = [];
  window.AH_TUTOR_VIEW.appendSources(article, {mode:'answer', sources:[{sourceLink:locator}]}, async path => {
    calls.push(path);
    return {source:{title:'Learning Steps', reference:'Modul 01 · Learning Step 3', text:'Teks langkah'}};
  });
  const citation = answer.querySelector('button');
  assert.equal(citation.textContent, '[S1]', 'Only available citation targets are clickable');
  const list = article.querySelector('details');
  const viewer = list.querySelector('ol').querySelector('li').querySelector('details');
  citation.listeners.click();
  assert.ok(list.open && viewer.open && viewer.querySelector('summary').focused, 'Inline citation opens and focuses the source');
  await viewer.listeners.toggle();
  assert.deepEqual(calls, [locator], 'Source expansion requests the exact locator from the API');
}

verifyCitation().then(() => console.log('Academic Intelligence JWP scope and citations: PASS')).catch(error => {
  console.error(error);
  process.exitCode = 1;
});

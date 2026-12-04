const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
const intel=fs.readFileSync(path.join(root,'intelligence.html'),'utf8');
const js=fs.readFileSync(path.join(root,'js/floating-tools.js'),'utf8');
const css=fs.readFileSync(path.join(root,'css/floating-tools.css'),'utf8');
const tutor=fs.readFileSync(path.join(root,'js/tutor-view.js'),'utf8');
const motion=fs.readFileSync(path.join(root,'js/editorial-motion.js'),'utf8');
const policy=fs.readFileSync(path.join(root,'css/motion-control.css'),'utf8');
const checks=[
 ['Main portal mounts shared floating tools hidden until authenticated',index.includes('id="ahFloatingToolsRoot" hidden')&&index.includes('js/floating-tools.js')],
 ['Academic Intelligence mounts shared floating tools hidden until authenticated',intel.includes('id="ahFloatingToolsRoot" hidden')&&intel.includes('js/floating-tools.js')],
 ['Motion Force control removed from main header',!index.includes('id="editorialMotionToggle"')&&!index.includes('Motion · Force')],
 ['Motion Force control removed from Intelligence header',!intel.includes('id="editorialMotionToggle"')&&!intel.includes('Motion · Force')],
 ['Theme and motion controls moved to Settings panel',js.includes('data-theme-choice="light"')&&js.includes('data-editorial-motion="force"')&&js.includes('data-editorial-motion="device"')],
 ['Floating menu opens on hover and keyboard focus',css.includes('.ah-floating-tools:hover .ah-floating-actions')&&css.includes('.ah-floating-tools:focus-within .ah-floating-actions')],
 ['Quick actions collapse while a panel is open',css.includes('.ah-floating-tools.panel-open .ah-floating-actions')],
 ['Floating menu also supports click toggle',js.includes("trigger.addEventListener('click'")&&js.includes('setMenuOpen')],
 ['AI panel is available outside Intelligence page',js.includes('id="ahAiPanel"')&&js.includes("api('/api/ai/chat'")],
 ['AI widget preserves source references and evidence status through the shared viewer',js.includes('tutor.appendSources')&&tutor.includes('source.reference')&&tutor.includes('result.evidenceStatus')],
 ['AI widget sends course, module and step scope after reading active page',js.includes('getTutorContext')&&js.includes('...scope.read()')&&tutor.includes('courseId: course.value')&&tutor.includes('moduleId: module.value')&&tutor.includes('stepId: step.value')],
 ['AI widget switches to source lookup when Ollama is unavailable',js.includes("api('/api/ai/search'")&&js.includes('liveModel === false')],
 ['AI widget uses authenticated backend client',js.includes('window.AH_API?.request')&&js.includes('window.AH_BACKEND_READY')],
 ['Settings supports all existing themes',motion.includes('data-theme-choice')&&['light','ember','mint','forest'].every(x=>js.includes('data-theme-choice="'+x+'"'))],
 ['Motion preference remains controlled by central controller',motion.includes('motionApi?.setMode?.')&&motion.includes('AH_THEME')],
 ['Escape closes floating panels',js.includes("event.key !== 'Escape'")],
 ['Mobile layout is responsive',css.includes('@media (max-width: 640px)')],
 ['Reduced-motion accessibility remains owned by the central controller',policy.includes('data-motion-effective="off"')&&!css.includes('prefers-reduced-motion')]
];
let failed=0;for(const [name,ok] of checks){console.log(`${ok?'PASS':'FAIL'} ${name}`);if(!ok)failed++;}
console.log(`Floating tools verification: ${checks.length-failed}/${checks.length} passed.`);if(failed)process.exit(1);

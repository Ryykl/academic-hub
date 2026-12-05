const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname, '..');
const css = fs.readFileSync(path.join(root, 'css/workspace-ui.css'), 'utf8');
const app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
const portal = fs.readFileSync(path.join(root, 'js/role-portal.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const checks = [
  ['workspace has inline-size container', /container-name:\s*academic-workspace/.test(css) && /container-type:\s*inline-size/.test(css)],
  ['narrow workspace switches to two-column header', /@container academic-workspace \(max-width:\s*1280px\)[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\) auto/.test(css)],
  ['top navigation is hidden when workspace is constrained', /@container academic-workspace \(max-width:\s*1280px\)[\s\S]*?editorial-nav[\s\S]*?display:\s*none/.test(css)],
  ['header actions stay on one line', /editorial-header-actions[\s\S]*?flex-wrap:\s*nowrap/.test(css)],
  ['active sidebar item is revealed in its own scroll area', /activeLink\.getBoundingClientRect\(\)/.test(portal) && /nav\.scrollTop/.test(portal)],
  ['continue action finds first unfinished available lesson', /courseSteps\(courseId\)\.find\(item => !meta\.completed\.includes\(activityKey\(item\.chapterId, item\.stepIndex\)\)\)/.test(app)],
  ['first-time index action is enabled when an unfinished lesson exists', /hasUsableLastActive \|\| hasIncompleteStep \? '' : 'disabled'/.test(app)],
  ['index action label distinguishes start and resume', /hasUsableLastActive \? 'Lanjutkan belajar' : hasIncompleteStep \? 'Mulai belajar'/.test(app)],
  ['workspace stylesheet loads after the theme', /workspace-ui\.css\?v=/.test(html) && html.indexOf("css/workspace-ui.css") > html.indexOf("css/editorial-motion.css")],
];

const fnMatch = app.match(/function continueLearning\([^)]*\) \{[\s\S]*?\n  \}/);
if (!fnMatch) {
  checks.push(['continueLearning implementation can be isolated for behavior tests', false]);
} else {
  function runContinue({ hasUsableLastActive, completed = [], lastActive = {chapterId:1,stepIndex:0} }) {
    const sandbox = {
      meta: { completed, lastActive },
      hasUsableLastActive,
      selectedIndexChapter: 1,
      availableSteps: [
        {chapterId:1,stepIndex:0},
        {chapterId:1,stepIndex:1},
        {chapterId:2,stepIndex:0},
      ],
      activeCourseId: () => 'JWP',
      chapterCourseId: () => 'JWP',
      courseSteps: () => sandbox.availableSteps,
      showCourseIndex: () => { sandbox.indexShown = true; },
      activityKey: (chapterId, stepIndex) => `${chapterId}:${stepIndex}`,
      isAvailable: (chapterId, stepIndex) => (chapterId === 1 && stepIndex < 2) || (chapterId === 2 && stepIndex === 0),
      setRoute: (route, options) => { sandbox.route = route; sandbox.options = options; },
      showIndex: () => { sandbox.indexShown = true; },
    };
    vm.runInNewContext(`${fnMatch[0]}; continueLearning();`, sandbox);
    return sandbox;
  }
  const fresh = runContinue({hasUsableLastActive:false});
  checks.push(['first-time learner starts the first available lesson', fresh.route?.type === 'lesson' && fresh.route.chapterId === 1 && fresh.route.stepIndex === 0 && fresh.options?.activeLearning === true]);
  const partial = runContinue({hasUsableLastActive:false, completed:['1:0']});
  checks.push(['learner without a saved destination starts the first unfinished lesson', partial.route?.chapterId === 1 && partial.route.stepIndex === 1]);
  const resumed = runContinue({hasUsableLastActive:true, lastActive:{chapterId:2,stepIndex:0}});
  checks.push(['learner with saved progress resumes the saved lesson', resumed.route?.chapterId === 2 && resumed.route.stepIndex === 0 && resumed.options?.announceText?.includes('Melanjutkan')]);
  const complete = runContinue({hasUsableLastActive:false, completed:['1:0','1:1','2:0']});
  checks.push(['fully completed learner returns to the curriculum index', complete.indexShown === true && !complete.route]);
}

let failed = 0;
for (const [name, ok] of checks) { console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`); if (!ok) failed++; }
console.log(`${checks.length - failed}/${checks.length} learner workspace regression checks passed`);
process.exitCode = failed ? 1 : 0;

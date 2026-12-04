from pathlib import Path
import hashlib, json, re, zipfile, sys
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]
errors=[]
def check(label, ok):
    print(('PASS ' if ok else 'FAIL ')+label)
    if not ok: errors.append(label)

class RefParser(HTMLParser):
    def __init__(self): super().__init__(); self.refs=[]
    def handle_starttag(self, tag, attrs):
        d=dict(attrs)
        for key in ('src','href'):
            v=d.get(key,'')
            if v and not v.startswith(('http://','https://','#','data:','mailto:','javascript:')):
                self.refs.append(v.split('?')[0])

html=(ROOT/'index.html').read_text(encoding='utf-8')
p=RefParser(); p.feed(html)
missing=[r for r in p.refs if not (ROOT/r).exists()]
check(f'HTML local references {len(p.refs)-len(missing)}/{len(p.refs)}',not missing)
if missing: print('  Missing:',missing)
ai_html=(ROOT/'intelligence.html').read_text(encoding='utf-8')
ai_parser=RefParser(); ai_parser.feed(ai_html)
ai_missing=[r for r in ai_parser.refs if not (ROOT/r).exists()]
check(f'AI workspace local references {len(ai_parser.refs)-len(ai_missing)}/{len(ai_parser.refs)}',not ai_missing)
for path in ['academic_reasoning.py','local_ai.py','tests/verify-hybrid-ai.py','tests/verify-ai-api.py','tests/verify-ai-jwp-reasoning.py','docs/HYBRID_AI_ARCHITECTURE_v0.9.15.md','docs/JWP_AI_REASONING_v0.9.15.md','docs/JWP_AI_SOURCE_INDEX_v0.9.15.md','docs/JWP_RPS_AGENDA_RECONCILIATION_v0.9.14.md','docs/AI_API_REFERENCE_v0.9.15.md','docs/LOCAL_AI_SETUP_WINDOWS_v0.9.15.md','ai/ACADEMIC_TUTOR_SYSTEM_PROMPT.md','ai/Modelfile']:
    check(f'Hybrid AI artifact exists: {path}',(ROOT/path).exists())
rps_text=list((ROOT/'sources/rps_text').glob('*.json'))
check(f'Extracted RPS page-text files {len(rps_text)}/7',len(rps_text)==7)
if rps_text:
    pages=sum(len(json.loads(p.read_text(encoding='utf-8')).get('pages',[])) for p in rps_text)
    check(f'RPS extracted page count {pages}/95',pages==95)

for f in ['js/intelligence.js','js/backend-client.js','js/app.js','js/course-data.js','js/academic-data.js','js/academic-hub.js','js/role-portal.js','js/living-dashboard.js','js/academic-management.js','js/lms.js','js/editorial-motion.js','js/floating-tools.js','js/motion-controller.js','js/navigation-preferences.js','js/navigation-hover-tooltips.js','tests/verify-navigation-hover-polish.js','tests/verify-focus-ring-cleanup.js','tests/verify-motion-controller.js','tests/verify-floating-tools.js','tests/verify-navigation-preferences.js','tests/verify-navigation-ux-fixes.js','tests/verify-sidebar-accordion.js','tests/verify-role-portals.js','tests/verify-integration.js','tests/verify-release-consolidation.js','tests/verify-jwl-workspace-hotfix.js','tests/verify-index-theme-compat.js','tests/verify-learner-workspace-fix.js','tests/verify-workspace-sidebar-ownership.js','tests/verify-ui-copy-audit.js','tests/verify-dashboard-copy-cleanup.js','tests/verify-placeholder-cleanup.js','tests/verify-learning-steps-integration.js','tests/verify-baseline-preservation.js','tests/verify-curriculum-dashboard-adaptive-paths.js','tests/verify-php-playground-ui.js','tests/verify-inline-code-coverage.js','js/multi-file-playground.js','tests/verify-multi-file-playground.js','js/rps-agenda.js','tests/verify-ai-jwp-ui.js','tests/verify-rps-agenda-model.js','tests/verify-jwp-sidebar-scroll.js']:
    import subprocess
    result=subprocess.run(['node','--check',str(ROOT/f)],capture_output=True,text=True)
    check(f'JavaScript syntax {f}',result.returncode==0)

checkpoint=ROOT/'checkpoints/original-preview-kit-v0.3/JavaWebLab_Stage04_Preview_Kit_v0.3.zip'
check('Original Preview Kit checkpoint exists',checkpoint.exists())
check('Living dashboard design document exists',(ROOT/'docs/LIVING_DASHBOARD_DESIGN_v0.8.md').exists())
check('Central motion controller exists',(ROOT/'js/motion-controller.js').exists())
check('Central motion CSS policy exists',(ROOT/'css/motion-control.css').exists())
check('Motion controller test exists',(ROOT/'tests/verify-motion-controller.js').exists())
check('Motion control implementation document exists',(ROOT/'docs/MOTION_CONTROL_v0.8.2_HOTFIX2.md').exists())
check('Navigation architecture specification exists',(ROOT/'docs/NAVIGATION_ARCHITECTURE_v1.0.md').exists())
check('Navigation UX fix report exists',(ROOT/'docs/NAVIGATION_UX_FIX_REPORT_v0.8.4.md').exists())
check('Navigation UX regression test exists',(ROOT/'tests/verify-navigation-ux-fixes.js').exists())
check('Navigation hover polish module exists',(ROOT/'js/navigation-hover-tooltips.js').exists())
check('Navigation hover polish report exists',(ROOT/'docs/NAVIGATION_HOVER_POLISH_v0.8.7.md').exists())
check('Focus ring cleanup report exists',(ROOT/'docs/FOCUS_RING_CLEANUP_v0.8.8.md').exists())
check('Focus ring cleanup regression test exists',(ROOT/'tests/verify-focus-ring-cleanup.js').exists())
check('Focus ring cleanup removes non-interactive heading outline', '#mainContent h1:focus' in (ROOT/'css/app.css').read_text(encoding='utf-8') and 'outline: none;' in (ROOT/'css/app.css').read_text(encoding='utf-8'))
check('Guest login is excluded from programmatic destination focus', "document.documentElement.dataset.portalRole === 'guest'" in (ROOT/'js/app.js').read_text(encoding='utf-8'))
check('Navigation hover polish regression test exists',(ROOT/'tests/verify-navigation-hover-polish.js').exists())
check('Sidebar Accordion regression test exists',(ROOT/'tests/verify-sidebar-accordion.js').exists())
check('Sidebar Accordion implementation document exists',(ROOT/'docs/SIDEBAR_ACCORDION_v1.1.md').exists())
check('Sidebar Accordion QA document exists',(ROOT/'docs/SIDEBAR_ACCORDION_QA_v0.8.9.md').exists())
check('Sidebar Accordion implementation report exists',(ROOT/'docs/SIDEBAR_ACCORDION_IMPLEMENTATION_REPORT_v0.8.9.md').exists())
check('Guest sidebar fix report exists',(ROOT/'docs/GUEST_SIDEBAR_FIX_v0.8.5.md').exists())
check('Guest login shell fix report exists',(ROOT/'docs/GUEST_LOGIN_SHELL_FIX_v0.8.6.md').exists())
check('Guest login shell regression test exists',(ROOT/'tests/verify-guest-login-shell.py').exists())
check('Navigation implementation report exists',(ROOT/'docs/NAVIGATION_IMPLEMENTATION_REPORT_v0.8.3.md').exists())
check('Motion-aware opening asset exists',(ROOT/'assets/opening-v21-motion.html').exists())
check('Living dashboard verification report exists',(ROOT/'docs/VERIFICATION_REPORT_v0.8.md').exists())
check('Living dashboard test suite exists',(ROOT/'tests/verify-living-dashboard.py').exists())
check('Python backend exists',(ROOT/'backend_server.py').exists())
check('Local PHP runtime module exists',(ROOT/'php_runtime.py').exists())
check('PHP Playground runtime documentation exists',(ROOT/'docs/PHP_PLAYGROUND_RUNTIME_v0.9.9.md').exists())
check('PHP Playground verification test exists',(ROOT/'tests/verify-php-playground.py').exists())
check('PHP Playground API verification test exists',(ROOT/'tests/verify-php-playground-api.py').exists())
check('PHP Playground UI verification test exists',(ROOT/'tests/verify-php-playground-ui.js').exists())
check('Inline code coverage regression test exists',(ROOT/'tests/verify-inline-code-coverage.js').exists())
check('v0.9.9 release QA report exists',(ROOT/'docs/RELEASE_QA_REPORT_v0.9.9.md').exists())
check('v0.9.10 inline Playground report exists',(ROOT/'docs/INLINE_PHP_PLAYGROUND_v0.9.10.md').exists())
check('v0.9.11 inline code Playground report exists',(ROOT/'docs/INLINE_CODE_PLAYGROUND_v0.9.11.md').exists())
check('v0.9.10 release QA report exists',(ROOT/'docs/RELEASE_QA_REPORT_v0.9.10.md').exists())
check('v0.9.11 release QA report exists',(ROOT/'docs/RELEASE_QA_REPORT_v0.9.11.md').exists())
check('v0.9.9 update guide exists',(ROOT/'docs/UPDATE_GUIDE_v0.9.9.md').exists())
check('v0.9.10 update guide exists',(ROOT/'docs/UPDATE_GUIDE_v0.9.10.md').exists())
check('v0.9.11 update guide exists',(ROOT/'docs/UPDATE_GUIDE_v0.9.11.md').exists())
check('LMS backend service exists',(ROOT/'lms_management.py').exists())
check('LMS workflow verification exists',(ROOT/'tests/verify-lms.py').exists())
check('LMS architecture documentation exists',(ROOT/'docs/LMS_ARCHITECTURE_v0.5.md').exists())
check('LMS API reference exists',(ROOT/'docs/LMS_API_REFERENCE_v0.5.md').exists())
check('LMS database schema exists',(ROOT/'docs/LMS_DATABASE_SCHEMA_v0.5.sql').exists())
check('LMS ERD exists',(ROOT/'docs/LMS_ERD_v0.5.md').exists())
check('LMS permission matrix exists',(ROOT/'docs/LMS_ROLE_PERMISSION_MATRIX_v0.5.md').exists())
check('LMS security limitations documented',(ROOT/'docs/LMS_SECURITY_AND_LIMITATIONS_v0.5.md').exists())
check('LMS verification report exists',(ROOT/'docs/LMS_VERIFICATION_REPORT_v0.5.md').exists())
check('SQLite backend API client exists',(ROOT/'js/backend-client.js').exists())
check('Backend architecture documentation exists',(ROOT/'docs/BACKEND_DATABASE_ARCHITECTURE_v0.3.md').exists())
check('Academic Management architecture documentation exists',(ROOT/'docs/ACADEMIC_MANAGEMENT_ARCHITECTURE_v0.4.md').exists())
check('Academic Management migration documentation exists',(ROOT/'docs/MIGRATION_v0.4.md').exists())
check('Academic Management calculation policy exists',(ROOT/'docs/ACADEMIC_CALCULATION_POLICY_v0.4.md').exists())
check('Academic Management schema addendum exists',(ROOT/'docs/DATABASE_SCHEMA_v0.4.sql').exists())
check('Academic Management API reference exists',(ROOT/'docs/API_REFERENCE_v0.4.md').exists())
check('API reference exists',(ROOT/'docs/API_REFERENCE_v0.3.md').exists())
check('ERD exists',(ROOT/'docs/ERD_v0.3.md').exists())
check('Database schema SQL exists',(ROOT/'docs/DATABASE_SCHEMA_v0.3.sql').exists())
check('Role permission matrix exists',(ROOT/'docs/ROLE_PERMISSION_MATRIX_v0.3.md').exists())
check('Security limitations documented',(ROOT/'docs/SECURITY_AND_LIMITATIONS_v0.3.md').exists())
if checkpoint.exists():
    with zipfile.ZipFile(checkpoint) as z:
        bad=z.testzip(); check('Original Preview Kit ZIP CRC',bad is None)
        protected=['assets/opening-v21.html']
        for rel in protected:
            baseline=z.read('JavaWebLab_Stage04_Preview_Kit_v0.3/'+rel)
            current=(ROOT/rel).read_bytes()
            check(f'Protected source byte-identical: {rel}',hashlib.sha256(baseline).digest()==hashlib.sha256(current).digest())
        baseline_course=z.read('JavaWebLab_Stage04_Preview_Kit_v0.3/js/course-data.js').decode('utf-8')
        current_course=(ROOT/'js/course-data.js').read_text(encoding='utf-8')
        base_match=re.search(r'window\.JWL_COURSE_DATA\s*=\s*(\[.*\]);',baseline_course,re.S)
        current_match=re.search(r'window\.JWL_COURSE_DATA\s*=\s*(\[.*\]);',current_course,re.S)
        base_chapters=json.loads(base_match.group(1)) if base_match else []
        current_chapters=json.loads(current_match.group(1)) if current_match else []
        check('Original Preview Kit Chapters 01–02 content preserved', [c for c in current_chapters if c.get('id') in (1,2)] == [c for c in base_chapters if c.get('id') in (1,2)])
        check('Original preview styles remain in the checkpoint',
              all('JavaWebLab_Stage04_Preview_Kit_v0.3/css/'+name in z.namelist()
                  for name in ('app.css', 'visual-polish-01.css')))

rps=list((ROOT/'sources/rps').glob('*.pdf'))
check(f'RPS PDFs included {len(rps)}/7',len(rps)==7)

# Extract the literal RPS data object and verify its declared course/SKS/meeting totals.
data=(ROOT/'js/academic-data.js').read_text(encoding='utf-8')
match=re.search(r'window\.ACADEMIC_DATA\s*=\s*(\{.*\})\s*;?\s*$',data,re.S)
try:
    obj=json.loads(match.group(1)) if match else None
except Exception:
    obj=None
check('Academic data JSON parses',obj is not None)
if obj:
    courses=obj.get('courses',[])
    check(f'RPS course count {len(courses)}/7',len(courses)==7)
    sks=sum(int(c.get('sks',0)) for c in courses)
    meetings=sum(len(c.get('meetings',[])) for c in courses)
    check(f'SKS total {sks}/19',sks==19)
    check(f'RPS source meeting rows {meetings}/105',meetings==105)
    agenda_slots=sum(int(c.get('sks',0))*7 for c in courses)
    check(f'SKS-derived RPS agenda slots {agenda_slots}/133',agenda_slots==133)



stylesheets = sorted({ref for ref in p.refs + ai_parser.refs if ref.endswith('.css')})
workspace_css = (ROOT/'css/workspace-ui.css').read_text(encoding='utf-8')
editorial_css = (ROOT/'css/editorial-motion.css').read_text(encoding='utf-8')
check('All portal stylesheets have local source files', all((ROOT/ref).is_file() for ref in stylesheets))
check('CSS priority exceptions belong to the motion policy', all(
    '!important' not in re.sub(r'/\*[\s\S]*?\*/', '', (ROOT/ref).read_text(encoding='utf-8'))
    for ref in stylesheets if ref != 'css/motion-control.css'
))
css_rules = '\n'.join((ROOT/ref).read_text(encoding='utf-8') for ref in stylesheets)
media_widths = {
    int(width)
    for media in re.findall(r'@media\s*([^{}]+)\{', css_rules)
    for width in re.findall(r'(?:min|max)-width:\s*(\d+)px', media)
}
check('Media widths use the documented breakpoint scale', media_widths == {420, 640, 780, 781, 1120})
check('Layer depths use declared tokens', all(
    re.fullmatch(r'var\(--z-[\w-]+\)', value.strip())
    for value in re.findall(r'(?<![-\w])z-index:\s*([^;}]+)', css_rules)
))
check('Shared escaping precedes every template renderer', all(
    0 < html.find('js/html-escape.js') < html.find('js/'+file)
    for file in ('academic-hub.js', 'academic-calendar-view.js', 'role-portal.js',
                 'academic-management.js', 'lms.js', 'app.js', 'multi-file-playground.js')
))

try:
    import tinycss2
    for css_file in stylesheets:
        parsed=tinycss2.parse_stylesheet((ROOT/css_file).read_text(encoding='utf-8'),skip_whitespace=True,skip_comments=True)
        parse_errors=[node for node in parsed if node.type=='error']
        check(f'CSS parse {css_file}',not parse_errors)
except Exception as exc:
    check('CSS parser available',False)
    print('  CSS parser error:',exc)

check('Backend client loads before academic modules',html.find('js/backend-client.js')<html.find('js/academic-hub.js')>0)
check('Navigation preferences module loads before role portal and app',0 < html.find('js/navigation-preferences.js') < html.find('js/role-portal.js') < html.find('js/app.js'))
check('Role portal script is loaded after academic modules',html.find('js/role-portal.js')>html.find('js/academic-hub.js')>0)
check('Role portal stylesheet is loaded after academic styles',html.find('css/role-portal.css')>html.find('css/academic-hub.css')>0)
ai_entry=html.find('id="academicIntelligenceEntry"')
nav_open=html.find('<nav class="academic-nav"')
nav_close=html.find('</nav>',nav_open) if nav_open>=0 else -1
check('Dedicated Academic Intelligence entry is outside role-generated nav',ai_entry>=0 and nav_open>=0 and nav_close>=0 and ai_entry<nav_open)
role_js=(ROOT/'js/role-portal.js').read_text(encoding='utf-8')
check('Authenticated roles reveal the dedicated AI sidebar entry',"intelligenceEntry.hidden = role === 'guest'" in role_js)
check('Guest sidebar is hidden at the DOM level', 'sidebar.hidden = isGuest' in role_js)
check('Guest login uses an explicit body state', "classList.toggle('guest-login-active', isGuest)" in role_js and "classList.add('guest-login-active')" in role_js)
check('Guest sidebar receives an inline important display lock', "sidebar.style.setProperty('display', 'none', 'important')" in role_js)
check('Authenticated role removes the inline display lock', "sidebar.style.removeProperty('display')" in role_js)
check('Initial sidebar is hidden before scripts execute', '<aside class="sidebar" id="sidebar" aria-label="Indeks kurikulum" hidden style="display:none!important">' in html)
check('Guest login CSS forces sidebar off and workspace full width', 'body.guest-login-active #appShell #sidebar' in (ROOT/'css/workspace-ui.css').read_text(encoding='utf-8') and 'body.guest-login-active #appShell .workspace' in (ROOT/'css/workspace-ui.css').read_text(encoding='utf-8'))
check('Guest mobile sidebar opener is hidden at the DOM level', 'sidebarOpener.hidden = isGuest' in role_js)
backend=(ROOT/'backend_server.py').read_text(encoding='utf-8')
check('v0.9.7 keeps port 8903 to preserve the existing browser origin', 'ACADEMIC_HUB_PORT", "8903"' in backend)
launcher=(ROOT/'OPEN_PREVIEW_WINDOWS.bat').read_text(encoding='utf-8')
check('Windows launcher identifies v0.9.16', 'ACADEMIC HUB v0.9.16 - FLOATING AI TUTOR + GLOBAL PREFERENCES' in launcher)
check('Windows launcher pins preview port 8903', 'ACADEMIC_HUB_PORT=8903' in launcher)
check('macOS/Linux launcher defaults to preview port 8903', 'ACADEMIC_HUB_PORT:-8903' in (ROOT/'OPEN_PREVIEW_MAC_LINUX.sh').read_text(encoding='utf-8'))
check('Living Dashboard JS is loaded after Role Portal and before app',html.find('js/living-dashboard.js')>html.find('js/role-portal.js')>0 and html.find('js/living-dashboard.js')<html.find('js/app.js'))
check('Academic Management JS is loaded after Role Portal',html.find('js/academic-management.js')>html.find('js/role-portal.js')>0)
check('LMS JS is loaded after Academic Management and before app',html.find('js/lms.js')>html.find('js/academic-management.js')>0 and html.find('js/lms.js')<html.find('js/app.js'))
check('LMS CSS is linked', 'css/lms.css' in html)
check('Editorial Motion CSS is loaded after app styles', html.find('css/editorial-motion.css') > html.find('css/lms.css') > 0)
check('Data-derived dashboard chart uses the shared state layer', '.ed-mini-bars[data-data-chart="true"] i' in editorial_css and '@layer state' in editorial_css)
check('Editorial Motion JS is loaded after app router', html.find('js/editorial-motion.js') > html.find('js/app.js') > 0)
check('Motion controller loads before all app styles', 0 < html.find('js/motion-controller.js') < html.find('css/app.css'))
check('Java Web header rules are defined in the workspace stylesheet', '#appShell.route-jwl .editorial-header-inner' in workspace_css)
check('Curriculum index uses the shared theme', '--index-muted: color-mix(' in workspace_css)
check('JWL workspace hotfix regression test exists',(ROOT/'tests/verify-jwl-workspace-hotfix.js').exists())
check('Workspace sidebar ownership regression test exists',(ROOT/'tests/verify-workspace-sidebar-ownership.js').exists())
check('Workspace sidebar state controller report exists',(ROOT/'docs/WORKSPACE_SIDEBAR_STATE_CONTROLLER_v0.9.5.md').exists())
check('Shared sidebar controller can close compact flyout on expansion','closeCompactNavFlyout' in (ROOT/'js/role-portal.js').read_text(encoding='utf-8'))
check('UI copy audit report exists',(ROOT/'docs/UI_COPY_AUDIT_v0.9.5.md').exists())
check('Release QA report exists',(ROOT/'docs/RELEASE_QA_REPORT_v0.9.5.md').exists())
check('UI copy audit regression test exists',(ROOT/'tests/verify-ui-copy-audit.js').exists())
check('Dashboard copy cleanup report exists',(ROOT/'docs/DASHBOARD_COPY_CLEANUP_v0.9.6.md').exists())
check('Dashboard copy cleanup regression test exists',(ROOT/'tests/verify-dashboard-copy-cleanup.js').exists())
check('Release QA report v0.9.6 exists',(ROOT/'docs/RELEASE_QA_REPORT_v0.9.6.md').exists())
check('Placeholder cleanup report v0.9.7 exists',(ROOT/'docs/PLACEHOLDER_CLEANUP_v0.9.7.md').exists())
check('Release QA report v0.9.7 exists',(ROOT/'docs/RELEASE_QA_REPORT_v0.9.7.md').exists())
check('Learning Steps integration report v0.9.8 exists',(ROOT/'docs/LEARNING_STEPS_INTEGRATION_BATCH_03_07_v0.9.8.md').exists())
check('Release QA report v0.9.8 exists',(ROOT/'docs/RELEASE_QA_REPORT_v0.9.8.md').exists())
check('Authoring workbook is retained',(ROOT/'sources/learning_steps/batch-03-07-v0.3/JWP_Learning_Blueprint_21_Modul_v0.3_LEARNING_STEPS_BATCH_03-07.xlsx').exists())
check('Authoring JSON is retained',(ROOT/'sources/learning_steps/batch-03-07-v0.3/JWP_Learning_Steps_Batch_03-07_v0.3.json').exists())
check('Original Java Web PPT sources 03–07 are retained',all((ROOT/f'sources/ppt/java-web/Pertemuan {n} - Java Web.pptx').exists() for n in range(3,8)))
check('All 21 original Java Web PPT sources are retained',len(list((ROOT/'sources/ppt/java-web').glob('*.pptx')))==21)
check('JWP agenda normalization regression test exists',(ROOT/'tests/verify-rps-agenda-model.js').exists())
check('JWL sidebar scroll regression test exists',(ROOT/'tests/verify-jwp-sidebar-scroll.js').exists())
check('JWP AI reasoning regression test exists',(ROOT/'tests/verify-ai-jwp-reasoning.py').exists())
check('JWP AI module selector regression test exists',(ROOT/'tests/verify-ai-jwp-ui.js').exists())
for path in [
 'ai_code_validation.py','tests/verify-ai-knowledge-v0.9.15.py','tools/build_jwp_knowledge_assets.py',
 'tools/verify_jwp_code_examples.py','tools/run_jwp_live_benchmark.py',
 'sources/ai_knowledge/jwp_ppt_ocr.json','sources/ai_knowledge/jwp_official_references.json',
 'sources/ai_knowledge/jwp_concept_graph.json','sources/ai_knowledge/jwp_code_examples.json',
 'sources/ai_knowledge/jwp_error_catalog.json','sources/ai_knowledge/jwp_reasoning_benchmark_78.json',
 'docs/AI_KNOWLEDGE_SCHEMA_v0.9.15.md','docs/JWP_REASONING_BENCHMARK_v0.9.15.md',
 'docs/JWP_CODE_STATIC_VERIFICATION_v0.9.15.md','docs/JWP_PPT_IMAGE_OCR_REPORT.md',
 'docs/HYBRID_AI_ARCHITECTURE_v0.9.15.md','docs/JWP_AI_SOURCE_INDEX_v0.9.15.md']:
    check(f'v0.9.15 AI knowledge artifact exists: {path}',(ROOT/path).exists())
check('JWP AI conversation module migration test exists', 'Additive migration keeps pre-existing AI conversations intact.' in (ROOT/'tests/verify-ai-jwp-reasoning.py').read_text(encoding='utf-8'))
check('Full 21-module source mapping exists',(ROOT/'docs/SOURCE_MAPPING_M01_21.md').exists())
check('Module 09–21 source audit exists',(ROOT/'docs/SOURCE_AUDIT_M09_21.md').exists())
check('Adaptive Learning Path specification exists',(ROOT/'docs/ADAPTIVE_LEARNING_PATH_v0.9.14.md').exists())
check('JWP reasoning specification exists',(ROOT/'docs/JWP_AI_REASONING_v0.9.15.md').exists())
check('v0.9.15 release QA report exists',(ROOT/'docs/RELEASE_QA_REPORT_v0.9.15.md').exists())
check('v0.9.15 update guide exists',(ROOT/'docs/UPDATE_GUIDE_v0.9.15.md').exists())
check('v0.9.16 release QA report exists',(ROOT/'docs/RELEASE_QA_REPORT_v0.9.16.md').exists())
check('v0.9.16 update guide exists',(ROOT/'docs/UPDATE_GUIDE_v0.9.16.md').exists())
check('Floating tools stylesheet exists',(ROOT/'css/floating-tools.css').exists())
check('Floating tools regression test exists',(ROOT/'tests/verify-floating-tools.js').exists())
check('Floating Action Dock design specification exists',(ROOT/'docs/FLOATING_ACTION_DOCK_v0.9.16.md').exists())
check('Modules 01–08 preservation regression test exists',(ROOT/'tests/verify-baseline-preservation.js').exists())
check('Adaptive Learning Blueprint workbook exists',(ROOT/'sources/learning_steps/JWP_Learning_Blueprint_21_Modul_v0.5_ADAPTIVE.xlsx').exists())
check('Adaptive full-curriculum JSON exists',(ROOT/'sources/learning_steps/JWP_FULL_CURRICULUM_21_MODULES_v0.5_ADAPTIVE.json').exists())
check('v0.9.12 Modules 01–08 preservation baseline exists',(ROOT/'sources/learning_steps/baseline_v0.9.12_modules_01_08.json').exists())
check('RPS agenda helper is loaded before Academic Hub renderers',0 < html.find('js/rps-agenda.js?') < html.find('js/academic-hub.js?') < html.find('js/role-portal.js?'))
check('JWP independent scroll rules are in the workspace stylesheet', '#appShell.route-jwl .jwl-sidebar-scroll' in workspace_css and 'css/workspace-ui.css?v=' in html)
check('Multi-File Playground runtime is loaded before app',0 < html.find('js/multi-file-playground.js') < html.find('js/app.js'))
check('Placeholder cleanup regression test exists',(ROOT/'tests/verify-placeholder-cleanup.js').exists())
check('Role Portal dashboard renderer is cache-busted', 'js/role-portal.js?v=' in html)
check('HTML title identifies v0.9.16 release', bool(re.search(r'<title>Academic Hub[^<]*\bv0\.9\.16</title>', html)))
check('Course data is cache-busted', bool(re.search(r'js/course-data\.js\?v=[\w.-]+', html)))
check('Progress store loads before the Learning renderer', 0 < html.find('js/learning-progress.js?v=') < html.find('js/app.js?v='))
check('App stylesheet is cache-busted', bool(re.search(r'css/app\.css\?v=[\w.-]+', html)))
check('Navigation preferences script is cache-busted', bool(re.search(r'js/navigation-preferences\.js\?v=[\w.-]+', html)))
check('Academic Hub renderer is cache-busted', 'js/academic-hub.js?v=' in html)
check('Academic Management renderer is cache-busted', 'js/academic-management.js?v=' in html)
check('Unified activity model loads before the role portal', 0 < html.find('js/academic-activity.js?v=') < html.find('js/role-portal.js?v='))
check('Academic Intelligence script is cache-busted', 'js/intelligence.js?v=' in ai_html and 'js/course-data.js?v=0.9.15' in ai_html)
check('Tutor view loads before the floating tools', 0 < html.find('js/tutor-view.js?v=') < html.find('js/floating-tools.js?v='))
check('Course material workspace loads before the main app', 0 < html.find('js/course-lessons.js?v=') < html.find('js/app.js?v='))
check('Central motion policy CSS loads after editorial styles', html.find('css/motion-control.css') > html.find('css/editorial-motion.css') > 0)
check('Workspace CSS loads after established workspace features', html.find('css/workspace-ui.css') > html.find('css/study-dashboard.css') > 0)
check('Navigation, responsive rules and the sidebar scroll share an owner', all(mark in workspace_css for mark in ('.nav-compact', 'container-name: academic-workspace', '.jwl-sidebar-scroll')))
check('Main portal mounts the global floating tools and Settings preferences', 'ahFloatingToolsRoot' in html and 'floating-tools.js' in html and 'editorialMotionToggle' not in html)
check('Java Web Lab uses motion-aware opening asset', 'assets/opening-v21-motion.html' in (ROOT/'js/app.js').read_text(encoding='utf-8'))
check('Living Dashboard CSS is loaded after role portal styles',html.find('css/living-dashboard.css')>html.find('css/role-portal.css')>0)
check('Academic Management CSS is loaded after role portal styles',html.find('css/academic-management.css')>html.find('css/role-portal.css')>0)

# Source/feature presence assertions.
role=(ROOT/'js/role-portal.js').read_text(encoding='utf-8')
backend=(ROOT/'backend_server.py').read_text(encoding='utf-8')
academic=(ROOT/'academic_management.py').read_text(encoding='utf-8')
academic_frontend=(ROOT/'js/academic-management.js').read_text(encoding='utf-8')
lms=(ROOT/'lms_management.py').read_text(encoding='utf-8')
lms_frontend=(ROOT/'js/lms.js').read_text(encoding='utf-8')
security=(ROOT/'docs/SECURITY_AND_LIMITATIONS_v0.3.md').read_text(encoding='utf-8')
for label,token,source in [
 ('Learner portal route set',"learner:new Set",role),('Lecturer portal route set',"lecturer:new Set",role),('Administrator portal route set',"admin:new Set",role),
 ('Lecturer course assignment module','admin-teaching-assignments',role),('Learner submission workflow',"kind==='assignment'||kind==='assessment",role),
 ('Lecturer grading workflow',"kind==='grade'",role),('Administrator backup workflow','export-backup',role),('Server security boundary documented','localStorage',security),('Role portal uses backend API','AH_API.saveState',role),('Learner dashboard is role-scoped','visibleToLearner(user)',role),('Lecturer dashboard is assignment-scoped','assignedCourses(user)',role),('Learning Constellation is interactive','data-rp-open-course',role),('Class Pulse is rendered from scoped records','learnerActivityItems(user, list)',role),('Lecturer grading queue is rendered','Buka daftar penilaian',role),('No browser role session is used','activeUserId',role),('Backend session and CSRF safeguards','require_csrf',backend),('Academic KRS enrollment model','academic_enrollments',academic),('Academic final-grade workflow','finalize-grades',academic),('Timetable conflict validator','_schedule_conflict',academic),('Advisor assignment model','advisor_assignments',academic),('Learner KRS workspace','learner-krs',academic_frontend),('Learner transcript workspace','learner-transcript',academic_frontend),('Lecturer gradebook workspace','lecturer-gradebook',academic_frontend),('Administrator scheduling workspace','admin-scheduling',academic_frontend),('Academic Management API readiness gate','AH_ACADEMIC_READY',academic_frontend),('LMS schema migration','lms_init',lms),('LMS course authorization','can_access_course',lms),('LMS question bank','lms_questions',lms),('LMS timed quiz attempts','lms_quiz_attempts',lms),('LMS assignment submissions','lms_submissions',lms),('LMS discussion forum','lms_discussions',lms),('LMS notifications','lms_notifications',lms),('LMS file download authorization','lms_download',lms),('Learner LMS portal','lms-classroom',lms_frontend),('Lecturer Question Bank page','lms-question-bank',lms_frontend),('Admin LMS oversight page','lms-overview',lms_frontend),('Lecturer assignment grading form handler','kind===\'grade-submission\'',lms_frontend),('Learner assignment resubmission UI','Kirim ulang tugas',lms_frontend),('Quiz countdown UI','lmsCountdown',lms_frontend),('Quiz attempt resume workflow','resume-quiz',lms_frontend)]:
    check(label,token in source)


backend_compile=__import__('subprocess').run([sys.executable,'-m','py_compile',str(ROOT/'backend_server.py'),str(ROOT/'academic_management.py'),str(ROOT/'start_preview.py'),str(ROOT/'local_ai.py'),str(ROOT/'academic_reasoning.py'),str(ROOT/'ai_code_validation.py'),str(ROOT/'tools/run_jwp_live_benchmark.py'),str(ROOT/'tools/build_jwp_knowledge_assets.py'),str(ROOT/'tools/verify_jwp_code_examples.py'),str(ROOT/'tests/verify-ai-knowledge-v0.9.15.py')],capture_output=True,text=True)
check('Python backend syntax',backend_compile.returncode==0)
floating_test=__import__('subprocess').run(['node',str(ROOT/'tests/verify-floating-tools.js')],capture_output=True,text=True,timeout=30)
check('Floating Action Dock + AI Tutor regression',floating_test.returncode==0)
knowledge_test=__import__('subprocess').run([sys.executable,str(ROOT/'tests/verify-ai-knowledge-v0.9.15.py')],capture_output=True,text=True,timeout=60)
check('JWP AI knowledge integration 61/61',knowledge_test.returncode==0)
php_runtime_compile=__import__('subprocess').run([sys.executable,'-m','py_compile',str(ROOT/'php_runtime.py')],capture_output=True,text=True)
check('PHP runtime Python syntax',php_runtime_compile.returncode==0)
py_compile=__import__('subprocess').run([sys.executable,'-m','py_compile',str(ROOT/'lms_management.py'),str(ROOT/'backend_server.py')],capture_output=True,text=True)
check('LMS and backend Python syntax',py_compile.returncode==0)
p2_compile=__import__('subprocess').run([sys.executable,'-m','py_compile',str(ROOT/'course_lessons.py'),str(ROOT/'knowledge_check.py'),str(ROOT/'tools/run_jwp_live_benchmark.py')],capture_output=True,text=True)
check('P2 lesson and benchmark Python syntax',p2_compile.returncode==0)
# Verify every file recorded in the build manifest before packaging.
manifest_path = ROOT / 'BUILD_MANIFEST_SHA256.txt'
manifest_errors = []
manifest_count = 0
if manifest_path.exists():
    for line in manifest_path.read_text(encoding='utf-8').splitlines():
        if not line.strip():
            continue
        expected, rel = line.split('  ', 1)
        rel = rel.removeprefix('./')
        target = ROOT / rel
        manifest_count += 1
        if not target.exists() or hashlib.sha256(target.read_bytes()).hexdigest() != expected:
            manifest_errors.append(rel)
check(f'Build manifest SHA-256 verification {manifest_count - len(manifest_errors)}/{manifest_count}', not manifest_errors and manifest_count > 0)
if manifest_errors:
    print('  Manifest mismatches:', manifest_errors[:20])

print('Pre-archive package checks complete.')
if errors:
    print(f'FAILED: {len(errors)} checks')
    sys.exit(1)
print('All package checks passed.')

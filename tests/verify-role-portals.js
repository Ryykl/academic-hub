const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '..');
const checks = [];
function assert(name, condition) { checks.push({name,pass:!!condition}); if(!condition) console.error('FAIL',name); }
function stubElement() {
  const listeners = {};
  const classes = new Set();
  const styleValues = new Map();
  const classList = {
    toggle(name, force) { const on = force === undefined ? !classes.has(name) : !!force; if (on) classes.add(name); else classes.delete(name); return on; },
    remove(name) { classes.delete(name); },
    add(name) { classes.add(name); },
    contains(name) { return classes.has(name); }
  };
  const style = {
    setProperty(name, value, priority='') { styleValues.set(name, {value:String(value),priority}); },
    removeProperty(name) { const old=styleValues.get(name)?.value || ''; styleValues.delete(name); return old; },
    getPropertyValue(name) { return styleValues.get(name)?.value || ''; },
    getPropertyPriority(name) { return styleValues.get(name)?.priority || ''; }
  };
  return { dataset:{}, inert:false, classList, addEventListener(type,fn){listeners[type]=fn;}, click(){listeners.click?.();}, appendChild(){}, after(){}, querySelector(){return stubElement();}, querySelectorAll(){return [];}, set innerHTML(v){this._html=v;}, get innerHTML(){return this._html||'';}, set textContent(v){this._text=v;}, get textContent(){return this._text||'';}, set hidden(v){this._hidden=v;}, get hidden(){return !!this._hidden;}, setAttribute(){}, remove(){}, style, elements:{}, closest(){return null;} };
}
function createContext(role, { saveState = async()=>({ok:true}), reload = () => {}, logger = console } = {}) {
  const storage = new Map();
  const localStorage = {getItem:k=>storage.has(k)?storage.get(k):null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)};
  const els = new Map();
  const document = {
    documentElement:{dataset:{}},
    body:stubElement(),
    querySelector:s=>{if(!els.has(s))els.set(s,stubElement());return els.get(s);},
    querySelectorAll:()=>[],
    getElementById:id=>{if(!els.has('#'+id))els.set('#'+id,stubElement());return els.get('#'+id);},
    createElement:()=>stubElement()
  };
  const users = [
    {id:'demo-learner',name:'Ibnu Fajril Huda',email:'learner@academichub.local',role:'learner',status:'active',studentId:'SI-001'},
    {id:'demo-lecturer',name:'Angga Pramadjaya, S.Kom., M.M., M.Kom.',email:'lecturer@academichub.local',role:'lecturer',status:'active',employeeId:'DSN-001'},
    {id:'demo-admin',name:'Administrator',email:'admin@academichub.local',role:'admin',status:'active',employeeId:'ADM-001'}
  ];
  const user = users.find(u=>u.role===role) || null;
  const courses = [];
  const state = {
    users: role==='learner'?[users[0]]:role==='lecturer'?[users[1],users[0]]:users,
    enrollments: role==='learner' || role==='lecturer' ? [{id:'e1',userId:'demo-learner',courseId:'JWP',status:'active',enrolledAt:'2026-01-01'}] : [],
    teachingAssignments: role==='lecturer' ? [{id:'t1',lecturerId:'demo-lecturer',courseId:'JWP',assignedAt:'2026-01-01'}] : [],
    materials:[],assignments:[],assessments:[],submissions:[],grades:[],attendance:[],announcements:[],calendarEvents:[],notes:[],bookmarks:[],history:[],audit:[],courseOverrides:{},extraCourses:[],selectedGradeItemId:'',
    semester:{name:'Semester III',academicYear:'2026/2027',term:'Ganjil',status:'Aktif',startDate:'',endDate:''}
  };
  const boot = {ok:true,authenticated:!!user,user,csrf:'csrf-test',state,learningProgress:null,learnerSpace:null};
  const window = {
    AH_BACKEND_READY:Promise.resolve(boot),
    AH_API:{saveState,request:async()=>({ok:true}),login:async()=>boot,logout:async()=>({ok:true}),saveLearnerSpace:async()=>({ok:true}),saveLearningProgress:async()=>({ok:true})},
    JWL_APP_API:{navigateAcademic(){},continueLearning(){},showIndex(){}},
    matchMedia:()=>({matches:false,addEventListener(){}})
  };
  const context = {window,document,localStorage,console:logger,Date,Math,JSON,URL,Blob:function(){},location:{reload},confirm:()=>true,alert:()=>{},setTimeout,clearTimeout,Promise,FormData:function(){return {entries(){return []}}},FileReader:function(){}};
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root,'js/html-escape.js'),'utf8'),context);
  vm.runInContext(fs.readFileSync(path.join(root,'js/academic-data.js'),'utf8'),context);
  vm.runInContext(fs.readFileSync(path.join(root,'js/academic-hub.js'),'utf8'),context);
  vm.runInContext(fs.readFileSync(path.join(root,'js/navigation-preferences.js'),'utf8'),context);
  for (const file of ['unpam-calendar.js','academic-activity.js','academic-calendar-view.js']) {
    vm.runInContext(fs.readFileSync(path.join(root,'js',file),'utf8'),context);
  }
  vm.runInContext(fs.readFileSync(path.join(root,'js/role-portal.js'),'utf8'),context);
  return {context,window,document,localStorage,state};
}

(async()=>{
  const guest = createContext(null);
  await new Promise(resolve=>setImmediate(resolve));
  const hubGuest = guest.window.JWL_ACADEMIC_HUB;
  const guestHtml = hubGuest.render({type:'academic',page:'dashboard'});
  assert('Guest is routed to server-backed login gateway',guestHtml.includes('id="rpLoginForm"') && guestHtml.replace(/<[^>]+>/g,'').includes('Masuk ke Academic Hub'));
  assert('Demo portal shortcuts are present without exposing password fields',hubGuest.render({type:'academic',page:'dashboard'}).includes('Masuk sebagai Administrator'));
  assert('Guest cannot see Academic Intelligence sidebar entry',guest.document.getElementById('academicIntelligenceEntry').hidden === true);
  assert('Guest sidebar is hidden at the DOM level',guest.document.getElementById('sidebar').hidden === true);
  assert('Guest sidebar has inline display:none!important',guest.document.getElementById('sidebar').style.getPropertyValue('display') === 'none' && guest.document.getElementById('sidebar').style.getPropertyPriority('display') === 'important');
  assert('Guest login body state is active',guest.document.body.classList.contains('guest-login-active'));
  assert('Guest sidebar is inert and cannot receive focus',guest.document.getElementById('sidebar').inert === true);
  assert('Guest sidebar opener is hidden at the DOM level',guest.document.getElementById('openIndex').hidden === true);
  assert('Guest sidebar backdrop is hidden',guest.document.getElementById('sidebarBackdrop').hidden === true);
  assert('Guest workspace has no sidebar offset',guest.document.querySelector('.workspace').style.marginLeft === '0');

  for (const role of ['learner','lecturer','admin']) {
    const app = createContext(role);
    await new Promise(resolve=>setImmediate(resolve));
    const hub = app.window.JWL_ACADEMIC_HUB;
    const routeSets={
      learner:['dashboard','my-learning','courses','course','curriculum','planner','materials','assignments','assessments','calendar','grades','attendance','analytics','achievements','library','history','account-security'],
      lecturer:['dashboard','lecturer-courses','lecturer-course','lecturer-curriculum','lecturer-meetings','lecturer-materials','lecturer-assignments','lecturer-assessments','lecturer-students','lecturer-attendance','lecturer-grades','lecturer-analytics','lecturer-announcements','account-security'],
      admin:['dashboard','admin-users','admin-roles','admin-courses','admin-semesters','admin-enrollments','admin-teaching-assignments','admin-audit','admin-settings','account-security']
    };
    const other=role==='learner'?'lecturer-materials':role==='lecturer'?'admin-settings':'assessments';
    assert(`${role} identity is loaded from authenticated backend bootstrap`,app.window.JWL_ROLE_PORTAL.getUser()?.role===role);
    assert(`${role} sees the dedicated Academic Intelligence sidebar entry`,app.document.getElementById('academicIntelligenceEntry').hidden === false);
    assert(`${role} sidebar is restored after authentication`,app.document.getElementById('sidebar').hidden === false);
    assert(`${role} inline guest display lock is removed`,app.document.getElementById('sidebar').style.getPropertyValue('display') === '');
    assert(`${role} guest body state is cleared`,app.document.body.classList.contains('guest-login-active') === false);
    assert(`${role} sidebar is interactive after authentication`,app.document.getElementById('sidebar').inert === false);
    assert(`${role} sidebar backdrop is restored after authentication`,app.document.getElementById('sidebarBackdrop').hidden === false);
    assert(`${role} sidebar opener is restored after authentication`,app.document.getElementById('openIndex').hidden === false);
    hub.render({type:'academic',page:'dashboard'});
    const renderedNav = app.document.querySelector('.academic-nav').innerHTML;
    assert(`${role} receives its role-specific navigation groups`, renderedNav.includes(role==='learner'?'PLANNING &amp; SCHEDULE':role==='lecturer'?'TEACHING MANAGEMENT':'USERS &amp; ACCESS'));
    assert(`${role} receives Recently Visited and Pinned sections`, renderedNav.includes('PINNED') && renderedNav.includes('RECENTLY VISITED'));
    if (role==='learner') assert('Learner has a dedicated Java Web Lab workspace entry', renderedNav.includes('data-role-action="continue-jwp"'));
    assert(`${role} cannot open another role's protected route`,!hub.isRouteValid({page:other}));
    for(const page of routeSets[role]) {
      try {
        const html=hub.render({type:'academic',page,courseId:'JWP'});
        assert(`${role} route renders: ${page}`,typeof html==='string'&&html.length>60);
      } catch(error) {
        assert(`${role} route renders: ${page}`,false);
        console.error(error.stack);
      }
    }
    if(role==='learner') {
      const dashboard = hub.render({type:'academic',page:'dashboard'});
      assert('Learner dashboard renders own semester workspace', dashboard.includes('Dasbor belajar') && dashboard.includes('data-rp-open-course="JWP"') && dashboard.includes('Buka kelas'));
    }
    if(role==='lecturer') assert('Lecturer dashboard remains a distinct teaching workspace',hub.render({type:'academic',page:'dashboard'}).includes('MATA KULIAH / 02') && hub.render({type:'academic',page:'dashboard'}).includes('Buka daftar penilaian'));
    if(role==='admin') assert('Administrator user management form is present',hub.render({type:'academic',page:'admin-users'}).includes('data-rp-submit="create-user"'));
    assert(`${role} can access account security and password change form`,hub.render({type:'academic',page:'account-security'}).includes('data-rp-submit="change-password"'));
  }
  const freshLearner = createContext('learner');
  await new Promise(resolve=>setImmediate(resolve));
  const freshHub = freshLearner.window.JWL_ACADEMIC_HUB;
  const lockedAchievements = freshHub.render({type:'academic',page:'achievements'});
  assert('First Steps remains locked without a recorded dashboard visit', lockedAchievements.includes('First Steps') && lockedAchievements.includes('Locked'));
  freshHub.render({type:'academic',page:'dashboard'});
  const earnedAchievements = freshHub.render({type:'academic',page:'achievements'});
  assert('First Steps unlocks after a recorded dashboard visit', earnedAchievements.includes('First Steps') && earnedAchievements.includes('Unlocked'));

  const semester = freshHub.render({ type:'academic', page:'calendar', activityKind:'Agenda kampus',
    startDate:'2026-08-31', endDate:'2027-02-28' });
  assert('The extracted calendar still renders both exam weeks and the source link',
    semester.includes('Pekan UTS') && semester.includes('Pekan UAS') && semester.includes('Lihat poster asli'));
  assert('The common escape helper preserves text and attribute escaping',
    freshLearner.window.AH_ESCAPE_HTML('&<>"\'') === '&amp;&lt;&gt;&quot;&#39;');

  const snapshots = [];
  const failures = [new Error('offline'), null, Object.assign(new Error('stale'), {status:409})];
  let reloaded = false;
  const saving = createContext('learner', {
    logger:{error(){}},
    reload:()=>{ reloaded = true; },
    saveState:async payload => {
      snapshots.push(JSON.stringify(payload));
      const failure = failures.shift();
      if (failure) throw failure;
    }
  });
  await new Promise(resolve=>setImmediate(resolve));
  saving.window.JWL_ACADEMIC_HUB.render({type:'academic',page:'dashboard'});
  await new Promise(resolve=>setImmediate(resolve));
  const savePanel = saving.document.getElementById('rpSaveStatus');
  const retry = saving.document.getElementById('rpSaveRetry');
  assert('Transport failure appears inline and can be retried', !savePanel.hidden && retry.textContent === 'Coba simpan lagi');
  retry.click();
  await new Promise(resolve=>setImmediate(resolve));
  assert('Retry uses the same pending snapshot', snapshots.length === 2 && snapshots[0] === snapshots[1]);
  assert('A successful retry clears the inline failure', savePanel.hidden);
  saving.window.JWL_ACADEMIC_HUB.render({type:'academic',page:'calendar'});
  await new Promise(resolve=>setImmediate(resolve));
  assert('Conflict shows an explicit reload instead of resubmitting stale data', !reloaded && retry.textContent === 'Muat ulang halaman');
  retry.click();
  assert('Explicit reload is available after a conflict', reloaded && snapshots.length === 3);
  saving.window.JWL_ACADEMIC_HUB.render({type:'academic',page:'grades'});
  await new Promise(resolve=>setImmediate(resolve));
  assert('Navigation cannot requeue a rejected snapshot before reload', snapshots.length === 3);

  console.log(`Role portal static/runtime-template checks: ${checks.filter(c=>c.pass).length}/${checks.length} PASS`);
  if(checks.some(c=>!c.pass)) process.exit(1);
})().catch(error=>{console.error(error);process.exit(1);});

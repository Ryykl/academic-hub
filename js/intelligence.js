const $=s=>document.querySelector(s);let reportCache=null,overviewCache=null;
async function api(path,opts={}){const r=await fetch(path,{credentials:'same-origin',...opts,headers:{'Content-Type':'application/json',...(opts.headers||{})}});const j=await r.json();if(!r.ok)throw Object.assign(new Error(j.error||'Request gagal'),{status:r.status});return j}
async function csrf(){const b=await api('/api/bootstrap');return b.csrf||b.session?.csrf||b.auth?.csrf||''}
function card(k,v,sub=''){return `<article class="card"><div class="muted">${k}</div><div class="metric">${v??'—'}</div><div class="muted">${sub}</div></article>`}
function table(headers,rows){return `<div class="card"><table><thead><tr>${headers.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.map(r=>`<tr>${r.map(x=>`<td>${x??'—'}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${headers.length}">Belum ada data yang dapat ditampilkan.</td></tr>`}</tbody></table></div>`}
function csvDownload(name,rows){const blob=new Blob([rows.map(r=>r.map(x=>`"${String(x??'').replaceAll('"','""')}"`).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href)}
async function load(){
 const me = await (window.AH_BACKEND_READY || api('/api/bootstrap'));
 const user = me.user;
 if (!me.authenticated || !user) throw new Error('Masuk ke Academic Hub untuk membuka AI Tutor.');
 $('#who').textContent=`Masuk sebagai ${user.name||user.email} · ${user.role}`;overviewCache=await api('/api/intelligence/overview');const m=overviewCache.metrics||{};let metrics=[];
 if(user.role==='learner')metrics=[card('Mata kuliah aktif',m.activeCourses),card('Submission',m.submissions),card('Sudah dinilai',m.gradedSubmissions),card('Percobaan kuis',m.quizAttempts)];
 else if(user.role==='lecturer')metrics=[card('Mata kuliah',m.courses),card('Mahasiswa',m.learners),card('Submission',m.submissions),card('Menunggu penilaian',m.pendingGrading)];
 else metrics=[card('Learner',m.users?.learner||0),card('Lecturer',m.users?.lecturer||0),card('Courses',m.courses||0),card('Pemetaan outcome',m.outcomeMappings||0)];
 $('#metrics').innerHTML=metrics.join('');$('#courses').innerHTML=table(['Kode','Mata kuliah','SKS'],(overviewCache.courses||[]).map(c=>[c.code,c.name,c.sks]));renderOutcomes(overviewCache.outcomes||[]);
 const courses = overviewCache.courses || [];
 $('#oc-course').replaceChildren(...courses.map(course => {
   const item = document.createElement('option');
   item.value = course.id;
   item.textContent = [course.code, course.name].filter(Boolean).join(' · ');
   return item;
 }));
 const firstLoad = !tutorReady;
 const selected = firstLoad ? tutorView.fromUrl() : aiScope.read();
 aiScope.setCourses(courses);
 aiScope.assign(selected);
 tutorReady = true;
 $('#ai-course').disabled = false;
 updateTutorControls();
 updateTutorScopeHelp();
 if (firstLoad) { void checkLocalAI(); void loadAiHistory(); }
 if(user.role!=='learner'){await loadWarnings();await loadLecturer()}else{$('#warning').innerHTML='<p>Early warning ditujukan kepada dosen dan administrator.</p>'}
 if(user.role==='admin'){const p=await api('/api/intelligence/program-analytics');$('#program-data').innerHTML=table(['Program','Jumlah learner','Learner terdaftar aktif'],p.programs.map(x=>[x.program,x.learners,x.activeEnrolledLearners]))}
}
function renderOutcomes(rows){$('#ev-mapping').innerHTML=rows.map(x=>'<option value="'+x.id+'">'+x.code+' — '+x.title+'</option>').join('');$('#outcome-summary').innerHTML=rows.length?`${rows.length} mapping CPL/CPMK tercatat.`:'Belum ada pemetaan CPL/CPMK. Tambahkan berdasarkan RPS yang sudah divalidasi.';$('#outcome-table').innerHTML=table(['Course ID','Jenis','Kode','Judul','Target','Evidence','Rata-rata evidence'],rows.map(x=>[x.course_id,x.kind,x.code,x.title,x.target+'%',x.evidence_count,x.average_score==null?'—':Number(x.average_score).toFixed(1)+'%']))}
async function loadWarnings(){const x=await api('/api/intelligence/early-warning');$('#warnings').innerHTML=table(['Mahasiswa','Mata kuliah','Tugas lewat tenggat','Submission belum dinilai','Level'],x.items.map(i=>[i.learner,i.course,i.missingAssignments,i.ungradedOver7Days,i.severity]));}
async function loadLecturer(){try{const x=await api('/api/intelligence/lecturer-performance');$('#lecturer-data').innerHTML=table(['Mata kuliah','Mahasiswa','Tugas','Submission','Dinilai','Penyelesaian penilaian'],x.courses.map(c=>[c.course,c.learners,c.assignments,c.submissions,c.graded,c.gradingCompletion==null?'—':c.gradingCompletion+'%']))}catch(e){$('#lecturer-data').textContent=e.message}}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.panel').forEach(x=>x.classList.toggle('hidden',x.id!==b.dataset.tab));document.body.classList.toggle('ai-focus',b.dataset.tab==='assistant')});
$('#outcome-form').onsubmit=async e=>{e.preventDefault();try{const token=await csrf();await api('/api/intelligence/outcomes',{method:'POST',headers:{'X-CSRF-Token':token},body:JSON.stringify({courseId:$('#oc-course').value,kind:$('#oc-kind').value,code:$('#oc-code').value,parentCode:$('#oc-parent').value,title:$('#oc-title').value,target:Number($('#oc-target').value),description:$('#oc-desc').value})});$('#oc-msg').textContent='Pemetaan tersimpan.';await load()}catch(e){$('#oc-msg').textContent=e.message}};
$('#evidence-form').onsubmit=async e=>{e.preventDefault();try{const token=await csrf();await api('/api/intelligence/evidence',{method:'POST',headers:{'X-CSRF-Token':token},body:JSON.stringify({mappingId:$('#ev-mapping').value,learnerId:$('#ev-learner').value,sourceType:$('#ev-type').value,sourceId:$('#ev-source').value,score:Number($('#ev-score').value)})});$('#ev-msg').textContent='Evidence tersimpan.';await load()}catch(e){$('#ev-msg').textContent=e.message}};

$('#export-json').onclick=async()=>{try{reportCache=await api('/api/intelligence/report');const blob=new Blob([JSON.stringify(reportCache,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='academic-intelligence-report.json';a.click();URL.revokeObjectURL(a.href);$('#report-note').textContent='Report berhasil diekspor.'}catch(e){$('#report-note').textContent=e.message}};
$('#export-csv').onclick=async()=>{try{const x=await api('/api/intelligence/lecturer-performance');csvDownload('course-performance.csv',[['Course','Learners','Assignments','Submissions','Graded','Grading completion'],...x.courses.map(c=>[c.course,c.learners,c.assignments,c.submissions,c.graded,c.gradingCompletion])])}catch(e){$('#report-note').textContent=e.message}};
const tutorView = window.AH_TUTOR_VIEW;
const aiScope = tutorView.createScope($('#ai-course'), $('#ai-module'), $('#ai-step'), $('#ai-step-label'));
const aiAsk = $('#ask-ai');
const aiSearch = $('#ai-search');
const aiQuestion = $('#ai-question');
const aiLog = $('#ai-chat-log');
const aiAnswer = $('#ai-answer');
let activeAiConversation = '';
let tutorReady = false;
let tutorModelAvailable = null;
let tutorSending = false;
let tutorRequestVersion = 0;

function updateTutorControls() {
  aiAsk.disabled = !tutorReady || tutorSending;
  aiSearch.disabled = !tutorReady || tutorSending;
  aiAsk.textContent = tutorModelAvailable === false ? 'Cari materi' : 'Kirim pertanyaan';
  aiSearch.hidden = tutorModelAvailable === false;
}

function updateTutorScopeHelp() {
  const {courseId, moduleId, stepId} = aiScope.read();
  $('#ai-module-help').textContent = stepId ? `Konteks: ${aiScope.label()}.`
    : moduleId ? 'Pilih langkah atau gunakan seluruh modul.'
    : courseId === 'JWP' ? 'Pilih modul untuk mempersempit pencarian.'
    : 'Pilih Java Web Programming untuk menggunakan fokus modul dan langkah.';
}

function clearTutorConversation(message) {
  tutorRequestVersion += 1;
  tutorSending = false;
  activeAiConversation = '';
  aiLog.replaceChildren();
  aiAnswer.textContent = message;
  updateTutorControls();
}

function addChatMessage(role, text) {
  const article = tutorView.element('article', '', `chat-msg ${role === 'user' ? 'user' : 'assistant'}`);
  article.append(tutorView.element('strong', role === 'user' ? 'Kamu' : 'AI Tutor'),
    tutorView.element('p', text, 'tutor-chat-text'));
  aiLog.append(article);
  return article;
}

async function tutorApi(path, body) {
  if (window.AH_API?.request) return window.AH_API.request(path, body === undefined ? {} : {method:'POST', body});
  if (body === undefined) return api(path);
  const token = await csrf();
  return api(path, {method:'POST',headers:{'X-CSRF-Token':token},body:JSON.stringify(body)});
}

async function checkLocalAI() {
  const button = $('#ai-check-status');
  button.disabled = true;
  $('#ai-status').textContent = 'Memeriksa Ollama…';
  try {
    const result = await tutorApi('/api/ai/status');
    tutorModelAvailable = Boolean(result.available && result.modelInstalled);
    $('#ai-status').textContent = tutorView.modelStatus(result);
    const k = result.knowledge;
    $('#kb-status').textContent = k ? `${k.sources || 0} sumber terindeks · ${k.chunks || 0} potongan` : 'Jumlah sumber belum tersedia.';
  } catch {
    tutorModelAvailable = null;
    $('#ai-status').textContent = 'Status Ollama belum dapat diperiksa. Pencarian sumber tetap tersedia.';
    $('#kb-status').textContent = 'Status indeks belum dapat diperiksa.';
  } finally {
    button.disabled = false;
    updateTutorControls();
  }
}

async function openTutorConversation(id) {
  const version = ++tutorRequestVersion;
  tutorSending = true;
  updateTutorControls();
  aiAnswer.textContent = 'Memuat percakapan…';
  try {
    const {conversation, messages} = await tutorApi('/api/ai/conversations/' + encodeURIComponent(id));
    if (version !== tutorRequestVersion) return;
    aiScope.assign({courseId:conversation.course_id, moduleId:conversation.module_id, stepId:conversation.step_id});
    updateTutorScopeHelp();
    activeAiConversation = id;
    aiLog.replaceChildren();
    for (const message of messages) {
      const article = addChatMessage(message.role, message.content);
      if (message.role === 'assistant') tutorView.appendSources(article, message, tutorApi);
    }
    aiAnswer.textContent = 'Percakapan dimuat.';
    aiQuestion.focus();
  } catch (error) {
    if (version === tutorRequestVersion) aiAnswer.textContent = error.message;
  } finally {
    if (version === tutorRequestVersion) {
      tutorSending = false;
      updateTutorControls();
    }
  }
}

async function loadAiHistory() {
  const history = $('#ai-history');
  try {
    const {items} = await tutorApi('/api/ai/conversations');
    if (!items.length) {
      history.textContent = 'Belum ada percakapan.';
      return;
    }
    const buttons = items.map(item => {
      const module = item.module_id ? ` · Modul ${String(item.module_id).padStart(2, '0')}` : '';
      const button = tutorView.element('button', `${item.title} · ${item.course_id || 'Lintas mata kuliah'}${module}`, 'tutor-history-button');
      button.type = 'button';
      button.addEventListener('click', () => openTutorConversation(item.id));
      return button;
    });
    history.replaceChildren(...buttons);
  } catch (error) { history.textContent = error.message; }
}

async function askTutor(evidenceOnly = false) {
  const question = aiQuestion.value.trim();
  if (!tutorReady || tutorSending) return;
  if (!question) {
    aiAnswer.textContent = 'Isi pertanyaan atau kata kunci terlebih dahulu.';
    aiQuestion.focus();
    return;
  }
  const search = evidenceOnly || tutorModelAvailable === false;
  const body = {...aiScope.read(), question};
  const version = ++tutorRequestVersion;
  tutorSending = true;
  updateTutorControls();
  aiAnswer.textContent = search ? 'Mencari materi…' : 'Mencari sumber dan menyiapkan jawaban…';
  addChatMessage('user', question).scrollIntoView?.({block:'nearest'});
  try {
    const result = search ? await tutorApi('/api/ai/search', body)
      : await tutorApi('/api/ai/chat', {...body, conversationId:activeAiConversation});
    if (version !== tutorRequestVersion) return;
    if (result.conversationId) {
      activeAiConversation = result.conversationId;
      void loadAiHistory();
    }
    if (result.modelAvailable === false) {
      tutorModelAvailable = false;
      $('#ai-status').textContent = tutorView.modelStatus(null);
    }
    const answer = result.answer || (result.mode === 'evidence' ? 'Hasil pencarian dari indeks materi.' : 'AI tidak mengembalikan jawaban.');
    const article = addChatMessage('assistant', answer);
    tutorView.appendSources(article, result, tutorApi);
    article.scrollIntoView?.({block:'nearest'});
    aiAnswer.textContent = tutorView.resultStatus(result);
    if (!search && aiQuestion.value.trim() === question) aiQuestion.value = '';
  } catch (error) {
    if (version === tutorRequestVersion) aiAnswer.textContent = `Permintaan belum berhasil: ${error.message}`;
  } finally {
    if (version === tutorRequestVersion) {
      tutorSending = false;
      updateTutorControls();
      if ([document.body, aiAsk, aiSearch].includes(document.activeElement)) aiQuestion.focus();
    }
  }
}

function tutorSelectionChanged() {
  updateTutorScopeHelp();
  clearTutorConversation(`Percakapan baru · ${aiScope.label()}`);
}

aiAsk.addEventListener('click', () => askTutor());
aiSearch.addEventListener('click', () => askTutor(true));
$('#ai-check-status').addEventListener('click', checkLocalAI);
$('#ai-course').addEventListener('change', () => { aiScope.courseChanged(); tutorSelectionChanged(); });
$('#ai-module').addEventListener('change', () => { aiScope.moduleChanged(); tutorSelectionChanged(); });
$('#ai-step').addEventListener('change', tutorSelectionChanged);
aiQuestion.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    void askTutor();
  }
});
$('#ai-new-chat').addEventListener('click', () => { clearTutorConversation('Percakapan baru siap.'); aiQuestion.focus(); });
updateTutorControls();
const FD_EXAMPLE={attributes:'NIM, Nama_Mahasiswa, Kode_MK, Nama_MK, Kode_Dosen, Nama_Dosen, Nilai',dependencies:['NIM -> Nama_Mahasiswa','Kode_MK -> Nama_MK, Kode_Dosen','Kode_Dosen -> Nama_Dosen','NIM, Kode_MK -> Nilai']};
$('#fd-load-example').onclick=()=>{$('#fd-attributes').value=FD_EXAMPLE.attributes;$('#fd-dependencies').value=FD_EXAMPLE.dependencies.join('\n');$('#fd-result').textContent='Contoh relasi dimuat. Periksa atribut dan dependensi, lalu jalankan analisis.'};
$('#fd-clear').onclick=()=>{$('#fd-attributes').value='';$('#fd-dependencies').value='';$('#fd-result').textContent='';};
$('#fd-run').onclick=async()=>{const attrs=$('#fd-attributes').value.split(',').map(x=>x.trim()).filter(Boolean);const fdLines=$('#fd-dependencies').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!attrs.length||!fdLines.length){$('#fd-result').textContent='Masukkan atribut dan functional dependencies, atau gunakan tombol “Muat contoh relasi”.';return}const fds=[];for(const line of fdLines){const parts=line.split(/->|→/);if(parts.length!==2){$('#fd-result').textContent='Format FD tidak valid: '+line;return}fds.push({determinant:parts[0].split(',').map(x=>x.trim()).filter(Boolean),dependent:parts[1].split(',').map(x=>x.trim()).filter(Boolean)})}try{const token=await csrf();const r=await api('/api/ai/fd-analyze',{method:'POST',headers:{'X-CSRF-Token':token},body:JSON.stringify({attributes:attrs,functionalDependencies:fds})});const lines=[];lines.push('CANDIDATE KEY\n'+r.candidateKeys.map(k=>'• ('+k.join(', ')+')').join('\n'));lines.push('ATTRIBUTE CLOSURES\n'+Object.entries(r.singleAttributeClosures).map(([k,v])=>k+'⁺ = { '+v.join(', ')+' }').join('\n'));lines.push('PARTIAL DEPENDENCIES\n'+(r.partialDependencies.length?r.partialDependencies.map(x=>x.determinant.join(', ')+' → '+x.dependent+' (bagian dari key '+x.key.join(', ')+')').join('\n'):'Tidak ditemukan berdasarkan FD yang diberikan.'));lines.push('HASIL DEKOMPOSISI 2NF\n'+r.decomposition2NF.map((x,i)=>`${i+1}. ${x.attributes.join(', ')}\n   PK: ${x.primaryKey.join(', ')||'perlu ditinjau'}\n   FK: ${(x.foreignKeys||[]).map(f=>f.attributes.join(', ')+' → '+f.references.join(', ')).join('; ')||'—'}`).join('\n'));lines.push('TRANSITIVE DEPENDENCIES\n'+(r.transitiveDependencies.length?r.transitiveDependencies.map(x=>x.determinant.join(', ')+' → '+x.intermediate+' → '+x.dependent).join('\n'):'Tidak ditemukan berdasarkan pola rantai FD yang dianalisis.'));lines.push('HASIL SINTESIS 3NF\n'+r.decomposition3NF.map((x,i)=>`${i+1}. ${x.attributes.join(', ')}\n   PK: ${x.primaryKey.join(', ')||'perlu ditinjau'}\n   FK: ${(x.foreignKeys||[]).map(f=>f.attributes.join(', ')+' → '+f.references.join(', ')).join('; ')||'—'}`).join('\n'));lines.push('CATATAN\n'+r.assumptions.map(x=>'• '+x).join('\n'));$('#fd-result').textContent=lines.join('\n\n')}catch(e){$('#fd-result').textContent='Analisis gagal: '+e.message}};
load().catch(error=>{
  $('#who').textContent = error.message;
  if (!tutorReady) {
    $('#ai-status').textContent = error.message;
    $('#kb-status').textContent = 'Indeks tersedia setelah masuk.';
  }
});

if (window.location.hash === '#assistant') document.querySelector('[data-tab="assistant"]')?.click();

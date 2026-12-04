from __future__ import annotations
import json, sqlite3, sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
import local_ai
from ai_code_validation import validate_code_question
checks=[]
def check(name,ok,detail=''):
    checks.append((name,bool(ok),detail)); print(('PASS ' if ok else 'FAIL ')+name+(f' — {detail}' if detail else ''))
con=sqlite3.connect(':memory:'); con.row_factory=sqlite3.Row
con.executescript("""
CREATE TABLE courses(id TEXT PRIMARY KEY,name TEXT);
CREATE TABLE users(id TEXT PRIMARY KEY,role TEXT);
CREATE TABLE enrollments(user_id TEXT,course_id TEXT,status TEXT);
INSERT INTO courses VALUES('JWP','Java Web Programming');
INSERT INTO users VALUES('learner-1','learner');
INSERT INTO enrollments VALUES('learner-1','JWP','active');
CREATE TABLE ai_knowledge_sources(id TEXT PRIMARY KEY,course_id TEXT NOT NULL,source_name TEXT NOT NULL,source_hash TEXT NOT NULL UNIQUE,indexed_at TEXT NOT NULL,chunk_count INTEGER NOT NULL DEFAULT 0);
CREATE TABLE ai_knowledge_chunks(id TEXT PRIMARY KEY,source_id TEXT NOT NULL,course_id TEXT NOT NULL,source_name TEXT NOT NULL,page INTEGER NOT NULL DEFAULT 0,chunk_no INTEGER NOT NULL DEFAULT 0,content TEXT NOT NULL);
CREATE TABLE ai_conversations(id TEXT PRIMARY KEY,user_id TEXT NOT NULL,course_id TEXT,scope_json TEXT NOT NULL DEFAULT '[]',module_id INTEGER,title TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);
CREATE TABLE ai_messages(id TEXT PRIMARY KEY,conversation_id TEXT NOT NULL,role TEXT NOT NULL,content TEXT NOT NULL,sources_json TEXT NOT NULL DEFAULT '[]',created_at TEXT NOT NULL);
INSERT INTO ai_conversations VALUES('legacy-conv','learner-1','JWP','["JWP"]',9,'legacy','2026-01-01','2026-01-01');
INSERT INTO ai_messages VALUES('legacy-msg','legacy-conv','user','keep this','[]','2026-01-01');
""")
local_ai.init(con)
check('Additive migration preserves prior AI conversation',con.execute("SELECT content FROM ai_messages WHERE id='legacy-msg'").fetchone()[0]=='keep this')
for table,expected in [('ai_concepts',64),('ai_concept_relations',205),('ai_code_examples',120),('ai_error_patterns',12),('ai_reasoning_benchmarks',78)]:
    got=con.execute(f'SELECT COUNT(*) FROM {table}').fetchone()[0]; check(f'{table} seeded',got==expected,f'{got}/{expected}')
official=con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_type='Dokumentasi resmi'").fetchone()[0]
ocr=con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_type='OCR PPT'").fetchone()[0]
ppt=con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_type='PPT dosen'").fetchone()[0]
learning=con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_type='Learning Steps'").fetchone()[0]
check('21 Learning Steps sources indexed',learning==21,str(learning)); check('21 editable PPT sources indexed',ppt==21,str(ppt))
check('Official documentation sources indexed',official==24,str(official)); check('OCR image-derived PPT sources indexed',ocr>=1,str(ocr))
audit=con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_type='Audit sumber'").fetchone()[0]
check('Source audit notes indexed separately',audit==4,str(audit))
jwp_sources=con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE course_id='JWP'").fetchone()[0]
check('JWP source corpus includes expected enrichment',jwp_sources>=103,str(jwp_sources))
ocr_chunks=con.execute("SELECT COUNT(*) FROM ai_knowledge_chunks WHERE evidence_status='unverified_ocr'").fetchone()[0]
check('OCR chunks carry unverified evidence status',ocr_chunks>=20,str(ocr_chunks))
check('Benchmark prompts are not indexed as source content',con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_name LIKE '%benchmark%'").fetchone()[0]==0)
curr=json.loads((ROOT/'sources/learning_steps/JWP_FULL_CURRICULUM_21_MODULES_v0.5_ADAPTIVE.json').read_text(encoding='utf8'))
for m in curr['modules']:
    mid=int(m['id']); q=f"Jelaskan konsep {m.get('title','')} pada Java Web Programming"
    found=local_ai._search(con,['JWP'],q,8,module_id=mid)
    ok=any(x['sourceType']=='Learning Steps' and mid in x.get('moduleIds',[]) for x in found)
    check(f'Concept retrieval Modul {mid:02d}',ok,found[0]['sourceType'] if found else 'no result')
benchmark=json.loads((ROOT/'sources/ai_knowledge/jwp_reasoning_benchmark_78.json').read_text(encoding='utf8'))
code_cases=[x for x in benchmark['cases'] if x['type']=='code_reasoning']
source_cases=[x for x in benchmark['cases'] if x['type']=='source_reasoning']
conflict_cases=[x for x in benchmark['cases'] if x['type']=='conflict_or_abstention']
code_fixtures=sum(1 for x in code_cases if con.execute('SELECT 1 FROM ai_code_examples WHERE id=?',(x.get('codeExampleId'),)).fetchone())
check('All 21 code benchmark fixtures resolve',len(code_cases)==21 and code_fixtures==21,f'{code_fixtures}/21')
source_coverage=0
for case in source_cases:
    mid=case.get('moduleId'); mod=next((x for x in curr['modules'] if int(x['id'])==int(mid)),None)
    expected=(mod or {}).get('sourceFiles') or []; all_found=True
    for name in expected:
        base=__import__('re').split(r'\s+·\s+(?:slide|halaman)',str(name),maxsplit=1,flags=__import__('re').I)[0].strip()
        stype='RPS' if base.lower().endswith('.pdf') else 'PPT dosen'
        if not con.execute('SELECT 1 FROM ai_knowledge_sources WHERE source_type=? AND source_name LIKE ? LIMIT 1',(stype,'%'+Path(base).name+'%')).fetchone(): all_found=False; break
    if all_found: source_coverage+=1
check('All 21 source benchmark mappings resolve',len(source_cases)==21 and source_coverage==21,f'{source_coverage}/21')
check('All 15 conflict/abstention cases are defined',len(conflict_cases)==15,str(len(conflict_cases)))
for source_type in ('RPS','PPT dosen','Learning Steps','Dokumentasi resmi','OCR PPT','Contoh kode terstruktur','Katalog diagnosis','Audit sumber'):
    exists=con.execute('SELECT 1 FROM ai_knowledge_sources WHERE source_type=? LIMIT 1',(source_type,)).fetchone() is not None
    check(f'Source type metadata: {source_type}',exists)
code_source=local_ai._code_example_sources(con,'Buat contoh PHP untuk menghitung total pembelian',3,2)
check('Code retrieval returns structured source examples',bool(code_source) and code_source[0]['sourceType']=='Contoh kode terstruktur')
check('Code retrieval preserves source status',bool(code_source) and bool(code_source[0]['sourceStatus']))
verification_counts=con.execute("SELECT COUNT(*) FROM ai_code_examples WHERE verification_json LIKE '%syntax_checked%'").fetchone()[0]
check('Code examples retain static verification metadata',verification_counts>=1,str(verification_counts))
php_ok=validate_code_question('Periksa kode ini:\n```php\n<?php echo 2 + 2;\n```')
check('PHP parse-only validation is explicit',bool(php_ok) and php_ok['mode']=='parse_only_never_execute')
js_bad=validate_code_question('Periksa kode ini:\n```javascript\nconst x = ;\n```')
check('JavaScript syntax error is detected when Node exists',bool(js_bad) and js_bad['checks'][0]['status'] in {'syntax_error','not_available'})
servlet=validate_code_question('```java\nimport javax.servlet.http.HttpServlet;\npublic class Example extends HttpServlet {}\n```')
check('Servlet compilation is not falsely claimed without API classpath',bool(servlet) and servlet['checks'][0]['status']=='not_checked')
irrelevant=local_ai._search(con,['JWP'],'Apa ibu kota Indonesia?',8)
check('Unrelated question is below evidence threshold',local_ai._evidence_status(irrelevant,'JWP')=='insufficient')
relevant=local_ai._search(con,['JWP'],'Jelaskan CSS box model dan selector',8,module_id=9)
check('Course question reaches strong retrieval evidence',local_ai._evidence_status(relevant,'JWP')=='strong')
_,valid=local_ai._validate_answer_citations('Konsep ini dijelaskan pada [S1].',relevant)
check('Citation index validation accepts available source',valid=='valid_indices')
_,bad=local_ai._validate_answer_citations('Klaim ini [S99].',relevant)
check('Citation index validation rejects fabricated source index',bad=='invalid')
called={'value':False}
def forbidden_call(messages):
    called['value']=True; raise AssertionError('Ollama should not be called for insufficient evidence')
local_ai._ollama_chat=forbidden_call
abstain=local_ai.chat(con,{'id':'learner-1','role':'learner'},{'courseId':'JWP','question':'Apa ibu kota Indonesia?'})
check('Insufficient evidence returns abstention',abstain['evidenceStatus']=='insufficient')
check('Insufficient evidence skips model inference',not called['value'])
check('Abstention is stored in conversation history',con.execute('SELECT COUNT(*) FROM ai_messages WHERE conversation_id=?',(abstain['conversationId'],)).fetchone()[0]==2)
# Verify generated code is also parsed after the local model responds.
def fake_code_answer(messages):
    return ('Contoh kode PHP:\n```php\n<?php echo 2 + 2;\n```\n[S1]', {'completionTokens':20})
local_ai._ollama_chat=fake_code_answer
generated=local_ai.chat(con,{'id':'learner-1','role':'learner'},{'courseId':'JWP','moduleId':3,'question':'Buat contoh PHP sederhana untuk menampilkan hasil perhitungan.'})
check('Generated code receives parse-only validation',bool(generated.get('generatedCodeValidation')))
check('Generated code validation does not execute the program',generated.get('generatedCodeValidation',{}).get('mode')=='parse_only_never_execute')
failed=[x for x in checks if not x[1]]
print(f'\nRESULT: {len(checks)-len(failed)}/{len(checks)} PASS')
if failed: raise SystemExit(1)

import json, sqlite3, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import local_ai

con=sqlite3.connect(':memory:')
con.row_factory=sqlite3.Row
con.execute('PRAGMA foreign_keys=ON')
con.executescript('''
CREATE TABLE courses(id TEXT PRIMARY KEY,name TEXT);
CREATE TABLE users(id TEXT PRIMARY KEY,role TEXT);
CREATE TABLE enrollments(user_id TEXT,course_id TEXT,status TEXT);
''')
for path in local_ai.KNOWLEDGE_DIR.glob('*.json'):
    data=json.loads(path.read_text(encoding='utf-8'))
    con.execute('INSERT OR IGNORE INTO courses(id,name) VALUES(?,?)',(data['course_id'],data.get('course_name',data['course_id'])))
con.execute("INSERT OR IGNORE INTO courses(id,name) VALUES('JWP','Java Web Programming')")
con.execute("INSERT INTO users(id,role) VALUES('learner-1','learner')")
con.execute("INSERT INTO enrollments(user_id,course_id,status) VALUES('learner-1','JWP','active')")
local_ai.init(con)

modules=con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_name LIKE 'Academic Hub Learning Steps%'").fetchone()[0]
ppt_sources=con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_type='PPT dosen'").fetchone()[0]
ppt_chunks=con.execute("SELECT COUNT(*) FROM ai_knowledge_chunks c JOIN ai_knowledge_sources s ON s.id=c.source_id WHERE s.source_type='PPT dosen'").fetchone()[0]
assert modules==21, f'Expected 21 Learning Steps module sources, got {modules}'
assert ppt_sources==21, f'Expected 21 PPT source files, got {ppt_sources}'
assert ppt_chunks>150, f'PPT slide chunks not indexed: {ppt_chunks}'

for question,module_id,expected in [
    ('document.write javascript program.js',8,'Learning Steps'),
    ('CSS selector box model',9,'Learning Steps'),
    ('MVC Spring NetBeans Tomcat WAR',20,'Learning Steps'),
    ('Servlet CRUD request response',21,'Learning Steps')
]:
    results=local_ai._search(con,['JWP'],question,6,module_id=module_id)
    assert results, f'No retrieval results for module {module_id}'
    assert any(r['sourceType']==expected and module_id in (r.get('moduleIds') or []) or r.get('moduleId')==module_id for r in results), f'Retrieval not scoped to module {module_id}'

ppt_results=local_ai._search(con,['JWP'],'PPT slide 2 Servlet HTTPServlet',6,module_id=21)
assert any(r['sourceType']=='PPT dosen' for r in ppt_results), 'PPT source retrieval must work when requested'

captured={}
def fake_ollama(messages):
    captured['messages']=messages
    return 'Jawaban uji berbasis sumber [S1].', {'completionTokens':12}
local_ai._ollama_chat=fake_ollama
result=local_ai.chat(con,{'id':'learner-1','role':'learner'},{
    'courseId':'JWP','moduleId':21,'question':'Jelaskan alur Servlet dan CRUD.'
})
assert result['moduleId']==21
assert result['grounded'] is True
assert any(s['sourceType']=='Learning Steps' for s in result['sources'])
assert 'Modul Academic Hub 21' in captured['messages'][-1]['content']
conversation=con.execute('SELECT module_id FROM ai_conversations WHERE id=?',(result['conversationId'],)).fetchone()
assert conversation['module_id']==21

# A follow-up without moduleId inherits the conversation scope.
followup=local_ai.chat(con,{'id':'learner-1','role':'learner'},{
    'courseId':'JWP','question':'Lanjutkan penjelasannya.','conversationId':result['conversationId']
})
assert followup['moduleId']==21
try:
    local_ai.chat(con,{'id':'learner-1','role':'learner'},{
        'courseId':'JWP','moduleId':20,'question':'Ganti modul','conversationId':result['conversationId']
    })
except ValueError as exc:
    assert 'tidak dapat diganti' in str(exc)
else:
    raise AssertionError('Conversation module scope must not silently change')

# Additive migration keeps pre-existing AI conversations intact.
old=sqlite3.connect(':memory:')
old.row_factory=sqlite3.Row
old.executescript('''
CREATE TABLE courses(id TEXT PRIMARY KEY,name TEXT);
CREATE TABLE users(id TEXT PRIMARY KEY,role TEXT);
CREATE TABLE enrollments(user_id TEXT,course_id TEXT,status TEXT);
CREATE TABLE ai_conversations(id TEXT PRIMARY KEY,user_id TEXT NOT NULL,course_id TEXT,scope_json TEXT NOT NULL DEFAULT '[]',title TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);
''')
old.execute("INSERT INTO courses(id,name) VALUES('JWP','Java Web Programming')")
old.execute("INSERT INTO users(id,role) VALUES('learner-old','learner')")
old.execute("INSERT INTO ai_conversations(id,user_id,course_id,scope_json,title,created_at,updated_at) VALUES('conv-old','learner-old','JWP','[\"JWP\"]','Percakapan lama','2026-01-01','2026-01-01')")
local_ai.init(old)
columns={row['name'] for row in old.execute('PRAGMA table_info(ai_conversations)')}
assert 'module_id' in columns
assert old.execute("SELECT title FROM ai_conversations WHERE id='conv-old'").fetchone()['title']=='Percakapan lama'
old.close()

print('JWP AI reasoning/RAG: PASS')
print(json.dumps({'learningModules':modules,'pptSources':ppt_sources,'pptSlideChunks':ppt_chunks,'knowledgeChunks':con.execute('SELECT COUNT(*) FROM ai_knowledge_chunks').fetchone()[0]},indent=2))

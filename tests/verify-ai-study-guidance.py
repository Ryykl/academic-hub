"""Jalur pertanyaan cara belajar (lapis 2): router, sumber berlabel, tanpa data mahasiswa."""
import json, sqlite3, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import local_ai, study_guidance

con=sqlite3.connect(':memory:'); con.row_factory=sqlite3.Row
con.executescript('''
CREATE TABLE courses(id TEXT PRIMARY KEY,name TEXT);
CREATE TABLE users(id TEXT PRIMARY KEY,role TEXT);
CREATE TABLE enrollments(user_id TEXT,course_id TEXT,status TEXT);
''')
con.execute("INSERT INTO courses(id,name) VALUES('JWP','Java Web Programming')")
con.execute("INSERT INTO users(id,role) VALUES('learner-1','learner')")
con.execute("INSERT INTO enrollments(user_id,course_id,status) VALUES('learner-1','JWP','active')")
local_ai.init(con)
user={'id':'learner-1','role':'learner'}

# Router murni
for q in ['gimana biar nggak ngantuk pas belajar','gue males mulai tugas','cepat lupa materi gimana','susah fokus karena hp']:
    assert study_guidance.is_study_question(q), q
for q in ['apa itu servlet','kapan ujian UAS','jelaskan HttpServlet','agenda pertemuan 5 RPS','kenapa error 404 di tomcat']:
    assert not study_guidance.is_study_question(q), q
assert study_guidance.is_smalltalk('test') and study_guidance.is_smalltalk('halo') and not study_guidance.is_smalltalk('test servlet')

# Setiap entri punya sitasi dan status yang valid
assert all(e['citation'] and e['status'] in {'research','practice'} for e in study_guidance.ENTRIES)

captured={}
def fake(messages):
    captured['messages']=messages
    return 'Coba tutup catatan lalu uji diri [S1].', {'completionTokens':9}
local_ai._ollama_chat=fake

# Sapaan: tanpa model, tanpa sumber
r=local_ai.chat(con,user,{'courseId':'','question':'test'})
assert r['mode']=='smalltalk' and r['sources']==[] and 'messages' not in captured

# Pertanyaan cara belajar: sumber berlabel, prompt memakai system khusus, tidak ada data mahasiswa
r=local_ai.chat(con,user,{'courseId':'','question':'Aku cepat lupa materi, gimana ya?'})
assert r['questionType']=='study' and r['mode']=='answer' and r['grounded'] is False
assert r['sources'] and all(s['sourceType']==study_guidance.SOURCE_TYPE for s in r['sources'])
assert r['citationStatus']=='valid_indices' and 'Catatan verifikasi' not in r['answer']
assert captured['messages'][0]['content']==study_guidance.STUDY_SYSTEM
assert 'learner-1' not in json.dumps(captured['messages'])

# Pertanyaan materi tetap lewat jalur lama
captured.clear()
r=local_ai.chat(con,user,{'courseId':'JWP','moduleId':21,'question':'Jelaskan alur Servlet dan CRUD.'})
assert r['questionType']!='study' and r['moduleId']==21

# Modul dipilih -> jalur materi walau kata cara belajar muncul
r=local_ai.chat(con,user,{'courseId':'JWP','moduleId':21,'question':'Aku males belajar servlet'})
assert r['questionType']!='study'

# Model mati: ringkasan referensi tetap tampil
def down(messages): raise local_ai.ModelUnavailable('x')
local_ai._ollama_chat=down
r=local_ai.chat(con,user,{'courseId':'','question':'susah fokus belajar karena hp'})
assert r['modelAvailable'] is False and r['sources'] and 'fokus' in r['answer'].lower()
# Pencarian sumber: sapaan tanpa sumber, cara belajar memakai referensi yang sama
r=local_ai.search(con,user,{'courseId':'','question':'test'})
assert r['mode']=='smalltalk' and r['sources']==[]
r=local_ai.search(con,user,{'courseId':'','question':'susah fokus karena hp'})
assert r['questionType']=='study' and r['sources'] and r['sources'][0]['sourceType']==study_guidance.SOURCE_TYPE
print('OK')

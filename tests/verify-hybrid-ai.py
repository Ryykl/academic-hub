from __future__ import annotations
import json, sqlite3, sys, unittest
from contextlib import closing
from pathlib import Path
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from academic_reasoning import analyze
import local_ai

ATTRS=['NIM','Nama_Mahasiswa','Kode_MK','Nama_MK','Kode_Dosen','Nama_Dosen','Nilai']
FDS=[
 {'determinant':['NIM'],'dependent':['Nama_Mahasiswa']},
 {'determinant':['Kode_MK'],'dependent':['Nama_MK','Kode_Dosen']},
 {'determinant':['Kode_Dosen'],'dependent':['Nama_Dosen']},
 {'determinant':['NIM','Kode_MK'],'dependent':['Nilai']},
]
class HybridAITests(unittest.TestCase):
 def test_fd_closure_candidate_key_and_decomposition(self):
  r=analyze(ATTRS,FDS)
  self.assertEqual(r['candidateKeys'],[['NIM','Kode_MK']])
  self.assertEqual(r['singleAttributeClosures']['NIM'],['NIM','Nama_Mahasiswa'])
  self.assertEqual(set(r['singleAttributeClosures']['Kode_MK']),{'Kode_MK','Nama_MK','Kode_Dosen','Nama_Dosen'})
  self.assertEqual(set(r['singleAttributeClosures']['Kode_Dosen']),{'Kode_Dosen','Nama_Dosen'})
  self.assertEqual(set(r['decomposition2NF'][0]['attributes']) if r['decomposition2NF'] else set(),{'NIM','Nama_Mahasiswa'})
  rels3={frozenset(x['attributes']) for x in r['decomposition3NF']}
  self.assertEqual(rels3,{frozenset(['NIM','Nama_Mahasiswa']),frozenset(['NIM','Kode_MK','Nilai']),frozenset(['Kode_MK','Nama_MK','Kode_Dosen']),frozenset(['Kode_Dosen','Nama_Dosen'])})
  self.assertTrue(any(x['determinant']==['Kode_MK'] and x['intermediate']=='Kode_Dosen' and x['dependent']=='Nama_Dosen' for x in r['transitiveDependencies']))
 def test_rejects_unknown_attribute(self):
  with self.assertRaises(ValueError): analyze(['A','B'],[{'determinant':['A'],'dependent':['C']}])
 def test_rejects_large_relation(self):
  with self.assertRaises(ValueError): analyze([f'A{i}' for i in range(13)],[{'determinant':['A0'],'dependent':['A1']}])
 def make_db(self):
  con=sqlite3.connect(':memory:');con.row_factory=sqlite3.Row
  con.executescript('''CREATE TABLE courses(id TEXT PRIMARY KEY,name TEXT);CREATE TABLE users(id TEXT PRIMARY KEY,role TEXT);CREATE TABLE enrollments(user_id TEXT,course_id TEXT,status TEXT);CREATE TABLE teaching_assignments(lecturer_id TEXT,course_id TEXT);CREATE TABLE ai_assistant_logs(id TEXT,user_id TEXT,course_id TEXT,question TEXT,answer TEXT,created_at TEXT);CREATE TABLE lms_files(id TEXT PRIMARY KEY,uploader_id TEXT,course_id TEXT,original_name TEXT,stored_name TEXT,mime_type TEXT,size_bytes INTEGER,sha256 TEXT,visibility TEXT,created_at TEXT);CREATE TABLE lms_materials(id TEXT PRIMARY KEY,course_id TEXT,lecturer_id TEXT,title TEXT,description TEXT,week_label TEXT,file_id TEXT,external_url TEXT,status TEXT,created_at TEXT,updated_at TEXT);''')
  courses=[('ADS','Algoritma dan Struktur Data'),('JWP','Java Web Programming'),('JK','Jaringan Komputer'),('PBD2','Perancangan Basis Data 2'),('PBO2','Pemrograman Berorientasi Obyek 2'),('OS','Sistem Operasi'),('STAT2','Statistik II')]
  con.executemany('INSERT INTO courses VALUES(?,?)',courses)
  con.executemany('INSERT INTO users VALUES(?,?)',[('learner-1','learner'),('learner-2','learner'),('lecturer-1','lecturer'),('admin-1','admin')])
  con.execute("INSERT INTO enrollments VALUES('learner-1','JWP','active')")
  con.execute("INSERT INTO teaching_assignments VALUES('lecturer-1','JWP')")
  local_ai.init(con)
  return con
 def test_rps_sources_indexed_for_all_seven_courses(self):
  con=self.make_db()
  self.assertEqual(con.execute('SELECT COUNT(*) FROM ai_knowledge_sources').fetchone()[0],113)
  self.assertEqual(con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_name LIKE 'Academic Hub Learning Steps%'").fetchone()[0],21)
  self.assertEqual(con.execute("SELECT COUNT(*) FROM ai_knowledge_sources WHERE source_type='PPT dosen'").fetchone()[0],21)
  self.assertEqual(con.execute('SELECT COUNT(DISTINCT course_id) FROM ai_knowledge_chunks').fetchone()[0],7)
  self.assertGreater(con.execute('SELECT COUNT(*) FROM ai_knowledge_chunks').fetchone()[0],100)
  result=local_ai._search(con,['JWP'],'Java Web servlet Tomcat',5)
  self.assertTrue(result)
  self.assertEqual(result[0]['courseId'],'JWP')
  con.close()
 def test_rag_scope_is_course_limited(self):
  con=self.make_db()
  result=local_ai._search(con,['JWP'],'struktur data algoritma',10)
  self.assertTrue(all(x['courseId']=='JWP' for x in result))
  con.close()
 def test_published_uploaded_txt_is_indexed_and_unpublished_file_is_hidden(self):
  import tempfile, hashlib
  from pathlib import Path
  con=self.make_db()
  with tempfile.TemporaryDirectory() as td:
   path=Path(td)/'stored.txt'; content='ZEBRAKODE servlet khusus untuk latihan materi lokal.'; path.write_text(content,encoding='utf8')
   digest=hashlib.sha256(content.encode()).hexdigest()
   con.execute("INSERT INTO lms_files VALUES('file-1','lecturer-1','JWP','handout.txt','stored.txt','text/plain',?,?,'course','now')",(len(content),digest))
   con.execute("INSERT INTO lms_materials VALUES('mat-1','JWP','lecturer-1','Handout Java Web','Servlet JSP','Pertemuan 1','file-1','','published','now','now')")
   local_ai._index_published_materials(con,['JWP'],td)
   found=local_ai._search(con,['JWP'],'ZEBRAKODE servlet latihan',10)
   self.assertTrue(any(x['source']=='handout.txt' for x in found))
   con.execute("UPDATE lms_materials SET status='draft' WHERE id='mat-1'")
   hidden=local_ai._search(con,['JWP'],'ZEBRAKODE servlet latihan',10)
   self.assertFalse(any(x['source']=='handout.txt' for x in hidden))
  con.close()
 def test_conversation_is_user_scoped(self):
  con=self.make_db()
  con.execute("INSERT INTO ai_conversations(id,user_id,course_id,scope_json,title,created_at,updated_at) VALUES('conv-x','learner-1','JWP','[\"JWP\"]','test','2026-01-01','2026-01-01')")
  self.assertEqual(local_ai.conversation_detail(con,{'id':'learner-1','role':'learner'},'conv-x')['conversation']['id'],'conv-x')
  with self.assertRaises(PermissionError): local_ai.conversation_detail(con,{'id':'learner-2','role':'learner'},'conv-x')
  con.close()
 def test_chat_uses_mocked_local_ollama_and_persists(self):
  con=self.make_db()
  old=local_ai._ollama_chat
  local_ai._ollama_chat=lambda messages: ('Jawaban uji berdasarkan sumber [S1].',{'completionTokens':12})
  try:
   result=local_ai.chat(con,{'id':'learner-1','role':'learner'},{'courseId':'JWP','question':'Java Web servlet Tomcat'})
   self.assertEqual(result['provider'],'Ollama local')
   self.assertTrue(result['sources'])
   self.assertEqual(con.execute('SELECT COUNT(*) FROM ai_messages').fetchone()[0],2)
   self.assertEqual(con.execute('SELECT COUNT(*) FROM ai_assistant_logs').fetchone()[0],1)
  finally:
   local_ai._ollama_chat=old;con.close()

 def test_bundled_ollama_model_disables_thinking_at_api_level(self):
  messages=[{'role':'user','content':'Jelaskan CSS.'}]
  for model, expect_think in (('academic-tutor:latest', True), ('custom-model', False)):
   with self.subTest(model=model), patch.object(local_ai, 'OLLAMA_MODEL', model), patch.object(local_ai.urllib.request, 'urlopen') as opener:
    opener.return_value.__enter__.return_value.read.return_value = json.dumps({
     'message': {'content': 'Jawaban singkat [S1].'}, 'done_reason': 'stop',
     'load_duration': 1500, 'eval_count': 15,
    }).encode()
    answer, usage = local_ai._ollama_chat(messages)
    request = json.loads(opener.call_args.args[0].data)
    if expect_think:
     self.assertIs(request['think'], False)
    else:
     self.assertNotIn('think', request)
    self.assertEqual(answer, 'Jawaban singkat [S1].')
    self.assertEqual(usage['completionTokens'], 15)
    self.assertEqual(usage['doneReason'], 'stop')
    self.assertEqual(messages[-1]['content'], 'Jelaskan CSS.')

 def test_thinking_only_is_reported_as_missing_final_answer(self):
  import runpy
  benchmark = runpy.run_path(str(ROOT / 'tools' / 'run_jwp_live_benchmark.py'))
  case = benchmark['select_cases'](1, False, benchmark['CASE_TYPES'])[0]
  with closing(benchmark['benchmark_db']()) as con, patch.object(local_ai.urllib.request, 'urlopen') as opener:
   opener.return_value.__enter__.return_value.read.return_value = json.dumps({
    'message': {'content': '', 'thinking': 'fixture-trace'}, 'done_reason': 'length',
   }).encode()
   record = benchmark['run_case'](con, case, 'live')
  self.assertEqual(record['status'], 'blocked')
  self.assertEqual(record['evidenceStatus'], 'strong')
  self.assertEqual(record['modelError'], 'thinking_only')
  self.assertIs(record['modelGenerated'], False)
  self.assertNotIn('fixture-trace', json.dumps(record))

if __name__=='__main__':
 suite=unittest.defaultTestLoader.loadTestsFromTestCase(HybridAITests)
 result=unittest.TextTestRunner(verbosity=2).run(suite)
 print(f'Hybrid AI verification: {result.testsRun-result.failures.__len__()-result.errors.__len__()}/{result.testsRun} PASS')
 sys.exit(0 if result.wasSuccessful() else 1)

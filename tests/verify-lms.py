from __future__ import annotations
import base64, http.cookiejar, json, os, socket, subprocess, sys, tempfile, time, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
checks=[]
def check(label, ok):
    checks.append((label, bool(ok)))
    print(("PASS " if ok else "FAIL ")+label)

class Client:
    def __init__(self, base):
        self.base=base; self.jar=http.cookiejar.CookieJar(); self.csrf=None
        self.opener=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.jar))
    def request(self,path,method='GET',body=None):
        data=None if body is None else json.dumps(body).encode()
        headers={}
        if body is not None: headers['Content-Type']='application/json'
        if method not in {'GET','HEAD','OPTIONS'} and self.csrf: headers['X-CSRF-Token']=self.csrf
        req=urllib.request.Request(self.base+path,data=data,headers=headers,method=method)
        try:
            with self.opener.open(req,timeout=10) as r:
                raw=r.read(); ct=r.headers.get('Content-Type','')
                return r.status,r.headers,(json.loads(raw) if 'application/json' in ct else raw)
        except urllib.error.HTTPError as e:
            raw=e.read()
            try: value=json.loads(raw)
            except Exception: value=raw.decode(errors='replace')
            return e.code,e.headers,value
    def login(self,email,password):
        status,_,data=self.request('/api/auth/login','POST',{'email':email,'password':password})
        if status==200:self.csrf=data.get('csrf')
        return status,data

def main():
    with tempfile.TemporaryDirectory(prefix='ah-lms-test-') as td:
        db=Path(td)/'hub.sqlite3'; port_sock=socket.socket();port_sock.bind(('127.0.0.1',0));port=port_sock.getsockname()[1];port_sock.close()
        env=os.environ.copy();env['ACADEMIC_HUB_DB']=str(db);env['ACADEMIC_HUB_PORT']=str(port);env['ACADEMIC_HUB_UPLOAD_DIR']=str(Path(td)/'uploads');env['BROWSER']='/bin/true'
        proc=subprocess.Popen([sys.executable,str(ROOT/'backend_server.py')],cwd=ROOT,env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        base=f'http://127.0.0.1:{port}'
        try:
            ready=False
            for _ in range(80):
                try:
                    with urllib.request.urlopen(base+'/api/health',timeout=1) as r:
                        health=json.loads(r.read());ready=health.get('version')=='0.7.0';break
                except Exception:time.sleep(.15)
            check('v0.7 backend boots and health reports version',ready)
            if not ready:return 1
            guest=Client(base)
            check('LMS overview rejects guest',guest.request('/api/lms/overview')[0] in (401,403))
            lecturer=Client(base);status,ld=lecturer.login('lecturer@academichub.local','lecturer123')
            check('Lecturer authentication',status==200 and ld['user']['role']=='lecturer')
            # Build a material, assignment, question bank, quiz and discussion.
            st,_,material=lecturer.request('/api/lms/materials','POST',{'courseId':'ADS','title':'Materi struktur data','description':'Konsep dasar','weekLabel':'Pertemuan 1','status':'published'})
            check('Lecturer publishes course material',st==200)
            st,_,assignment=lecturer.request('/api/lms/assignments','POST',{'courseId':'ADS','title':'Tugas analisis','instructions':'Jelaskan kompleksitas algoritma','maxScore':100,'status':'published'})
            check('Lecturer publishes assignment',st==200)
            st,_,filemeta=lecturer.request('/api/lms/files','POST',{'courseId':'ADS','filename':'handout.pdf','mimeType':'application/pdf','dataBase64':base64.b64encode(b'%PDF-1.4\nLMS TEST\n%%EOF').decode(),'visibility':'course'})
            check('Secure file upload accepts allowed PDF',st==200)
            if st==200:
                st,_,material2=lecturer.request('/api/lms/materials','POST',{'courseId':'ADS','title':'Handout PDF','description':'Lampiran','fileId':filemeta['file']['id'],'status':'published'})
                check('Uploaded file attaches to published material',st==200)
            st,_,q1=lecturer.request('/api/lms/questions','POST',{'courseId':'ADS','prompt':'2 + 2 = ?','questionType':'single_choice','options':[{'id':'A','text':'3'},{'id':'B','text':'4'}],'answerKey':'B','points':2})
            check('Question bank stores objective question',st==200)
            st,_,q2=lecturer.request('/api/lms/questions','POST',{'courseId':'ADS','prompt':'Jelaskan alasan memilih struktur data.','questionType':'short_answer','answerKey':'Sesuai kebutuhan operasi','points':2})
            check('Question bank stores manual-review question',st==200)
            st,_,quiz=lecturer.request('/api/lms/quizzes','POST',{'courseId':'ADS','title':'Kuis gabungan','instructions':'Jawab semua soal','durationMinutes':10,'attemptsAllowed':2,'status':'published','questionIds':[q1['id'],q2['id']]})
            check('Lecturer publishes quiz from question bank',st==200)
            st,_,discussion=lecturer.request('/api/lms/discussions','POST',{'courseId':'ADS','title':'Diskusi struktur data','body':'Kapan linked list lebih sesuai?'})
            check('Discussion thread is created',st==200)
            # Learner checks role-filtered payload and submits assignment file.
            learner=Client(base);status,student=learner.login('learner@academichub.local','learner123')
            check('Learner authentication',status==200 and student['user']['role']=='learner')
            st,_,overview=learner.request('/api/lms/overview')
            visible_material=any(x['id']==material['id'] for x in overview.get('materials',[]))
            visible_assignment=any(x['id']==assignment['id'] for x in overview.get('assignments',[]))
            visible_quiz=next((x for x in overview.get('quizzes',[]) if x['id']==quiz['id']),None)
            check('Learner sees published material and assignment',st==200 and visible_material and visible_assignment)
            check('Learner quiz payload excludes answer keys',bool(visible_quiz) and all('answerKey' not in q for q in visible_quiz['questions']))
            st,_,attempt=learner.request('/api/lms/quizzes/'+quiz['id']+'/attempts','POST',{})
            check('Learner starts timed quiz',st==200 and len(attempt.get('questions',[]))==2)
            st,_,resume=learner.request('/api/lms/attempts/'+attempt['attemptId'])
            check('Learner can resume own active attempt',st==200 and resume['status']=='in_progress')
            st,_,submitted_quiz=learner.request('/api/lms/attempts/'+attempt['attemptId']+'/submit','POST',{'answers':{q1['id']:'B',q2['id']:'Saya memilih berdasarkan kompleksitas operasi utama.'}})
            check('Objective quiz answer auto-grades and short answer awaits review',st==200 and submitted_quiz['status']=='needs_review' and submitted_quiz['autoScore']==2)
            st,_,submission_file=learner.request('/api/lms/files','POST',{'courseId':'ADS','filename':'jawaban.pdf','mimeType':'application/pdf','dataBase64':base64.b64encode(b'%PDF-1.4\nSUBMISSION\n%%EOF').decode(),'visibility':'submission'})
            st2,_,submission=learner.request('/api/lms/submissions','POST',{'assignmentId':assignment['id'],'textContent':'Jawaban tugas','fileId':submission_file['file']['id']})
            check('Learner submits assignment with private submission attachment',st==200 and st2==200)
            st,_,reply=learner.request('/api/lms/discussions/'+discussion['id']+'/posts','POST',{'body':'Linked list cocok untuk penyisipan dinamis.'})
            check('Learner replies in enrolled course discussion',st==200)
            # Another learner must not access private submission file.
            admin=Client(base);status,_=admin.login('admin@academichub.local','admin123')
            st,_,newuser=admin.request('/api/admin/users','POST',{'name':'Learner Kedua','email':'learner2@example.test','role':'learner','password':'secondlearner123','academicId':'SI-TEST-002'})
            outsider=Client(base);outsider.login('learner2@example.test','secondlearner123')
            st,_,denied=outsider.request('/api/lms/files/'+submission_file['file']['id'])
            check('Private submission file is not accessible to another learner',st==403)
            st,_,newlecturer=admin.request('/api/admin/users','POST',{'name':'Lecturer Tanpa Kelas','email':'lecturer2@example.test','role':'lecturer','password':'secondlecturer123','academicId':'DSN-TEST-002'})
            unassigned=Client(base);unassigned.login('lecturer2@example.test','secondlecturer123')
            st,_,unassigned_overview=unassigned.request('/api/lms/overview')
            check('Lecturer without active course assignment sees no course content',st==200 and len(unassigned_overview['courses'])==0 and len(unassigned_overview['materials'])==0 and len(unassigned_overview['quizzes'])==0)
            # Lecturer grades assignment and short answer.
            st,_,graded=lecturer.request('/api/lms/submissions/'+submission['submissionId']+'/grade','POST',{'score':92,'feedback':'Analisis cukup baik.'})
            st2,_,graded_q=lecturer.request('/api/lms/attempts/'+attempt['attemptId']+'/grade','POST',{'questionId':q2['id'],'score':1.5,'feedback':'Argumentasi cukup tepat.'})
            check('Lecturer grades assignment submission',st==200)
            check('Lecturer manually grades short-answer quiz and finalizes attempt',st2==200 and graded_q.get('pendingAnswers')==0)
            st,_,locked=lecturer.request('/api/lms/discussions/'+discussion['id'],'PUT',{'isLocked':True})
            st2,_,denied_reply=learner.request('/api/lms/discussions/'+discussion['id']+'/posts','POST',{'body':'Balasan setelah dikunci'})
            check('Lecturer can lock discussion and learner reply is denied',st==200 and st2==403)
            st,_,learner_after=learner.request('/api/lms/overview')
            final_attempt=next((a for a in learner_after['attempts'] if a['id']==attempt['attemptId']),None)
            check('Learner receives graded quiz score and notifications',final_attempt and final_attempt['status']=='graded' and final_attempt['score']==3.5 and len(learner_after['notifications'])>=3)
            lecturer_after=lecturer.request('/api/lms/overview')[2]
            learner_notification_types={n['type'] for n in learner_after['notifications']}
            lecturer_notification_types={n['type'] for n in lecturer_after['notifications']}
            check('Private submission and quiz-submission notices go only to lecturers',not ({'submission','quiz_submission'} & learner_notification_types) and {'submission','quiz_submission'}.issubset(lecturer_notification_types))
            # Role guard and backup coverage.
            st,_,forbidden=learner.request('/api/lms/materials','POST',{'courseId':'ADS','title':'Should be denied','status':'published'})
            check('Learner cannot create lecturer material',st==403)
            st,_,backup=admin.request('/api/admin/backup')
            check('Admin backup contains LMS records and file payload',st==200 and 'lms' in backup and len(backup['lms']['lms_materials'])>=2 and len(backup['lms']['lms_files'])>=2 and 'data_base64' in backup['lms']['lms_files'][0])
            st,_,admin_overview=admin.request('/api/lms/overview')
            check('Administrator LMS oversight sees all course content',st==200 and len(admin_overview['materials'])>=2)
            # Portable backup restore into a clean v0.5 database, including file bytes.
            db2=Path(td)/'hub-restore.sqlite3'; sock2=socket.socket();port2=sock2.bind(('127.0.0.1',0)) or sock2.getsockname()[1];sock2.close()
            env2=env.copy();env2['ACADEMIC_HUB_DB']=str(db2);env2['ACADEMIC_HUB_PORT']=str(port2);env2['ACADEMIC_HUB_UPLOAD_DIR']=str(Path(td)/'uploads-restore')
            proc2=subprocess.Popen([sys.executable,str(ROOT/'backend_server.py')],cwd=ROOT,env=env2,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            try:
                base2=f'http://127.0.0.1:{port2}';ready2=False
                for _ in range(80):
                    try:
                        with urllib.request.urlopen(base2+'/api/health',timeout=1) as r: ready2=json.loads(r.read()).get('version')=='0.7.0';break
                    except Exception:time.sleep(.15)
                admin2=Client(base2);login2,_=admin2.login('admin@academichub.local','admin123')
                restore_status,_,restore_result=admin2.request('/api/admin/import','POST',backup)
                st,_,restored=admin2.request('/api/lms/overview')
                restored_file_id=filemeta['file']['id']
                fstatus,_,restored_bytes=admin2.request('/api/lms/files/'+restored_file_id)
                check('Portable LMS backup restores into a clean database',ready2 and login2==200 and restore_status==200 and st==200 and len(restored['materials'])>=2)
                check('Portable backup restores private file bytes and metadata',fstatus==200 and restored_bytes.startswith(b'%PDF-1.4'))
            finally:
                proc2.terminate()
                try:proc2.wait(timeout=5)
                except subprocess.TimeoutExpired:proc2.kill()
            # Restart and persistence.
            proc.terminate();proc.wait(timeout=10)
            proc=subprocess.Popen([sys.executable,str(ROOT/'backend_server.py')],cwd=ROOT,env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            ready=False
            for _ in range(80):
                try:
                    with urllib.request.urlopen(base+'/api/health',timeout=1) as r: ready=json.loads(r.read()).get('version')=='0.7.0';break
                except Exception:time.sleep(.15)
            check('Backend restarts against same SQLite database',ready)
            lecturer2=Client(base);st,_=lecturer2.login('lecturer@academichub.local','lecturer123')
            st,_,persist=lecturer2.request('/api/lms/overview')
            check('LMS content and submissions persist after server restart',st==200 and any(x['id']==material['id'] for x in persist['materials']) and any(x['id']==submission['submissionId'] for x in persist['submissions']))
            # Final schema integrity check.
            import sqlite3
            con=sqlite3.connect(db); integrity=con.execute('PRAGMA integrity_check').fetchone()[0]; con.close()
            check('SQLite integrity_check',integrity=='ok')
        finally:
            proc.terminate()
            try:proc.wait(timeout=5)
            except subprocess.TimeoutExpired:proc.kill()
    failed=[name for name,ok in checks if not ok]
    print(f"\nLMS verification: {len(checks)-len(failed)}/{len(checks)} PASS")
    if failed: print('Failed:',failed)
    return 1 if failed else 0

if __name__=='__main__': raise SystemExit(main())

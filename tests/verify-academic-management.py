from __future__ import annotations
import http.cookiejar, json, os, socket, subprocess, sys, tempfile, time, urllib.error, urllib.request
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
COUNT=0

def check(ok,label):
    global COUNT
    COUNT+=1
    if not ok: raise AssertionError(label)
    print('PASS',label)

class Client:
    def __init__(self,base):
        self.base=base; self.jar=http.cookiejar.CookieJar(); self.opener=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.jar)); self.csrf=''
    def request(self,path,method='GET',body=None,expected=None):
        headers={}; data=None
        if body is not None:
            headers['Content-Type']='application/json'; headers['Origin']=self.base; data=json.dumps(body).encode()
        if self.csrf: headers['X-CSRF-Token']=self.csrf
        req=urllib.request.Request(self.base+path,data=data,headers=headers,method=method)
        try:
            with self.opener.open(req,timeout=5) as r: status=r.status; payload=json.loads(r.read())
        except urllib.error.HTTPError as e:
            status=e.code
            try: payload=json.loads(e.read())
            except Exception: payload={}
        if isinstance(payload,dict) and payload.get('csrf'): self.csrf=payload['csrf']
        if expected is not None and status!=expected: raise AssertionError(f'{method} {path}: expected {expected}, got {status} {payload}')
        return status,payload
    def login(self,email,password):
        status,p=self.request('/api/auth/login','POST',{'email':email,'password':password},200); self.csrf=p['csrf']; return p

def main():
  with tempfile.TemporaryDirectory(prefix='ah-v04-test-') as tmp:
    sock=socket.socket(); sock.bind(('127.0.0.1',0)); port=sock.getsockname()[1]; sock.close()
    db=Path(tmp)/'academic.sqlite3'; env=os.environ.copy(); env['ACADEMIC_HUB_DB']=str(db); env['ACADEMIC_HUB_PORT']=str(port)
    proc=subprocess.Popen([sys.executable,str(ROOT/'backend_server.py')],cwd=ROOT,env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    base=f'http://127.0.0.1:{port}'
    try:
      for _ in range(60):
        try:
          with urllib.request.urlopen(base+'/api/health',timeout=1) as r:
            if r.status==200: break
        except Exception: time.sleep(.1)
      else: raise AssertionError('server startup failed')
      guest=Client(base)
      private_status,_=guest.request('/academic_management.py')
      check(private_status==404,'Academic Management Python source is not served as a static file')
      check(guest.request('/api/academic/overview')[0]==403,'Guest cannot read academic management overview')
      admin=Client(base); admin.login('admin@academichub.local','admin123')
      overview=admin.request('/api/academic/overview',expected=200)[1]
      check(len(overview['terms'])==1 and overview['terms'][0]['semester_label']=='III','Existing Semester III metadata migrates into academic term')
      check(len(overview['courses'])==7,'Seven RPS-backed courses are available to academic management')
      term=overview['terms'][0]['id']
      legacy_limit_status,legacy_limit=admin.request(f'/api/academic/terms/{term}','PUT',{'maxSks':3})
      check(legacy_limit_status==400 and 'legacy' in legacy_limit.get('error',''),'Term max-SKS update protects existing legacy enrollment load')
      admin.request(f'/api/academic/terms/{term}','PUT',{'registrationOpen':True},200)
      check(True,'Administrator can open KRS period')
      created=admin.request('/api/admin/users','POST',{'name':'Learner Test','email':'learner.test@example.edu','role':'learner','studentId':'SI-TEST-01','password':'StrongPass123!'},201)[1]['user']
      offering=admin.request('/api/academic/offerings','POST',{'termId':term,'courseId':'JWP','lecturerId':'demo-lecturer','section':'A','capacity':2,'status':'open'},200)[1]['offeringId']
      check(True,'Administrator creates course offering with assigned lecturer and capacity')
      room=admin.request('/api/academic/rooms','POST',{'code':'R-201','name':'Ruang 201','capacity':2,'location':'Gedung A'},200)[1]['roomId']
      admin.request('/api/academic/schedules','POST',{'offeringId':offering,'dayOfWeek':1,'startTime':'09:00','endTime':'10:30','roomId':room},200)
      check(True,'Administrator creates a valid room and class schedule')
      inactive_status,inactive_result=admin.request(f'/api/academic/rooms/{room}','PUT',{'status':'inactive'})
      check(inactive_status==400 and 'masih digunakan' in inactive_result.get('error',''),'Room cannot be deactivated while a class schedule references it')
      room_conflict_status,room_conflict=admin.request('/api/academic/schedules','POST',{'offeringId':offering,'dayOfWeek':1,'startTime':'09:30','endTime':'10:00','roomId':room})
      check(room_conflict_status==400 and 'Bentrok ruang' in room_conflict.get('error',''),'Schedule engine blocks room time conflict')
      offering2=admin.request('/api/academic/offerings','POST',{'termId':term,'courseId':'ADS','lecturerId':'demo-lecturer','section':'A','status':'draft'},200)[1]['offeringId']
      room2=admin.request('/api/academic/rooms','POST',{'code':'R-202','name':'Ruang 202','capacity':30},200)[1]['roomId']
      conflict_status,conflict=admin.request('/api/academic/schedules','POST',{'offeringId':offering2,'dayOfWeek':1,'startTime':'10:00','endTime':'11:00','roomId':room2})
      check(conflict_status==400 and 'Bentrok jadwal dosen' in conflict.get('error',''),'Schedule engine blocks lecturer time conflict')
      lecturer2=admin.request('/api/admin/users','POST',{'name':'Lecturer Two','email':'lecturer.two@example.edu','role':'lecturer','employeeId':'DSN-002','password':'StrongPass123!'},201)[1]['user']
      import sqlite3
      dbcon=sqlite3.connect(db)
      dbcon.execute("INSERT INTO teaching_assignments(id,lecturer_id,course_id,assigned_at) VALUES(?,?,?,?)",('ta-test-2',lecturer2['id'],'JK','2026-11-25T00:00:00Z'))
      dbcon.commit(); dbcon.close()
      student_conflict_offer=admin.request('/api/academic/offerings','POST',{'termId':term,'courseId':'JK','lecturerId':lecturer2['id'],'section':'A','status':'open'},200)[1]['offeringId']
      admin.request('/api/academic/schedules','POST',{'offeringId':student_conflict_offer,'dayOfWeek':1,'startTime':'09:30','endTime':'10:00','roomId':room2},200)
      learner=Client(base); learner.login('learner.test@example.edu','StrongPass123!')
      check(learner.request('/api/academic/registrations','POST',{'offeringId':offering},200)[1]['status']=='pending','Learner can submit KRS request for an open offering')
      learner_overview=learner.request('/api/academic/overview',expected=200)[1]
      check(len(learner_overview['registrations'])==1 and learner_overview['registrations'][0]['status']=='pending','Learner sees only own KRS request')
      req_id=learner_overview['registrations'][0]['id']
      admin.request(f'/api/academic/registrations/{req_id}/decision','POST',{'decision':'approved'},200)
      learner_overview=learner.request('/api/academic/overview',expected=200)[1]
      check(len(learner_overview['academicEnrollments'])==1,'Approved KRS creates a term-specific academic enrollment')
      check(len([s for s in learner_overview['schedules'] if s['offering_id']==offering])==1,'Learner sees timetable for approved offering')
      student_conflict_status,student_conflict=learner.request('/api/academic/registrations','POST',{'offeringId':student_conflict_offer})
      check(student_conflict_status==400 and 'Bentrok dengan jadwal' in student_conflict.get('error',''),'KRS request blocks a Learner timetable conflict across different Lecturers and rooms')
      admin.request('/api/academic/advisors','POST',{'termId':term,'lecturerId':'demo-lecturer','learnerId':created['id']},200)
      advisor_data=learner.request('/api/academic/overview',expected=200)[1]
      check(len(advisor_data['advisors'])==1,'Learner sees assigned academic advisor')
      lecturer=Client(base); lecturer.login('lecturer@academichub.local','lecturer123')
      lecturer_data=lecturer.request('/api/academic/overview',expected=200)[1]
      check(len(lecturer_data['advisors'])==1 and len(lecturer_data['adviseeAcademicEnrollments'])==1,'Lecturer sees only assigned advisee academic records')
      term4=admin.request('/api/academic/terms','POST',{'name':'Semester IV · Sistem Informasi','academicYear':'2026/2027','term':'Genap','semesterLabel':'IV','program':'Sistem Informasi','status':'active','maxSks':3},200)[1]['termId']
      admin.request(f'/api/academic/terms/{term4}','PUT',{'registrationOpen':True},200)
      offer_ads=admin.request('/api/academic/offerings','POST',{'termId':term4,'courseId':'ADS','lecturerId':'demo-lecturer','section':'A','status':'open'},200)[1]['offeringId']
      offer_jk=admin.request('/api/academic/offerings','POST',{'termId':term4,'courseId':'JK','lecturerId':'demo-lecturer','section':'A','status':'open'},200)[1]['offeringId']
      learner.request('/api/academic/registrations','POST',{'offeringId':offer_ads},200)
      future_req=next(r['id'] for r in learner.request('/api/academic/overview',expected=200)[1]['registrations'] if r['offering_id']==offer_ads)
      admin.request(f'/api/academic/registrations/{future_req}/decision','POST',{'decision':'approved'},200)
      max_sks_status,max_sks_result=learner.request('/api/academic/registrations','POST',{'offeringId':offer_jk})
      check(max_sks_status==400 and 'Batas SKS' in max_sks_result.get('error',''),'KRS pre-check enforces configured maximum SKS in a future term')
      # Scale setup; these ranges cover 0–100 without overlap.
      admin.request('/api/academic/grade-scales','POST',{'termId':term,'letter':'A','minScore':85,'maxScore':100,'gradePoint':4.0,'isPassing':True,'sortOrder':1},200)
      scale_b=admin.request('/api/academic/grade-scales','POST',{'termId':term,'letter':'B','minScore':70,'maxScore':84.99,'gradePoint':3.0,'isPassing':True,'sortOrder':2},200)[1]['scaleId']
      admin.request('/api/academic/grade-scales','POST',{'termId':term,'letter':'C','minScore':0,'maxScore':69.99,'gradePoint':2.0,'isPassing':False,'sortOrder':3},200)
      overlap_status,_=admin.request('/api/academic/grade-scales','POST',{'termId':term,'letter':'X','minScore':80,'maxScore':90,'gradePoint':2.5,'isPassing':True})
      check(overlap_status==400,'Grade scale rejects overlapping score ranges')
      comp1=lecturer.request('/api/academic/grade-components','POST',{'offeringId':offering,'name':'Tugas','weight':40,'maxScore':100},200)[1]['componentId']
      incomplete_status,incomplete_result=lecturer.request('/api/academic/finalize-grades','POST',{'offeringId':offering})
      check(incomplete_status==400 and 'tepat 100%' in incomplete_result.get('error',''),'Final-grade publication rejects incomplete component weight')
      comp2=lecturer.request('/api/academic/grade-components','POST',{'offeringId':offering,'name':'Ujian','weight':60,'maxScore':100},200)[1]['componentId']
      lecturer.request('/api/academic/grade-entries','POST',{'componentId':comp1,'learnerId':created['id'],'score':90,'feedback':'Baik'},200)
      lecturer.request('/api/academic/grade-entries','POST',{'componentId':comp2,'learnerId':created['id'],'score':80,'feedback':'Perlu teliti'},200)
      result=lecturer.request('/api/academic/finalize-grades','POST',{'offeringId':offering},200)[1]
      check(result['published']==1 and result['incomplete']==[],'Weighted final grade publishes when components total 100% and all entries exist')
      learner_overview=learner.request('/api/academic/overview',expected=200)[1]
      final=learner_overview['finalGrades'][0]
      check(final['numeric_score']==84.0 and final['letter_grade']=='B','Learner sees weighted published grade using configured grade scale')
      scale_delete_status,scale_delete=admin.request(f'/api/academic/grade-scales/{scale_b}',method='DELETE')
      check(scale_delete_status==400 and 'sudah digunakan' in scale_delete.get('error',''),'Published grade protects the grade-scale row it depends on')
      backup=admin.request('/api/admin/backup',expected=200)[1]
      check(len(backup['academicManagement']['academic_terms'])==2 and len(backup['academicManagement']['final_grades'])==1,'Backup includes multiple academic terms and published grades')
      # Restore a v0.4 backup into a second fresh database.
      sock2=socket.socket(); sock2.bind(('127.0.0.1',0)); port2=sock2.getsockname()[1]; sock2.close()
      db2=Path(tmp)/'restore.sqlite3'; env2=os.environ.copy(); env2['ACADEMIC_HUB_DB']=str(db2); env2['ACADEMIC_HUB_PORT']=str(port2)
      proc2=subprocess.Popen([sys.executable,str(ROOT/'backend_server.py')],cwd=ROOT,env=env2,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
      base2=f'http://127.0.0.1:{port2}'
      try:
        for _ in range(60):
          try:
            with urllib.request.urlopen(base2+'/api/health',timeout=1) as r:
              if r.status==200: break
          except Exception: time.sleep(.1)
        else: raise AssertionError('restore server startup failed')
        admin2=Client(base2); admin2.login('admin@academichub.local','admin123')
        admin2.request('/api/admin/import','POST',backup,200)
        restored=admin2.request('/api/academic/overview',expected=200)[1]
        check(len(restored['academicEnrollments'])==2 and len(restored['offerings'])==5,'v0.4 JSON backup restores terms, offerings, and approved enrollment relationships')
        check(len(restored['finalGrades'])==1 and restored['finalGrades'][0]['status']=='published','v0.4 JSON backup restores published final grade')
        admin2.request('/api/admin/import','POST',backup,200)
        restored_again=admin2.request('/api/academic/overview',expected=200)[1]
        check(len(restored_again['academicEnrollments'])==2 and len(restored_again['offerings'])==5,'Repeated restore safely replaces existing Academic Management records')
      finally:
        proc2.terminate()
        try: proc2.wait(timeout=5)
        except Exception: proc2.kill()
      # Server-side role boundaries
      denied=learner.request('/api/academic/terms','POST',{'name':'No','academicYear':'x','term':'Ganjil','semesterLabel':'x','program':'x','status':'active'})[0]
      check(denied==403,'Learner cannot create academic terms')
      denied=lecturer.request('/api/academic/rooms','POST',{'code':'NO','name':'No room'})[0]
      check(denied==403,'Lecturer cannot create or manage rooms')
      check(learner.request('/api/academic/overview',expected=200)[1]['finalGrades'][0]['learner_id']==created['id'],'Learner final-grade response is scoped to the authenticated learner')
      # Reopen correction requires admin, then lecturer may correct a score.
      final_id=final['id']
      admin.request(f'/api/academic/final-grades/{final_id}/reopen','POST',{},200)
      lecturer.request('/api/academic/grade-entries','POST',{'componentId':comp2,'learnerId':created['id'],'score':85,'feedback':'Revisi'},200)
      check(True,'Administrator can reopen a published grade for controlled correction')
      # Restart persistence
      proc.terminate(); proc.wait(timeout=5)
      proc=subprocess.Popen([sys.executable,str(ROOT/'backend_server.py')],cwd=ROOT,env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
      for _ in range(60):
        try:
          with urllib.request.urlopen(base+'/api/health',timeout=1) as r:
            if r.status==200: break
        except Exception: time.sleep(.1)
      else: raise AssertionError('server restart failed')
      learner2=Client(base); learner2.login('learner.test@example.edu','StrongPass123!')
      persisted=learner2.request('/api/academic/overview',expected=200)[1]
      check(len(persisted['academicEnrollments'])==2,'Academic KRS enrollment persists after server restart')
      check(len(persisted['finalGrades'])==0,'Reopened draft grade is not exposed as a published final grade')
    finally:
      proc.terminate()
      try: proc.wait(timeout=5)
      except Exception: proc.kill()
  print(f'Academic Management verification complete: {COUNT} checks passed.')

if __name__=='__main__': main()

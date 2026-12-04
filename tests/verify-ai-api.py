from __future__ import annotations
import http.cookiejar, json, os, socket, subprocess, sys, tempfile, time, urllib.error, urllib.request
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class Client:
 def __init__(self,base):
  self.base=base; self.jar=http.cookiejar.CookieJar(); self.csrf=''; self.opener=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.jar))
 def req(self,path,method='GET',body=None):
  data=None if body is None else json.dumps(body).encode(); headers={}
  if data is not None: headers['Content-Type']='application/json'
  if method not in ('GET','HEAD') and self.csrf: headers['X-CSRF-Token']=self.csrf
  req=urllib.request.Request(self.base+path,data=data,headers=headers,method=method)
  try:
   with self.opener.open(req,timeout=15) as r:return r.status,json.loads(r.read())
  except urllib.error.HTTPError as e:
   try:v=json.loads(e.read())
   except Exception:v={}
   return e.code,v
 def login(self,email,password):
  status,data=self.req('/api/auth/login','POST',{'email':email,'password':password})
  if status==200:self.csrf=data.get('csrf','')
  return status,data

def main():
 checks=[]
 def ck(name,ok): checks.append((name,bool(ok)));print(('PASS ' if ok else 'FAIL ')+name)
 with tempfile.TemporaryDirectory(prefix='ah-ai-api-') as td:
  sock=socket.socket();sock.bind(('127.0.0.1',0));port=sock.getsockname()[1];sock.close()
  env=os.environ.copy();env.update({'ACADEMIC_HUB_DB':str(Path(td)/'hub.sqlite3'),'ACADEMIC_HUB_UPLOAD_DIR':str(Path(td)/'uploads'),'ACADEMIC_HUB_PORT':str(port),'BROWSER':'/bin/true'})
  proc=subprocess.Popen([sys.executable,str(ROOT/'backend_server.py')],cwd=ROOT,env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
  base=f'http://127.0.0.1:{port}'
  try:
   ready=False
   for _ in range(100):
    try:
     with urllib.request.urlopen(base+'/api/health',timeout=1) as r:
      health=json.loads(r.read());ready=health.get('version')=='0.7.0';break
    except Exception:time.sleep(.15)
   ck('v0.7 backend starts and reports version',ready)
   if not ready:return 1
   guest=Client(base);ck('AI status requires authenticated session',guest.req('/api/ai/status')[0]==403)
   learner=Client(base);status,_=learner.login('learner@academichub.local','learner123');ck('Learner login',status==200)
   st,statusdata=learner.req('/api/ai/status');ck('Authenticated AI status endpoint responds',st==200 and statusdata.get('provider')=='Ollama local')
   ck('RPS + JWP module/PPT sources indexed into local FTS knowledge base',st==200 and statusdata['knowledge']['sources']>=113 and statusdata['knowledge']['courses']==7 and statusdata['knowledge']['jwpModules']==21 and statusdata['knowledge']['jwpPptSources']==21 and statusdata['knowledge']['jwpPptChunks']>150 and statusdata['knowledge']['jwpOcrChunks']>=20 and statusdata['knowledge']['jwpOfficialDocs']==24 and statusdata['knowledge']['jwpConcepts']==64 and statusdata['knowledge']['jwpCodeExamples']==120 and statusdata['knowledge']['chunks']>1000)
   attrs=['NIM','Nama_Mahasiswa','Kode_MK','Nama_MK','Kode_Dosen','Nama_Dosen','Nilai']
   fds=[{'determinant':['NIM'],'dependent':['Nama_Mahasiswa']},{'determinant':['Kode_MK'],'dependent':['Nama_MK','Kode_Dosen']},{'determinant':['Kode_Dosen'],'dependent':['Nama_Dosen']},{'determinant':['NIM','Kode_MK'],'dependent':['Nilai']}]
   st,analysis=learner.req('/api/ai/fd-analyze','POST',{'attributes':attrs,'functionalDependencies':fds})
   ck('Deterministic FD endpoint returns the composite candidate key',st==200 and analysis.get('candidateKeys')==[['NIM','Kode_MK']])
   ck('3NF synthesis returns four relations and foreign-key links',st==200 and len(analysis.get('decomposition3NF',[]))==4 and sum(len(x.get('foreignKeys',[])) for x in analysis.get('decomposition3NF',[]))==3)
   st,hist=learner.req('/api/ai/conversations');ck('Conversation history endpoint is scoped and available',st==200 and isinstance(hist.get('items'),list))
   ck('Ollama availability is reported without cloud fallback',st==200 and statusdata.get('cloudApi') is False)
  finally:
   proc.terminate()
   try:proc.wait(timeout=5)
   except subprocess.TimeoutExpired:proc.kill();proc.wait()
 print(f'AI API verification: {sum(x[1] for x in checks)}/{len(checks)} PASS')
 return 0 if all(x[1] for x in checks) else 1
if __name__=='__main__':sys.exit(main())

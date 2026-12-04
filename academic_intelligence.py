from __future__ import annotations
import json, secrets, re
from datetime import datetime, timezone, timedelta

def now():
    return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00","Z")
def init(con):
    con.executescript("""
    CREATE TABLE IF NOT EXISTS outcome_mappings(
      id TEXT PRIMARY KEY, course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      code TEXT NOT NULL, title TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('CPL','CPMK','SUB_CPMK')),
      parent_code TEXT NOT NULL DEFAULT '', description TEXT NOT NULL DEFAULT '',
      target REAL NOT NULL DEFAULT 70 CHECK(target BETWEEN 0 AND 100),
      created_by TEXT REFERENCES users(id), created_at TEXT NOT NULL,
      UNIQUE(course_id,code));
    CREATE TABLE IF NOT EXISTS outcome_evidence(
      id TEXT PRIMARY KEY, mapping_id TEXT NOT NULL REFERENCES outcome_mappings(id) ON DELETE CASCADE,
      learner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      source_type TEXT NOT NULL, source_id TEXT NOT NULL, score REAL NOT NULL CHECK(score BETWEEN 0 AND 100),
      recorded_at TEXT NOT NULL, UNIQUE(mapping_id,learner_id,source_type,source_id));
    CREATE TABLE IF NOT EXISTS ai_assistant_logs(
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      course_id TEXT, question TEXT NOT NULL, answer TEXT NOT NULL, created_at TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS idx_outcomes_course ON outcome_mappings(course_id,kind);
    CREATE INDEX IF NOT EXISTS idx_evidence_learner ON outcome_evidence(learner_id,mapping_id);
    """)
def _role(user,*roles):
    if user.get("role") not in roles: raise PermissionError("Anda tidak memiliki izin.")
def _course_access(con,user,cid):
    if user["role"]=="admin": return True
    if user["role"]=="lecturer":
        return bool(con.execute("SELECT 1 FROM teaching_assignments WHERE lecturer_id=? AND course_id=? UNION SELECT 1 FROM course_offerings WHERE lecturer_id=? AND course_id=? LIMIT 1",(user["id"],cid,user["id"],cid)).fetchone())
    return bool(con.execute("SELECT 1 FROM enrollments WHERE user_id=? AND course_id=? AND status='active' UNION SELECT 1 FROM academic_enrollments WHERE learner_id=? AND course_id=? AND status='active' LIMIT 1",(user["id"],cid,user["id"],cid)).fetchone())
def _courses(con,user):
    if user["role"]=="admin": rows=con.execute("SELECT id,code,name,sks FROM courses ORDER BY name").fetchall()
    elif user["role"]=="lecturer": rows=con.execute("""SELECT DISTINCT c.id,c.code,c.name,c.sks FROM courses c LEFT JOIN teaching_assignments t ON t.course_id=c.id LEFT JOIN course_offerings o ON o.course_id=c.id WHERE t.lecturer_id=? OR o.lecturer_id=? ORDER BY c.name""",(user["id"],user["id"])).fetchall()
    else: rows=con.execute("""SELECT DISTINCT c.id,c.code,c.name,c.sks FROM courses c LEFT JOIN enrollments e ON e.course_id=c.id LEFT JOIN academic_enrollments a ON a.course_id=c.id WHERE (e.user_id=? AND e.status='active') OR (a.learner_id=? AND a.status='active') ORDER BY c.name""",(user["id"],user["id"])).fetchall()
    return [dict(r) for r in rows]
def _table(con,name):
    return bool(con.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?",(name,)).fetchone())

def _participation(con, user, course_ids):
    if not course_ids:
        return []
    marks = ",".join("?" * len(course_ids))
    lecturer_id = user["id"] if user["role"] == "lecturer" else None
    return con.execute(f"""WITH participation AS (
      SELECT e.user_id AS learner_id,e.course_id,'legacy' AS source,NULL AS offering_id
      FROM enrollments e WHERE e.status='active' AND (? IS NULL OR EXISTS(
        SELECT 1 FROM teaching_assignments ta WHERE ta.lecturer_id=? AND ta.course_id=e.course_id))
      UNION ALL
      SELECT e.learner_id,e.course_id,'krs',e.offering_id FROM academic_enrollments e
      JOIN course_offerings o ON o.id=e.offering_id WHERE e.status='active' AND (? IS NULL OR (
        o.lecturer_id=? AND EXISTS(SELECT 1 FROM teaching_assignments ta WHERE ta.lecturer_id=o.lecturer_id AND ta.course_id=o.course_id)))
      )
      SELECT p.*,u.name,u.email,COALESCE(NULLIF(u.program,''),'Belum ditentukan') AS program,c.name AS course_name
      FROM participation p JOIN users u ON u.id=p.learner_id JOIN courses c ON c.id=p.course_id
      WHERE p.course_id IN ({marks}) AND u.role='learner' AND u.status='active'
      ORDER BY u.name,c.name""", (lecturer_id,lecturer_id,lecturer_id,lecturer_id,*course_ids)).fetchall()

def _participation_counts(rows):
    return {
      "learners":len({row["learner_id"] for row in rows}),
      "legacyLearners":len({row["learner_id"] for row in rows if row["source"]=="legacy"}),
      "krsLearners":len({row["learner_id"] for row in rows if row["source"]=="krs"})
    }

def _student_metrics(con,uid):
    courses=con.execute("""SELECT COUNT(DISTINCT course_id) n FROM (
      SELECT course_id FROM enrollments WHERE user_id=? AND status='active'
      UNION ALL SELECT course_id FROM academic_enrollments WHERE learner_id=? AND status='active')""",(uid,uid)).fetchone()["n"]
    submissions=graded=0
    if _table(con,"lms_submissions"):
        row=con.execute("SELECT COUNT(*) total, SUM(CASE WHEN score IS NOT NULL THEN 1 ELSE 0 END) graded FROM lms_submissions WHERE learner_id=?",(uid,)).fetchone()
        submissions=row["total"] or 0; graded=row["graded"] or 0
    attempts=0
    if _table(con,"lms_quiz_attempts"):
        attempts=con.execute("SELECT COUNT(*) FROM lms_quiz_attempts WHERE learner_id=?",(uid,)).fetchone()[0]
    return {"activeCourses":courses,"submissions":submissions,"gradedSubmissions":graded,"quizAttempts":attempts}
def overview(con,user):
    role=user["role"]
    if role=="learner":
        m=_student_metrics(con,user["id"])
        return {"role":role,"metrics":m,"courses":_courses(con,user),"outcomes":outcome_progress(con,user),"alerts":[]}
    if role=="lecturer":
        courses=_courses(con,user); ids=[c["id"] for c in courses]
        counts = _participation_counts(_participation(con,user,ids))
        submissions=0; pending=0
        if ids:
            q=",".join("?"*len(ids))
            if _table(con,"lms_submissions"):
                totals=con.execute(f"""SELECT COUNT(*) AS submissions,COUNT(CASE WHEN s.score IS NULL THEN 1 END) AS pending
                  FROM lms_submissions s JOIN lms_assignments a ON a.id=s.assignment_id
                  WHERE a.course_id IN ({q}) AND a.lecturer_id=?""",(*ids,user["id"])).fetchone()
                submissions,pending=totals["submissions"],totals["pending"]
        return {"role":role,"courses":courses,"metrics":{"courses":len(courses),**counts,"submissions":submissions,"pendingGrading":pending},
          "participantScope":"Mahasiswa unik dari keikutsertaan lama pada mata kuliah yang Anda ampu dan KRS aktif pada kelas Anda.",
          "outcomes":outcome_progress(con,user)}
    _role(user,"admin")
    users=con.execute("SELECT role,COUNT(*) n FROM users GROUP BY role").fetchall()
    return {"role":role,"metrics":{"users":{r["role"]:r["n"] for r in users},"courses":con.execute("SELECT COUNT(*) FROM courses").fetchone()[0],"outcomeMappings":con.execute("SELECT COUNT(*) FROM outcome_mappings").fetchone()[0]},"courses":_courses(con,user),"outcomes":outcome_progress(con,user)}
def early_warning(con,user):
    _role(user,"admin","lecturer")
    courses=_courses(con,user); ids=[c["id"] for c in courses]; items=[]
    if not ids or not _table(con,"academic_enrollments"): return {"items":[],"thresholds":{"submissionMissingDays":14,"ungradedDays":7},"note":"Data belum cukup untuk membentuk indikator."}
    q=",".join("?"*len(ids))
    learners=con.execute(f"""SELECT DISTINCT u.id,u.name,u.email,c.id course_id,c.name course_name
      FROM academic_enrollments e JOIN users u ON u.id=e.learner_id JOIN courses c ON c.id=e.course_id
      WHERE e.status='active' AND e.course_id IN ({q}) ORDER BY u.name""",ids).fetchall()
    for l in learners:
        missing=0; overdue=0
        if _table(con,"lms_assignments"):
            missing=con.execute("""SELECT COUNT(*) FROM lms_assignments a WHERE a.course_id=? AND a.status='published'
              AND a.due_at<>'' AND a.due_at<? AND NOT EXISTS(SELECT 1 FROM lms_submissions s WHERE s.assignment_id=a.id AND s.learner_id=?)""",(l["course_id"],now(),l["id"])).fetchone()[0]
        if _table(con,"lms_submissions"):
            overdue=con.execute("""SELECT COUNT(*) FROM lms_submissions s JOIN lms_assignments a ON a.id=s.assignment_id
              WHERE a.course_id=? AND s.learner_id=? AND s.score IS NULL AND s.submitted_at<?""",(l["course_id"],l["id"],(datetime.now(timezone.utc)-timedelta(days=7)).isoformat())).fetchone()[0]
        if missing or overdue:
            items.append({"learnerId":l["id"],"learner":l["name"],"email":l["email"],"courseId":l["course_id"],"course":l["course_name"],"missingAssignments":missing,"ungradedOver7Days":overdue,"severity":"high" if missing>=2 else "medium","basis":"Aturan berbasis tugas terlambat dan submission belum dinilai; bukan prediksi kelulusan."})
    return {"items":items,"thresholds":{"unsubmittedPastDue":1,"ungradedDays":7},"note":"Indikator deskriptif, bukan keputusan otomatis atau diagnosis risiko akademik."}
def outcome_progress(con,user):
    courses=_courses(con,user); ids=[c["id"] for c in courses]
    if not ids: return []
    q=",".join("?"*len(ids))
    rows=con.execute(f"""SELECT m.*,COUNT(e.id) evidence_count,AVG(e.score) average_score
      FROM outcome_mappings m LEFT JOIN outcome_evidence e ON e.mapping_id=m.id
      WHERE m.course_id IN ({q}) GROUP BY m.id ORDER BY m.course_id,m.kind,m.code""",ids).fetchall()
    return [dict(r) for r in rows]
def lecturer_performance(con,user):
    _role(user,"admin","lecturer")
    courses=_courses(con,user); result=[]
    for c in courses:
        cid=c["id"]
        participants=_participation_counts(_participation(con,user,[cid]))
        lecturer_id=user["id"] if user["role"]=="lecturer" else None
        assignments=submitted=graded=0
        if _table(con,"lms_submissions"):
            totals=con.execute("""SELECT COUNT(DISTINCT a.id) AS assignments,COUNT(s.id) AS submitted,
              COUNT(CASE WHEN s.score IS NOT NULL THEN 1 END) AS graded
              FROM lms_assignments a LEFT JOIN lms_submissions s ON a.id=s.assignment_id
              WHERE a.course_id=? AND (? IS NULL OR a.lecturer_id=?)""",(cid,lecturer_id,lecturer_id)).fetchone()
            assignments,submitted,graded=totals["assignments"],totals["submitted"],totals["graded"]
        result.append({"courseId":cid,"course":c["name"],**participants,"assignments":assignments,"submissions":submitted,"graded":graded,"gradingCompletion":round(graded/submitted*100,1) if submitted else None})
    return {"courses":result,"note":"Peserta unik mencakup keikutsertaan lama dan KRS aktif sesuai ruang lingkup pengajaran."}
def program_analytics(con,user):
    _role(user,"admin")
    programs=con.execute("""SELECT COALESCE(NULLIF(program,''),'Belum ditentukan') program,
      COUNT(*) learners FROM users WHERE role='learner' GROUP BY COALESCE(NULLIF(program,''),'Belum ditentukan') ORDER BY program""").fetchall()
    active=_participation(con,user,[c["id"] for c in _courses(con,user)])
    rows=[]
    for p in programs:
        name=p["program"]
        active_count=len({row["learner_id"] for row in active if row["program"]==name})
        rows.append({"program":name,"learners":p["learners"],"activeEnrolledLearners":active_count})
    return {"programs":rows,"courseCount":con.execute("SELECT COUNT(*) FROM courses").fetchone()[0],
      "outcomeMappings":con.execute("SELECT COUNT(*) FROM outcome_mappings").fetchone()[0],
      "note":"Agregat administratif berdasarkan data akun dan enrollment yang tersedia. Bukan indikator akreditasi atau mutu program studi."}
def save_evidence(con,user,b):
    _role(user,"admin","lecturer")
    mid=str(b.get("mappingId","")).strip()
    mapping=con.execute("SELECT * FROM outcome_mappings WHERE id=?",(mid,)).fetchone()
    if not mapping: raise ValueError("Mapping CPL/CPMK tidak ditemukan.")
    if not _course_access(con,user,mapping["course_id"]): raise PermissionError("Tidak memiliki akses mata kuliah.")
    learner=str(b.get("learnerId","")).strip()
    if not con.execute("""SELECT 1 FROM users u WHERE u.id=? AND u.role='learner' AND (
      EXISTS(SELECT 1 FROM enrollments e WHERE e.user_id=u.id AND e.course_id=? AND e.status='active')
      OR EXISTS(SELECT 1 FROM academic_enrollments a WHERE a.learner_id=u.id AND a.course_id=? AND a.status='active'))""",(learner,mapping["course_id"],mapping["course_id"])).fetchone():
        raise ValueError("Mahasiswa tidak terdaftar aktif pada mata kuliah ini.")
    score=float(b.get("score",-1))
    if not 0<=score<=100: raise ValueError("Skor evidence harus 0–100.")
    rid="ev-"+secrets.token_hex(8)
    con.execute("INSERT INTO outcome_evidence(id,mapping_id,learner_id,source_type,source_id,score,recorded_at) VALUES(?,?,?,?,?,?,?)",
      (rid,mid,learner,str(b.get("sourceType","manual"))[:30],str(b.get("sourceId","manual"))[:100],score,now()))
    return {"ok":True,"id":rid}

def report(con,user):
    _role(user,"admin","lecturer")
    return {"generatedAt":now(),"performance":lecturer_performance(con,user),"earlyWarning":early_warning(con,user),"outcomes":outcome_progress(con,user),"scope":"Hanya course yang dapat diakses role saat ini."}
def save_outcome(con,user,b):
    _role(user,"admin","lecturer")
    cid=str(b.get("courseId","")).strip()
    if not cid or not _course_access(con,user,cid): raise PermissionError("Tidak memiliki akses mata kuliah.")
    code=str(b.get("code","")).strip()[:40]; title=str(b.get("title","")).strip()[:180]
    kind=b.get("kind","CPMK")
    if not code or not title or kind not in ("CPL","CPMK","SUB_CPMK"): raise ValueError("Kode, judul, dan jenis CPL/CPMK wajib valid.")
    target=float(b.get("target",70))
    if not 0<=target<=100: raise ValueError("Target harus 0–100.")
    rid="out-"+secrets.token_hex(8)
    con.execute("INSERT INTO outcome_mappings(id,course_id,code,title,kind,parent_code,description,target,created_by,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)",(rid,cid,code,title,kind,str(b.get("parentCode",""))[:40],str(b.get("description",""))[:1000],target,user["id"],now()))
    return {"ok":True,"id":rid}
def assistant(con,user,b):
    question=str(b.get("question","")).strip()
    if not question or len(question)>1200: raise ValueError("Pertanyaan wajib diisi (maks. 1.200 karakter).")
    cid=str(b.get("courseId","")).strip()
    if cid and not _course_access(con,user,cid): raise PermissionError("Tidak memiliki akses mata kuliah.")
    # Ground answers only in accessible course records. No fabricated course facts.
    docs=[]
    if cid:
        course=con.execute("SELECT name,payload_json FROM courses WHERE id=?",(cid,)).fetchone()
        if course:
            payload=json.loads(course["payload_json"] or "{}")
            docs.append(("Mata kuliah",course["name"]+"; CPL: "+str(payload.get("cpl",""))+"; CPMK: "+str(payload.get("cpmk",""))))
            for meeting in payload.get("meetings",[])[:30]:
                if isinstance(meeting,list) and len(meeting)>3:
                    docs.append(("Rencana pertemuan",f"Pertemuan {meeting[0]}: {meeting[3]}. Capaian: {meeting[7] if len(meeting)>7 else ''}"))
        if _table(con,"lms_materials"):
            rows=con.execute("SELECT title,description FROM lms_materials WHERE course_id=? AND status='published' LIMIT 30",(cid,)).fetchall()
            docs += [("Materi",r["title"]+" "+r["description"]) for r in rows]
    terms=re.findall(r"[\w-]+",question.lower())
    ranked=[]
    for typ,txt in docs:
        overlap=sum(1 for t in terms if len(t)>2 and t in txt.lower())
        if overlap: ranked.append((overlap,typ,txt[:650]))
    ranked.sort(reverse=True)
    if ranked:
        answer="Berikut konteks yang ditemukan pada sumber mata kuliah yang dapat Anda akses:\n\n"+"\n\n".join(f"- {typ}: {txt}" for _,typ,txt in ranked[:4])+"\n\nSaya hanya menampilkan informasi yang ditemukan. Untuk penjelasan lebih jauh, tambahkan materi kuliah yang relevan atau ajukan pertanyaan yang lebih spesifik."
    else:
        answer="Saya belum menemukan sumber mata kuliah yang cukup relevan untuk menjawab pertanyaan ini. Pilih mata kuliah dan pastikan dosen sudah memublikasikan materi. Saya tidak akan mengarang isi RPS, materi, atau kebijakan akademik."
    rid="ai-"+secrets.token_hex(8)
    con.execute("INSERT INTO ai_assistant_logs(id,user_id,course_id,question,answer,created_at) VALUES(?,?,?,?,?,?)",(rid,user["id"],cid,question,answer,now()))
    return {"answer":answer,"grounded":bool(ranked),"sources":[x[1] for x in ranked[:4]],"disclaimer":"Fondasi assistant retrieval sederhana; belum menggunakan model bahasa eksternal."}

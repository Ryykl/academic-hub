from __future__ import annotations
import json, sys, tempfile, subprocess, shutil
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from ai_code_validation import validate_code_question
path=ROOT/'sources/ai_knowledge/jwp_code_examples.json'
data=json.loads(path.read_text(encoding='utf8'))
counts={}; details=[]
for item in data.get('items',[]):
    files=item.get('files',{}); checks=[]
    java_files={n:c for n,c in files.items() if Path(n).suffix.lower()=='.java'}
    servlet_project=any(('javax.servlet' in c or 'jakarta.servlet' in c or 'extends HttpServlet' in c) for c in java_files.values())
    if java_files and servlet_project:
        for filename,code in java_files.items():
            checks.append({'file':filename,'language':'java','status':'not_checked','method':'project dependency unavailable','detail':'Project menggunakan Servlet API; compile check membutuhkan classpath/container yang cocok.'})
    elif len(java_files)>1:
        javac=shutil.which('javac')
        if not javac:
            for filename in java_files: checks.append({'file':filename,'language':'java','status':'not_available','method':'javac','detail':'JDK compiler tidak ditemukan.'})
        else:
            with tempfile.TemporaryDirectory(prefix='ah-jwp-project-') as td:
                base=Path(td); source_paths=[]
                for filename,code in java_files.items():
                    target=base/filename; target.parent.mkdir(parents=True,exist_ok=True); target.write_text(code,encoding='utf8'); source_paths.append(str(target))
                out=base/'out'; out.mkdir()
                try:
                    p=subprocess.run([javac,'-proc:none','-Xlint:none','-d',str(out),*source_paths],cwd=str(base),capture_output=True,text=True,timeout=8)
                    status='compile_valid' if p.returncode==0 else 'compile_error'
                    detail=(p.stdout+'\n'+p.stderr).strip()[:1200] or 'Kompilasi selesai tanpa pesan.'
                except Exception as exc: status='not_checked'; detail=str(exc)
                for filename in java_files: checks.append({'file':filename,'language':'java','status':status,'method':'javac project compile only; annotation processing disabled','detail':detail})
    for filename,code in files.items():
        if Path(filename).suffix.lower()=='.java': continue
        ext=Path(filename).suffix.lower(); lang={'.php':'php','.js':'javascript','.mjs':'javascript','.css':'css'}.get(ext)
        if not lang:
            checks.append({'file':filename,'language':ext.lstrip('.') or 'unknown','status':'not_checked','method':'no parser configured','detail':'HTML/JSP/XML dipertahankan sebagai sumber, tetapi belum divalidasi oleh parser pada tahap ini.'}); continue
        result=validate_code_question(f'```{lang}\n{code}\n```'); check=(result or {}).get('checks',[{}])[0]
        checks.append({'file':filename,**check})
    statuses=[x.get('status','not_checked') for x in checks]
    if not statuses: overall='not_checked'
    elif all(x in {'syntax_valid','compile_valid'} for x in statuses): overall='syntax_checked'
    elif any(x in {'syntax_error','compile_error'} for x in statuses): overall='needs_review'
    else: overall='partially_checked'
    item['verification']={'status':overall,'method':'Static parse/lint/compile only; no source program was executed.','checks':checks}
    counts[overall]=counts.get(overall,0)+1; details.append((item['id'],item['moduleId'],item['title'],overall,checks))
path.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf8')
lines=['# Java Web Code Knowledge Static Verification','',f"- Code examples: {len(data.get('items',[]))}",'- Methods: PHP `php -n -l`; JavaScript `node --check`; CSS `tinycss2` when available; Java `javac -proc:none` for standalone/multi-file projects without Servlet API dependencies.','- HTML/JSP/XML are retained but not fully validated by this script.','- Servlet projects are not compiled unless a matching Servlet API classpath is configured.','- No code sample was executed.','','| Status | Count |','|---|---:|']
for k,v in sorted(counts.items()): lines.append(f'| {k} | {v} |')
lines += ['', '| ID | Modul | Judul | Status | Detail |','|---|---:|---|---|---|']
for cid,mid,title,status,checks in details:
    summary='; '.join(f"{x['file']}: {x['status']}" for x in checks).replace('|','/')
    lines.append(f'| {cid} | {mid:02d} | {title.replace("|","/")} | {status} | {summary} |')
(ROOT/'docs/JWP_CODE_STATIC_VERIFICATION_v0.9.15.md').write_text('\n'.join(lines)+'\n',encoding='utf8')
print(json.dumps({'examples':len(data['items']),'statuses':counts},ensure_ascii=False,indent=2))

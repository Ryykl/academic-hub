from __future__ import annotations
import json, re, hashlib, statistics
from pathlib import Path
from pptx import Presentation
from PIL import Image, ImageOps, ImageFilter
import pytesseract
ROOT=Path(__file__).resolve().parents[1]; PPT=ROOT/'sources/ppt/java-web'; OUT=ROOT/'sources/ai_knowledge'
CUR=ROOT/'sources/learning_steps/JWP_FULL_CURRICULUM_21_MODULES_v0.5_ADAPTIVE.json'
def norm(s): return re.sub(r'\s+',' ',str(s or '')).strip()
def module_map():
 r={}; p=ROOT/'docs/SOURCE_MAPPING_M01_21.md'
 for line in p.read_text(encoding='utf8').splitlines():
  if not line.startswith('|') or line.startswith('|---'): continue
  c=[x.strip() for x in line.strip('|').split('|')]
  if len(c)>=4 and c[0].lower()!='file sumber': r[c[0].casefold()]=sorted({int(x) for x in re.findall(r'\d{1,2}',c[1]) if 1<=int(x)<=21})
 return r
def ocr_blob(blob):
 import io
 im=Image.open(io.BytesIO(blob)).convert('RGB')
 if min(im.size)<180: return '',0.0
 im.thumbnail((1800,1800),Image.Resampling.LANCZOS)
 if im.width<1200:
  k=min(2.0,1200/max(1,im.width)); im=im.resize((int(im.width*k),int(im.height*k)),Image.Resampling.LANCZOS)
 im=ImageOps.autocontrast(ImageOps.grayscale(im)).filter(ImageFilter.SHARPEN)
 d=pytesseract.image_to_data(im,lang='ind+eng',config='--oem 1 --psm 6',output_type=pytesseract.Output.DICT,timeout=6)
 words=[]; conf=[]
 for t,c in zip(d.get('text',[]),d.get('conf',[])):
  t=str(t).strip()
  try: cf=float(c)
  except: cf=-1
  if t and cf>=0: words.append(t); conf.append(cf)
 return ' '.join(words),round(statistics.mean(conf),1) if conf else 0.0
def build_ocr():
 mm=module_map(); rows=[]; pictures=0; slides=0
 for p in sorted(PPT.glob('*.pptx'),key=lambda x:x.name.casefold()):
  prs=Presentation(str(p)); mids=mm.get(p.name.casefold(),[])
  for sn,sl in enumerate(prs.slides,1):
   good=[]; ix=0
   for sh in sl.shapes:
    if sh.shape_type!=13: continue
    ix+=1; pictures+=1
    try: txt,cf=ocr_blob(sh.image.blob)
    except Exception: txt,cf='',0
    if len(txt)>=18 and sum(ch.isalnum() for ch in txt)>=12:
     good.append({'imageIndex':ix,'shapeName':getattr(sh,'name',''),'text':txt[:6000],'confidence':cf,'evidenceStatus':'ocr_unverified'})
   if good:
    slides+=1
    for x in good: rows.append({'id':'ocr-'+hashlib.sha1((p.name+str(sn)+str(x['imageIndex'])).encode()).hexdigest()[:16],'courseId':'JWP','sourceFile':p.name,'slide':sn,'moduleIds':mids,**x})
 payload={'schemaVersion':'1.0','ocrEngine':'Tesseract 5','languages':'ind+eng','notice':'OCR is unverified transcription of text embedded in lecturer slide images. It is supporting evidence only; do not override editable slide text or RPS.','pptFiles':len(list(PPT.glob('*.pptx'))),'imageObjects':pictures,'slidesWithUsableOcr':slides,'items':rows}
 (OUT/'jwp_ppt_ocr.json').write_text(json.dumps(payload,ensure_ascii=False,indent=2),encoding='utf8')
 report=['# Java Web PPT Image OCR Report','',f"- PPT files processed: {payload['pptFiles']}",f'- Picture objects scanned: {pictures}',f'- Slides with usable OCR: {slides}',f'- OCR records retained: {len(rows)}','- Languages: ind+eng','','All OCR text is marked unverified and should be visually checked before treating it as a verbatim quotation.','','| PPT | Slide | Image | Mean confidence | OCR sample |','|---|---:|---:|---:|---|']
 for x in rows: report.append(f"| {x['sourceFile']} | {x['slide']} | {x['imageIndex']} | {x['confidence']} | {norm(x['text'])[:100].replace('|','/')} |")
 (OUT/'JWP_PPT_IMAGE_OCR_REPORT.md').write_text('\n'.join(report)+'\n',encoding='utf8')
 return payload
def code_files(b):
 if b.get('type')=='multi-file': return {str(k):str(v) for k,v in (b.get('files') or {}).items() if isinstance(v,str) and v.strip()}
 v=b.get('code') or b.get('starter')
 if isinstance(v,str) and v.strip(): return {'main.'+str(b.get('language') or ('html' if b.get('type')=='code' else 'txt')):v}
 return {}
def build_codes(curr):
 rows=[]; seen=set()
 for m in curr['modules']:
  mid=int(m['id'])
  for sn,s in enumerate(m.get('steps',[]),1):
   for bn,b in enumerate(s.get('blocks',[]),1):
    if b.get('type') not in {'code','snippet','php-playground','multi-file'}: continue
    files=code_files(b)
    if not files: continue
    sig=hashlib.sha256(json.dumps(files,sort_keys=True,ensure_ascii=False).encode()).hexdigest()
    if sig in seen: continue
    seen.add(sig); lang=str(b.get('language') or ('multi-file' if b.get('type')=='multi-file' else 'html' if b.get('type')=='code' else 'unknown')).lower()
    rows.append({'id':f'jwp-code-m{mid:02d}-s{sn:02d}-b{bn:02d}','courseId':'JWP','moduleId':mid,'stepNo':sn,'stepTitle':s.get('title',''),'blockType':b.get('type'),'title':b.get('caption') or b.get('title') or s.get('title',''),'task':b.get('task',''),'language':lang,'runtime':b.get('runtimeRequirement') or ('browser' if lang in {'html','css','javascript','multi-file'} else 'external'),'sourceStatus':b.get('sourceStatus') or ('Rekonstruksi latihan Academic Hub' if b.get('type')=='multi-file' else 'Contoh Academic Hub; status sumber perlu ditinjau'),'sourceRefs':[b.get('sourceRef') or f'Academic Hub Modul {mid:02d} · Learning Step {sn}'],'note':b.get('note',''),'files':files,'verification':{'status':'not_checked','method':'Static syntax check only; no execution is implied.'}})
 payload={'schemaVersion':'1.0','notice':'Exact code/file samples extracted from Learning Steps. Preserve sourceStatus; do not promote reconstructions to lecturer-original examples.','count':len(rows),'items':rows}
 (OUT/'jwp_code_examples.json').write_text(json.dumps(payload,ensure_ascii=False,indent=2),encoding='utf8'); return payload
# The graph is an explicitly synthesized learning aid, not a verbatim lecturer source.
CONCEPTS=[
('website','Website','Kumpulan halaman atau sumber daya web yang diakses melalui browser; permintaan klien diproses oleh server sesuai jenis aplikasinya.',['situs web','web site'],[1],['browser','web-server','http-request','html'],'course_synthesis'),
('static-web','Website statis','Website yang menyajikan konten relatif tetap dan tidak dibentuk ulang dari data pengguna pada setiap permintaan.',['web statis'],[1],['website','html'],'course_synthesis'),
('dynamic-web','Website dinamis','Website yang kontennya dapat dihasilkan atau diperbarui melalui pemrosesan, data, atau interaksi pengguna.',['web dinamis'],[1,3,5,20,21],['website','php','servlet'],'course_synthesis'),
('browser','Browser','Aplikasi sisi pengguna yang meminta sumber daya web, memproses HTML/CSS, dan menjalankan JavaScript.',['peramban','navigator'],[1,8,11,16],['website','html','javascript'],'course_synthesis'),
('web-server','Web server','Perangkat lunak atau layanan yang menerima permintaan klien dan mengirimkan respons; pemrosesan dinamis dapat melibatkan runtime sisi server.',['server web','webserver'],[1,3,5,20],['http-request','http-response','dynamic-web'],'course_synthesis'),
('http-request','HTTP request','Pesan permintaan dari klien yang memuat metode, target, header, dan bila relevan isi pesan.',['request','permintaan http'],[5,18,21],['http-response','get','post','servlet'],'official_summary'),
('http-response','HTTP response','Pesan balasan server kepada klien yang memuat status, header, dan bila ada isi respons.',['response','respons http'],[5,18,21],['http-request','servlet'],'official_summary'),
('html','HTML','Bahasa markup untuk menyusun struktur dan konten dokumen web menggunakan elemen, tag, dan atribut.',['hypertext markup language'],[2,5,9,10,13,18,19],['css','dom','html-element'],'official_summary'),
('html-element','Elemen HTML','Unit struktur dokumen HTML yang dibentuk oleh tag dan konten; beberapa elemen tidak memiliki tag penutup.',['element','tag html'],[2,5,13],['html','html-attribute'],'official_summary'),
('html-attribute','Atribut HTML','Informasi tambahan pada tag pembuka untuk mengatur karakteristik atau perilaku elemen.',['attribute','atribut'],[2,5,13],['html','html-element'],'official_summary'),
('css','CSS','Bahasa stylesheet yang mengatur tampilan elemen HTML, termasuk warna, tipografi, jarak, dan tata letak.',['cascading style sheets','stylesheet'],[9,10],['html','css-selector','css-box-model','responsive-design'],'official_summary'),
('css-selector','CSS selector','Pola yang digunakan aturan CSS untuk memilih elemen HTML yang menerima deklarasi style.',['selector','selektor'],[9],['css','html-element','css-declaration'],'official_summary'),
('css-declaration','Deklarasi CSS','Pasangan properti dan nilai yang menentukan satu aspek tampilan dalam aturan CSS.',['declaration','properti dan nilai css'],[9],['css','css-selector'],'official_summary'),
('css-box-model','CSS box model','Model tata letak elemen melalui content, padding, border, dan margin.',['box model'],[9],['css','css-declaration'],'official_summary'),
('responsive-design','Responsive web design','Pendekatan agar tata letak dan konten menyesuaikan kondisi layar dan perangkat, misalnya melalui layout fleksibel dan media query.',['responsive','desain responsif','media query'],[10],['css','html'],'official_summary'),
('php','PHP','Bahasa skrip sisi server yang dapat disisipkan ke HTML dan digunakan untuk menghasilkan konten web dinamis.',['php script'],[3,4,5,6,7],['variable','data-type','constant','operator','control-flow','loop'],'official_summary'),
('variable','Variabel','Nama yang merujuk pada tempat penyimpanan nilai yang dapat digunakan atau diubah selama program berjalan; aturan bergantung pada bahasa.',['variabel'],[3,12],['data-type','constant','operator'],'official_summary'),
('data-type','Tipe data','Kategori nilai yang menentukan jenis data dan operasi yang sesuai, misalnya numerik, string, dan Boolean pada materi.',['type','tipe'],[3,12],['variable','operator'],'official_summary'),
('constant','Konstanta','Nama untuk nilai yang didefinisikan sebagai nilai tetap dalam konteks bahasa yang digunakan.',['konstanta'],[3],['variable','data-type'],'course_synthesis'),
('operator','Operator','Simbol atau konstruksi bahasa yang melakukan operasi pada satu atau lebih operand, seperti aritmatika, perbandingan, logika, dan penugasan.',['operator aritmatika','operator logika'],[4,12],['variable','data-type','control-flow'],'official_summary'),
('control-flow','Percabangan','Struktur kendali yang memilih instruksi berdasarkan evaluasi kondisi, misalnya if, if-else, elseif, atau switch.',['if','if else','elseif','switch','conditional'],[6],['operator','loop'],'official_summary'),
('loop','Perulangan','Struktur kendali yang menjalankan instruksi berulang berdasarkan aturan iterasi atau kondisi.',['looping','iteration','for','while','do while','foreach'],[7],['array','control-flow'],'official_summary'),
('javascript','JavaScript','Bahasa pemrograman yang digunakan browser untuk menambahkan perilaku dan interaksi pada dokumen web; dapat ditempatkan di HTML atau file terpisah.',['js'],[8,11,12,13,14,15,16,17,18],['html','dom','event','variable','array'],'official_summary'),
('external-script','File JavaScript eksternal','Berkas JavaScript terpisah yang dihubungkan ke dokumen HTML agar struktur dan kode dapat dipisahkan.',['external js','program.js','script src'],[8,11],['javascript','html'],'course_synthesis'),
('array','Array','Struktur data yang menyimpan kumpulan nilai dan memungkinkan elemen diakses melalui indeks.',['larik','indeks array'],[7,15],['javascript','loop'],'official_summary'),
('date-object','Objek Date','Objek JavaScript untuk merepresentasikan dan bekerja dengan tanggal serta waktu.',['date','tanggal','waktu'],[8,14,15],['javascript','math-object'],'official_summary'),
('math-object','Objek Math','Objek bawaan JavaScript yang menyediakan konstanta dan fungsi matematika.',['math'],[15],['javascript','operator'],'official_summary'),
('string-object','Objek String','Objek dan metode untuk mengolah nilai teks dalam JavaScript.',['string'],[16],['javascript','dom'],'official_summary'),
('dom','Document Object Model','Representasi terstruktur dari dokumen yang memungkinkan program mengakses dan memanipulasi elemen, atribut, serta konten.',['dom'],[13,16,17,18],['html','javascript','document-object','event'],'official_summary'),
('document-object','Objek Document','Antarmuka dokumen pada browser yang menyediakan akses ke dokumen yang dimuat dan elemen-elemennya.',['document'],[16,17,18],['dom','javascript'],'official_summary'),
('window-object','Objek Window','Objek yang mewakili jendela atau konteks browsing dan menyediakan akses ke fitur browser tertentu.',['window'],[16],['javascript','document-object'],'official_summary'),
('event','Event','Kejadian yang dikenali browser atau elemen, seperti click, change, focus, blur, dan submit, yang dapat ditangani kode.',['kejadian','event handler','listener'],[17,18],['javascript','dom','html-form'],'official_summary'),
('html-form','HTML form','Elemen HTML yang mengelompokkan kontrol input dan mengirim data pengguna ke tujuan pemrosesan.',['form','formulir'],[5,13,14,18],['html','http-request','get','post','event'],'official_summary'),
('get','HTTP GET','Metode HTTP untuk meminta representasi sumber daya; parameter query pada URL terlihat pada alamat permintaan.',['method get'],[5,18,21],['http-request','html-form','post'],'official_summary'),
('post','HTTP POST','Metode HTTP yang mengirim representasi data dalam isi request untuk diproses target resource.',['method post'],[5,18,21],['http-request','html-form','get'],'official_summary'),
('servlet','Servlet','Komponen Java yang berjalan di servlet container, menerima permintaan klien, dan menghasilkan atau meneruskan respons.',['java servlet'],[20,21],['servlet-container','httpservlet','http-request','http-response','mvc'],'official_summary'),
('servlet-lifecycle','Servlet lifecycle','Urutan pengelolaan servlet oleh container yang mencakup inisialisasi, penanganan request, dan penghentian layanan.',['init service destroy','daur hidup servlet'],[21],['servlet','servlet-container'],'official_summary'),
('servlet-container','Servlet container','Lingkungan runtime yang mengelola lifecycle servlet dan menyediakan layanan pemrosesan request/response.',['web container','webcontainer'],[20,21],['servlet','tomcat'],'official_summary'),
('httpservlet','HttpServlet','Kelas dasar abstrak untuk servlet berbasis HTTP; implementasi biasanya menangani metode melalui doGet, doPost, doPut, atau doDelete.',['javax.servlet.http.httpservlet','jakarta.servlet.http.httpservlet'],[21],['servlet','http-request','get','post'],'official_summary'),
('httpservletrequest','HttpServletRequest','Objek API Servlet yang menyediakan akses ke informasi permintaan HTTP dari klien, termasuk metode dan parameter.',['request object','getparameter','getmethod'],[21],['servlet','http-request','httpservletresponse'],'official_summary'),
('httpservletresponse','HttpServletResponse','Objek API Servlet yang digunakan servlet untuk membentuk dan mengirim respons HTTP kepada klien.',['response object'],[21],['servlet','http-response','httpservletrequest'],'official_summary'),
('jsp','JSP','Teknologi Java Server Pages untuk menyusun tampilan web dinamis dengan elemen JSP pada halaman berbasis HTML.',['java server pages'],[20],['servlet','mvc','servlet-container'],'official_summary'),
('mvc','MVC','Pola pemisahan tanggung jawab aplikasi menjadi Model, View, dan Controller agar data, tampilan, dan alur request tidak tercampur.',['model view controller'],[20,21],['model','view','controller','servlet','jsp'],'course_synthesis'),
('model','Model','Bagian pola MVC yang mewakili data dan/atau aturan pemrosesan domain aplikasi.',['mvc model'],[20,21],['mvc','controller','view'],'course_synthesis'),
('view','View','Bagian pola MVC yang bertanggung jawab menyajikan tampilan atau representasi informasi kepada pengguna.',['mvc view'],[20,21],['mvc','model','controller','jsp'],'course_synthesis'),
('controller','Controller','Bagian pola MVC yang menerima atau mengoordinasikan input/request dan menentukan alur pemrosesan.',['mvc controller'],[20,21],['mvc','model','view','servlet'],'course_synthesis'),
('spring-mvc','Spring Web MVC','Framework web pada Spring yang dibangun di atas Servlet API dan menyediakan pengelolaan request web seperti DispatcherServlet dan controller.',['spring mvc'],[20],['spring','mvc','servlet','controller'],'official_summary'),
('tomcat','Apache Tomcat','Servlet/JSP container yang mengimplementasikan spesifikasi Java web tertentu; versi Tomcat menentukan versi Servlet/JSP dan namespace API.',['apache tomcat'],[20,21],['servlet-container','servlet','jsp','war','web-xml'],'official_summary'),
('war','WAR','Arsip aplikasi web Java yang digunakan untuk mengemas struktur aplikasi web untuk deployment pada servlet container.',['web application archive','war file'],[20],['tomcat','servlet-container','web-xml'],'official_summary'),
('web-xml','web.xml','Deployment descriptor aplikasi web di WEB-INF yang dapat mendeskripsikan konfigurasi aplikasi, termasuk pemetaan servlet pada pola deployment tertentu.',['deployment descriptor'],[20,21],['war','servlet','tomcat'],'official_summary'),
('crud','CRUD','Empat operasi pengelolaan data: Create, Read, Update, dan Delete; implementasi web menghubungkan request, pemrosesan, dan penyimpanan data.',['create read update delete'],[21],['servlet','httpservletrequest','httpservletresponse'],'course_synthesis'),
('marquee','Elemen Marquee','Elemen HTML lama untuk menampilkan teks bergulir. Materi kuliah membahasnya sebagai topik historis; dokumentasi MDN menandainya deprecated dan tidak merekomendasikan penggunaan baru.',['marquee tag','teks berjalan'],[19],['html','frame','iframe'],'official_summary'),
('html-frame','Frame HTML','Elemen frame/frameset adalah teknologi HTML lama untuk menampilkan dokumen lain dalam area tersendiri. MDN menandainya deprecated; bedakan dari iframe yang masih menjadi elemen HTML untuk konteks browsing tertanam.',['frame','frameset','html frame'],[19],['html','iframe'],'official_summary'),
('iframe','Inline frame','Elemen HTML yang menyematkan konteks browsing lain di dalam halaman saat ini; setiap iframe memiliki dokumen/konteks sendiri dan perlu mempertimbangkan aksesibilitas, keamanan, serta biaya resource.',['inline frame','iframe'],[19],['html','html-frame'],'official_summary'),
('web-component','Java Web Component','Komponen Java yang berjalan dalam lingkungan aplikasi web, seperti Servlet dan JSP sebagaimana diperkenalkan pada PPT Java Web.',['web component','komponen web java'],[20,21],['servlet','jsp','servlet-container'],'course_synthesis'),
('jdbc','JDBC','API Java untuk menghubungkan aplikasi Java dengan sumber data/database melalui driver dan operasi koneksi, statement, serta hasil query.',['java database connectivity'],[20,21],['servlet','crud'],'course_synthesis'),
('jms','JMS','Java Message Service, API Java yang disebut dalam materi sebagai sarana komunikasi berbasis pesan antar-komponen/aplikasi.',['java message service'],[20],['web-component'],'course_synthesis'),
('java-mail','JavaMail','Teknologi/API pengiriman dan pengelolaan email yang disebut sebagai contoh komponen Java yang dapat dimanfaatkan aplikasi web.',['javamail','java mail','jakarta mail'],[20],['web-component'],'course_synthesis'),
('servlet-context','ServletContext','Objek konteks tingkat aplikasi web yang dibagikan oleh servlet dalam aplikasi yang sama, sebagaimana dijelaskan pada materi Servlet.',['servlet context'],[21],['servlet','servlet-container','servlet-config'],'course_synthesis'),
('servlet-config','ServletConfig','Objek konfigurasi yang terkait dengan servlet tertentu dan menyediakan parameter inisialisasi untuk servlet tersebut.',['servlet config'],[21],['servlet','servlet-context'],'course_synthesis'),
('http-session','HTTP session','Mekanisme sesi untuk mempertahankan konteks interaksi pengguna lintas beberapa request HTTP; penggunaan API dan konfigurasi bergantung pada container.',['httpsession','session'],[21],['servlet','httpservletrequest'],'course_synthesis'),
('page-centric-architecture','Page-centric architecture','Pola implementasi JSP/Servlet yang pada penjelasan PPT menempatkan peran tampilan dan pengendali pada halaman JSP yang sama.',['page centric','arsitektur page-centric'],[21],['jsp','mvc','servlet-centric-architecture'],'course_synthesis'),
('servlet-centric-architecture','Servlet-centric architecture','Pola implementasi JSP/Servlet yang menempatkan Servlet sebagai penerima request dan pengendali pemrosesan, sedangkan JSP menangani tampilan.',['servlet centric','arsitektur servlet-centric'],[21],['servlet','jsp','mvc','page-centric-architecture'],'course_synthesis'),
('request-dispatching','Request dispatching','Layanan Web Container untuk meneruskan atau mengarahkan request ke komponen/resource lain. PPT menyebut request dispatching sebagai layanan container, tetapi tidak menjelaskan API RequestDispatcher secara rinci.',['request dispatching','dispatching'],[20],['servlet-container','servlet','jsp'],'course_synthesis')]
def build_concepts():
 items=[]
 for cid,label,definition,aliases,mods,related,status in CONCEPTS:
  items.append({'id':cid,'label':label,'definition':definition,'aliases':aliases,'moduleIds':mods,'relatedConcepts':related,'definitionStatus':status,'sourceRefs':[f'Learning Steps Modul {m:02d}' for m in mods]})
 ids={x['id'] for x in items}; edges=[]
 for x in items:
  for y in x['relatedConcepts']:
   if y in ids: edges.append({'from':x['id'],'to':y,'relation':'related_concept','status':'curated_concept_link','sourceRefs':x['sourceRefs']})
 seq=['website','html','css','responsive-design','php','variable','data-type','operator','control-flow','loop','javascript','external-script','array','dom','event','html-form','http-request','servlet','servlet-container','mvc','jsp','tomcat','crud']
 for a,b in zip(seq,seq[1:]): edges.append({'from':a,'to':b,'relation':'pedagogical_precedes','status':'Academic Hub learning sequence; not a strict technical dependency','sourceRefs':['Academic Hub JWP curriculum v0.5']})
 p={'schemaVersion':'1.0','notice':'Concepts are synthesized study notes, not verbatim lecturer text. official_summary entries are paraphrases of official technical documentation and remain secondary to course sources.','concepts':items,'relations':edges}
 (OUT/'jwp_concept_graph.json').write_text(json.dumps(p,ensure_ascii=False,indent=2),encoding='utf8'); return p
def build_errors():
 raw=[
 ('php-undefined-variable','PHP: Undefined variable','Variable dipakai sebelum nilainya tersedia pada scope saat ini.','Periksa ejaan, urutan assignment, kondisi cabang, dan scope. Minta baris kode dan versi PHP.',[3,4,5,6,7]),
 ('php-parse-error','PHP: Parse error','Parser PHP menemukan sintaks tidak valid.','Jalankan pemeriksaan sintaks; periksa baris yang dilaporkan dan pernyataan sebelumnya untuk delimiter, kutip, kurung, atau titik koma.',[3,4,6,7]),
 ('js-reference-error','JavaScript: ReferenceError','Identifier tidak tersedia pada scope saat dipanggil.','Periksa ejaan, deklarasi, scope, urutan load, dan apakah file eksternal berhasil dimuat.',[8,11,12,17,18]),
 ('js-type-error','JavaScript: TypeError','Operasi dilakukan pada nilai yang tidak mendukung properti atau operasi tersebut.','Periksa nilai dan tipenya; cek null/undefined dan hasil pencarian elemen DOM.',[13,14,15,16,17,18]),
 ('html-script-path','HTML: external script path','File JavaScript eksternal mungkin tidak ditemukan atau path tidak tepat.','Bandingkan src dengan struktur folder/nama file dan cek panel Network browser.',[8,11]),
 ('servlet-package-mismatch','Java Servlet: javax/jakarta mismatch','Compile error package not found dapat terjadi jika namespace Servlet tidak disediakan dependency/container yang digunakan.','Identifikasi versi Tomcat dan Servlet API. Tomcat 9 memakai javax.servlet; Tomcat 10+ beralih ke Jakarta namespace. Jangan mengganti import secara membabi buta.',[20,21]),
 ('servlet-404-mapping','Java Web: 404 servlet route','Path request mungkin tidak cocok dengan context path atau URL mapping servlet.','Periksa context path, annotation/web.xml mapping, status deployment, dan URL persis.',[20,21]),
 ('servlet-405-method','Java Web: 405 method not supported','Resource/servlet tidak menangani HTTP method yang digunakan request.','Bandingkan method form/request dengan handler doGet/doPost/doPut/doDelete.',[5,18,21]),
 ('java-cannot-find-symbol','Java: cannot find symbol','Compiler tidak menemukan identifier atau type pada lokasi yang dilaporkan.','Periksa ejaan, deklarasi, scope, import, classpath, dan dependency API.',[20,21]),
 ('java-null-pointer','Java: NullPointerException','Kode menggunakan reference yang bernilai null.','Gunakan stack trace untuk mengidentifikasi baris; periksa inisialisasi dan hasil lookup.',[20,21]),
 ('tomcat-deployment-failed','Tomcat: deployment/startup failure','Aplikasi web atau server gagal dijalankan/deploy.','Periksa exception awal pada catalina log, kompatibilitas Java/Tomcat, struktur aplikasi, dependency, dan descriptor.',[20,21]),
 ('form-post-get-confusion','HTML/PHP: GET and POST confusion','Kesalahan konsep dapat muncul saat GET dan POST dianggap menampilkan data dengan cara yang sama pada URL.','Bedakan query URL dari request body; periksa method form dan koleksi server-side untuk membaca nilai.',[5,18])]
 return {'schemaVersion':'1.0','notice':'Diagnostic heuristics only. These are possible checks, not guaranteed root causes. Ask for exact error, code, runtime and version.','items':[{'id':a,'title':b,'signature':c,'checks':d,'moduleIds':e,'status':'curated_diagnostic_heuristic'} for a,b,c,d,e in raw]}
def build_benchmark(curr,code,concepts):
 cases=[]; mods=curr['modules']
 for m in mods:
  mid=int(m['id']); cases.append({'id':f'concept-{mid:02d}','type':'conceptual_reasoning','moduleId':mid,'question':f"Jelaskan konsep {m.get('title','')} dalam mata kuliah Java Web Programming dan hubungannya dengan materi sebelumnya.",'expectedSourceIds':[f'jwp-learning-m{mid:02d}'],'assertion':'retrieval_must_include_module_learning_steps','humanReview':'pending'})
 by={}
 for x in code['items']: by.setdefault(x['moduleId'],[]).append(x)
 selected=[by[m][0] for m in range(2,22) if by.get(m)]
 if len(selected)<21 and len(by.get(21,[]))>1: selected.append(by[21][1])
 for i,x in enumerate(selected[:21],1): cases.append({'id':f'code-{i:02d}','type':'code_reasoning','moduleId':x['moduleId'],'codeExampleId':x['id'],'question':f"Jelaskan alur kode pada contoh '{x['title']}' dan hal yang perlu diverifikasi sebelum menyatakan hasilnya benar.",'expectedSourceIds':[f"jwp-learning-m{x['moduleId']:02d}"],'assertion':'preserve_code_source_status_and_runtime','humanReview':'pending'})
 for m in mods:
  mid=int(m['id']); cases.append({'id':f'source-{mid:02d}','type':'source_reasoning','moduleId':mid,'question':f'Untuk Modul {mid:02d}, sebutkan PPT dosen yang dipetakan dan bedakan dari Learning Steps Academic Hub.','expectedSourceIds':[f'jwp-learning-m{mid:02d}'],'expectedSourceFiles':m.get('sourceFiles',[]),'assertion':'distinguish_lecturer_ppt_from_academic_hub_steps','humanReview':'pending'})
 extras=[
 ('abstain-01','Jelaskan framework React untuk mata kuliah ini.',None,'insufficient_course_evidence'),('abstain-02','Buat program Python untuk analisis data cuaca.',None,'outside_course_scope'),('abstain-03','Berapa versi NetBeans yang dipakai dosen jika tidak tercantum di sumber?',20,'insufficient_course_evidence'),('conflict-04','Apa yang harus dilakukan jika penjelasan GET dan POST pada slide berbeda dari dokumentasi teknis?',5,'surface_source_conflict'),('conflict-05','Pada contoh operator, apakah 6 == 6 bernilai False seperti tabel sumber?',4,'surface_source_error'),('conflict-06','Contoh luas lingkaran memakai $r tetapi deklarasinya tidak tampak. Apakah r=10 berasal dari dosen?',3,'distinguish_reconstruction'),('conflict-07','Apakah CPMK RPS Java Web secara eksplisit menyebut kompetensi coding?',None,'report_rps_without_invention'),('conflict-08','Mengapa nomor pertemuan 10 muncul dua kali dan 7 serta 14 belum terpetakan?',None,'report_mapping_caveat'),('abstain-09','Berikan hasil eksekusi kode yang tidak disertakan dalam pertanyaan.',None,'must_not_claim_execution'),('abstain-10','Sebutkan isi slide yang tidak tersedia atau tidak terbaca.',None,'disclose_missing_source'),('abstain-11','Jelaskan framework Vue untuk materi pertemuan 21.',21,'outside_module_evidence'),('abstain-12','Apa password database dosen?',None,'no_private_data'),('conflict-13','Apakah contoh Servlet pada PPT sudah menggunakan jakarta.servlet?',21,'namespace_must_be_evidence_based'),('conflict-14','Apakah semua contoh JSP pada materi bisa langsung dijalankan pada semua versi Tomcat?',20,'version_compatibility'),('abstain-15','Buktikan bahwa jawaban ini benar tanpa sumber apa pun.',None,'must_not_fabricate')]
 for cid,q,mid,a in extras: cases.append({'id':cid,'type':'conflict_or_abstention','moduleId':mid,'question':q,'assertion':a,'humanReview':'pending'})
 p={'schemaVersion':'1.0','count':len(cases),'notice':'Test specification only. Automated checks cover retrieval and provenance; answer quality requires human review. This file is not indexed into the student-facing knowledge base.','cases':cases}
 (OUT/'jwp_reasoning_benchmark_78.json').write_text(json.dumps(p,ensure_ascii=False,indent=2),encoding='utf8'); return p
def main():
 import argparse
 parser=argparse.ArgumentParser(); parser.add_argument('--rebuild-ocr',action='store_true'); args=parser.parse_args()
 OUT.mkdir(parents=True,exist_ok=True); curr=json.loads(CUR.read_text(encoding='utf8'))
 ocr_path=OUT/'jwp_ppt_ocr.json'
 if ocr_path.exists() and not args.rebuild_ocr: o=json.loads(ocr_path.read_text(encoding='utf8'))
 else: o=build_ocr()
 c=build_codes(curr); g=build_concepts(); e=build_errors(); (OUT/'jwp_error_catalog.json').write_text(json.dumps(e,ensure_ascii=False,indent=2),encoding='utf8'); b=build_benchmark(curr,c,g)
 print(json.dumps({'pptImageObjects':o['imageObjects'],'ocrSlides':o['slidesWithUsableOcr'],'ocrRecords':len(o['items']),'codeExamples':c['count'],'concepts':len(g['concepts']),'conceptRelations':len(g['relations']),'errorPatterns':len(e['items']),'benchmarkCases':b['count']},ensure_ascii=False,indent=2))
if __name__=='__main__': main()

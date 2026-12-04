"""Referensi umum tentang cara belajar untuk AI Tutor (lapis 2).

Isi di sini BUKAN materi dosen dan BUKAN data mahasiswa. Ini panduan umum
tentang kebiasaan belajar, ditulis ulang ringkas dari literatur yang disebut
pada tiap entri. Tutor memakainya hanya untuk pertanyaan tentang cara belajar,
dan selalu melabelinya "Referensi cara belajar" agar tidak tertukar dengan RPS
atau PPT dosen. Pemetaan sumber: field `citation` dan `status`.

status:
  research  = ada temuan penelitian yang diacu
  practice  = teknik populer tanpa bukti kuat; disampaikan sebagai saran praktis
PERLU DIVERIFIKASI: sitasi ditulis dari ingatan penulis, periksa ke sumber asli
(judul, tahun, jurnal) sebelum rilis.
"""
from __future__ import annotations
import re

SOURCE_TYPE = 'Referensi cara belajar'

ENTRIES = [
 {'id':'retrieval','title':'Menguji diri sendiri (retrieval practice)','status':'research',
  'terms':['hafal','menghafal','lupa','cepat lupa','mengulang','ulang materi','baca ulang','tes diri','latihan soal','flashcard','kartu'],
  'summary':'Mengingat kembali materi tanpa melihat catatan (menutup buku lalu menulis atau menjelaskan ulang, mengerjakan soal, flashcard) biasanya membuat ingatan lebih awet daripada membaca ulang atau menggarisbawahi. Rasa "sudah paham" saat membaca ulang sering menipu.',
  'action':'Tutup catatan, tulis apa yang diingat dari satu bab, lalu cocokkan dan tandai yang terlewat.',
  'citation':'Roediger & Karpicke (2006), Psychological Science 17(3); Dunlosky dkk. (2013), Psychological Science in the Public Interest 14(1)'},
 {'id':'spacing','title':'Menyebar sesi belajar (spaced practice)','status':'research',
  'terms':['sistem kebut semalam','kebut semalam','sehari sebelum ujian','h-1 ujian','mepet','jadwal belajar','atur jadwal belajar','manajemen waktu','menjelang ujian','persiapan ujian','belajar buat ujian','sering lupa'],
  'summary':'Belajar yang disebar dalam beberapa hari umumnya bertahan lebih lama daripada jumlah jam yang sama dipadatkan dalam satu malam. Jeda antar-sesi memaksa otak mengambil ulang materi, dan itulah yang menguatkan ingatan.',
  'action':'Bagi materi ujian jadi sesi pendek di beberapa hari, dan ulangi bagian lama di sesi berikutnya.',
  'citation':'Cepeda dkk. (2006), Psychological Bulletin 132(3); Dunlosky dkk. (2013)'},
 {'id':'interleaving','title':'Mengacak jenis soal (interleaving)','status':'research',
  'terms':['campur soal','variasi soal','bosan latihan','soal sejenis','bedakan soal','selang-seling'],
  'summary':'Mencampur beberapa jenis soal dalam satu sesi terasa lebih sulit, tetapi membantu mahasiswa memilih metode yang tepat saat ujian. Buktinya paling kuat pada soal bertipe prosedur seperti matematika dan statistik.',
  'action':'Setelah paham tiap tipe, kerjakan soal latihan dari beberapa bab sekaligus.',
  'citation':'Rohrer & Taylor (2007), Instructional Science 35(6)'},
 {'id':'procrastination','title':'Menunda dan susah mulai','status':'research',
  'terms':['malas','males','mager','menunda','nunda','prokrastinasi','susah mulai','sulit mulai','nggak mulai-mulai','gak mulai','tidak termotivasi','motivasi','kehilangan semangat','semangat','tugas menumpuk','numpuk'],
  'summary':'Menunda sering berfungsi sebagai cara meredakan perasaan tidak enak (bosan, cemas, takut salah) dalam jangka pendek, bukan semata soal malas. Menunggu motivasi muncul biasanya tidak berhasil; memperkecil langkah pertama dan menentukan kapan dan di mana memulai lebih membantu.',
  'action':'Tentukan langkah pertama yang bisa selesai 5-10 menit dan tulis rencananya: "kalau jam 19.00 sudah di meja, saya buka modul X dan kerjakan satu soal".',
  'citation':'Sirois & Pychyl (2013), Social and Personality Psychology Compass 7(2); Gollwitzer & Sheeran (2006), Advances in Experimental Social Psychology 38'},
 {'id':'focus','title':'Fokus dan gangguan ponsel','status':'research',
  'terms':['fokus','konsentrasi','susah fokus','nggak fokus','tidak fokus','buyar','terganggu','distraksi','hp','ponsel','handphone','medsos','media sosial','scroll','notifikasi','multitasking'],
  'summary':'Berpindah-pindah antara belajar dan hal lain (chat, media sosial) menurunkan hasil belajar. Ponsel yang hanya diletakkan di dekat meja pun dapat mengurangi kapasitas kognitif dalam beberapa penelitian, walau ukuran efeknya masih diperdebatkan.',
  'action':'Taruh ponsel di ruangan lain atau mode senyap selama satu sesi, dan catat dulu hal yang mengganggu pikiran untuk diurus setelah sesi.',
  'citation':'Sana, Weston & Cepeda (2013), Computers & Education 62; Ward dkk. (2017), Journal of the Association for Consumer Research 2(2)'},
 {'id':'breaks','title':'Jeda dan teknik Pomodoro','status':'practice',
  'terms':['pomodoro','istirahat','jeda','berapa lama belajar','durasi belajar','capek','lelah','kelelahan','burnout','jenuh','bosan'],
  'summary':'Pomodoro (kerja sekitar 25 menit, jeda singkat) adalah teknik praktis populer, bukan hasil penelitian yang terbukti paling baik untuk semua orang. Ada temuan bahwa jeda singkat dapat menjaga performa pada tugas yang menuntut perhatian panjang.',
  'action':'Coba 25 menit fokus dan 5 menit jeda selama beberapa hari, lalu sesuaikan durasinya dengan yang paling cocok untukmu.',
  'citation':'Ariga & Lleras (2011), Cognition 118(3); Pomodoro Technique (Cirillo) sebagai teknik praktisi'},
 {'id':'sleep','title':'Tidur, ngantuk, dan belajar malam','status':'research',
  'terms':['ngantuk','mengantuk','kurang tidur','begadang','insomnia','pagi atau malam','belajar malam','belajar pagi','tidur dulu'],
  'summary':'Tidur membantu memantapkan ingatan baru, jadi mengorbankan tidur untuk menambah jam belajar sering merugikan. Kantuk di siang hari paling sering terkait kurang tidur; waktu belajar terbaik berbeda tiap orang.',
  'action':'Selesaikan belajar yang berat lebih awal, dan pakai 10 menit terakhir sebelum tidur untuk mengulang ringkas, bukan materi baru yang berat.',
  'citation':'Diekelmann & Born (2010), Nature Reviews Neuroscience 11(2)'},
 {'id':'notes','title':'Mencatat dan memahami materi','status':'research',
  'terms':['mencatat','cara mencatat','meringkas','highlight','garis bawah','stabilo','tidak paham','nggak paham','nggak ngerti','susah paham'],
  'summary':'Menggarisbawahi dan menyorot teks cenderung kurang efektif. Menjelaskan konsep dengan kata sendiri, mengajukan "mengapa begini?", dan mengaitkannya dengan hal yang sudah dipahami biasanya lebih membantu.',
  'action':'Setelah membaca satu bagian, jelaskan dengan kata sendiri dalam tiga kalimat, lalu periksa lagi bagian yang tidak bisa dijelaskan.',
  'citation':'Dunlosky dkk. (2013), Psychological Science in the Public Interest 14(1)'},
 {'id':'selfcheck','title':'Menilai pemahaman diri dengan jujur','status':'research',
  'terms':['merasa paham','kok nilai jelek','nilai jelek','nilai rendah','sudah belajar tapi','belajar lama tapi','nggak naik','strategi belajar','cara belajar','tips belajar','metode belajar','belajar efektif'],
  'summary':'Mahasiswa sering memilih strategi yang terasa mudah (baca ulang) dan menilai diri lebih paham daripada kenyataannya. Strategi yang terasa lebih sulit, seperti menguji diri dan menyebar sesi, biasanya memberi hasil lebih baik.',
  'action':'Ukur dengan soal atau penjelasan tanpa melihat catatan, bukan dengan perasaan paham.',
  'citation':'Kornell & Bjork (2007), Psychonomic Bulletin & Review 14(2); Dunlosky dkk. (2013)'},
 {'id':'stress','title':'Cemas dan stres menjelang ujian','status':'practice',
  'terms':['cemas','gugup','stres','stress','panik','takut ujian','grogi','blank','overthinking','tertekan'],
  'summary':'Cemas yang ringan wajar. Persiapan terstruktur (jadwal, latihan soal) biasanya menurunkan rasa panik. Jika cemas atau stres terasa berat dan terus-menerus, itu urusan kesehatan, bukan sekadar soal teknik belajar.',
  'action':'Buat daftar topik, kerjakan satu per satu, dan bicarakan dengan teman, dosen wali, atau layanan konseling kampus bila terasa berat.',
  'citation':'Saran praktis umum; bukan pengganti layanan konseling'},
]

_STOP = {'yang','dan','di','ke','dari','untuk','saya','aku','gue','gw','lu','kamu','nggak','gak','tidak','ga','bisa','gimana','bagaimana','cara','apa','kenapa','biar','agar','supaya','ini','itu','dong','sih','ya'}


def _norm(text: str) -> str:
    return re.sub(r'\s+', ' ', re.sub(r'[^\w\s-]', ' ', str(text or '').lower())).strip()


def match(question: str, limit: int = 3):
    """Kembalikan entri paling cocok beserta skor. Cocokkan frasa utuh, bukan potongan kata."""
    q = ' ' + _norm(question) + ' '
    found = []
    for entry in ENTRIES:
        score = 0.0
        for term in entry['terms']:
            if ' ' + term + ' ' in q:
                score += 2 if ' ' in term else 1.5
        if score:
            found.append((score, entry))
    found.sort(key=lambda item: -item[0])
    return found[:limit]


def is_study_question(question: str, threshold: float = 1.5) -> bool:
    hits = match(question, 1)
    return bool(hits and hits[0][0] >= threshold)


_GREETING = re.compile(r'^(test|tes|testing|p|halo|hai|hi|hello|hey|oi|woi|ping|coba|cek|\.+|\?+)$', re.I)


def is_smalltalk(question: str) -> bool:
    q = _norm(question)
    return bool(q) and len(q.split()) <= 2 and bool(_GREETING.match(q))


SMALLTALK_REPLY = ('Halo! Gue AI Tutor. Gue bisa bantu soal materi kuliah (pilih mata kuliah dan modul di atas) '
                   'dan juga soal cara belajar, misalnya susah fokus, cepat lupa, atau lagi malas mulai tugas. Mau mulai dari mana?')


def as_sources(entries):
    """Bentuk sumber yang sama dengan hasil retrieval materi, agar tampilan tutor tidak perlu diubah."""
    sources = []
    for score, entry in entries:
        sources.append({
            'courseId': None, 'course': 'Umum (bukan materi dosen)',
            'source': entry['title'], 'sourceId': 'study-' + entry['id'], 'chunkId': None,
            'sourceLink': None, 'sourceType': SOURCE_TYPE,
            'sourceStatus': 'general_guidance', 'trustLevel': 'general',
            'sourceUrl': None, 'versionLabel': entry['status'] == 'research' and 'Berbasis penelitian' or 'Saran praktis',
            'evidenceStatus': 'general_guidance', 'confidence': 1.0,
            'page': 0, 'reference': entry['citation'], 'moduleIds': [], 'moduleId': None,
            'score': round(score, 3),
            'excerpt': f"{entry['summary']} Langkah: {entry['action']}",
        })
    return sources


STUDY_SYSTEM = (
    'Kamu adalah Academic Intelligence, tutor Academic Hub. Jawab dalam Bahasa Indonesia yang santai tapi sopan, ringkas (maksimal sekitar 150 kata). '
    'Pertanyaan ini tentang cara belajar, bukan isi mata kuliah. Gunakan HANYA REFERENSI di konteks. Tandai klaim dengan [S1], [S2], dan seterusnya, dan hanya nomor yang tersedia. '
    'Jangan menciptakan penelitian, angka, atau sumber. Jika referensi berstatus "Saran praktis", sampaikan sebagai saran, bukan fakta ilmiah. '
    'Jangan mengaku tahu kondisi pribadi atau data belajar mahasiswa; kamu tidak memilikinya. Akhiri dengan satu langkah kecil yang bisa dilakukan hari ini. '
    'Jika mahasiswa menyebut cemas atau stres yang berat atau berkepanjangan, sarankan bicara dengan orang terpercaya atau layanan konseling kampus; jangan mendiagnosis.')

"""Isi data lokal: tugas dosen (Java Web) dan progres belajar mahasiswa demo.

Pakai:  python tools/seed_coursework.py            (hanya rencana, tidak menulis apa pun)
        python tools/seed_coursework.py --apply    (tulis ke database; hentikan server dulu)
Opsi:   --db PATH  --learner ID  --lecturer ID  --due YYYY-MM-DD
Aman dijalankan ulang: tugas tidak dibuat dua kali, progres digabung (tidak menghapus yang sudah ada).
"""
from __future__ import annotations
import argparse, os, sqlite3, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import learning_progress as lp
import lms_management as lms

# kode -> (SKS, selisih ID bab ke nomor pertemuan). Pertemuan = ID bab - selisih.
COURSES = {
    "JWP": (3, 0), "STAT2": (2, 21), "ADS": (3, 100), "JK": (3, 200),
    "OS": (3, 300), "PBD2": (2, 400), "PBO2": (3, 500),
}
SKIP_LAST = {2: {14}, 3: {20, 21}}   # pertemuan yang dibiarkan: 2 SKS = 1 terakhir (14), 3 SKS = 2 terakhir (20, 21)

TASK_TITLE = "Aplikasi Rekam Medis (JSP) dan database sik"
TASK_COURSE = "JWP"
TASK_TEXT = (
    "Proyek aplikasi Rekam Medis berbasis JSP dengan database sik.\n\n"
    "Isi proyek: halaman Beranda, Pasien, Obat, CekLab, Pembayaran, Registrasi, halaman laporan (report*.jsp), dan style.css.\n"
    "Database sik: 9 tabel (admin, lab, obat, pasien, pembayaran, pemeriksaan, petugas, registrasi, tindakan).\n\n"
    "Catatan: instruksi lengkap dari dosen belum diisi. Sunting tugas ini dan tempel teks aslinya."
)

def meeting_of(course, chapter_id):
    return chapter_id - COURSES[course][1]

def plan_progress():
    chapters = {}
    for course, path, marker in [("JWP", lp.COURSE_DATA, "window.JWL_COURSE_DATA =")] + [(c, p, m) for c, p, m in lp.EXTRA_COURSE_DATA]:
        if Path(path).exists():
            chapters[course] = lp._read_chapters(Path(path), marker)
    done, left, skipped = [], 0, {}
    for course, items in chapters.items():
        sks = COURSES[course][0]
        for ch in items:
            m = meeting_of(course, ch["id"])
            steps = ch["steps"]
            if m in SKIP_LAST[sks]:
                left += len(steps); skipped.setdefault(course, []).append(m); continue
            done += [f"{ch['id']}:{s.get('id') or i}" for i, s in enumerate(steps)]
    return done, left, skipped

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--db", default=os.environ.get("ACADEMIC_HUB_DB", str(ROOT / "data" / "academic_hub.sqlite3")))
    ap.add_argument("--learner", default="demo-learner")
    ap.add_argument("--lecturer", default="demo-lecturer")
    ap.add_argument("--due", default="", help="tenggat (YYYY-MM-DD); kosong = tanpa tenggat")
    a = ap.parse_args()
    if not Path(a.db).exists():
        sys.exit(f"Database tidak ditemukan: {a.db}\nJalankan backend_server.py sekali supaya database dibuat.")
    con = sqlite3.connect(a.db); con.row_factory = sqlite3.Row
    print("Database:", a.db)
    lecturer = con.execute("SELECT * FROM users WHERE id=?", (a.lecturer,)).fetchone()
    learner = con.execute("SELECT id FROM users WHERE id=?", (a.learner,)).fetchone()
    if not lecturer or not learner:
        sys.exit("Akun dosen atau mahasiswa tidak ditemukan di database.")
    exists = con.execute("SELECT id FROM lms_assignments WHERE course_id=? AND title=?", (TASK_COURSE, TASK_TITLE)).fetchone()
    print(f'\n[Tugas] "{TASK_TITLE}" di {TASK_COURSE}:', "sudah ada, dilewati." if exists else f"dibuat dan diterbitkan oleh {a.lecturer}.")
    done, left, skipped = plan_progress()
    current = lp.read(con, a.learner) or lp.normalize(None)
    new_keys = sorted(set(done) - set(current["completed"]))
    print(f"\n[Progres] {len(new_keys)} langkah baru ditandai selesai untuk {a.learner} (total selesai jadi {len(set(done) | set(current['completed']))}).")
    print("  Dilewati (pertemuan terakhir):")
    for c, ms in skipped.items(): print(f"    {c} ({COURSES[c][0]} SKS): pertemuan {', '.join(map(str, sorted(ms)))}")
    print(f"  Langkah yang dibiarkan: {left}")
    print("  Catatan: OS dan PBO2 hanya punya bab sampai pertemuan 20, jadi pertemuan 21 memang tidak punya materi di aplikasi.")
    if not a.apply:
        print("\nHanya rencana. Tambahkan --apply untuk menerapkan."); return
    if not exists:
        lms.lms_post(con, dict(lecturer), "/api/lms/assignments",
                     {"courseId": TASK_COURSE, "title": TASK_TITLE, "instructions": TASK_TEXT, "dueAt": a.due, "status": "published"},
                     Path(a.db).parent / "uploads" / "lms")
    state = lp.normalize(current)
    state["completed"] = sorted(set(state["completed"]) | set(done))
    state["revision"] = max(state["revision"], 1)
    for k in done: state["stepRevisions"].setdefault(k, 1)
    lp.store(con, a.learner, state, lms.now_iso())
    con.commit()
    print("\nSelesai. Muat ulang aplikasi (Ctrl+F5).")

if __name__ == "__main__":
    main()

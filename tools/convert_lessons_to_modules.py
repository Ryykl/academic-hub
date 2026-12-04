"""Konversi sources/course_lessons/<kode>-*.json menjadi modul gaya JWL_COURSE_DATA.

Satu konverter untuk semua mata kuliah di COURSES. Pilih dengan --course (bawaan STAT2).
Skrip ini hanya membaca berkas sumber dan menulis berkas baru ke _draft/.
Berkas yang sudah ada tidak pernah ditimpa kecuali dengan --force.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from dataclasses import dataclass
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LESSONS_DIR = ROOT / "sources" / "course_lessons"
WORDS_PER_MINUTE = 180
# js/app.js builds progress keys as `${chapterId}:${step.id || stepIndex}` and the
# server (learning_progress.py, knowledge_check.py) validates the chapter number
# with STEP_KEY. Chapter IDs must stay unique across ALL courses and <= MAX_CHAPTER_ID.
MAX_CHAPTER_ID = 999


@dataclass(frozen=True)
class Course:
    course_id: str
    group: str          # nama grup di pembaca belajar
    chapter_base: int   # ID bab = chapter_base + meetingNo
    ppt_label: str      # awalan label sumber slide
    capacity: int       # jumlah pertemuan maksimum sebelum menabrak blok ID berikutnya

    @property
    def global_name(self) -> str:
        return f"{self.course_id}_COURSE_DATA"

    @property
    def output_name(self) -> str:
        return f"course-data-{self.course_id.lower()}.js"


# Java Web (JWP) memakai bab 1-21 dan STAT2 bab 22-35 (basis 21, dipertahankan agar progres
# tersimpan tetap valid). Mata kuliah baru memakai blok 100 ID tersendiri supaya penambahan
# pertemuan di satu mata kuliah tidak menggeser ID mata kuliah lain.
# Nama grup mengikuti nama mata kuliah di js/academic-data.js (diperiksa oleh tests/verify-stat2-modules.py).
COURSES: dict[str, Course] = {c.course_id: c for c in (
    Course("STAT2", "Statistik II", 21, "PPT Statistik II", 78),
    Course("ADS", "Algoritma dan Struktur Data", 100, "PPT Algoritma dan Struktur Data", 99),
    Course("JK", "Jaringan Komputer", 200, "PPT Jaringan Komputer", 99),
    Course("OS", "Sistem Operasi", 300, "PPT Sistem Operasi", 99),
    Course("PBD2", "Perancangan Basis Data 2", 400, "PPT Perancangan Basis Data 2", 99),
    Course("PBO2", "Pemrograman Berorientasi Obyek 2", 500, "PPT Pemrograman Berorientasi Obyek 2", 99),
)}

# Kompatibilitas dengan kode/tes yang masih mengimpor konstanta lama.
COURSE_ID = "STAT2"
GROUP = COURSES[COURSE_ID].group
CHAPTER_ID_BASE = COURSES[COURSE_ID].chapter_base
DEFAULT_OUTPUT = ROOT / "_draft" / COURSES[COURSE_ID].output_name


def get_course(course_id: str) -> Course:
    try:
        return COURSES[course_id.upper()]
    except KeyError:
        raise SystemExit(f"Mata kuliah {course_id!r} tidak dikenal. Pilihan: {', '.join(COURSES)}.") from None


def check_id_ranges() -> None:
    """Pastikan blok ID antarmata kuliah tidak bertumpang tindih dan tidak melewati batas server."""
    spans = sorted((c.chapter_base + 1, c.chapter_base + c.capacity, c.course_id) for c in COURSES.values())
    previous_end, previous_id = 21, "JWP"  # Java Web: bab 1-21
    for start, end, course_id in spans:
        if start <= previous_end:
            raise SystemExit(f"Blok ID {course_id} ({start}-{end}) bertumpang tindih dengan {previous_id}.")
        if end > MAX_CHAPTER_ID:
            raise SystemExit(f"Blok ID {course_id} ({start}-{end}) melewati MAX_CHAPTER_ID={MAX_CHAPTER_ID}.")
        previous_end, previous_id = end, course_id


def load_lessons(course_id: str = COURSE_ID) -> list[dict]:
    course = get_course(course_id)
    pattern = f"{course.course_id.lower()}-*.json"
    lessons = [json.loads(path.read_text(encoding="utf-8")) for path in sorted(LESSONS_DIR.glob(pattern))]
    if not lessons:
        raise SystemExit(f"Tidak ada berkas {pattern} di {LESSONS_DIR}.")
    seen: set[int] = set()
    for lesson in lessons:
        if lesson.get("courseId") != course.course_id:
            raise SystemExit(f"courseId tidak sesuai pada pertemuan {lesson.get('meetingNo')}.")
        meeting = lesson.get("meetingNo")
        if not isinstance(meeting, int) or meeting < 1:
            raise SystemExit("meetingNo harus bilangan bulat positif.")
        if meeting > course.capacity:
            raise SystemExit(f"meetingNo {meeting} melebihi kapasitas {course.capacity} bab untuk {course.course_id}.")
        if meeting in seen:
            raise SystemExit(f"meetingNo ganda: {meeting}.")
        seen.add(meeting)
    return sorted(lessons, key=lambda item: item["meetingNo"])


def read_duration(text: str) -> str:
    words = len(re.findall(r"\S+", text))
    minutes = max(2, round(words / WORDS_PER_MINUTE))
    return f"{minutes} min read"


def section_step(section: dict, index: int) -> dict:
    """Satu section menjadi satu langkah. Selain "text", section boleh memuat:
    "points" (daftar butir), "code" ({language, caption, code, note}) dan "callout" ({title, text}).
    Urutan blok: teks, butir, kode, callout."""
    text = str(section.get("text", "")).strip()
    blocks: list[dict] = [{"type": "p", "text": text}] if text else []
    words = len(re.findall(r"\S+", text))
    points = [str(item).strip() for item in section.get("points", []) if str(item).strip()]
    if points:
        blocks.append({"type": "list", "items": points})
        words += sum(len(re.findall(r"\S+", item)) for item in points)
    code = section.get("code")
    if isinstance(code, dict) and str(code.get("code", "")).strip():
        snippet = {
            "type": "snippet",
            "language": str(code.get("language", "text")),
            "code": str(code["code"]).rstrip("\n"),
            "caption": str(code.get("caption", "Contoh kode")),
            "sourceStatus": "Latihan tambahan",
            "execution": "display-only",
        }
        if code.get("note"):
            snippet["note"] = str(code["note"])
        blocks.append(snippet)
        words += 40
    callout = section.get("callout")
    if isinstance(callout, dict) and callout.get("text"):
        blocks.append({"type": "callout", "title": str(callout.get("title", "Catatan")), "text": str(callout["text"])})
        words += len(re.findall(r"\S+", str(callout["text"])))
    minutes = max(2, round(words / WORDS_PER_MINUTE))
    return {
        "title": str(section.get("title", f"Langkah {index + 1}")).strip(),
        "type": "READING" if index % 2 == 0 else "CONCEPT",
        "duration": f"{minutes} min read",
        "blocks": blocks,
    }


def formula_block(formula: str) -> dict:
    return {"type": "callout", "title": "Rumus", "text": formula}


def dataset_blocks(dataset: dict) -> list[dict]:
    columns = [str(column) for column in dataset.get("columns", [])]
    rows = dataset.get("rows", [])
    if not rows:
        return []
    blocks: list[dict] = [{"type": "h", "text": "Data latihan"}]
    if len(columns) == 3:
        blocks.append({
            "type": "list",
            "items": [f"{row[0]}: {columns[1]} {row[1]}, {columns[2]} {row[2]}" for row in rows],
        })
    else:
        blocks.append({"type": "list", "items": [", ".join(str(cell) for cell in row) for row in rows]})
    if dataset.get("filename"):
        blocks.append({"type": "p", "text": f"Berkas data: {dataset['filename']}"})
    return blocks


def rotate_options(labels: list[str], answer_index: int, number: int) -> tuple[list[str], int]:
    """Geser pilihan secara deterministik agar jawaban benar tidak selalu di indeks 0."""
    size = len(labels)
    if size < 2:
        return labels, answer_index
    shift = number % size
    rotated = labels[-shift:] + labels[:-shift]
    return rotated, (answer_index + shift) % size


def quiz_block(practice: dict) -> dict | None:
    questions = practice.get("questions")
    if not isinstance(questions, list) or not questions:
        return None
    converted = []
    for number, question in enumerate(questions, start=1):
        choices = question.get("choices") or []
        keys = [str(key) for key, _ in choices]
        labels = [str(label) for _, label in choices]
        answer_key = str(question.get("answer"))
        if answer_key not in keys:
            raise SystemExit(f"Kunci jawaban {answer_key!r} tidak ada pada pilihan {question.get('id')!r}.")
        options, answer = rotate_options(labels, keys.index(answer_key), number)
        converted.append({
            "question": str(question.get("prompt", "")).strip(),
            "options": options,
            "answer": answer,
            "explanation": str(question.get("explanation", "")).strip(),
        })
    return {"type": "quiz", "questions": converted}


def practice_step(practice: dict | None) -> dict | None:
    if not practice:
        return None
    quiz = quiz_block(practice)
    if quiz:
        blocks: list[dict] = []
        instruction = str(practice.get("instruction", "")).strip()
        if instruction:
            blocks.append({"type": "p", "text": instruction})
        blocks.append(quiz)
        return {"title": "Cek konsep", "type": "CHECKPOINT", "duration": "2 min", "blocks": blocks}

    blocks = []
    question = str(practice.get("question", "")).strip()
    if question:
        blocks.append({"type": "p", "text": question})
    for label, key in (("Pilihan interpretasi", "interpretations"), ("Pilihan kesimpulan", "claims")):
        options = practice.get(key) or []
        if options:
            blocks.append({
                "type": "callout",
                "title": label,
                "text": "; ".join(f"{name} ({code})" for code, name in options),
            })
    if not blocks:
        return None
    return {"title": "Latihan interpretasi", "type": "CHECKPOINT", "duration": "2 min", "blocks": blocks}


def lab_step(lab: dict, number: int, total: int) -> dict:
    """Ubah satu latihan SQL (labs di berkas JSON) menjadi langkah GUIDED dengan blok sql-lab."""
    for field in ("title", "task", "starter", "solution", "checks"):
        if not lab.get(field):
            raise SystemExit(f"Lab {number} tidak memiliki bidang {field!r}.")
    block = {"type": "sql-lab"}
    for field in ("title", "task", "note", "setup", "starter", "solution", "hint", "checks"):
        if lab.get(field):
            block[field] = lab[field]
    suffix = f" {number}/{total}" if total > 1 else ""
    return {"title": f"Latihan SQL{suffix}: {lab['title']}", "type": "GUIDED", "duration": "6 min", "blocks": [block]}


def chapter_from_lesson(lesson: dict, course_id: str | None = None) -> dict:
    course = get_course(course_id or lesson.get("courseId") or COURSE_ID)
    steps = [section_step(section, index) for index, section in enumerate(lesson.get("sections", []))]
    if not steps:
        raise SystemExit(f"Pertemuan {lesson['meetingNo']} tidak memiliki sections.")

    formula = str(lesson.get("formula", "")).strip()
    if formula:
        steps[-1]["blocks"].append(formula_block(formula))

    dataset = lesson.get("dataset")
    if isinstance(dataset, dict):
        steps[-1]["blocks"].extend(dataset_blocks(dataset))

    labs = lesson.get("labs") or []
    steps.extend(lab_step(lab, number, len(labs)) for number, lab in enumerate(labs, start=1))
    practice = practice_step(lesson.get("practice"))
    if practice:
        steps.append(practice)

    chapter_id = course.chapter_base + lesson["meetingNo"]
    for index, step in enumerate(steps, start=1):
        step["id"] = f"m{chapter_id}-s{index:02d}"

    chapter = {
        "id": chapter_id,
        "courseId": course.course_id,
        "group": course.group,
        "title": str(lesson.get("title", "")).strip(),
        "description": str(lesson.get("objective", "")).strip(),
    }

    ppt_file = str(lesson.get("pptFile", "")).strip()
    if ppt_file:
        chapter["sourceFiles"] = [ppt_file]
        source_label = f"{course.ppt_label} pertemuan {lesson['meetingNo']}"
        for step in steps:
            step["sourceSlides"] = source_label

    chapter["steps"] = steps
    return chapter


def render(chapters: list[dict], course_id: str = COURSE_ID) -> str:
    body = json.dumps(chapters, ensure_ascii=False, indent=2)
    return f"window.{get_course(course_id).global_name} = {body};\n"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--course", default=COURSE_ID, help=f"kode mata kuliah: {', '.join(COURSES)} (bawaan {COURSE_ID})")
    parser.add_argument("--output", type=Path, default=None, help="bawaan: _draft/course-data-<kode>.js")
    parser.add_argument("--force", action="store_true", help="izinkan menimpa berkas keluaran yang sudah ada")
    args = parser.parse_args()

    check_id_ranges()
    course = get_course(args.course)
    output = args.output or ROOT / "_draft" / course.output_name
    output = output if output.is_absolute() else ROOT / output
    if output.exists() and not args.force:
        raise SystemExit(f"Berkas {output} sudah ada. Hapus manual atau jalankan dengan --force.")

    chapters = [chapter_from_lesson(lesson, course.course_id) for lesson in load_lessons(course.course_id)]
    output.parent.mkdir(parents=True, exist_ok=True)
    # Selalu LF agar keluaran identik di Windows dan Linux (write_text di Windows menulis CRLF).
    with output.open("w", encoding="utf-8", newline="\n") as handle:
        handle.write(render(chapters, course.course_id))
    print(f"Ditulis {output} ({len(chapters)} chapter, {course.course_id}).")
    return 0


if __name__ == "__main__":
    sys.exit(main())

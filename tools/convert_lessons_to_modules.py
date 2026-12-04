"""Konversi sources/course_lessons/stat2-*.json menjadi modul gaya JWL_COURSE_DATA.

Skrip ini hanya membaca berkas sumber dan menulis berkas baru ke _draft/.
Berkas yang sudah ada tidak pernah ditimpa.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LESSONS_DIR = ROOT / "sources" / "course_lessons"
DEFAULT_OUTPUT = ROOT / "_draft" / "course-data-stat2.js"
COURSE_ID = "STAT2"
GROUP = "Statistik II"
WORDS_PER_MINUTE = 180
# js/app.js builds progress keys as `${chapterId}:${step.id || stepIndex}` and
# learning_progress.py only accepts a 1-2 digit chapter number (STEP_KEY).
# Java Web owns chapters 1-21, so STAT2 starts at 22 to avoid key collisions.
CHAPTER_ID_BASE = 21


def load_lessons() -> list[dict]:
    pattern = f"{COURSE_ID.lower()}-*.json"
    lessons = [json.loads(path.read_text(encoding="utf-8")) for path in sorted(LESSONS_DIR.glob(pattern))]
    if not lessons:
        raise SystemExit(f"Tidak ada berkas {pattern} di {LESSONS_DIR}.")
    seen: set[int] = set()
    for lesson in lessons:
        if lesson.get("courseId") != COURSE_ID:
            raise SystemExit(f"courseId tidak sesuai pada pertemuan {lesson.get('meetingNo')}.")
        meeting = lesson.get("meetingNo")
        if not isinstance(meeting, int) or meeting < 1:
            raise SystemExit("meetingNo harus bilangan bulat positif.")
        if meeting in seen:
            raise SystemExit(f"meetingNo ganda: {meeting}.")
        seen.add(meeting)
    return sorted(lessons, key=lambda item: item["meetingNo"])


def read_duration(text: str) -> str:
    words = len(re.findall(r"\S+", text))
    minutes = max(2, round(words / WORDS_PER_MINUTE))
    return f"{minutes} min read"


def section_step(section: dict, index: int) -> dict:
    text = str(section.get("text", "")).strip()
    return {
        "title": str(section.get("title", f"Langkah {index + 1}")).strip(),
        "type": "READING" if index % 2 == 0 else "CONCEPT",
        "duration": read_duration(text),
        "blocks": [{"type": "p", "text": text}] if text else [],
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


def chapter_from_lesson(lesson: dict) -> dict:
    steps = [section_step(section, index) for index, section in enumerate(lesson.get("sections", []))]
    if not steps:
        raise SystemExit(f"Pertemuan {lesson['meetingNo']} tidak memiliki sections.")

    formula = str(lesson.get("formula", "")).strip()
    if formula:
        steps[-1]["blocks"].append(formula_block(formula))

    dataset = lesson.get("dataset")
    if isinstance(dataset, dict):
        steps[-1]["blocks"].extend(dataset_blocks(dataset))

    practice = practice_step(lesson.get("practice"))
    if practice:
        steps.append(practice)

    chapter_id = CHAPTER_ID_BASE + lesson["meetingNo"]
    for index, step in enumerate(steps, start=1):
        step["id"] = f"m{chapter_id}-s{index:02d}"

    chapter = {
        "id": chapter_id,
        "group": GROUP,
        "title": str(lesson.get("title", "")).strip(),
        "description": str(lesson.get("objective", "")).strip(),
    }

    ppt_file = str(lesson.get("pptFile", "")).strip()
    if ppt_file:
        chapter["sourceFiles"] = [ppt_file]
        source_label = f"PPT Statistik II pertemuan {lesson['meetingNo']}"
        for step in steps:
            step["sourceSlides"] = source_label

    chapter["steps"] = steps
    return chapter


def render(chapters: list[dict]) -> str:
    body = json.dumps(chapters, ensure_ascii=False, indent=2)
    return f"window.STAT2_COURSE_DATA = {body};\n"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--force", action="store_true", help="izinkan menimpa berkas keluaran yang sudah ada")
    args = parser.parse_args()

    output = args.output if args.output.is_absolute() else ROOT / args.output
    if output.exists() and not args.force:
        raise SystemExit(f"Berkas {output} sudah ada. Hapus manual atau jalankan dengan --force.")

    chapters = [chapter_from_lesson(lesson) for lesson in load_lessons()]
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(render(chapters), encoding="utf-8")
    print(f"Ditulis {output} ({len(chapters)} chapter).")
    return 0


if __name__ == "__main__":
    sys.exit(main())

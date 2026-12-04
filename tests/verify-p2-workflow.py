from __future__ import annotations

from csv import DictReader
from io import StringIO
from math import sqrt
from pathlib import Path
from urllib.parse import urlsplit
import runpy
import shutil
import sqlite3
import tempfile


ROOT = Path(__file__).resolve().parents[1]
support = runpy.run_path(str(ROOT / "tests" / "verify-p1-workflow.py"))
Client = support["Client"]
request = support["request"]
session = support["session"]
check = support["check"]
server = support["server"]
create_user = support["create_user"]

PILOT = "/api/course-lessons/STAT2/3"
KNOWLEDGE = "/api/knowledge-check"


def exercise_tutor(learner, guest, outsider):
    query = {"courseId": "JWP", "moduleId": 1, "stepId": "1:0",
             "question": "Jelaskan materi pada langkah ini."}
    evidence = request(learner, "/api/ai/search", query)
    check(evidence["mode"] == "evidence" and evidence["courseId"] == "JWP"
          and evidence["moduleId"] == 1 and evidence["stepId"] == "1:0",
          "Evidence search preserves the validated active course, module and learning step")
    step_sources = [item for item in evidence["sources"] if item.get("sourceType") == "Learning Steps" and item.get("sourceLink")]
    step_details = [request(learner, row["sourceLink"])["source"] for row in step_sources]
    exact = next(source for source in step_details if (source.get("learningStepUrl") or "").endswith("#lesson=1:0"))
    check(bool(exact.get("text")), "The citation opens the exact lesson with its indexed text")
    request(learner, "/api/ai/search", {**query, "moduleId": 2}, status=400)
    request(learner, "/api/ai/search", {**query, "stepId": "absent-step"}, status=400)
    check(True, "Invalid and cross-module step references are rejected")

    status = request(learner, "/api/ai/status")
    check(status["available"] is False, "The failure fixture runs without a reachable Ollama endpoint")
    fallback = request(learner, "/api/ai/chat", query)
    check(fallback["mode"] == "evidence" and fallback["modelAvailable"] is False and
          fallback.get("fallbackReason") == "model_unavailable" and bool(fallback["sources"]),
          "Tutor replaces failed generation with indexed evidence and identifies the unavailable model")

    notices = {
        7: "rps-meeting-7-unmapped",
        10: "rps-meeting-10-duplicate",
        14: "rps-meeting-14-unmapped",
    }
    for number, code in notices.items():
        query = {"courseId": "JWP", "question": f"Apa topik pertemuan {number} pada RPS Java Web?"}
        result = request(learner, "/api/ai/search", query)
        check(any(item["code"] == code and item.get("sourceLink") for item in result["sourceNotices"]),
              f"RPS meeting {number} shows the correct source discrepancy and a linked citation")

    references = request(learner, "/api/ai/search", {
        "courseId": "JWP", "question": "Apa yang tercantum di RPS Java Web tentang SKS dan semester?"
    })
    rps = next(item for item in references["sources"] if item.get("sourceType") == "RPS" and item.get("sourceLink"))
    citation = request(learner, rps["sourceLink"])["source"]
    document = urlsplit(citation["documentUrl"])
    page = int(document.fragment.removeprefix("page="))
    check(page > 0 and page == int(citation["page"]) and request(learner, document.path).startswith(b"%PDF"),
          "The RPS citation points to its recorded page and the authorized PDF opens")
    slide_query = request(learner, "/api/ai/search", {
        "courseId": "JWP", "moduleId": 21,
        "question": "Menurut PPT dosen, apa yang tertulis pada slide 2 terkait Servlet?"
    })
    ppt = next(item for item in slide_query["sources"]
               if item.get("sourceType") == "PPT dosen" and item.get("page") == 2)
    slide = request(learner, ppt["sourceLink"])["source"]
    check(slide["page"] == 2 and "Slide 2" in slide["reference"] and bool(slide["text"])
          and request(learner, urlsplit(slide["documentUrl"]).path).startswith(b"PK"),
          "The PPT citation returns the exact slide excerpt and the original presentation")

    for module, documents in (
        (9, {"Pertemuan 9 - Java Web.pptx": range(1, 12), "pertemuan 17 - java web fix.pptx": range(1, 8)}),
        (12, {"Pertemuan 11- Java Web.pptx": range(1, 4), "RPS JAVA WEB.pdf": (9,)}),
        (13, {"Pertemuan 13 - Java Web.pptx": (6,), "Pert 15 - Java Web.pptx": (3, 4)}),
        (18, {"Pert 15 - Java Web.pptx": (1, 3, 4), "RPS JAVA WEB.pdf": (12, 13)}),
        (21, {"Pertemuan 21 - java Web.pptx": range(1, 7), "RPS JAVA WEB.pdf": (15,)}),
    ):
        inventory = request(learner, "/api/ai/search", {
            "courseId": "JWP", "question": f"Sebutkan PPT dosen yang dipetakan untuk Modul {module:02d}."
        })
        opened = [request(learner, item["sourceLink"])["source"] for item in inventory["sources"]]
        files = [item for item in opened if item["sourceType"] in {"RPS", "PPT dosen"}]
        check(inventory["moduleId"] == module and len(files) == len(documents)
              and {item["fileName"] for item in files} == set(documents)
              and all(item["page"] in documents[item["fileName"]] and item["documentUrl"] for item in files)
              and any(item["sourceType"] == "Learning Steps" and item["learningStepUrl"] for item in opened),
              f"Module {module} links every mapped file to a mapped slide or page and includes Learning Steps")

    first = request(learner, "/api/ai/chat", {
        "courseId": "JWP", "question": "Tampilkan sumber untuk Modul 09."
    })
    second = request(learner, "/api/ai/chat", {
        "courseId": "JWP", "question": "Tampilkan sumber untuk Modul 12.",
        "conversationId": first["conversationId"],
    })
    check(first["moduleId"] == 9 and second["moduleId"] == 12
          and first["conversationId"] == second["conversationId"],
          "Two source inventories can use different modules in the same course-wide conversation")

    topical = request(learner, "/api/ai/search", {
        "courseId": "JWP", "moduleId": 9,
        "question": "Sebutkan sumber dan jelaskan cara kerja box model pada Modul 09."
    })
    check(any(item["sourceType"] == "PPT dosen" and item["page"] == 7 for item in topical["sources"]),
          "A compound topical question still retrieves the relevant slide instead of a module inventory")

    for client in (guest, outsider):
        request(client, rps["sourceLink"], status=403)
        request(client, document.path, status=403)
    check(True, "Exact citations and source documents stay within the account's course access")


def exercise_knowledge(learner, peer, teacher, outsider):
    state_before = request(learner, "/api/learning-progress")["progress"]
    payload = {"attemptId": "p2-test-kc-first", "chapterId": 1, "stepKey": "1:5",
               "blockIndex": 1, "questionIndex": 0, "choice": 0}
    first = request(learner, KNOWLEDGE + "/attempts", payload)["attempt"]
    check(first["correct"] is False and bool(first["explanation"]) and bool(first["review"]),
          "A wrong Knowledge Check answer is graded on the server and offers material to revisit")
    check(all(item["chapterId"] == 1 and item["stepKey"] != payload["stepKey"]
              for item in first["review"]),
          "Knowledge Check remediation points to other lessons in the current module")
    replay = request(learner, KNOWLEDGE + "/attempts", payload)["attempt"]
    check(replay["id"] == first["id"], "Retrying the same attempt does not create a new record")
    request(learner, KNOWLEDGE + "/attempts", {**payload, "choice": 1}, status=400)
    correct = request(learner, KNOWLEDGE + "/attempts", {
        **payload, "attemptId": "p2-test-kc-second", "choice": 1,
    })["attempt"]
    items = request(peer, KNOWLEDGE)["items"]
    check(correct["correct"] is True and len([item for item in items if item["id"] == first["id"]]) == 1
          and any(item["id"] == correct["id"] for item in items),
          "A fresh session sees both persisted attempts without a duplicate")
    check(request(learner, "/api/learning-progress")["progress"] == state_before,
          "Answer history is recorded independently of lesson completion and reading position")
    request(learner, KNOWLEDGE + "/attempts", {**payload, "attemptId": "p2-test-kc-invalid", "choice": 73}, status=400)
    request(teacher, KNOWLEDGE, status=403)
    request(outsider, KNOWLEDGE, status=403)
    check(True, "Invalid choices are rejected and Knowledge Check histories remain learner and course scoped")
    return {first["id"], correct["id"]}


def dataset_coefficient(raw):
    rows = list(DictReader(StringIO(raw.decode("utf-8-sig"))))
    assert len(rows) == 8, "Expected eight paired observations in the Pearson exercise"
    values_x = [float(row["jam_latihan"]) for row in rows]
    values_y = [float(row["skor_kuis"]) for row in rows]
    mean_x = sum(values_x) / len(rows)
    mean_y = sum(values_y) / len(rows)
    x = [value - mean_x for value in values_x]
    y = [value - mean_y for value in values_y]
    norm = sqrt(sum(value * value for value in x) * sum(value * value for value in y))
    return sum(a * b for a, b in zip(x, y)) / norm


def exercise_pilot(learner, peer, teacher, outsider):
    catalog = request(learner, "/api/course-lessons")
    check({"STAT2", "JWP"}.issubset({row.get("courseId", row.get("id")) for row in catalog["courses"]}),
          "The lessons catalog includes Statistik II and existing Java Web for an eligible learner")
    detail = request(learner, PILOT)
    check("Pearson" in str(detail["lesson"]) and detail["review"]["approved"] is False,
          "Meeting 3 presents the Pearson pilot alongside its review status")
    r = dataset_coefficient(request(learner, PILOT + "/dataset"))
    check(request(learner, PILOT + "/rps").startswith(b"%PDF"),
          "The downloaded practice data can be analyzed and its original RPS opens")

    attempt = {"requestId": "p2-pearson-correct", "coefficient": f"{r:.4f}", "interpretation": "positive" if r > 0 else "negative",
               "claim": "association"}
    graded = request(learner, PILOT + "/attempts", attempt)["attempt"]
    replay = request(learner, PILOT + "/attempts", attempt)["attempt"]
    check(replay["id"] == graded["id"] and graded["score"] == graded["maxScore"] == 3
          and len(graded["feedback"]) == 3 and len(request(peer, PILOT)["attempts"]) == 1,
          "A valid interpretation is graded, explained, visible in a second session and saved only once")
    failed = request(learner, PILOT + "/attempts", {
        **attempt, "requestId": "p2-pearson-wrong", "coefficient": f"{-r:.4f}",
        "interpretation": "negative" if r > 0 else "positive"
    })["attempt"]
    check(failed["score"] < graded["score"] and bool(failed["feedback"]),
          "A wrong coefficient and direction receive different feedback and lower marks")
    request(learner, PILOT + "/approval", {"approved": True, "note": "Reviewed"}, status=403)
    request(teacher, PILOT + "/approval", {"approved": True, "note": "Contoh latihan diperiksa."})
    check(request(learner, PILOT)["review"]["approved"] is True,
          "A lecturer's review is reflected in the learner's lesson")
    request(outsider, PILOT, status=403)
    request(outsider, PILOT + "/dataset", status=403)
    check(True, "The approval function is instructor-only and course materials are access scoped")


def exercise_catalog(learner, teacher):
    route = "/api/course-lessons/ADS/1"
    ordinary = request(learner, route)
    check(ordinary["lesson"] is None and ordinary["source"]["rows"],
          "An ordinary meeting is listed without claiming that the Pearson practice belongs to it")
    published = request(teacher, "/api/lms/materials", {
        "courseId": "ADS", "title": "Materi Uji P2 Pertemuan 1",
        "description": "Bahan algoritma pertemuan pertama untuk uji integrasi.",
        "weekLabel": "Pertemuan 1", "status": "published",
    })["id"]
    draft = request(teacher, "/api/lms/materials", {
        "courseId": "ADS", "title": "Draf Uji P2",
        "description": "Masih perlu peninjauan.", "status": "draft",
    })["id"]
    request(teacher, route + "/materials", {"materialId": published, "linked": True})
    check("Materi Uji P2 Pertemuan 1" in str(request(learner, route)),
          "A lecturer can link an existing published LMS material to a non-pilot RPS meeting")
    request(teacher, route + "/materials", {"materialId": draft, "linked": True}, status=400)
    request(learner, route + "/materials", {"materialId": published, "linked": False}, status=403)
    request(teacher, route + "/materials", {"materialId": published, "linked": False})
    check("Materi Uji P2 Pertemuan 1" not in str(request(learner, route)),
          "Learners cannot curate the catalog and unlinking removes the reference from the meeting")


def main():
    import local_ai
    original_url = local_ai.OLLAMA_URL
    local_ai.OLLAMA_URL = "http://127.0.0.1:1"
    try:
        with tempfile.TemporaryDirectory(prefix="academic-p2-") as temporary:
            database = Path(temporary) / "p2.sqlite3"
            shutil.copyfile(ROOT / "data" / "academic_hub.sqlite3", database)
            with server(database) as base:
                learner = session(base, "learner")
                peer = session(base, "learner")
                teacher = session(base, "lecturer")
                admin = session(base, "admin")
                guest = Client(base)
                outsider, _ = create_user(admin, base, "p2-outsider")
                exercise_tutor(learner, guest, outsider)
                attempt_ids = exercise_knowledge(learner, peer, teacher, outsider)
                exercise_pilot(learner, peer, teacher, outsider)
                exercise_catalog(learner, teacher)
                other, other_id = create_user(admin, base, "p2-other-learner")
                state = request(admin, "/api/bootstrap")["state"]
                for course_id in ("JWP", "STAT2"):
                    state["enrollments"].append({"id": f"p2-test-{course_id}", "userId": other_id,
                                                 "courseId": course_id, "status": "active"})
                admin.save_state(state)
                check(request(other, KNOWLEDGE)["items"] == [] and request(other, PILOT)["attempts"] == [],
                      "A different enrolled learner can open the lessons but cannot read someone else's attempts")
                backup = request(admin, "/api/admin/backup")
                request(admin, "/api/admin/import", backup)
                check(attempt_ids.issubset({item["id"] for item in request(learner, KNOWLEDGE)["items"]})
                      and len(request(learner, PILOT)["attempts"]) >= 2,
                      "A portable backup round trip preserves both kinds of learner practice history")
            with server(database) as base:
                learner = session(base, "learner")
                check(attempt_ids.issubset({item["id"] for item in request(learner, KNOWLEDGE)["items"]})
                      and len(request(learner, PILOT)["attempts"]) >= 2,
                      "After server restart, both P2 histories remain available")
                admin = session(base, "admin")
                request(admin, "/api/admin/reset-demo", {})
                learner = session(base, "learner")
                pilot = request(learner, PILOT)
                check(request(learner, KNOWLEDGE)["items"] == [] and pilot["attempts"] == []
                      and pilot["review"]["approved"] is False,
                      "Demo reset removes learner attempts and lecturer review from the restored fixture")
            with sqlite3.connect(database) as db:
                check(db.execute("PRAGMA integrity_check").fetchone() == ("ok",)
                      and db.execute("PRAGMA foreign_key_check").fetchall() == [],
                      "The upgraded SQLite copy passes integrity and foreign key checks")
    finally:
        local_ai.OLLAMA_URL = original_url


if __name__ == "__main__":
    main()

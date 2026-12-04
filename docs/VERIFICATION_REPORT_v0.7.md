# Academic Hub v0.7.0 — Verification Report

## Result

The v0.7.0 package passed all automated project suites executed in the build environment. A separate migration smoke test opened a database initialized by the v0.6.0 code using the v0.7.0 initializer without losing the seeded accounts or courses.

## Automated suite results

| Suite | Result |
|---|---:|
| Original Java Web / V21 integration | 22/22 PASS |
| Multi-role portal checks | 55/55 PASS |
| Backend and security integration | 44/44 PASS |
| Academic Management | 34/34 PASS |
| Advanced LMS | 34/34 PASS |
| Hybrid reasoning / RAG unit tests | 8/8 PASS |
| AI API integration checks | 9/9 PASS |
| Package and preservation checks | 103/103 PASS |
| **Total** | **309/309 PASS** |

## Hybrid AI coverage

- Correctly computes `NIM+`, `Kode_MK+`, `Kode_Dosen+`, and `(NIM, Kode_MK)+` for the test relation.
- Identifies `(NIM, Kode_MK)` as the candidate key.
- Detects partial dependencies and the transitive chain `Kode_MK → Kode_Dosen → Nama_Dosen`.
- Produces the expected four 3NF relations with primary-key and foreign-key suggestions.
- Indexes seven RPS sources, covering 95 extracted PDF pages and 184 text chunks.
- Restricts retrieval by authenticated course scope.
- Indexes supported published LMS text attachments and excludes a source from retrieval after the material is unpublished.
- Persists AI conversation messages and checks conversation ownership and course-scope access.
- Exercises the chat persistence path with a mocked Ollama response.
- Confirms the API reports local Ollama status and never falls back to a cloud provider.

## v0.6 → v0.7 migration smoke test

A temporary SQLite database was initialized using the v0.6.0 backend and then opened using the v0.7.0 initializer. Result: **PASS**.

Preserved after additive initialization:
- 3 demo users
- 7 course records
- Existing v0.6 tables and data

Created by v0.7.0:
- 7 RPS source records
- 184 local knowledge chunks
- FTS5 index (when SQLite is built with FTS5)
- AI conversation and message tables

## Protected source preservation

The original V21 opening and protected Java Web Lab source assets were checked against the retained Preview Kit checkpoint. All four protected files remained byte-identical.

## Not tested in this build environment

- Actual inference against the user's installed Ollama process and `academic-tutor` model. The local chat API was tested with a mock response because the build environment does not have access to the user's Windows Ollama runtime.
- Visual browser acceptance on the user's Lenovo laptop. The HTML references, JavaScript syntax, backend endpoints, role boundaries, and API workflows were checked, but the user must open the UI locally.
- PDF extraction for newly uploaded LMS files on Windows when optional `pypdf` is not installed. Bundled RPS page text is already extracted and does not require this package.

## Acceptance status

**Package and automated backend checks: PASS.**  
**User-side Ollama inference and visual browser acceptance: PENDING.**

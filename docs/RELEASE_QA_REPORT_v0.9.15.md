# Release QA Report — Academic Hub v0.9.15

## Scope

- JWP Knowledge Base enrichment and source provenance.
- Concept graph and query expansion.
- Code Knowledge Base and parse-only validation.
- Source hierarchy, citation index checks, and insufficient-evidence abstention.
- AI workspace status and source display.
- Additive SQLite migration from the v0.9.14 schema.

## Packaged corpus

| Asset | Count |
|---|---:|
| JWP modules / Learning Steps sources | 21 / 227 |
| Editable lecturer PPT | 21 files / 278 indexed slide chunks |
| PPT picture objects scanned | 82 |
| Slides with usable OCR / OCR records | 29 / 32 |
| OCR indexed chunks | 34 |
| Official technical references | 24 |
| Concepts / concept relations | 64 / 205 |
| Code examples | 123 |
| Diagnostic heuristics | 12 |
| Benchmark cases | 78 |
| Source-audit documents | 4 |

## Indexed backend totals

- Total knowledge sources across the seven seeded courses: 113.
- Total indexed chunks in the regression fixture: 1,242.
- Java Web source corpus: 107 sources, including one JWP RPS, 21 PPTs, 21 Learning Steps sources, OCR, official references, code, concept, and audit assets.

## Automated tests

- Knowledge schema migration and source preservation: PASS.
- Knowledge corpus seeding: PASS.
- Retrieval across all 21 modules: PASS.
- Code fixture retrieval and provenance: PASS.
- PHP/JavaScript/Java parse-only behavior: PASS.
- Unrelated-question evidence gate: PASS.
- Citation index validation: PASS.
- Unsupported JWP question skips model inference: PASS.
- Hybrid AI regression: 8/8 PASS.
- JWP AI reasoning regression: PASS.
- AI API integration: 9/9 PASS.
- JWP AI module selector: PASS.
- RPS agenda model: PASS.
- JWP sidebar independent scroll: PASS.

The dedicated knowledge test is `tests/verify-ai-knowledge-v0.9.15.py` (61/61 assertions).

## Not claimed as passed

- Live generation quality from Qwen3 0.6B on the user's Windows machine.
- Semantic entailment of every generated claim.
- Visual verification of all OCR records.
- Full runtime execution of all 120 code examples.
- Full Tomcat/NetBeans deployment for Servlet/JSP projects.
- Human review of all 78 benchmark answers.

## Known limitations

1. No vector embedding/semantic index; retrieval is FTS5 plus concept graph expansion.
2. OCR is unverified and low-trust.
3. Citation validation checks only that `[S#]` points to a retrieved source index; it does not prove that the source entails the cited sentence.
4. Syntax checks do not execute programs.
5. Qwen3 0.6B can still make mistakes even when relevant sources are retrieved.

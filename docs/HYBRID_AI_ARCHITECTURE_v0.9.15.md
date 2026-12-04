# Hybrid Academic Intelligence Architecture v0.9.15

## Design rule

The local LLM is the explanation layer, not the source of truth. Python performs deterministic academic/code checks where available. SQLite FTS5 retrieves source-grounded material. A course concept graph expands terminology. Provenance metadata preserves the difference between RPS, lecturer PPT, Learning Steps, OCR, official documentation, and derived aids.

## Request flow

1. Browser submits course, optional JWP module, question, and optional conversation ID.
2. Backend validates session, CSRF, course access, and module scope.
3. Question is classified as concept, code, debug, source, compare, or practice.
4. Course-domain gate prevents unrelated questions from being answered using coincidental keyword overlap.
5. Query expansion uses canonical concept names, aliases, and one-hop related concepts. Primary query terms receive higher ranking weight than expansions.
6. SQLite FTS5 returns candidates. Re-ranking considers primary term match, module mapping, source type, query intent, exact slide requests, and OCR confidence.
7. Results are diversified by source and capped at eight chunks and approximately 6,900 context characters.
8. JWP evidence is classified as strong, partial, or insufficient. Insufficient evidence triggers abstention without Ollama inference.
9. The local model answers with source markers. Citation indices are validated against the retrieved result list.
10. User-supplied and AI-generated code blocks may receive parse/lint/compile-only checks. The code is never executed by this checker.

## Source hierarchy

RPS > lecturer PPT > Academic Hub Learning Steps > published LMS material. Official documentation is a versioned technical supplement. Concept maps, audit notes, and error patterns are derived aids. OCR is low-trust until visually verified.

## Knowledge assets

- 21 Learning Steps sources / 227 steps.
- 21 lecturer PPT files / 278 indexed slide chunks.
- 32 OCR records from 29 slides with usable text; OCR remains unverified.
- 24 official technical documentation summaries.
- 64 concepts / 205 concept links.
- 120 structured code examples / 12 diagnostic heuristics.
- 78 reasoning benchmark cases.

## Local model and resource profile

The default model remains `academic-tutor` (Qwen3 0.6B). Context defaults to 3,072 tokens and generation to 512 tokens. No embedding model is added; retrieval uses SQLite FTS5 and deterministic concept expansion to avoid extra model memory. There is no cloud fallback.

## Evidence status is not truth probability

`strong`, `partial`, and `insufficient` describe retrieval relevance only. A valid `[S#]` marker means the index points to an existing retrieved source; it does not prove entailment for every sentence. The model can still make mistakes. The 78-case live benchmark must be reviewed before enabling additional courses.

## Access and data boundaries

Learners access active enrollments; lecturers access assigned courses; administrators access their authorized course scope. Conversations remain owner-scoped. Unpublished LMS materials are excluded. Existing conversation records and local learning data are preserved by additive migrations.

## Deterministic reasoning

`academic_reasoning.py` continues to compute attribute closures, candidate keys, partial dependencies, transitive chains, and 2NF/3NF decomposition. The LLM does not determine those formal results.

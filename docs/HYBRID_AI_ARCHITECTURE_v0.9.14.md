# Hybrid Academic Intelligence Architecture v0.9.14

## Design rule

The local LLM is the teaching and language layer, not the source of truth. Python performs deterministic functional-dependency analysis. SQLite FTS5 retrieves RPS, lecturer PPT, Academic Hub Learning Steps, and eligible published LMS materials. Ollama/Qwen explains the retrieved evidence.

## Request flow

1. Browser submits `courseId`, optional `moduleId`, question, and optional conversation ID to `POST /api/ai/chat`.
2. Backend validates session, CSRF, course enrollment/teaching assignment, and module scope.
3. The retriever searches only accessible courses. For JWP, all 21 Learning Steps sources and 21 PPT files are indexed at startup; RPS remains course-wide context.
4. Query expansion and FTS candidate re-ranking prioritize concept coverage, source type, module mapping, and query intent.
5. Up to six source chunks and the recent conversation turns are sent to the local model.
6. Source references are returned separately and displayed as RPS pages, PPT slides, or module/step references.
7. Conversation module scope is persisted; follow-up messages inherit it.

## Source hierarchy

RPS > lecturer PPT > Academic Hub Learning Steps > published LMS material > clearly labelled general explanation. Learning Steps are not represented as verbatim lecturer material.

## Local resources

Default model remains `academic-tutor` (Qwen3 0.6B). Context defaults to 3,072 tokens and generation to 512 tokens, configurable through `ACADEMIC_HUB_OLLAMA_NUM_CTX` and `ACADEMIC_HUB_OLLAMA_NUM_PREDICT`. No embedding model is added; SQLite FTS5 avoids additional model memory.

## Access boundaries

Learners can access active enrollments; lecturers can access assigned courses; administrators can access all existing courses. Conversations are owner-scoped. Unpublished LMS materials are filtered out. Ollama remains loopback/local; there is no cloud fallback.

## Deterministic reasoning

`academic_reasoning.py` continues to compute attribute closures, candidate keys, partial dependencies, transitive chains, and 2NF/3NF decomposition. The LLM does not determine these formal results.

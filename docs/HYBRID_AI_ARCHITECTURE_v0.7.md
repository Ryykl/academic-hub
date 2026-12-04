# Hybrid Academic Intelligence Architecture v0.7.0

## Design rule

The small local LLM is a teaching and language layer, not the source of truth for deterministic academic calculations. Python performs functional-dependency closure, candidate-key discovery, and decomposition suggestions. SQLite FTS5 retrieves source material. Ollama/Qwen explains retrieved context in Indonesian.

## Request flow

1. Browser submits a question to `POST /api/ai/chat` with session cookie, CSRF token, and optional course ID.
2. Backend validates session and checks that the Learner is enrolled or Lecturer is assigned to the selected course. Administrator has global course scope.
3. RAG searches only accessible courses in the SQLite FTS5 index.
4. Bundled RPS text and currently published LMS material attachments are eligible. Unpublished material is filtered at query time.
5. Backend builds a bounded prompt with up to six retrieved chunks and the last two conversation turns.
6. Backend calls Ollama on `127.0.0.1:11434` using the configured local model.
7. User and assistant messages are persisted under a conversation owned by that user. The API returns answer and retrieved-source metadata separately.

## Local resource profile

Default model: `academic-tutor` (user-created from Qwen3 0.6B). Context: 2,048 tokens. Generation cap: 384 tokens. Keep-alive: one minute. The service does not load a separate embedding model. SQLite FTS5 is used to avoid additional memory pressure.

## Data access boundaries

- Learner: only active legacy enrollment and/or academic enrollment courses.
- Lecturer: only courses in teaching assignments and/or course offerings.
- Administrator: all existing courses.
- Conversations: owner-only reads; the ID is not an authorization mechanism by itself.
- POST endpoints: session + CSRF validation.
- Local model endpoint: loopback only; no API key or cloud endpoint.

## Retrieval source types

- Bundled RPS: source JSON includes original PDF filename, source hash, page number, and extracted text. The original PDFs remain packaged unchanged.
- Published LMS material: TXT/CSV built-in parsing; DOCX/PPTX ZIP/XML parsing; PDF via optional `pypdf`. The file must be attached to a published material and have course visibility.

## Deterministic reasoning engine

`academic_reasoning.py` accepts a relation attribute list and functional dependencies. It computes attribute closures, candidate keys, partial dependencies, transitive single-attribute chains, a suggested 2NF decomposition, and 3NF synthesis from a minimal cover. It explicitly assumes 1NF and does not prove the supplied dependencies are true. Review output before changing a real schema.

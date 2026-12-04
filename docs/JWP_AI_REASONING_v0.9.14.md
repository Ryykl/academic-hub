# Java Web Programming — Academic Intelligence Reasoning v0.9.14

## Objective

Make Academic Intelligence answer Java Web questions from the course's actual learning material, rather than relying on a generic prompt and RPS-only retrieval. The local LLM remains the explanation layer; the source corpus and course mapping provide evidence.

## Knowledge base contents

| Source | Indexed content | Count / scope |
|---|---|---:|
| RPS | Extracted RPS pages | Existing seven course RPS sources |
| Academic Hub Learning Steps | Step text, objectives, code, playground task, source references | 21 module sources; 227 steps |
| Lecturer PPT | Text extracted from each PPTX slide | 21 PPT files; 278 non-empty slide chunks in this build |
| Course profile | Synthesized course map and source caveats | 1 profile source |
| Published LMS material | Course-visible published attachments | Indexed at chat time; drafts remain excluded |

PPT extraction reads the text layer in PPTX slide XML. It does not perform OCR on text embedded only in images. A slide without extractable text is not represented as a text chunk.

## Retrieval changes

- FTS5 now searches bundled `jwp-*` sources as well as RPS and eligible published LMS attachments.
- Query tokenization filters common Indonesian words and expands a limited set of Java Web aliases (for example JS/JavaScript, form/input/submit, MVC/Model/View/Controller, Servlet/HTTP request/response, and CRUD operations).
- Up to 120 FTS candidates are re-ranked using term coverage, phrase match, module mapping, source type, and query intent.
- A selected module prioritizes only its mapped Learning Steps and PPT sources, while RPS remains eligible as course-wide official context.
- Returned references identify RPS page, PPT slide, or Academic Hub module and Learning Step.

## Tutor policy

1. RPS is authoritative for course identity, SKS, meeting plan, printed CPL/CPMK, and assessment.
2. Lecturer PPT is authoritative for what the lecturer's slides actually say.
3. Learning Steps are Academic Hub's pedagogical elaboration and must not be described as verbatim lecturer material.
4. Published LMS materials are additional sources and unpublished materials are not retrieved.
5. General knowledge must be labelled as additional explanation when it is not supported by retrieved course sources.
6. Code responses identify the correct runtime and distinguish source code, reconstruction, and new examples.
7. Source gaps and conflicts are surfaced instead of silently repaired.

## Module scope

The chat UI can select all Java Web modules or a single module. `moduleId` is validated against 01–21 and persisted with the conversation. Follow-up messages inherit the conversation's module scope. A conversation cannot silently change module; the user starts a new conversation to change focus. Server-side course enrollment/teaching assignment checks remain in force.

## Java Web source caveats

- The RPS title says Java Web Programming, but its printed CPL/CPMK text discusses research procedures and research proposals, while the meeting-topic table covers web programming. The tutor must disclose this only when relevant and must not invent coding CPMK.
- The mapped meeting table contains two rows numbered 10 (CSS and Responsive Design) and no separately verifiable topic rows numbered 7 and 14. Both meeting-10 rows are retained. The two missing agenda slots remain flagged for confirmation.
- Academic Hub module number and RPS meeting number are separate identifiers. Module metadata supplies the mapping.

## Resource settings

The default local model remains `academic-tutor` (Qwen3 0.6B). Chat context is increased modestly to 3,072 tokens and generation to 512 tokens. Both can be overridden with `ACADEMIC_HUB_OLLAMA_NUM_CTX` and `ACADEMIC_HUB_OLLAMA_NUM_PREDICT`. This improves grounding and answer room, but does not turn a 0.6B model into a large reasoning model.

## Verification

`tests/verify-ai-jwp-reasoning.py` creates a temporary database, indexes the bundled sources, checks module-specific retrieval for JavaScript, CSS, MVC/Tomcat, and Servlet/CRUD, verifies PPT retrieval, checks conversation module persistence, and rejects silent module-scope changes.

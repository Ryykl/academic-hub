# Academic Intelligence API Reference — v0.9.15

## `GET /api/ai/status`

Returns Ollama availability, model installation state, and local knowledge counts. The `knowledge` object includes global `sources`, `chunks`, `courses`, plus JWP counts: `jwpModules`, `jwpPptSources`, `jwpPptChunks`, `jwpOcrChunks`, `jwpOfficialDocs`, `jwpConcepts`, `jwpConceptRelations`, `jwpCodeExamples`, `jwpErrorPatterns`, `jwpAuditSources`, `jwpBenchmarks`, and `jwpBenchmarkPending`.

## `POST /api/ai/chat`

Request fields:

- `courseId`: course scope; use `JWP` for Java Web Programming.
- `moduleId`: optional integer 1–21 for JWP module focus.
- `question`: required, maximum 2,000 characters.
- `conversationId`: optional existing conversation owned by the signed-in user.

Response fields include:

- `answer`, `sources`, `conversationId`, `model`, `provider`, `usage`.
- `questionType`: concept, code, debug, source, compare, or practice.
- `evidenceStatus`: strong, partial, insufficient, or retrieved.
- `citationStatus`: valid_indices, missing, invalid, or not_applicable.
- `grounded`: true only for strong retrieval plus valid citation indices; not a semantic entailment proof.
- `codeValidation`: parse-only checks on code supplied in the question.
- `generatedCodeValidation`: parse-only checks on code blocks returned by the model.

Source records include `sourceType`, `sourceStatus`, `trustLevel`, `sourceUrl`, `versionLabel`, `evidenceStatus`, `confidence`, `moduleIds`, and a specific `reference` where available.

## Abstention

For a JWP question with insufficient retrieved evidence, the backend returns a source-gap message without calling Ollama. The user can add a relevant module/source or choose another course. This gate reduces unsupported answers but cannot guarantee all supported answers are correct.

## Privacy and execution

Inference is local through Ollama. No cloud model API is called. Code checks use parsers/linters/compile-only tools and never execute the submitted program.

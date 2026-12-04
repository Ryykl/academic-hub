# Academic Intelligence API Reference — v0.9.14

All AI endpoints require an authenticated Academic Hub session. POST endpoints require the current CSRF token in `X-CSRF-Token`. Inference remains local through Ollama; there is no cloud fallback.

## GET `/api/ai/status`

Returns local Ollama availability and knowledge-base counts. The `knowledge` object includes `sources`, `chunks`, `courses`, `jwpModules`, `jwpPptSources`, and `jwpPptChunks`. A fresh v0.9.14 index contains 21 JWP Learning Steps module sources and 21 lecturer PPT sources.

## POST `/api/ai/chat`

Request example:

```json
{
  "courseId": "JWP",
  "moduleId": 21,
  "question": "Jelaskan alur Servlet dan CRUD.",
  "conversationId": ""
}
```

- `courseId` may be empty to search all courses accessible to the authenticated user. A non-empty course ID is checked server-side.
- `moduleId` is optional. For JWP it accepts 1–21 and narrows Learning Steps/PPT retrieval to that module mapping; RPS remains available as course-wide context. It is rejected for non-JWP courses.
- `conversationId`, when provided, must belong to the current user. The conversation's module scope is persisted and inherited by follow-up messages. Start a new conversation to change module focus.

Response includes `conversationId`, `answer`, `sources[]`, `grounded`, `model`, `provider`, `cloudApi`, `usage`, `courseId`, `moduleId`, `module`, and a model-limit note. Source objects include `courseId`, `course`, `source`, `sourceType`, `page`, `reference`, `moduleIds`, `moduleId`, and `excerpt`. References distinguish RPS pages, PPT slides, and Academic Hub module/step locations.

## GET `/api/ai/conversations`

Returns the current user's recent conversations only, including the optional `module_id` scope.

## GET `/api/ai/conversations/{id}`

Returns a conversation and its messages only if it belongs to the current user. The conversation response includes its saved module scope.

## POST `/api/ai/fd-analyze`

The deterministic functional-dependency endpoint remains separate from LLM tutoring. It returns closures, candidate keys, prime attributes, partial/transitive dependency analysis, 2NF suggestion, minimal cover, and 3NF synthesis. The LLM does not calculate or override these formal results.

# Local AI API Reference v0.7.0

All endpoints require an authenticated Academic Hub session. POST endpoints require the current CSRF token in `X-CSRF-Token`.

## GET `/api/ai/status`

Returns local Ollama availability, configured model, and knowledge-base counts.

Example response fields: `available`, `model`, `modelInstalled`, `provider`, `cloudApi`, `knowledge.sources`, `knowledge.chunks`, `knowledge.courses`.

## POST `/api/ai/chat`

Request:

```json
{
  "courseId": "JWP",
  "question": "Jelaskan servlet berdasarkan RPS dan materi dosen.",
  "conversationId": ""
}
```

`courseId` may be empty to search all courses accessible to the authenticated user. A non-empty course ID is checked server-side. If `conversationId` is provided, it must belong to the current user.

Response includes `conversationId`, `answer`, `sources[]`, `grounded`, `model`, `provider`, `cloudApi`, `usage`, and a model-limit note. Source objects include `courseId`, `course`, `source`, `page`, and `excerpt`.

## GET `/api/ai/conversations`

Returns the current user's recent conversations only.

## GET `/api/ai/conversations/{id}`

Returns a conversation and its messages only if it belongs to the current user.

## POST `/api/ai/fd-analyze`

Request:

```json
{
  "attributes": ["NIM", "Nama_Mahasiswa", "Kode_MK", "Nilai"],
  "functionalDependencies": [
    {"determinant": ["NIM"], "dependent": ["Nama_Mahasiswa"]},
    {"determinant": ["NIM", "Kode_MK"], "dependent": ["Nilai"]}
  ]
}
```

Returns single-attribute closures, candidate keys, prime attributes, partial dependencies, a 2NF decomposition suggestion, transitive chains, a minimal cover, and 3NF synthesis with primary/foreign-key suggestions. The relation is assumed to be in 1NF. The engine analyzes only the submitted FD set; it cannot validate the real-world truth of the dependencies.

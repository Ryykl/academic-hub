# Academic Intelligence Knowledge Schema — v0.9.15

## Existing tables with additive metadata

### `ai_knowledge_sources`

Adds `source_type`, `source_status`, `trust_level`, `source_url`, `version_label`, and `metadata_json`. Existing `id`, `course_id`, `source_name`, `source_hash`, `indexed_at`, and `chunk_count` remain.

### `ai_knowledge_chunks`

Adds `module_ids_json`, `topic_tags_json`, `content_kind`, `evidence_status`, `confidence`, and `source_url`. Existing chunk IDs and content remain compatible.

## New tables

| Table | Purpose |
|---|---|
| `ai_concepts` | Canonical concepts, definitions, aliases, modules, source refs, definition status |
| `ai_concept_relations` | Related concepts and pedagogical progression links |
| `ai_code_examples` | Exact code/file maps, runtime, source status, verification status, content hash |
| `ai_error_patterns` | Diagnostic heuristics and suggested checks |
| `ai_reasoning_benchmarks` | Test prompts and assertions; not included in live retrieval corpus |

## Migration policy

All database changes are additive. Existing conversation IDs, message rows, user accounts, LMS records, and learning progress are not deleted. Existing RPS rows are assigned source metadata during initialization. New/updated bundled knowledge is re-indexed using source hashes.

## Trust and evidence vocabulary

- `primary`: RPS or lecturer PPT source.
- `course_derived`: Learning Steps or code examples with an explicit source status.
- `official_secondary`: official technical documentation used as supplementary context.
- `derived`: concept graph, audit note, or diagnostic heuristic.
- `low`: OCR transcription pending visual review.

`grounded=true` is a narrow UI/API indicator meaning retrieval reached the strong threshold and citation indices were valid. It does not prove every sentence is supported.

# Release QA Report — Academic Hub v0.9.14

## Scope

- Fix Java Web Lab sidebar scrolling and keep learning actions outside the scroll region.
- Restore missing Java Web RPS rows extracted from merged PDF table cells; retain duplicated/missing meeting-number caveats.
- Make agenda slot counts follow the agreed SKS rule: 3 SKS = 21, 2 SKS = 14.
- Ground Academic Intelligence in all 21 Java Web modules and all 21 lecturer PPT files.

## Source and agenda checks

- Seven course records remain present (19 SKS total).
- Java Web RPS source rows: 20 after restoring six omitted merged-cell entries.
- Java Web agenda model: 21 slots; 19 meeting numbers have source entries; meeting 10 has two source rows; meeting 7 and 14 remain unassigned pending confirmation.
- All course agenda totals use 7 × SKS: 133 agenda slots across the seven seeded courses.
- Module 21 CRUD entry is restored from the RPS source.

## AI knowledge checks

- 21 Learning Steps module sources indexed.
- 21 lecturer PPTX sources indexed.
- 278 non-empty PPT slide chunks indexed.
- 906 total knowledge chunks in the isolated test database, including the seven RPS sources and course profile.
- Module-specific retrieval tested for Modules 08, 09, 20, and 21.
- PPT retrieval, conversation module persistence, and module-scope guard tested.
- Ollama inference remains local; no cloud API fallback is introduced.

## Automated checks

- Full regression suite: 35/35 JavaScript and Python test scripts passed.
- RPS agenda model: PASS.
- JWL sidebar independent scroll structure: PASS.
- JWP AI reasoning/RAG: PASS.
- AI module selector and conversation scope UI: PASS.
- Additive `ai_conversations.module_id` migration preserves old conversation rows: PASS.
- Python syntax checks: PASS.
- JavaScript syntax checks: PASS.

Browser interaction and a live Ollama generation still require verification on the user's Windows computer. The isolated tests mock the model response and verify the retrieval/prompt payload; they do not claim to validate answer quality from the 0.6B model.

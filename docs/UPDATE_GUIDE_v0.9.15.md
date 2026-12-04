# Update Guide — Academic Hub v0.9.15

1. Stop the currently running Academic Hub server.
2. Back up the existing `data` folder (SQLite database and related local records).
3. Extract this release to a short path, for example `C:\AH\Academic_Hub_v0.9.15`, to avoid Windows path-length errors.
4. Copy the previous `data` folder into the new release folder. Do not replace the new source files with the old application folder.
5. Keep the same browser profile so local learning progress remains available.
6. Run `OPEN_PREVIEW_WINDOWS.bat`.
7. Open `http://127.0.0.1:8903/index.html` and press `Ctrl + F5`.
8. Open Academic Intelligence and check the Knowledge Base counters.

The database migration is additive. Existing AI conversations and messages are preserved. On startup, the new knowledge tables are created and bundled JWP sources are indexed. No manual database deletion or reset is required.

## Expected Knowledge Base counters

- 21 JWP Learning Steps sources.
- 21 editable lecturer PPT sources.
- 24 official technical documentation summaries.
- 64 concepts and 205 concept relations.
- 120 code examples.
- 12 diagnostic heuristics.
- 78 benchmark cases.
- OCR-derived records are listed separately and remain unverified.

## Live verification

After confirming Ollama is available, run:

```powershell
python tools/run_jwp_live_benchmark.py --limit 6
```

The full 78-case benchmark is optional and can take a long time on CPU. Review its JSON report; retrieval-only QA does not certify model answer accuracy.

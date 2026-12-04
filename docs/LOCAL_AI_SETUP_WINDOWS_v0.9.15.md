# Local Academic Intelligence Setup — Windows v0.9.15

## Runtime

- Academic Hub local API: `http://127.0.0.1:8903`
- Local model provider: Ollama
- Model alias: `academic-tutor` (Qwen3 0.6B base)
- Default request context: 3,072 tokens
- Default output budget: 512 tokens
- Retrieval: SQLite FTS5 + concept aliases/relations; no embedding model required

## Check Ollama

```powershell
ollama list
```

The expected model alias is `academic-tutor:latest` (or the same alias with a tag). If missing:

```powershell
ollama create academic-tutor -f ai/Modelfile
```

If Ollama is not running, start it using the normal Ollama desktop service or `ollama serve`.

## Start Academic Hub

Run `OPEN_PREVIEW_WINDOWS.bat`, then open:

```text
http://127.0.0.1:8903/index.html
```

Open Academic Intelligence → AI Tutor & Reasoning. The Knowledge Base status shows the indexed source counts.

## Build-time OCR versus runtime

PPT image OCR is already packaged in `sources/ai_knowledge/jwp_ppt_ocr.json`. Tesseract is not required on the user's Windows computer for normal operation. OCR text is unverified and must not be quoted as exact lecturer text without visual review.

## Code checks

- PHP: uses the configured PHP CLI for `php -n -l` only.
- JavaScript: uses Node.js `node --check` only.
- Java: `javac -proc:none` is used only for standalone examples; Servlet projects are not compiled without a matching Servlet API classpath.
- No code is executed by AI validation.

## Troubleshooting

- **Ollama unavailable:** verify `ollama list` and that the Ollama service is running.
- **Model alias missing:** recreate `academic-tutor` from the project `ai/Modelfile`.
- **Insufficient evidence:** select the relevant JWP module, include specific terms, or add the missing source. Do not treat abstention as an app error.
- **Code not checked:** confirm the parser/runtime is installed; some JSP/HTML/XML and Servlet examples require external project configuration.
- **Slow live benchmark:** use `python tools/run_jwp_live_benchmark.py --limit 6` before attempting `--all`.

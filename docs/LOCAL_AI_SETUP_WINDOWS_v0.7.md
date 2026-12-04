# Local AI Setup — Windows

## Check the local model

Open PowerShell (the `PS C:\...>` prompt, not Ollama's `>>>` chat prompt):

```powershell
ollama list
```

Expected model: `academic-tutor:latest` (or the same model name with a tag).

If it is missing:

```powershell
ollama create academic-tutor -f ai/Modelfile
```

Test and exit the chat:

```powershell
ollama run academic-tutor
```

At the `>>>` prompt, enter `/bye` to return to PowerShell. Ollama should remain running as a background service. If it does not, open another PowerShell window and run `ollama serve`.

## Start Academic Hub

Run `OPEN_PREVIEW_WINDOWS.bat`, then open `http://127.0.0.1:8897/index.html`. Login and open Academic Intelligence → AI Tutor & Reasoning.

## Low-memory defaults

- Context window: 2,048 tokens.
- Maximum generated output: 384 tokens.
- Model keep-alive: one minute.
- No embedding model; use SQLite FTS5.
- Close unused browser tabs and other heavy apps if Windows reports high memory usage.

## Troubleshooting

- **Ollama belum terdeteksi:** verify `ollama list`; if needed run `ollama serve` in a second terminal.
- **Model not found:** recreate `academic-tutor` from the Academic Hub folder with `ai/Modelfile`.
- **AI request times out:** try a shorter question, close other apps, and retry. CPU inference can be slow.
- **No source retrieved:** choose the relevant course; check that the source is in its RPS or that the Lecturer published the LMS material.
- **New PDF upload not searchable:** install optional parser with `python -m pip install pypdf`, restart Academic Hub, and ask a question in the relevant course. Scanned image PDFs require OCR, which is not included.

"""Periksa pasangan warna utama pada empat tema Academic Hub."""
from pathlib import Path
import re
import runpy


ROOT = Path(__file__).resolve().parents[1]
theme_css = (ROOT / "css/editorial-motion.css").read_text(encoding="utf-8")
dock_css = (ROOT / "css/floating-tools.css").read_text(encoding="utf-8")
workspace_css = (ROOT / "css/workspace-ui.css").read_text(encoding="utf-8")
checker = runpy.run_path(str(ROOT / ".agents/skills/antislop-human/contrast-check.py"))
DARK_BODY = 'body:is([data-theme="ember"], [data-theme="mint"], [data-theme="forest"])'


def declarations(source, selector):
    blocks = re.findall(r"(?:^|(?<=}))\s*" + re.escape(selector) + r"\s*\{([^{}]+)\}", source, re.M)
    if not blocks:
        raise ValueError(f"Selektor tidak ditemukan: {selector}")
    return {
        name: value.strip()
        for block in blocks
        for name, value in re.findall(r"([\w-]+)\s*:\s*([^;{}]+)", block)
    }


def resolve(expression, tokens):
    match = re.fullmatch(r"var\((--[\w-]+)(?:,\s*(#[\da-fA-F]+))?\)", expression)
    if match:
        value = tokens.get(match[1], match[2])
        if value is None:
            raise ValueError(f"Token warna tidak ditemukan: {match[1]}")
        return resolve(value, tokens)
    return checker["parse_hex"](expression)


def check():
    controls = {
        "Menu cepat": declarations(workspace_css, "#ahFloatingToolsRoot .ah-floating-trigger"),
        "Menu cepat Intelligence": declarations(dock_css, ".ah-floating-trigger"),
        "Kirim pertanyaan": declarations(dock_css, ".ah-ai-send"),
        "Cari sumber saat offline": declarations(dock_css, '.ah-ai-panel[data-model-state="offline"] .ah-ai-search'),
    }
    pairs = {
        name: (style["color"], style["background"]) for name, style in controls.items()
    }
    pairs.update({
        "Teks panel": ("var(--ed-ink)", "var(--ed-surface)"),
        "Teks sekunder": ("var(--ed-muted)", "var(--ed-surface-2)"),
        "Aksen pada panel": ("var(--ed-accent-ink)", "var(--ed-accent-soft)"),
        "Contoh kode": ("var(--ed-ink)", "var(--code-bg)"),
        "Judul dasbor": ("var(--workspace-on-banner)", "var(--workspace-banner)"),
        "Ringkasan di judul dasbor": ("var(--workspace-banner-muted)", "var(--workspace-banner)"),
    })
    base = {**declarations(theme_css, ":root"), **declarations(workspace_css, "body")}
    passed = True
    for theme in ["light", "ember", "mint", "forest"]:
        tokens = dict(base)
        if theme != "light":
            tokens.update(declarations(theme_css, DARK_BODY))
            tokens.update(declarations(theme_css, f'body[data-theme="{theme}"]'))
            tokens.update(declarations(workspace_css, DARK_BODY))
            tokens.update(declarations(workspace_css, f'body[data-theme="{theme}"]'))
        for name, (foreground, background) in pairs.items():
            ratio = checker["contrast_ratio"](resolve(foreground, tokens), resolve(background, tokens))
            passed &= ratio >= 4.5
            print(f'{theme:<6} {name:<26} {ratio:.2f}:1  {"PASS" if ratio >= 4.5 else "FAIL"}')
    return passed


if __name__ == "__main__":
    raise SystemExit(0 if check() else 1)

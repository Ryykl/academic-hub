from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
html = (ROOT / "index.html").read_text(encoding="utf-8")
role = (ROOT / "js" / "role-portal.js").read_text(encoding="utf-8")
css = (ROOT / "css" / "workspace-ui.css").read_text(encoding="utf-8")
backend = (ROOT / "backend_server.py").read_text(encoding="utf-8")
bat = (ROOT / "OPEN_PREVIEW_WINDOWS.bat").read_text(encoding="utf-8")

checks = {
    "Initial sidebar has hidden attribute and inline important display lock":
        '<aside class="sidebar" id="sidebar" aria-label="Indeks kurikulum" hidden style="display:none!important">' in html,
    "Initial sidebar opener has hidden attribute and inline important display lock":
        'id="openIndex" type="button" aria-label="Buka navigasi akademik" aria-controls="sidebar" aria-expanded="false" hidden style="display:none!important"' in html,
    "Guest role applies body state":
        "classList.toggle('guest-login-active', isGuest)" in role,
    "Guest role applies inline display lock":
        "sidebar.style.setProperty('display', 'none', 'important')" in role,
    "Authenticated role removes inline display lock":
        "sidebar.style.removeProperty('display')" in role,
    "Login renderer enforces Guest state independently":
        bool(re.search(r"function renderLogin\(\)[\s\S]*?guest-login-active[\s\S]*?sidebar\.hidden = true", role)),
    "Guest CSS hides sidebar and opener":
        "body.guest-login-active #appShell #sidebar" in css and "body.guest-login-active #appShell #openIndex" in css,
    "Guest CSS resets workspace offset":
        bool(re.search(r"body\.guest-login-active #appShell \.workspace\s*\{[^}]*margin-left:\s*0", css)),
    "Backend defaults to same-origin preview port 8903":
        'PORT = int(os.environ.get("ACADEMIC_HUB_PORT", "8903"))' in backend,
    "Windows launcher identifies v0.9.16":
        "ACADEMIC HUB v0.9.16 - FLOATING AI TUTOR + GLOBAL PREFERENCES" in bat,
    "Windows launcher pins port 8903":
        'set "ACADEMIC_HUB_PORT=8903"' in bat,
}
for name, passed in checks.items():
    print(("PASS " if passed else "FAIL ") + name)
print(f"Guest login shell verification: {sum(checks.values())}/{len(checks)} passed.")
raise SystemExit(0 if all(checks.values()) else 1)

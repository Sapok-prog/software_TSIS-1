#!/usr/bin/env python3
"""Small dependency-free static checks for the Amina portfolio."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
html = (ROOT / "index.html").read_text(encoding="utf-8")
js = (ROOT / "js/main.js").read_text(encoding="utf-8")
content = (ROOT / "js/content.js").read_text(encoding="utf-8")
i18n = (ROOT / "js/i18n.js").read_text(encoding="utf-8")
errors = []

ids = set(re.findall(r'\bid="([^"]+)"', html))
href_ids = set(re.findall(r'href="#([^"]+)"', html))
for missing in sorted(href_ids - ids):
    errors.append(f"Navigation/anchor target missing: #{missing}")

for file in ("css/style.css", "js/main.js", "js/content.js", "js/i18n.js", "README.md", "AGENTS.md"):
    if not (ROOT / file).is_file():
        errors.append(f"Required project file missing: {file}")

for href in re.findall(r'<a\b[^>]*href="(https?://[^"]+)"[^>]*>', html):
    # External links opened in new tabs must be protected.
    tag = re.search(r'<a\b[^>]*href="' + re.escape(href) + r'"[^>]*>', html)
    if tag and 'target="_blank"' in tag.group(0) and 'rel="noopener noreferrer"' not in tag.group(0):
        errors.append(f"Unsafe external link attributes: {href}")

for prefix, count in (("FR", 8), ("NFR", 6), ("US", 6), ("AC", 9), ("BL", 6)):
    generator = f"{prefix}-${{String(i+1).padStart(2,'0')}}"
    if generator not in content or f"length:{count}" not in content:
        errors.append(f"Requirement register generator missing: {prefix} ({count} items)")

if not all(f'data-lang="{lang}"' in html for lang in ("kk", "ru", "en")):
    errors.append("Kazakh, Russian and English language controls must all be present.")

if "getValidationMessage" not in i18n or not all(f"{lang}:{{required:" in i18n for lang in ("en", "kk", "ru")):
    errors.append("Localized validation messages must be provided for all three languages.")

if 'property="og:title"' not in html or 'property="og:description"' not in html:
    errors.append("Open Graph page metadata is incomplete.")

if "innerHTML" in js:
    errors.append("Avoid innerHTML for dynamic content; use safe DOM APIs.")

# Public contact copy control must match the visible Telegram card (no placeholder email).
if 'id="copy-contact-btn"' not in html or "@amigos030" not in html or "@amigos030" not in js:
    errors.append("Telegram copy control or public handle is missing/inconsistent.")
if "hello@example.com" in content or "hello@example.com" in (ROOT / "js/data/content.js").read_text(encoding="utf-8"):
    errors.append("Placeholder contact address must not be used.")


# ---- Added after review: defects the original audit missed (merge markers, bad markup, security hygiene) ----
for name in ("index.html", "css/style.css", "js/main.js", "js/i18n.js", "js/content.js", "README.md"):
    text = (ROOT / name).read_text(encoding="utf-8", errors="replace")
    if re.search(r"^(<<<<<<<|=======$|>>>>>>>)", text, re.M):
        errors.append(f"Unresolved git merge-conflict marker in {name}")

for tag in ("section", "div", "article", "details", "main", "header", "nav"):
    opened = len(re.findall(rf"<{tag}\b", html)); closed = len(re.findall(rf"</{tag}>", html))
    if opened != closed:
        errors.append(f"Unbalanced <{tag}>: {opened} opened, {closed} closed")

dupes = {i for i in re.findall(r'\bid="([^"]+)"', html) if re.findall(r'\bid="([^"]+)"', html).count(i) > 1}
for d in sorted(dupes):
    errors.append(f"Duplicate id: {d}")

if "Content-Security-Policy" not in html:
    errors.append("No Content-Security-Policy meta tag")
if re.search(r"<script>(?!\s*</script>)", html) or re.search(r'\son\w+="', html):
    errors.append("Inline script/handler present (conflicts with script-src 'self')")
for f in ("index.html", "css/style.css", "js/main.js", "js/i18n.js", "js/content.js"):
    t = (ROOT / f).read_text(encoding="utf-8", errors="replace")
    for url in re.findall(r"http://(?!www\.w3\.org/2000/svg)[^\s\"')]+", t):
        errors.append(f"Insecure http:// reference in {f}: {url}")
    if re.search(r"(api[_-]?key|secret|passw(or)?d|bearer\s|AKIA[0-9A-Z]{12,})\s*[:=]", t, re.I):
        errors.append(f"Possible hard-coded secret in {f}")
if not (ROOT / ".gitignore").is_file():
    errors.append(".gitignore missing (risk of committing .env / keys)")

for img in (ROOT / "assets/images").glob("*.jpg"):
    head = img.read_bytes()[:4]
    if head[:2] != b"\xff\xd8":
        errors.append(f"{img.name} has .jpg extension but is not a JPEG")
    if img.stat().st_size > 400_000:
        errors.append(f"{img.name} is {img.stat().st_size//1024} KB (>400 KB) - compress for performance")
if errors:
    print("Portfolio checks failed:")
    for error in errors:
        print(f"- {error}")
    sys.exit(1)

print("Static portfolio checks passed.")
print(f"- {len(ids)} section/element IDs found")
print("- All in-page anchor targets exist")
print("- Required requirement identifiers are present")
print("- Dynamic register uses safe DOM APIs")
print("- Kazakh, Russian and English language controls are present")
print("- Localized validation messages and page metadata are present")

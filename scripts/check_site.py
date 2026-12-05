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

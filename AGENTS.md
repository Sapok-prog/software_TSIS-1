# AGENTS.md

## Project scope
Build and maintain Altynbek Amina's static personal portfolio. Use semantic HTML5, CSS3 and vanilla JavaScript. Keep the personal story factual and preserve the portfolio's playful pink/lavender visual identity. Do not add frameworks, a backend, a database, analytics, visitor forms or unnecessary packages.

## Source-of-truth rules
- Use the user's supplied personal details and portfolio brief as the source for biography and interests.
- Do not invent achievements, employment, test outcomes, contact details, academic results or requirement wording.
- The uploaded reference ZIP contains a React draft and translations, but not the original TSIS #1 requirement document. Keep FR/NFR/US/AC/BL identifiers visible only with a clear source-text-unavailable status until the original document is supplied.
- Do not bundle copyrighted music or unlicensed photos/artwork. Use CSS artwork and external official/search links where appropriate.
- Do not publish dance/group photos without permission.

## Commands
- Open `index.html` directly in a browser.
- Optional local server: `python -m http.server 8000`
- Static structure audit: `python scripts/check_site.py`
- JavaScript syntax check (if Node.js is installed): `node --check js/main.js && node --check js/content.js`
- Check repository status/history: `git status --short` and `git log --oneline`

There is no build command and no package installation step because this is a dependency-free static site.

## File and code conventions
- `index.html`: semantic page structure and authored content.
- `css/style.css`: design tokens, layout, responsive rules and interaction states. Keep mobile overrides and reduced-motion support.
- `js/content.js`: data-only content used by JavaScript.
- `js/main.js`: DOM behaviour only. Use `textContent`/DOM node creation for dynamic text; do not inject untrusted HTML.
- Use descriptive class names, lowercase kebab-case CSS classes and consistent indentation.
- Keep external links explicit and use `target="_blank" rel="noopener noreferrer"` when opening a new tab.
- Preserve keyboard operation, visible focus states, descriptive alt text and sufficient contrast.

## Acceptance criteria
- All sections in the navigation have matching destinations.
- Mobile navigation opens, closes after link selection and closes with Escape.
- Requirement filters show the correct category and update `aria-pressed`.
- Each workflow stage can be expanded and collapsed using keyboard or pointer.
- Back-to-top control appears after scrolling and returns to the page top.
- Layout remains usable at 360px, 768px and 1280px+ without horizontal overflow.
- Reduced-motion preference disables smooth/long transitions.
- No dead buttons, fake contact details, exposed secrets, fabricated requirement meanings, unnecessary packages or tracking scripts.
- `python scripts/check_site.py` passes.
- README documents setup, structure, interactions and missing source material honestly.

# Altynbek Amina — Personal Portfolio

A playful, pink-forward personal portfolio built with semantic HTML5, CSS3 and vanilla JavaScript. The project is static: no framework, backend, database, package manager or third-party runtime dependency is required.

## Run locally

- Open `index.html` directly in a browser, or
- Run `python -m http.server 8000` from this directory and visit `http://localhost:8000`.

## Project structure

```text
amina-portfolio/
├── index.html
├── css/style.css
├── js/
│   ├── content.js
│   └── main.js
├── assets/images/
│   └── ADD_YOUR_PHOTO.txt
├── AGENTS.md
└── README.md
```

Add a portrait at `assets/images/photo.jpg` when ready. The fallback is a monogram, not a stock image. Food and game artwork is CSS-generated; no unlicensed image files or music are bundled. Dance imagery is intentionally omitted until you have permission to publish it.

## Interactions

- Responsive sticky navigation and mobile menu (closes after selecting a link and on Escape).
- Smooth in-page navigation.
- Filterable engineering requirement register.
- Six expandable workflow stages.
- Back-to-top control.
- Visible keyboard focus and reduced-motion support.
- External links open in a new tab with `noopener noreferrer`.

## Content and academic traceability

The provided archive contained a React draft, language JSON files and a short README. It did not contain the original TSIS #1 specification or exact text for FR-01–FR-08, NFR-01–NFR-06, US-01–US-06, AC-01–AC-09 or BL-01–BL-06. The requested IDs are retained in the interface, but their source wording is explicitly marked as not supplied. Do not replace these labels with guessed requirements. Import the exact definitions and traceability links from the original assignment document when available.

The portfolio scope, audience, user goals, constraints, risks, exclusions, iterations and six workflow stages are based on the assignment brief supplied in the conversation.

## Dependencies and privacy

There are no npm packages or runtime libraries. Google Fonts are loaded remotely as progressive enhancement; the page falls back to Georgia and Arial if unavailable. No analytics, trackers, forms, accounts, visitor data collection or backend endpoints are included.

## Quality checks

Run the dependency-free structural audit with:

```bash
python scripts/check_site.py
```

If Node.js is installed, also run:

```bash
node --check js/main.js
node --check js/content.js
```

See `AGENTS.md` for the scope, conventions, commands and acceptance checklist.

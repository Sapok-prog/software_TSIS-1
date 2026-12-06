# Altynbek Amina — Personal Portfolio

A responsive, multilingual personal portfolio introducing Amina's education, interests, development journey and portfolio work. The site is built with **semantic HTML5, CSS3 and vanilla JavaScript**. It is a static project: it does not require a framework, backend, database, build step or package manager.

## Live site

- **Deployed portfolio:** https://amigos-luivitonus.gamer.gd/

The site can also be hosted on any static web host that serves HTML, CSS, JavaScript and image files.

## Run locally

### Option 1: Open the page

Open `index.html` in a modern web browser.

### Option 2: Start a local HTTP server

From the project root, run:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

No installation or compilation step is needed.

## Features

- Responsive layout for desktop, tablet and mobile screens.
- Three interface languages: **English, Kazakh and Russian**.
- Language preference is retained between visits when browser storage is available.
- Section navigation with a mobile menu that closes after navigation or when Escape is pressed.
- Profile, education, developer journey, hobbies/media and contact sections.
- Public Telegram contact card with a copy button and localized success/failure feedback.
- Requirements register with category filters.
- Expandable engineering workflow stages and requirement traceability details.
- Back-to-top control and smooth in-page navigation.
- Keyboard-operable controls, visible focus indicators and reduced-motion support.
- External links that open in a new tab use `rel="noopener noreferrer"`.
- Graceful fallbacks for unavailable local storage, blocked Google Fonts and a missing portrait image.

## Technology

| Area | Implementation |
|---|---|
| Structure and content | HTML5 |
| Styling and responsive layout | CSS3 |
| Interactions and rendering | Vanilla JavaScript |
| Languages | English, Kazakh, Russian |
| Hosting | Static hosting |
| Backend / database | Not used |

Google Fonts are loaded as an external visual enhancement. The page remains readable with system-font fallbacks if the service is unavailable. No analytics, advertising trackers, visitor accounts, contact form or backend data collection are included. The copy control copies only the public Telegram handle `@amigos030`; it does not collect or transmit visitor data.

## Project structure

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── render.js
│   ├── ui.js
│   ├── i18n.js
│   ├── content.js
│   └── data/
│       ├── content.js
│       ├── en.js
│       ├── kk.js
│       └── ru.js
├── assets/
│   └── images/
│       ├── photo.jpg
│       └── twinkle.jpg
├── docs/
│   ├── TESTING_AND_SECURITY_REPORT.md
│   ├── USER_TESTING_SHEET.md
│   ├── results_before.json
│   └── results_after.json
├── scripts/
│   ├── check_site.py
│   └── check_translations.py
├── tests/
│   └── browser_tests.py
├── AGENTS.md
└── README.md
```

### Main source files

- `index.html` — page structure, metadata and semantic content.
- `css/style.css` — design tokens, components, responsive rules and interaction states.
- `js/main.js` — application entry point and page behaviour.
- `js/render.js` — rendering of dynamic page sections.
- `js/ui.js` — navigation and interface controls.
- `js/i18n.js` — language switching and translated interface strings.
- `js/data/en.js`, `kk.js`, `ru.js` — language-specific content.
- `js/data/content.js` — shared content data.
- `docs/` — test evidence, security review and manual user-testing template.

## Requirements and engineering documentation

The portfolio includes a requirements register and engineering workflow documentation. The interface references the functional requirements (FR), non-functional requirements (NFR), user stories (US), acceptance criteria (AC) and backlog items (BL), together with iteration and verification information.

The original project brief supplied the audience, user goals, scope, constraints, risks, exclusions and two planned iterations. Where the original assignment's full source wording or verification evidence is not available, it should not be inferred or presented as independently verified. See the testing and security report for the review findings and outstanding actions.

## Quality checks

Run the static structure audit from the project root:

```bash
python scripts/check_site.py
python scripts/check_translations.py
```

If Node.js is installed, check JavaScript syntax:

```bash
node --check js/main.js
node --check js/i18n.js
node --check js/content.js
```

The automated browser suite uses Playwright. Install Playwright and its Chromium browser in your development environment, then run:

```bash
pip install playwright
playwright install chromium
python tests/browser_tests.py . local
```

The review report records **20/20 browser tests** for the preceding reviewed build. Two additional browser checks (T19: Telegram-handle copying; T20: a full visible-text scan in Kazakh/Russian) have since been added. Both passed separate headless-Chromium smoke checks; the full 22-check browser suite still needs a fresh run before reporting a new total. The runtime text scan found zero untranslated UI strings in KK and RU, excluding approved names, technical terms, IDs/acronyms and numeric viewport labels.

Automated checks do not replace manual usability testing. `docs/USER_TESTING_SHEET.md` is a blank template; it must be completed during a real session with another person. Lighthouse, a full accessibility/contrast audit, and physical-device or cross-browser testing remain outstanding according to the review report.

## Deployment and privacy notes

Upload the project contents while preserving the folder structure. The hosting root should serve `index.html`. After deployment, verify the live URL, language switching, images, navigation and mobile layout.

HTTPS availability and security response headers depend on the hosting provider and must be checked on the deployed site. The bundled `twinkle.jpg` contains other people: confirm that everyone shown and the photographer have approved public publication before deploying it. Do not add private contact details, secrets, analytics or visitor tracking.

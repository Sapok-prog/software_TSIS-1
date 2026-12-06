# Testing, Security and Dependability Report: Amina Portfolio

Date of review: 6 Dec 2026. Reviewed: `amina-portfolio (2).zip` (static HTML/CSS/vanilla JS, 10 commits, remote `Sapok-prog/software_TSIS-1`).
Environment: headless Chromium 158 (Playwright), local `http.server`, sandbox with no internet (Google Fonts unreachable by design, which doubles as an offline-failure test).

## 1. Automated checks

| Check | Original | Fixed |
|---|---|---|
| `scripts/check_site.py` (original version) | PASS (false assurance) | PASS |
| `scripts/check_site.py` (extended version) | **FAIL, 9 findings** | PASS |
| `node --check` on all 3 JS files | PASS | PASS |
| Browser suite `tests/browser_tests.py` (original 20 tests; 2 follow-up tests added) | **18/20** | **20/20 on the preceding reviewed build**; T19/T20 separately smoke-tested, full 22-test rerun pending |

Raw results: `docs/results_before.json`, `docs/results_after.json`. Screenshots: `docs/screenshots/`.

Browser tests cover: CSS tokens applied, console/CSP errors, local 404s, image decode, section nesting, anchors, `rel=noopener noreferrer` (11 links), requirement filters + `aria-pressed`, keyboard expand/collapse, back-to-top, KK/RU/EN switch + persistence, overflow at 360/768/1280 px, mobile menu (open / link / Escape), reduced motion, Google-Fonts-blocked rendering, missing-portrait fallback, URL-based XSS probe.

**Not run (no tool available offline):** axe/Lighthouse, WCAG contrast audit, real-device Safari/Firefox. Run Lighthouse in Chrome DevTools and record the scores in section 3.

## 2. Defect log

| ID | Severity | Defect | Evidence | Correction | Re-test |
|---|---|---|---|---|---|
| DEF-01 | High | Unresolved git merge-conflict markers (`<<<<<<< HEAD`) in `index.html` (2 places) and `css/style.css` (a 276-line duplicate block + markers). Left over extra `</section>` and `</div>` (11 opened / 12 closed; 148 / 149). The original audit script did not detect it. | grep + tag count; audit v2 fails on original | Kept the master CSS block (superset, contains the language switcher) and the HEAD workflow text (matches the i18n keys, so translations keep working); removed duplicates | audit v2 PASS; tags balanced |
| DEF-02 | Medium | Horizontal scroll: page width 574 px at 360 px and 933 px at 768 px. Cause: `.register-list` used `1fr` (cannot shrink below content) and decorative hero orbits extend past the viewport. Breaks NFR-01, AC-01, AC-05. | T13-360, T13-768 FAIL | `minmax(0,1fr)`, single column <900 px, caption hidden <560 px, `overflow-x:clip` on html/hero | T13 all PASS (360/768/1280) |
| DEF-03 | Medium | `photo.jpg` is actually a PNG, 1.5 MB (NFR-05 performance). | `file` command | Converted to a real progressive JPEG, 1100 px wide, 125 KB (-92%) | audit checks magic bytes + size |
| DEF-04 | Low | Inline `onerror=` and an inline `<script>` make a strict Content-Security-Policy impossible. | grep | Behaviour moved to `js/main.js`; fallback also handles the image having failed before the script ran | T17 PASS, T09 PASS, T03 no CSP errors |
| DEF-05 | Low | Typo in contact footer: "ALTYnbek AMINA". | visual | Fixed in HTML and in all three i18n entries | n/a |
| DEF-06 | Low (documentation) | README said personal photos are "not bundled" but both are. `launch.json` port 8080 vs README 8000. | review | README and launch.json corrected | n/a |
| DEF-07 | Low (**not fixed, your decision**) | Dead code: `main.js` renders a `#register-list` that does not exist in the HTML, and `content.js` generates placeholder requirements that are never shown. The audit script then "verifies" that unused generator, which gives false confidence. | grep for `register-list` | Recommend deleting the unused block and the matching audit check | n/a |

Open question: `AGENTS.md` says not to publish dance or group photos without permission, and `twinkle.jpg` is bundled. Confirm consent before deploying.

## 3. Manual user testing with another person

**I cannot do this step for you, and I have not invented any results.** Use `docs/USER_TESTING_SHEET.md`: 6 tasks, a recording table, and a defect/correction table. Test with at least one person who has not seen the site, ideally on a phone, and keep the filled sheet plus a photo or screen recording as evidence.

## 4. Security and dependability review

| Area | Finding | Status |
|---|---|---|
| **HTTPS** | No `http://` references (only the W3C SVG namespace string, which is not a request). All 10 external hosts are `https`. A CSP meta now restricts scripts to `'self'`, styles/fonts to Google Fonts, blocks `connect-src`, `object-src`, `base-uri`, `form-action`. | Code OK. **HTTPS itself depends on the host**: use GitHub Pages / Netlify / Cloudflare Pages with "Enforce HTTPS" on, then confirm the padlock and test redirect from `http://`. Not verifiable until deployed. |
| **Header limits** | `<meta>` CSP cannot set `frame-ancestors`, HSTS or `X-Content-Type-Options`. | Set them at the host (e.g. Netlify `_headers`) if you want them. |
| **Input validation** | There are no forms or user input. Dynamic text uses `textContent` only, with no `innerHTML`, `eval` or `document.write`. URL query/hash XSS probe did not execute (T18). `getValidationMessage` exists for future forms. | OK |
| **Secret handling** | No keys/tokens in the working tree or in the full git history (regex scan). `.gitignore` added for `.env`, `*.pem`, `*.key`. | OK. Your Telegram, Instagram and LinkedIn handles are intentionally public. |
| **Authentication** | None, excluded by the project scope. No accounts, no cookies, no backend. | N/A |
| **Third-party dependency** | Only Google Fonts (sends visitor IP to Google). Page stays readable if blocked (T16). To remove the privacy cost, self-host the fonts. | Acceptable; documented |
| **Graceful failure** | Fonts blocked, portrait missing, and `localStorage` blocked are all handled (try/catch around storage). Content is plain HTML, so it still reads without JS (English). No custom 404 page. | OK |
| **Backup of source files** | Remote exists on GitHub, **but** the local repo had 8 uncommitted modified files and `main` and `master` had diverged (`da37bac` vs `253facc`), which is how the conflict markers got in. | **Action needed**: see below |

### Backup procedure
```bash
git switch -c review-fixes
git add -A && git commit -m "fix: resolve merge markers, overflow, CSP, image; add tests and reports"
git push -u origin review-fixes       # then merge to ONE default branch and delete the other
git tag v1.0-reviewed && git push --tags
```
A dated zip with SHA-256 checksums (`BACKUP_MANIFEST.sha256`) is included. Keep a second copy outside this machine (cloud drive or USB).

## 5. Verdict

Original: not releasable (broken markup, overflow on mobile, unsafe to publish under CSP). The preceding reviewed copy passed 20/20 browser tests and the extended audit. Follow-up fixes are documented in section 6; T19/T20 passed separate Chromium smoke tests, but the complete 22-test suite has not yet been rerun. Remaining before submission: manual user test (section 3), Lighthouse run, deployed-HTTPS check, photo-consent confirmation, and the branch consolidation above.


## 6. Follow-up corrections (6 Dec 2026)

| Review finding | Correction in this project | Verification status |
|---|---|---|
| FR-07 / AC-08 / BL-06 claimed a copy-contact feature that was absent from the page. | Added a visible **Copy Telegram handle** button beside the public social links. It copies the already-published `@amigos030` handle, shows success/failure feedback in EN/RU/KK, and has an accessible live status region. Removed the unused `hello@example.com` placeholder from the content configuration. FR-07, AC-08, US-06 and BL-06 wording now describe this exact behaviour. | Static audit confirms the button, handle and configuration agree. T19 passed a headless-Chromium smoke test using the clipboard fallback; the full browser suite still needs a release-environment rerun. |
| Kazakh and Russian UI labels were left in English. | Added KK/RU translations for the engineering-workflow heading, the requirements/stories/criteria counter, `Session state`, `Desktop & mobile`, `Documentation`, `Maintainability`, and the copy-control label and related contact/acceptance text. Product, company, language, framework and game names (for example Java, TWICE and Resident Evil) remain unchanged intentionally. | T20 passed a headless-Chromium DOM scan: zero untranslated visible UI strings in both KK and RU after excluding approved names, technical terms, IDs/acronyms and numeric viewport labels. |

### Updated test log

| Language | Untranslated UI strings | Notes |
|---|---:|---|
| Kazakh (KK) | **0** | Runtime DOM scan; approved names, technology terms, IDs/acronyms and numeric viewport labels are intentionally unchanged. |
| Russian (RU) | **0** | Runtime DOM scan; same exclusions as KK. |


| Test | Check | Current record |
|---|---|---|
| T19 | Copy button copies exactly `@amigos030` and shows localized success feedback. | **PASS (smoke test)** — headless Chromium exercised the fallback clipboard path and verified the copied value and success message. Formal suite test added. |
| T20 | Visible UI text has no untranslated strings in KK/RU, excluding approved names, technical terms, identifiers and numeric viewport labels. | **PASS (smoke test)** — headless Chromium DOM scan found 0 untranslated UI strings in KK and 0 in RU. Formal suite test added. |
| Translation key audit | Required UI labels have entries in both KK and RU dictionaries; approved names and identifiers are excluded from translation. | **PASS** — `python scripts/check_translations.py` reports 0 gaps in the flagged UI strings. |

The earlier 20/20 browser result belongs to the preceding build. It must not be presented as a 22/22 result until T19 and T20 have been executed. The deployed website also needs a fresh upload of this corrected archive; changes to the local ZIP do not update the live host automatically.

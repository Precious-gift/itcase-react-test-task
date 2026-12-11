# Verification report

[Historical starter runtime evidence](baseline/RUNTIME_VERIFICATION.md) and [Stage 00 repository checks](baseline/INITIALIZATION_REPORT.md) have separate scopes.

Stage 05 implementation and verification results follow the historical planning evidence below.

## Stages 01–02 verification

| Planning check | Result and evidence |
|---|---|
| Starter integrity | PASS. git status --porcelain empty, middle at 59e310f1d1339e8fd378f826d157b9580016ba3f. |
| Solution integrity | PASS. Unborn main, rev-list --all --count = 0, empty index. Compared all 39 original non-README blobs byte-for-byte by Git hash, including source, API, package manifest, lockfile, HTML and assets. Stage 00 intentionally adapted the solution README. |
| API examples | PASS. Read the original service and called getProducts in memory. Minimums in API order: 120,88,239,149,55,499. Ascending IDs 5,2,1,4,3,6, stock IDs 1–5, partial “ка” matched 1,2,5 before sorting. Colour sizes and image counts checked against source. |
| Dependency declarations | PASS for published metadata of all 15 proposed package releases. Runtime and clean dependency resolution pending. |
| Provenance and coverage | Exact 11,313-character prompt recovered from the user message and compared with its fenced archive block. Traceability table maps the employer brief, separate terms, approved decisions and QA measures to acceptance observations. |

## Stages 03–04 verification

| Planning check | Result and evidence |
|---|---|
| UI coverage and traceability | PASS for specification review. Compared the three wireframes, feedback states and measurable UI criteria with CAT-1/2, DET-1/2, CART-1/2/3, UX-1, OPT-1/2, POL-1/2/3 and QA-1 in [REQUIREMENTS.md](REQUIREMENTS.md). Work packages and the matrix below carry the checks into implementation. |
| Contrast | PASS for specified token pairs. Calculated WCAG sRGB relative luminance ratios in JavaScript against the intended backgrounds. The original `#737373` measured 4.35:1 on canvas. Its replacement `#696969` measured 5.04:1 on canvas, 5.49:1 on white and 4.69:1 on neutral hover. The lowest specified active control edge contrast is 3.15:1 and the lowest focus contrast is 5.72:1. See the [UI palette](UI_UX_SPECIFICATION.md#design-tokens). |
| Rules, submission and attribution | PASS for document review. Finalized rules preserve the source hierarchy, independent repository submission, optional hosting, first AI implementation commit, truthful later attribution and explicit push authorization. Compared the Stage 03–04 archive entry with the supplied prompt, including Markdown escapes. |
| Starter and solution integrity | PASS. `git -C starter status --porcelain=v1 --untracked-files=all` was empty and `git -C starter rev-parse HEAD` returned `59e310f1d1339e8fd378f826d157b9580016ba3f`. Compared all 39 non-README blobs from `git -C starter ls-tree -r --full-tree` against `git -C solution hash-object --no-filters`. Source, API, manifest, lockfile and original assets matched. Solution `symbolic-ref --short HEAD` gave `main`, `rev-list --all --count` gave `0`, and `ls-files --stage` had no entries. |
| Application and dependency checks | Pending Stage 05. Stages 03–04 ran planning and repository checks only. Clean resolution, dependency audit, build, functional tests and visible browser verification remain open. |

## Implementation verification matrix

| Layer | Cases and expected evidence |
|---|---|
| Unit, CAT-2 / POL-1 | Execute all fixture orders and stock results in REQUIREMENTS.md. Combined trimmed search and empty query. Frozen fixture stays unchanged after sort. |
| Unit, POL-2/3, OPT-2 | Test first available and fully sold-out fallback, retained/cleared size, decimal parsing with fractional cents rejected, 0.05 rounding, 301.00 subtotal to 270.90 payable, repeated/invalid promo and safe arithmetic boundaries. |
| Unit, CART-2 | Reducer tuple collisions across product, colour and size, repeated add, edit to one, zero, fraction, overflow, remove. Validate unknown schema, bad JSON, duplicate/stale rows, blocked reads/writes and valid surviving rows. |
| Component, DET-1/2 | All six size buttons, native disabled state, gallery reset, single image, broken-image fallback, unavailable product and exactly one unit per click. |
| Integration, UX-1 / OPT-1 | Real providers, isolated caches, memory history. Direct URL, reload, back/forward, invalid/repeated colour and orphan size. Distinguish pending, rejection, missing product, unknown route and no results. Mock exported API functions with controlled deferred/rejected promises, then resolve on retry. Keep original service intact. |
| Integration, CART-1/2/3 / OPT-2 | Follow catalogue → detail → add variants → cart. Edit/remove, apply promo and compare header and page. Remount with a new store/cache and same storage. Rejected catalogue load must preserve persisted lines for retry. |
| Visible browser, QA-1 | Inspect all pages at desktop (1280 px), tablet (768 px), mobile (375 px) and narrow mobile (320 px). Verify layout and no overflow, 44 px targets, readable controls, keyboard order/activation, focus visibility, live feedback, reduced motion, empty states, deep-link refresh, history, image switching, cart restoration, promo updates and startup console. Use the [UI acceptance matrix](UI_UX_SPECIFICATION.md#acceptance-matrix) and record each viewport, outcome and discrepancy. |
| Submission, TECH-1 / SUB-1 / AI-1 | Diff API against baseline, inspect independent repo URL, README, prompt archive and first/later commit attribution before submission. |

After migration, run on Node 24.11.1 with npm 11.7.0, in the solution:
```sh
npm ci --strict-peer-deps
npm ls --all
npm run lint
npm exec -- prettier --check src
npm test -- --run
npm run build
npm run preview
npm audit
```
Scripts map lint to `eslint .`, test to `vitest` and preview to `vite preview`. Stages 00–04 planning did not execute these solution implementation checks.

## Stage 05 work packages

| WP | Outcome and evidence |
|---|---|
| WP01 | Passed. Generated lock v3 from the approved pins, clean-installed it, validated `npm ls --all`, and served the Russian HTML and JSX entry. Audit ran and reported residual findings. |
| WP02 | Passed. Routing test verified shared navigation, exact current link and heading focus after path changes. Browser verified first-Tab access to the skip link and keyboard card activation. |
| WP03 | Passed. Nine focused tests checked the original fixture orders, availability, minimum prices, composed filters, source preservation, and money and rounding boundaries. |
| WP04 | Passed. Component and visible catalogue tests exercised combined controls and reset. Recovery tests checked empty results, initial and background failure, retry and focus when the retry control disappears. |
| WP05 | Passed. Product tests verified URL normalization, six sizes, browser-style history, retaining and clearing size, image changes, single-image colours, broken-image fallback, sold-out stock and missing IDs. |
| WP06 | Passed. Eight cart unit tests covered composite identity, safe quantities, invalid variants, limits, recovery and storage errors. Integration tests confirmed persistence stays untouched while either required query fails. |
| WP07 | Passed. Three distinct lines and four units totaled `494,00` before discount. Verified reload, typed edits, minimum quantity, removal, focus movement, empty cart and failure messages. |
| WP08 | Passed. Both bonuses verified. URL tests covered replace/push and direct restoration. The promo suite verified `301,00 → 270,90`, recalculation, invalid and repeated attempts, removal, persistence and empty-cart clearing. |
| WP09 | Passed. At four visible browser sizes, all three pages had equal scroll and client widths. The measured controls met the 44 px minimum. Checked focus, labels and the reduced-motion CSS rule. |
| WP10 | Passed. 34 tests across 10 files, ESLint, Prettier, production build, preview, audit and visible production shopping flow. See details below. |

## Stage 05 runtime and audit

Verified on Windows with Node.js 24.11.1 and npm 11.7.0. All 15 direct dependencies match the approved versions in the [technical specification](TECHNICAL_SPECIFICATION.md#dependencies-and-migration).

| Command | Observed result |
|---|---|
| `npm install --package-lock-only --strict-peer-deps` | Exit 0 after regenerating the lock. The default sandbox could not resolve the registry. An earlier short network retry used stale peer metadata and failed resolution. |
| `npm ci --strict-peer-deps` | Exit 0, 253 packages installed. Deprecation warnings for `whatwg-encoding@3.1.1` and `eslint@9.39.1`. No engine or peer errors. |
| `npm ls --all` | Exit 0 for the installed tree. |
| `npm run lint` | Exit 0. Configured the browser timer global after toolchain lint initially flagged it in the unchanged API. |
| `npm exec -- prettier --check src vite.config.js` | Exit 0. The API is excluded from formatting. |
| `npm test -- --run` | Exit 0. 34 tests passed in 10 files. The first full run had one timeout waiting for variant details under worker contention. Capped Vitest at four workers and set a 3-second DOM wait, then reran the full suite. |
| `npm run build` | Exit 0. Vite transformed 125 modules. Final output included 259.42 kB JS and 7.56 kB CSS (85.35 and 2.26 kB gzip). |
| `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort` | Vite ready. HTTP 200 for the document and JSX entry. Visible 320 px development check passed. The host loopback retry resolved the sandbox-to-host connectivity issue. |
| `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` | Ready on loopback. Served the production build and direct application routes in a visible browser. |
| `npm audit` and `npm audit --json` | Exit 1. Six affected-package entries: one low, one moderate, three high and one critical. They include direct packages and their affected dependencies. |
| `npm audit --omit=dev` | Exit 1. Two high entries: `react-router-dom` and its dependency `react-router`. |

| Installed path | Severity and follow-up |
|---|---|
| `vitest@4.0.18` → `@vitest/mocker@4.0.18` | Critical Vitest entry and moderate mocker entry. Critical advisory concerns the Vitest UI server. The executed suite used CLI mode. npm identifies Vitest 4.1.12 as the fix candidate. [Critical advisory](https://github.com/advisories/GHSA-5xrq-8626-4rwp) · [Mocker advisory](https://github.com/advisories/GHSA-82fw-gwwq-j7x9) |
| `vite@7.3.1` → `esbuild@0.27.7` | High Vite entry and low esbuild entry. The audited tools serve the local development environment. npm identifies Vite 7.3.8 as its fix candidate. The esbuild advisory lists 0.28.1 as the first patched version. [Vite advisory](https://github.com/advisories/GHSA-p9ff-h696-f583) · [esbuild advisory](https://github.com/advisories/GHSA-g7r4-m6w7-qqqr) |
| `react-router-dom@7.9.6` → `react-router@7.9.6` | Two high entries, including advisories involving client route matching and server/framework surfaces. npm identifies React Router DOM 7.18.7 as the fix candidate. [Route matching advisory](https://github.com/advisories/GHSA-x8j4-g9rr-8j87) |

The approved pins were retained. Candidate updates remain untested and require review before a change to the pins. No forced fix was applied.

## Stage 05 visible browser evidence

Used the visible ChatGPT in-app browser on the loopback production preview. Checked rendered grid columns, document dimensions, interactive target geometry and console output. A vertical scrollbar used 15 px where present.

| CSS viewport | Catalogue / details / cart columns | Scroll width = client width |
|---|---|---|
| 1280 px | 3 / 2 / 2 | 1265 / 1265 / 1280 px |
| 768 px | 2 / 2 / 1 | 753 / 768 / 753 px |
| 375 px | 1 / 1 / 1 | 360 / 360 / 360 px |
| 320 px | 1 / 1 / 1 | 305 / 305 / 305 px |

- Desktop: first Tab showed the skip link with a visible outline and Enter focused main. Search ` КА `, stock and ascending sort yielded cap, tank top and shirt. Enter opened the shirt and focused its heading. Gallery switched to the back photo. Adding four units across three variants gave `494,00`. ` sale10 ` gave a discount of `49,40` and payable `444,60`, including after reload.
- Mobile: quantity increase recalculated the discounted payable to `555,30`. Invalid promo input kept that amount. Removal restored `617,00`, and reapplying then reloading restored `555,30`. Reload, back and forward restored the selected variant or disabled its now-incompatible size.
- Fallbacks: removing all three test lines showed the empty cart and focused its heading. Direct navigation to `/products/999`, `/products/abc` and `/not-found` displayed the specified headings. Captured console warnings and errors were both zero.
- Final rebuild: repeated a 375 px flow through catalogue, variant, cart, promo and reload after refining retry focus. Restored payable was `110,70`. The cart still reflowed without horizontal overflow and the console showed zero warnings or errors.
- Verified semantic feedback and the reduced-motion media rule. Screen-reader speech and a changed operating-system motion preference were not exercised. API rejection, storage failure and image failure were exercised using controlled automated tests.

## Stage 05 provenance and integrity

The starter worktree remains clean at `59e310f1d1339e8fd378f826d157b9580016ba3f`. The byte-for-byte comparison used the committed baseline blob because the starter checkout uses Windows line endings. The solution API's unfiltered Git blob hash remained `36be3d625a7d0d873043b6a1e258e5aa200bf5ec`. All 29 product images and both reference screenshots matched the original committed blobs. The [Stage 05 authorization](AI_PROMPTS.md#s05--initial-ai-generated-implementation) is archived with its original Markdown escaping.

## Stage 06 — DEV-001 browser translation

**Discovery and attribution.** The developer discovered an `insertBefore` `NotFoundError` when switching a product colour after Chrome automatically translated Russian to English. The developer confirmed the original-language path worked. Codex assisted with investigation, implementation and verification. [Exact request](AI_PROMPTS.md#s06--dev-001-browser-translation-runtime-error)

**Cause and fix.** Selecting a colour inserted the checkmark span before a bare colour-name text node. Chrome can replace that text node with its own element. React still references the detached text node as the insertion point. The size buttons had the same placement pattern for available sizes and could also remove a detached text node when a colour made a size unavailable. The fix gives each label a button child element so reconciliation can address that element while translation changes its contents. The regression test reproduced placement and removal `NotFoundError` exceptions on the original markup and showed the route falling back to its error boundary. With the fix it checks that translated buttons survive, pressed states update, incompatible sizes clear, and compatible sizes persist. [React issue and reproduction](https://github.com/react/react/issues/11538)

**Automated checks.** ESLint, the targeted Prettier check and the Vite production build passed. The full `npm test -- --run` suite passed all 35 tests across 10 files, including the new external DOM mutation regression.

**Visible Chrome.** Used the Windows desktop Chrome app and the loopback production preview at `/products/2?color=1&size=3`. Chrome initially reported that the page could not be translated, then succeeded on retry with English visibly selected. Yellow → blue cleared M and disabled it. Selecting S and switching back to yellow kept S. The gallery, description and URL continued to update. With the same page restored to Russian via Chrome's language switch, yellow M → blue again cleared M and disabled the add button. DevTools showed no reconciliation exception and reported one unrelated 404 for `/favicon.ico`.

**Related risk.** Gallery thumbnails and image fallbacks use element children, and the inspected status blocks put their text inside their own elements. The header cart summary (`Layout.jsx`) and cart discount line (`CartPage.jsx`) mix literal and dynamic text in one parent. Translation could leave them displaying stale text if it detaches the dynamic text node. This possible display issue was identified by inspection and was outside the DEV-001 verification scope.

## Stages 06–07 — Final remediation and QA

| Finding | Severity | Reproduction and resolution |
|---|---|---|
| DEV-001 | High | The developer reproduced the colour-switch exception in translated Chrome and personally verified the AI-assisted fix. Committed separately as `25d6661`. |
| DEV-002 | High | In translated desktop Chrome, the old header stayed at 0 items while a product was present and its quantity increased. The fresh Russian render updated immediately. Translation detached a text node that React was still updating. The full badge now lives in one keyed element, and the discount uses a single string so its amount refreshes after translation as well. |
| DEV-005 | High | The old Chrome tab showed a loading badge while the cart page already displayed restored rows. A delayed-response test reproduced stale translated loading text after successful hydration. A separate offline test reproduced paused local queries. The managed badge resolves after hydration, and the local fixture queries run regardless of browser connectivity. |
| DEV-003 | Low | Chrome requested `/favicon.ico` and got 404. Added a local favicon linked from the document head. |
| DEV-004 | Critical (development audit), high (production audit) | Updated React Router DOM, Vite and Vitest within their existing majors, then updated esbuild within Vite's range. The final lock resolves React Router DOM/Router 7.18.7, Vite 7.3.8, Vitest/mocker 4.1.12 and esbuild 0.28.2. Both full and production-only npm audits reported zero vulnerabilities. |

The three new targeted tests failed against the pre-fix code. They simulate external replacement of the header and discount text, a delayed cart response, and opening a saved cart while the browser reports offline. Existing controlled failures still exercise retry for each required query and preserve the saved cart during rejection. [Requirements matrix](REQUIREMENTS.md)

**Visible production preview.** Desktop Chrome reproduced the stale translated badge while quantity and payable total changed in the cart. During remediation, Chrome also wrote old loading text after the first fix. The final badge replaces the full label as one element, keeping the link destination name together with its current figures. On the final build, ordinary and hard refreshes restored seven units and `774,90` with SALE10. Translated add, increment, discount apply/remove and last-line removal updated the header immediately. Switching Chrome back to Russian preserved the yellow-to-blue size rule and updated the cart from `89,00` to `178,00` after increment. Final Chrome DevTools showed no errors or warnings. Chrome Translate sometimes required a retry, and freshly rendered labels may appear in Russian until Chrome translates them.

**Visible edge cases.** Exercised rapid combined filtering, whitespace and empty results, sold-out products and cheapest colours, keyboard skip and card activation, image switching, compatible and incompatible sizes, malformed URL normalization, Back/Forward, single-image gallery, and missing route fallback. Tried invalid quantity edits (zero, exponent and unsafe integer), rapid increments and duplicate adds, distinct variants, minimum-one behavior, valid/repeated/invalid promo, recalculation, removal, ordinary reload and direct cart opening in a fresh tab. All three pages fit 1280, 768, 375 and 320 CSS pixels with zero horizontal overflow. Final in-app browser console capture had no errors or warnings. The favicon returned HTTP 200 with an icon content type.

Controlled automated tests cover rejected and paused query states, stale and malformed storage, blocked storage and failed images. The visible checks used real local fixture data. No unresolved application defect was observed in the exercised paths.

**Final gates (11 December 2026).** A strict clean lockfile installation completed with 253 packages and no peer or engine errors. The final isolated Vitest run passed 38/38 tests in 11 files (exit 0, 40.68 s). ESLint and targeted Prettier checks both exited 0. Vite 7.3.8 built 125 modules, producing 265.31 kB JavaScript and 7.56 kB CSS. Full `npm audit` and production-only `npm audit --omit=dev` each exited 0 with zero vulnerabilities. The final production preview was checked visibly in Chrome and the in-app browser, including a fresh direct cart opening with saved contents at 320 px. The original API blob remains `36be3d625a7d0d873043b6a1e258e5aa200bf5ec`; the starter worktree is clean.

**Stage 08 developer approval (11 December 2026).** The developer states that all final verification checks were personally completed successfully, formally approves Stages 00–07 and authorizes submission to the specified independent GitHub repository. The README setup instructions, features and AI attribution were reviewed. The initial AI-generated commit and subsequent attributed commits remain in order. This approval records the developer's report; no comprehensive QA rerun was requested or performed in Stage 08. [Exact authorization](AI_PROMPTS.md#s08--final-submission)

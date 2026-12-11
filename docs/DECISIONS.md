# Decisions

| Established decision | Reason |
|---|---|
| Preserve starter and use an independent solution repository | Keep the employer baseline available for comparison. |
| Include starter, planning evidence and initial generated implementation together in commit one | Make the original AI contribution identifiable. |
| Preserve exact prompts, specifications and development rules | Support transparent attribution and review. |
| Require explicit approval before implementation | Planning and scope require review first. |
| Retain the current Node.js environment pending compatibility verification | Prior runtime checks succeeded. Fresh installation remains unverified. |

The Stage 00 technical choices have been resolved by the approvals below. Clean dependency resolution and the post-migration audit remain implementation checks.

Use the supplied [submission repository](https://github.com/Precious-gift/itcase-react-test-task.git) as the solution's `origin`. No remote was configured beforehand. The fetch and push URLs match the supplied URL. `git ls-remote origin` succeeded and returned no refs. Repository visibility was not verified.

Stage 00 historical prompt recovery is complete. The user supplied the exact Steps 00.3 and 00.4 prompts. Their archive entries cite the existing baseline reports for execution outcomes.

## Stages 01–02 decision register

The user approved the initial choices in the [Stages 01–02 prompt](AI_PROMPTS.md#s01-02--requirements-and-specification) and confirmed all outstanding technical decisions in the [Stages 03–04 prompt](AI_PROMPTS.md#s03-04--uiux-specification-and-ai-development-rules).

| Status | Decision and rationale |
|---|---|
| Approved | React 18, JS/JSX, Vite, npm, React Router DOM, Toolkit/React Redux, TanStack Query, CSS Modules, Vitest/RTL, ESLint and Prettier. Their responsibilities and package evidence are in the [specification](TECHNICAL_SPECIFICATION.md). |
| Approved | Russian responsive UI, combined immutable catalogue controls, first-colour image, minimum price across all colours, any-size stock rule. These keep display, price and availability independent. |
| Approved | URL owns colour/size, local state owns gallery/controls, Query owns API data, Redux owns cart and localStorage persists it. Derive summaries so header and cart stay consistent. |
| Approved | All sizes visible, availability-aware selection, gallery reset, one unit per add, composite identity, explicit removal, safe integer minor-unit arithmetic, no currency or inventory assumptions. Both bonuses included with SALE10 at 10%, no stacking. |
| Approved | Exact pins and four supporting dev packages, source layout, shared list lookup, static cache and manual retry. Keep setup small and avoid fetching identical entities twice. |
| Approved | Normalize invalid URLs with replace, push user choices, allow sold-out colour inspection, discard orphan size. Keep shared links predictable and history usable. |
| Approved | Versioned storage, first valid duplicate wins, skip stale or overflowing rows only after successful API validation, numeric ceiling on whole-cart units and cost. Preserve valid rows where possible. |
| Approved | Trim/case-normalize promo, round half up on subtotal, persist until removal or empty cart, keep applied code on invalid entry and show payable in header. These choices define behavior the employer left open. |
| Approved defaults | Russian decimal comma and same-tab storage ownership. If hosted, use root deployment with SPA fallback to preserve absolute image paths and direct routes. |
| Open verification | Confirm clean resolution and residual dependency advisories after migration. Verify submission repository accessibility for the intended reviewer before submission. |

## Stages 03–04 decision register

The user formally approved both stages in the [Stage 05 prompt](AI_PROMPTS.md#s05--initial-ai-generated-implementation).

| Status | Decision and rationale |
|---|---|
| Approved direction | Light minimalist design, Russian interface, system font, CSS Modules, shared header and desktop-first responsive layout. Keep emphasis on functionality, legibility and maintainability. |
| Approved layout | Responsive catalogue grid, gallery beside product information and cart lines beside summary on desktop. Stack detail and cart sections on mobile. Use existing imagery and native controls. |
| Specification detail | Use 1024 px and 640 px breakpoints, stack the cart below desktop, reserve 3:4 gallery and card image boxes, and use 44 px controls. These dimensions fit the approved layouts and support narrow-screen use. |
| Specification detail | Darken muted text from `#737373` to `#696969` because the former measures 4.35:1 on canvas. Assign distinct control borders and focus tokens and pair status colours with visible text. See the [contrast table](UI_UX_SPECIFICATION.md#design-tokens). |
| Execution gate | Use the finalized rules for implementation, verification and provenance. Stage 05 requires explicit authorization. There are no new material technical or scope decisions pending approval. |

## Stage 05 implementation details

- Rebuilt the lockfile from the approved manifest after the old CRA lock surfaced obsolete dependencies and a timed registry attempt returned stale peer metadata. Strict lock generation and installation retained every approved direct pin.
- Canonical detail URLs include the resolved colour. Size is included after successful validation against both the selected colour and the global sizes. Path changes focus the heading and initial entry keeps the skip link first in keyboard order.
- A companion Redux state tracks recovery and storage failures. Cart lines and the applied promo remain the persisted payload. The shared layout provides a single calculated summary to its cart route.
- Git checks text out with LF line endings to preserve the API's baseline bytes across platforms and match Prettier. The root commit identifies Codex as the implementation author.
- Kept the approved pins and recorded the audit's candidate updates for review. The tested app uses declarative client routes and static internal destinations. Development and preview bind to loopback, and tests run in CLI mode. See the [audit evidence](TEST_REPORT.md#stage-05-runtime-and-audit).

## Stage 06 — DEV-001

The developer discovered the colour-switch crash in translated Chrome. Codex assisted with diagnosis, the markup fix and verification. The colour label is now wrapped in a span, and size labels use a span when available and retain the strike-through element when unavailable. React can insert the selected checkmark against a button child element even if Chrome replaces text inside it. The fix keeps translation available and preserves the existing UI, accessibility and state model. [Defect and verification evidence](TEST_REPORT.md#stage-06--dev-001-browser-translation)

## Stages 06–07 — Follow-up fixes and security updates

- DEV-002 and DEV-005 keep the shared Redux-derived totals. The complete cart link label uses one keyed element. React replaces that element when the label changes, so delayed translation of the old label cannot overwrite current text. The discount amount and minus sign also render as one string.
- The supplied query functions read local fixtures with timers, so Query runs them even when the browser reports offline. Requests that reject still reach the existing retry UI and do not overwrite saved lines.
- DEV-003 uses a local ICO file served from the existing public assets directory.
- DEV-004 updates React Router DOM to 7.18.7, Vite to 7.3.8 and Vitest to 4.1.12. The lock resolves esbuild 0.28.2 within Vite's supported range. Node, React and the other direct pins stay on the existing versions. [Final audit](TEST_REPORT.md#stages-0607--final-remediation-and-qa)
- Long browser-like integration tests use a 10-second test budget after two flows exceeded the 5-second runner default under contention. The 3-second DOM wait for individual assertions remains in effect.

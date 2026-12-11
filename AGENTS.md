# Repository development rules

## Authority and execution

- Follow the [original employer brief and separately supplied submission rules](docs/baseline/ORIGINAL_ASSIGNMENT.md), then approved user scope and decisions, then the [requirements](docs/REQUIREMENTS.md), [technical specification](docs/TECHNICAL_SPECIFICATION.md), [UI specification](docs/UI_UX_SPECIFICATION.md) and [implementation plan](docs/IMPLEMENTATION_PLAN.md). Surface conflicts before making a conflicting change.
- Work in the independent solution repository. Preserve the original starter repository. Obtain explicit approval before Stage 05 begins. Follow WP 1–10 in order and verify each work package against its completion criteria. Resolve routine details within the approved specifications. Escalate material architecture, dependency or scope changes and genuine blockers. Record approved deviations and update affected documents together.

## Implementation

- Use the approved JS/JSX, React 18, Vite, npm, React Router, Redux Toolkit/React Redux, TanStack Query, CSS Modules, Vitest/Testing Library, ESLint and Prettier stack. Use the exact approved dependency pins and supporting packages in the technical specification. Verify clean resolution before accepting the new lockfile. Forced audit fixes are prohibited.
- Read catalogue data only through the supplied asynchronous API. Preserve `src/services/api.js`, its data structure and ID relationships. Never mutate returned objects or arrays, including during sorting. Keep global sizes separate from colour size IDs.
- Keep API/cache state in Query, detail variant selection in the URL, gallery and form interaction state local, and cart tuples plus applied promo in Redux with approved `localStorage` persistence. Derive cart display rows and totals from API data and cart state. Enforce composite identity, reconciliation gates and approved integer money/quantity limits.
- Use focused components and pure business utilities. Add abstractions only for a demonstrated need. Implement the approved three pages, fallback routes and both bonuses. Keep the approved feature and dependency scope.
- Handle pending, rejected, empty, invalid, unavailable, missing-image and persistence failure states where relevant. Use Russian for user-facing text and English for identifiers and technical documentation. Follow the UI specification for responsive layout, semantic controls, keyboard navigation, focus, accessible feedback and reduced motion.

## Testing and documentation

- Use the [verification report](docs/TEST_REPORT.md) for unit, component, integration and visible browser coverage. Use isolated test stores, query clients and controlled pending/rejected API mocks. Confirm retry and integrity of saved cart data across failures.
- Visibly test the specified desktop and mobile layouts and the tablet and narrow reflow checks in the UI specification. Verify keyboard focus, navigation, console, direct URLs, persistence and feedback in the production preview. Record actual commands, environments, viewports, outcomes, failures and unexecuted checks. Claim a test passed only if it ran and passed.
- Keep requirement IDs traceable through the UI criteria, work packages and tests. Record significant decisions and deviations, with rationale and approval status, in the [decision log](docs/DECISIONS.md). Update the governing specification and link to it from related documents.
- Archive exact user prompts in [AI_PROMPTS.md](docs/AI_PROMPTS.md). Record the agent, what it produced or changed, and associated commit when available. Clearly label any unavailable prompt. Keep the archive and verification report current as work progresses.

## Git, attribution and submission

- Keep planning uncommitted until the independent repository's first commit can include the initial AI-generated implementation, starter and its attribution, prompts, specifications, rules and supporting verification documentation together. Preserve that commit and record subsequent work in separate, meaningful commits.
- Distinguish the original starter, AI-generated or AI-assisted work, and genuine developer-authored changes. Never fabricate manual contributions or rewrite or squash history to conceal AI involvement.
- Keep credentials, personal information and generated dependency directories out of the submission. Submit the independent repository URL after authorization. Hosting is optional. Do not open a PR against the employer repository or push anywhere without explicit authorization. Obtain explicit approval for remote creation or a visibility change.

# Implementation sequence

Stages 00–04 are approved, including the technical decision register, [UI specification](UI_UX_SPECIFICATION.md) and [development rules](../AGENTS.md). The [Stage 05 prompt](AI_PROMPTS.md#s05--initial-ai-generated-implementation) authorizes implementation and the initial commit. Work package evidence is recorded in the [verification report](TEST_REPORT.md).

| WP | Work | Depends on | Done when |
|---|---|---|---|
| 1 | Toolchain and application foundation | Approved design, prompts and package choices | Vite entry and providers render on target Node, clean lock install and dependency tree verified. |
| 2 | Shared layout and routing | 1 | All three routes and fallback share header. Direct URLs, history, skip link and route focus work. |
| 3 | API integration and business utilities | 1 | Shared products/sizes queries, immutable transformations and integer price helpers match fixture expectations. |
| 4 | Product catalogue | 2,3 | Six cards link correctly, combined controls pass CAT-1/2 and POL-1, and loading, retry, empty and image fallback states match the UI specification. |
| 5 | Product details | 2,3 | Gallery, sizes, selection, unavailable and missing-product screens pass DET-1 and POL-2. Valid tuple ready for cart action. |
| 6 | Redux cart and persistence | 3,5 | Wire detail add to reducer. Distinct tuples, reload, validation and header summary pass CART-1/2 and DET-2. |
| 7 | Shopping cart page | 2,6 | Required fields, edits, totals and removal pass CART-3. Recovery, empty, storage and numeric limit messages are reachable and accessible. |
| 8 | Both optional features | 5–7 | Direct link, history, SALE10, rounding and persisted discount pass OPT-1/2. |
| 9 | Responsive styling and accessibility | 4–8 | Shared tokens, keyboard behavior and desktop, tablet and mobile reflow match UX-1 and QA-1 in the UI acceptance matrix. |
| 10 | Automated tests and initial verification | 1–9 | Execute TEST_REPORT matrix, record results and resolve or disclose remaining issues before initial snapshot. |

Keep planning uncommitted. The first commit must contain starter attribution, prompts, rules, planning evidence and initial AI-generated implementation together. Preserve that commit. Stage 06 developer review and later corrections use separate accurately attributed commits, including AI assistance. Stage 07 records final QA, Stage 08 submits the independent repo link, Stage 09 prepares the interview defense. Never squash away provenance.

Stages 06–07 addressed developer-reported defects and reverified the production preview and locked dependencies. The developer approved all final checks and authorized Stage 08 submission on 11 December 2026. The solution is ready for submission. [Final QA evidence](TEST_REPORT.md#stages-0607--final-remediation-and-qa)

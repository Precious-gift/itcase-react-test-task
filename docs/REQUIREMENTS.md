# Requirements and acceptance matrix

Deliver a React mini-catalogue with three shopping pages, using the supplied asynchronous data. Scope ends at a persistent cart with both employer bonuses. No checkout, backend or deployment is required.

The [original assignment](baseline/ORIGINAL_ASSIGNMENT.md) is primary. Below, § refers to its numbered sections, Terms to its separately supplied employer instructions, and S to the approved [Stages 01–02 prompt](AI_PROMPTS.md). Approved scope follows the brief, then approved specifications and plans. WP numbers refer to the [implementation plan](IMPLEMENTATION_PLAN.md). All behavior checks are future acceptance tests.

| ID | Source | Acceptance observation | WP |
|---|---|---|---|
| CAT-1 | §1 | At / each of six products shows an image, name and price. Activating a card opens that product. | 2,4 |
| CAT-2 | §1 | Search by name, filter by any colour having a size, sort ascending and descending by minimum colour price. Verify the fixture results below. | 3,4 |
| DET-1 | §2 | Show product information and selected colour details. Switch images and colours without a gallery dependency. All six global sizes appear as buttons, disabled exactly where absent from selected colour. | 5 |
| DET-2 | §2 | A valid add increases cart count by exactly one. Unknown product shows “Товар не найден” and a working link back. | 5,6 |
| CART-1 | §3 | Every page, including errors and cart, has a cart link showing total units and cost. Two units in one line count as two. | 2,6,7 |
| CART-2 | §3 | Repeat a product/colour/size and increment one line. Change any ID and create a distinct line. Edit quantity, enforce minimum one, remove explicitly, reload and restore remaining lines. | 6,7 |
| CART-3 | §3 | Each line shows colour image, product name, colour, size, unit price, quantity and extended price. Cart shows total of all lines. | 7 |
| UX-1 | §4 | Launch and navigate without uncaught runtime errors. Pending calls display loading, rejected calls show recoverable error, zero matches and zero cart lines show distinct empty states. | 2,4,5,7,10 |
| TECH-1 | Restrictions | Read catalogue entities only through api.js. Preserve relationships and original service. Global size records stay separate from colour size IDs. | 3,10 |
| SUB-1 | Submission | Deliver independent repository URL, no employer PR. Hosting optional. | submission review |
| AI-1 | Terms | Archive exact prompts, rules and specifications. First commit contains initial AI implementation. Later changes have separate commits with accurate attribution. | 10, review |
| OPT-1 | §5, approved S | Open or reload a detail URL containing valid color and size and recover both. Invalid selections resolve as specified. | 5,8 |
| OPT-2 | §6, approved S | Apply SALE10, see discount and revised payable amount, edit quantity and see both update. Invalid code gives feedback, repeated application never stacks. | 8 |
| POL-1 | S, approved choices | Russian UI, responsive pages, first colour’s first image, original default order, trimmed case-insensitive substring search. Compose search, stock and numeric sort without mutating API data. | 3,4,9 |
| POL-2 | S, approved choices | First available colour by default, otherwise first. Start without a size. Changing colour resets gallery and retains only a still-valid size. Block incomplete and unavailable combinations. | 5,8 |
| POL-3 | S, approved choices | Use decimal-string prices and integer minor units, display two decimals without currency. Guard unsafe quantities and malformed storage. No invented stock limits. | 3,6,8 |
| QA-1 | S, quality measures | Exercise keyboard, focus, accessible status, broken images, direct links, unknown routes, storage failures, mobile and desktop. Verify clean install, lint, tests, build and audit. | 9,10 |

## Fixture expectations

| Product ID | Minimum price | Colour giving minimum | Available sizes on that colour |
|---|---:|---|---|
| 1 Футболка | 120.00 | 3 серый | none |
| 2 Майка | 88.00 | 1 желтый | 1–5 |
| 3 Худи | 239.00 | 2 бежевый | 2,3,4 |
| 4 Шорты | 149.00 | 3 серый | none |
| 5 Кепка | 55.00 | 2 белый | 3 |
| 6 Пальто | 499.00 | 1 черный | none on either colour |

Default IDs 1,2,3,4,5,6. Ascending 5,2,1,4,3,6. Descending 6,3,4,1,2,5. Stock alone returns 1–5. Search “ КА ” with stock and ascending gives 5,2,1. Clearing controls restores API order.

Product 3 colour 2 has one image. On product 2, changing yellow size 3 to blue clears size, while size 2 survives. Product 6 allows browsing but no add. Add (1,1,1) twice and (1,2,1) and (1,1,2) once each. Expect three lines, four units and 494.00 before discount, including after reload. At /products/999 and /products/abc expect the exact missing-product message and catalogue link. An unrelated path gets the generic page-not-found view.

[Read-only data source](../../starter/src/services/api.js) · [Technical contracts](TECHNICAL_SPECIFICATION.md) · [UI acceptance matrix](UI_UX_SPECIFICATION.md#acceptance-matrix) · [Verification scope](TEST_REPORT.md)

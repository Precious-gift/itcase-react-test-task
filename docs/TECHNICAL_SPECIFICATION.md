# Technical specification

The [requirements matrix](REQUIREMENTS.md) identifies employer obligations and approved product choices. The [decision register](DECISIONS.md) records technical approval. The [UI specification](UI_UX_SPECIFICATION.md) governs presentation and interaction details. Stage 05 requires explicit authorization.

## Dependencies and migration

Approved exact pins. Earlier manifest checks covered published compatibility declarations for the pinned versions. Package resolution, transitive engines, installed behavior and audit results require a fresh lock and installation on Node 24.11.1.

| Technology and pin | Purpose | Published compatibility relevant here |
|---|---|---|
| react / react-dom 18.3.1 | Components, JSX and createRoot in StrictMode. Plain JavaScript keeps the starter language. | DOM requires React ^18.3.1 |
| react-router-dom 7.9.6 | Declarative browser routes, links and search parameters | React/DOM >=18, Node >=20 |
| @reduxjs/toolkit 2.11.0 / react-redux 9.2.0 | Small shared cart reducer, provider and subscriptions | Both accept React 18. Toolkit accepts React Redux 9. Binding accepts Redux 5. |
| @tanstack/react-query 5.90.10 | Share asynchronous API results, pending/error status and retries | React 18 or 19 |
| vite 7.3.1 | Development server, production bundling and built-in CSS Modules for scoped styles | Node ^20.19 or >=22.12 |
| vitest 4.0.18 | Same transform pipeline for unit and DOM tests | Node 24 accepted, Vite ^6 or ^7 |
| @testing-library/react 16.3.0 | Assert rendered controls through user-facing roles | React/DOM 18 or 19, DOM testing library ^10, Node >=18 |
| eslint 9.39.1 / prettier 3.6.2 | Catch JS mistakes and standardize formatting independently | ESLint accepts Node >=21.1, Prettier >=14 |
| npm 11.7.0 | Retain baseline package manager and reproducible lockfile | Historically observed with target Node |

The approved supporting development packages are @vitejs/plugin-react 5.1.1 for JSX/Fast Refresh (Vite 7 peer), @testing-library/dom 10.4.1 for the RTL peer, jsdom 27.2.0 for a browser-like Vitest environment (accepts Node 24), and eslint-plugin-react-hooks 7.0.1 for hook rules (ESLint 9 peer). Use JSX parser options in flat ESLint config. No gallery, money or persistence package.

Once implementation is approved, change only the solution manifest, remove react-scripts, eject, CRA ESLint presets and unused CRA settings. Configure root index.html with lang=ru, charset, viewport, title and module entry. Keep public/images at origin root. Generate the new lock with npm install --package-lock-only --strict-peer-deps, then npm ci --strict-peer-deps and npm ls --all. Check engine warnings and resolve conflicts explicitly. Verify dev, tests, preview and audit before accepting pins. Original audit: 9 low, 59 moderate, 35 high, 9 critical = 112 findings. Replacement changes the dependency graph. Inspect residual advisories, affected paths and available compatible updates, record findings and re-test reviewed changes. No forced audit fixes.

## Source tree

```text
src/
  main.jsx                         createRoot and providers
  app/
    App.jsx                        BrowserRouter and nested routes
    Layout.jsx                     header, navigation, main and Outlet
    store.js                       configureStore, preload and subscribe
    queryClient.js                 one QueryClient
    Layout.module.css
  pages/
    CataloguePage.jsx
    ProductPage.jsx
    CartPage.jsx
    NotFoundPage.jsx
  features/
    catalogue/
      queries.js                   useProducts and useSizes
      catalogue.js                 search, stock, minimum price and sort
      CatalogueControls.jsx
      ProductCard.jsx
      Catalogue.module.css
    product/
      selection.js                 URL validation and colour transitions
      VariantPicker.jsx
      Gallery.jsx
      Product.module.css
    cart/
      cartSlice.js                 addOne, setQuantity, remove, setPromo
      selectors.js                 join variants, derive lines and totals
      persistence.js               validated versioned storage
      useCartSummary.js            cart query state, recovery and shared summary
      CartLine.jsx
      PromoForm.jsx
      Cart.module.css
  shared/
    money.js                       parse, round and format
    ProductImage.jsx               accessible fallback
    StatusMessage.jsx              loading, retry and empty feedback
    ErrorBoundary.jsx              unexpected render failure
  services/api.js                  original asynchronous service
  styles/index.css                 defaults, typography, focus and breakpoints
  test/
    renderApp.jsx                  fresh store, query client and memory router
    shoppingFlow.test.jsx          route, persistence and promo integration
```

Place unit and component tests beside their modules as `<module>.test.js` or `<module>.test.jsx`. Use `index.html`, `vite.config.js` (also Vitest config), `eslint.config.js` and `.prettierrc.json` at the root. Pages orchestrate queries and feature controls. Shared components contain no cart or catalogue policy.

## Routes, data and state

Mount Redux Provider and QueryClientProvider once. Layout hosts / (catalogue), /products/:productId (details), /cart and * (generic “Страница не найдена” with home link). Use real links for cards, home and cart. Direct links and back/forward re-derive the view from the current location. Production hosts must serve index.html for unknown application paths while serving real assets normally. Assume root deployment because the API uses absolute /images paths. Hosting remains optional.

Use ['products'] → getProducts() and ['sizes'] → getSizes(). Share these two caches across routes. Find details by exact String(product.id) equality after a successful product-list response. Missing ID differs from rejected lookup data. Static API supports staleTime Infinity, gcTime five minutes and retry false. Offer explicit refetch on rejection. Start sizes only where needed for labels/options. Retain settled data during background refresh. No per-product cache or copied catalogue in Redux.

Catalogue controls belong to the mounted page. Filter by trimmed Russian lowercase name substring and any colour with nonempty sizes, then stable-sort a copy by numeric minimum of all colour prices. Default preserves source order. Cards use first image of first colour, independently of minimum price. See fixture outputs in REQUIREMENTS.md.

On details render name, brand, selected variant description, price and images. Derive selection directly from searchParams. A single canonical decimal color ID matching this product restores that colour, including a sold-out colour for viewing. Absent, repeated or invalid colour falls back to first available, else first listed. Restore size only with an explicit valid colour and a single matching available size ID. Otherwise omit size. Keep all global sizes visible and disable those absent. Normalize known parameters once after successful data load with replace only if different, preserving unrelated parameters. A user click pushes one URL update for both fields. Back/forward reads that URL. No mirrored selection state or reciprocal effects. Key gallery by product and colour so image index starts at zero on each change. Use native thumbnail buttons only when multiple images exist. Add validates current tuple and adds one.

## Cart and money

Redux state example: `{cart:{lines:[{productId:1,colorId:2,sizeId:3,quantity:1}],promo:null}}`. promo accepts null or SALE10. Equality uses all three numeric IDs. addOne increments or appends, setQuantity accepts a positive safe integer, remove deletes the tuple, setPromo replaces the single code. Reject invalid edits with a field message and preserve prior quantity. Disable decrement at one. Validate add/edit before dispatch against current data and projected totals. Reducer enforces tuple and integer invariants. Select lines and promo from Redux. A pure summary selector accepts cart, products and sizes, joins by IDs and yields display rows, aggregate units, subtotal, discount and payable. Header and cart use the same calculation. Never persist labels, price snapshots, totals or images.

Store version 1 at itcase.cart.v1 with {version:1,lines,promo}. Read once at store creation inside try/catch. Wrong envelope/version or malformed JSON starts empty. Validate integer fields, reject invalid rows, keep first valid occurrence of each tuple. After API success reconcile against product/colour/available size and global size IDs, skipping stale or overflowing rows with a visible notice. Never discard rows or overwrite saved data during pending or rejected queries. Enable writes after successful reconciliation, on cart changes only, including empty cart. Catch blocked reads, quota and write failures, retain in-memory shopping and disclose when reload persistence is unavailable. Display loading/error in header for unresolved nonempty cart totals.

Parse decimal strings by splitting validated digits and two fractional digits, calculate in integer hundredths. Use BigInt intermediates to check projected aggregate quantity and subtotal against Number.MAX_SAFE_INTEGER before conversion to Number. A single line of unit price p>0 permits at most floor((MAX_SAFE_INTEGER − other lines’ subtotal)/p), also bounded by remaining aggregate quantity capacity. Apply both guards to add, edits and restoration. This is an arithmetic ceiling. Display integer quotient and zero-padded two-digit remainder with Russian decimal comma, no currency symbol.

Line sum = unit price × quantity. Subtotal = sum of line sums. Normalize entered code with trim and uppercase, persist the applied code across reloads, and clear it on explicit removal or when the cart becomes empty. An invalid attempt gives Russian inline feedback and leaves an existing valid code intact. Round 10% once on subtotal, half up, using integer division (subtotal + 5n) / 10n with BigInt operands. Payable = max(0, subtotal − discount). Header cost equals payable, cart shows subtotal, discount and payable. Example: two black shirts at 123.00 and a white cap at 55.00 give 301.00, 30.10 and 270.90. Synthetic rounding check: 0.05 gives 0.01 discount.

## User feedback and accessibility

Show Russian loading text in a status region, a retry action on API failure, a clear-filters action for empty results and a catalogue link for an empty cart. Missing product uses “Товар не найден” with catalogue link. Keep navigation accessible in route-level error boundaries, with a reload/home fallback for unexpected root render errors. Catch async errors in Query or event handlers. For broken images render meaningful product/colour alt text or a labelled placeholder without retry loops. Sold-out colours remain viewable, with unavailable sizes and add disabled.

Use header/nav/main landmarks, one descriptive page heading, real labelled inputs, fieldsets for related controls, native buttons and links, aria-pressed for selected buttons, visible focus and text availability cues. Announce status and validation messages, associate errors with fields, move focus to the new page heading on route navigation. Reflow grids and cart rows into a single column on narrow screens. Keep labels, controls and totals visible without horizontal scrolling. The [verification plan](TEST_REPORT.md) defines observable checks.

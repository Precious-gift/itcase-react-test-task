# ITCase React mini catalogue

A Russian-language storefront with a searchable catalogue, product variants and a persistent cart. The original ITCase asynchronous pseudo-API supplies all product data. [Original assignment and starter attribution](docs/baseline/ORIGINAL_ASSIGNMENT.md)

## Run locally

Use Node.js 24.11.1 and npm 11.7.0. From the solution repository:

```sh
npm ci --strict-peer-deps
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). To check the production output, run `npm run build` and then `npm run preview`, and open [http://localhost:4173](http://localhost:4173).

| Command | Purpose |
|---|---|
| `npm run dev` or `npm start` | Start Vite development server |
| `npm run lint` | Run ESLint |
| `npm test -- --run` | Run the Vitest suite once |
| `npm run format` | Format code with Prettier, respecting the API and provenance exclusions |
| `npm run build` | Produce the static bundle in `dist/` |
| `npm run preview` | Serve the production bundle locally |
| `npm audit` | Check the locked dependency tree |

## Review the shopping flow

1. In the catalogue, combine a name search, **В наличии** and ascending or descending price. The price shown on a card is the lowest among all colours.
2. Open a product, switch photos, select a colour and choose an available size. Use [this direct variant URL](http://localhost:5173/products/2?color=1&size=3) to check shared links and try navigating back and forward after changing colour.
3. Add the variant twice, then add a different size or colour. Open the cart and edit or remove a line. Apply `SALE10`, compare the payable amount with the header and reload.

## Architecture

- `src/app/` provides routing, shared navigation, the query cache and Redux store. Route pages compose components in `src/features/`.
- `src/features/catalogue/` uses the original product and size queries. Pure catalogue helpers compose filters and sort a fresh array.
- `src/features/product/selection.js` validates variant IDs and generates canonical query parameters. The gallery keeps its image index local and resets on colour changes.
- `src/features/cart/` stores variant tuples and the applied promo. Cart rows and totals are derived from the original data. Storage writes for restored carts wait until both queries can validate the saved lines.
- `src/shared/money.js` handles integer hundredths, the 10% half-up discount and decimal-comma formatting. `src/styles/index.css` supplies tokens shared by CSS Modules.

Cart persistence is scoped to the browser origin. Values display two decimal places without a currency symbol. Deployment is optional. A static host needs a root deployment with an SPA fallback for direct links and direct serving of real image assets. The approved dependency pins have outstanding advisories documented with their affected packages and available updates. [Test report](docs/TEST_REPORT.md)

Codex produced the Stage 05 implementation. The initial Git commit captures it along with the original attribution, approved specifications and exact prompts. [Requirements](docs/REQUIREMENTS.md) · [Technical specification](docs/TECHNICAL_SPECIFICATION.md) · [UI specification](docs/UI_UX_SPECIFICATION.md) · [Decisions](docs/DECISIONS.md) · [AI prompt archive](docs/AI_PROMPTS.md)

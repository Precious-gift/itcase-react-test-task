# UI/UX specification

Use a light, minimalist storefront with a Russian interface. Use CSS Modules for component styles and shared global CSS custom properties for the palette, typography, spacing and focus. The [requirements](REQUIREMENTS.md) define acceptance, and the [technical specification](TECHNICAL_SPECIFICATION.md) defines data and state behavior.

## Design tokens

| Token | Value and use |
|---|---|
| `--canvas`, `--surface` | `#F5F5F5` page background, `#FFFFFF` cards, panels and inputs. |
| `--text`, `--on-primary` | `#171717` text, links and primary button fill, `#FFFFFF` primary button text. |
| `--muted` | `#696969` secondary text on canvas, surface and neutral hover. |
| `--success`, `--error`, `--warning` | `#15803D`, `#B91C1C`, `#854D0E` for status text on canvas or white surface. Pair each with explicit text. |
| `--border`, `--control-border` | `#D4D4D4` decorative panels and separators, `#858585` interactive control edges. |
| `--hover`, `--primary-hover` | `#EDEDED` neutral control hover, `#333333` primary hover with white text. Keep availability status on the white card, outside the hovered area. |
| `--disabled-bg`, `--disabled-text` | `#E5E5E5` fill and `#595959` text for disabled buttons. Avoid opacity. |
| `--focus` | `#1D4ED8` 2 px focus-visible outline, offset 2 px onto the surrounding light surface. Keep outlines clear of clipping. |

WCAG 2.2 contrast calculations use sRGB relative luminance. The target is ≥4.5:1 for regular text and ≥3:1 for active control edges and focus against their surroundings. The original muted `#737373` gives 4.35:1 on canvas and 4.74:1 on white. Use `#696969` throughout for consistent legibility. The approved green stays on canvas or white, where it meets the target. [WCAG 2.2](https://www.w3.org/TR/WCAG22/#contrast-minimum) · [Non-text contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast)

| Foreground | On canvas | On white | Other intended pairing |
|---|---:|---:|---|
| Text | 16.44:1 | 17.93:1 | 15.31:1 on neutral hover |
| Muted | 5.04:1 | 5.49:1 | 4.69:1 on neutral hover |
| Success / error / warning | 4.60 / 5.93 / 6.28:1 | 5.02 / 6.47 / 6.85:1 | |
| Control border | 3.38:1 | 3.69:1 | 3.15:1 on neutral hover |
| Focus | 6.15:1 | 6.70:1 | 5.72:1 on neutral hover |
| White button text | | | 17.93:1 on primary, 12.63:1 on primary hover |
| Disabled text | | | 5.56:1 on disabled fill |

Use `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. Body and controls use 16 px / 1.5, secondary text 14 px / 1.5, H1 32 px / 1.2 (26 px on mobile), H2 20 px / 1.3. Use weight 600 for headings, selected labels and payable totals. Use spacing of 4, 8, 12, 16, 24 and 32 px. Use 8 px control and 12 px panel radii, white surfaces and 1 px borders. Primary buttons are filled, secondary buttons outlined, and text links visibly underlined. Keep pressed, current and disabled states distinguishable by text, shape or decoration as well as colour. Use at most 120 ms background/border transitions and turn them off for `prefers-reduced-motion: reduce`.

Use a centred container with a maximum content width of 1200 px, with gutters shown below. The gallery and catalogue image boxes use a 3:4 aspect ratio, thumbnails and cart images use 1:1. Gallery thumbnails are 52 px square, cart images 72 px on desktop and 56 px below 1024 px. Use `object-fit: contain` on a light background to keep the full product visible. Reserve the same box for a labelled «Фото недоступно» placeholder when an image is missing or fails. Keep the destination or thumbnail action usable and avoid an error retry loop.

## Layout and shared navigation

| Viewport | Gutter / gap | Catalogue | Product details | Cart |
|---|---|---|---|---|
| Desktop `≥1024 px` | 32 / 24 px | Three-column grid, controls in one row | Equal gallery and information columns | Flexible lines column and 320 px summary |
| Tablet `640–1023 px` | 24 / 16 px | Two columns, controls may wrap | Two columns, controls wrap | Stack lines above summary |
| Mobile `<640 px` | 16 / 12 px | One column, stacked controls | Stack gallery above information | Stack sections, line controls wrap below item information |

Every route uses a shared header, `nav` and `main`. Show real links «Каталог» and «Корзина» with `aria-current="page"` on the exact current destination, and allow the navigation to wrap. Display both the total quantity and payable amount in the cart link, for example «Корзина · 4 шт. · 494,00». Show `0 шт. · 0,00` for a known empty cart. For restored lines awaiting validation, show «Корзина · Загрузка…» or «Корзина · Не удалось загрузить» if totals fail to resolve. Keep the link available and offer retry on the cart page. Use the same summary in both places and two decimal places with a decimal comma, without a currency symbol.

Provide a visible-on-focus «Перейти к содержанию» skip link to `main`. Give each route one H1, including fallback routes. On a client-side path change, focus its H1 (`tabIndex=-1`) including when navigating back or forward. Keep that heading mounted when data settles, updating its text as needed. Keep focus on the active control during query-string changes, filter changes, background refreshes and cart updates. When a focused action disappears, move focus to the nearest surviving action or the section heading. Keep DOM and tab order aligned with reading order and use native Enter/Space behavior. Route API failures leave navigation usable, and unknown routes show «Страница не найдена» and a catalogue link. Use the technical specification’s fallback for unexpected render failures.

## Catalogue `/`

Wireframe: header → «Каталог» → [«Поиск по названию» | «В наличии» | «Сортировка по цене»] → card grid or feedback. On mobile, controls appear in that order above the single-column grid.

- Use a labelled search input, native checkbox with a clickable label, and a labelled native select with «По умолчанию», «По возрастанию» and «По убыванию». Apply all controls together on change. Default is API order, and clearing controls restores it. Search is a trimmed, case-insensitive name substring. Stock means any colour has a size. Sort stably by numeric minimum among all colours.
- Each card is one link with the product name as its accessible name. Show the first image of the first colour, name, «от» plus minimum price and «В наличии» or «Нет в наличии». Sold-out cards remain navigable. Leave the availability text readable on the white surface during hover.
- Initial pending shows «Загрузка товаров…» in a status region. Failed initial load shows «Не удалось загрузить товары» and «Повторить». Disable duplicate retry while fetching. Preserve settled content and current filters during a refresh, with a retry message if it fails. Zero filtered matches show «Товары не найдены» and «Сбросить фильтры», which resets all three controls and returns focus to search when the action disappears. An empty API list shows «В каталоге пока нет товаров».

## Product details `/products/:productId`

Wireframe: header → «Назад в каталог» → product H1 → [main image and thumbnails | brand, selected description and price → colour → size → add button and feedback]. On mobile, the same content follows that order vertically.

- A native thumbnail button selects each image, with names such as «Фото 2 из 3». Give the active thumbnail a visible outline and `aria-pressed="true"`. Show thumbnails only when the selected colour has multiple images. Wrap the thumbnail row. Describe the main image with the product and colour, plus view information when known. Button names supply the meaning for thumbnail images. Reset to the first image when product or colour changes, including history navigation.
- Use separate «Цвет» and «Размер» fieldsets. Colour buttons show the name, selected outline and a visible check indicator with `aria-pressed`; sold-out colours are still selectable and labelled «Нет в наличии». Render all six global sizes as separate buttons, with an outline and check indicator when selected. Unavailable sizes use native `disabled`, a visible strike-through and a group note explaining the strike-through. Include unavailability in the size’s accessible name.
- Derive colour and size from the URL. Default to the first available colour, otherwise the first listed, with no size selected. Restore a valid explicit colour, including sold-out colours, and restore size only when valid for that colour. Keep a size on colour change only if still valid. Replace non-canonical known parameters after successful load, preserving unrelated parameters. Push one history entry per user selection and restore from the URL on back/forward.
- «В корзину» is disabled until a valid pair is selected. Show «Выберите размер» when selection is incomplete, «Нет доступных размеров для этого цвета» for a sold-out colour and «Товар закончился» for a fully unavailable product. It remains possible to browse its images and colours. On success, add exactly one, keep button focus and announce «Товар добавлен в корзину» with the updated quantity. A rejected numeric-limit add leaves the current cart intact and shows «Достигнут допустимый предел корзины» by the action.
- Pending shows «Загрузка товара…». An API rejection shows a retry action, with loaded content retained during background refresh. After successful product lookup data, a missing product displays «Товар не найден» and «Назад в каталог».

## Cart `/cart`

Wireframe: header → «Корзина» → [cart lines | «Итого» summary]. On tablet and mobile, the summary follows the lines, each line reflows with quantity, line total and remove below its image and information.

- Each line shows the selected colour’s first image, product name, colour, size, «Цена за шт.», labelled quantity, «Сумма» for the line subtotal and «Удалить». Use variant-specific accessible names on repeated actions. Quantity uses «−» and «+» buttons and an editable integer field with a numeric input hint. Commit typed edits on Enter or blur. Decrement stops at one. Invalid input restores the prior quantity and shows associated error text. Reaching an arithmetic ceiling disables increment and explains the limit. Explicit removal deletes the tuple and announces it. Move focus to the next remove action, the preceding row’s action, or the empty-cart heading.
- Under «Итого», show «Промежуточный итог», a labelled «Промокод» form with «Применить», the applied code and «Удалить промокод» when applicable, «Скидка» when applicable, and emphasized «К оплате». `SALE10` applies 10% once, normalizes typed case and whitespace, persists until removal or empty cart, and is recalculated on quantity edits. Invalid entry shows «Промокод недействителен» at the field while retaining any applied code. Announce successful application/removal and the updated payable total.
- A known empty cart shows «Корзина пуста» and «Перейти в каталог». Restored unresolved lines show «Загрузка корзины…» or «Не удалось загрузить корзину» and «Повторить» after rejection. Keep saved lines intact and withhold unresolved totals or editing controls until reconciliation succeeds. If recovery drops unusable saved rows, show «Некоторые сохранённые позиции недоступны и были удалены». If storage access fails, show «Не удалось сохранить корзину. После обновления изменения могут пропасть» for write failures or «Не удалось восстановить корзину» for read failures. Keep the current session usable.

## Accessibility and interaction checks

Use `lang="ru"`, semantic headings, lists for cards and cart lines, form labels, and buttons with explicit types. Each interactive target is at least 44 × 44 CSS px, including the checkbox label region. Let grids, controls and long amounts wrap without horizontal scrolling at 320 CSS px. Make selected states visible without colour, associate inline errors and helper text with their controls, and use `aria-invalid` on invalid fields. Use a persistent polite status region for loading and successful actions and an alert for newly surfaced blocking errors. Avoid duplicate announcements from the header. Use meaningful product/colour alt text for informative images and empty alt for thumbnails or repeated imagery whose adjacent text supplies the same information.

## Acceptance matrix

| Requirement | Observable acceptance |
|---|---|
| CAT-1, CAT-2, POL-1 | Six cards render in source order. Product 1 shows «от 120,00» and «В наличии». Stock alone shows five. Search « КА » with stock and ascending sort yields IDs 5, 2, 1. Reset restores 1–6. Check both numeric sort orders against the fixture. Card activation works by keyboard. |
| DET-1, DET-2, POL-2 | Six size buttons per colour, with only available sizes enabled. Changing product 2 from yellow to blue clears size 3 and retains size 2 in separate trials. Gallery resets and product 3's single-image colour has no thumbnail controls. Product 6 is browsable with add disabled. Valid add reports success and increases count by one. Both `/products/999` and `/products/abc` show «Товар не найден» and a working back link. |
| CART-1, CART-2, CART-3, POL-3 | Add `(1,1,1)` twice and `(1,2,1)` and `(1,1,2)` once. Verify three distinct lines with all required fields, four units and `494,00` in cart and header, including after reload. Decrement stops at one, invalid or overflowing edits preserve totals, and explicit removal updates both views. |
| OPT-1 | `/products/2?color=1&size=3` restores both values, including on reload. A repeated `color` or orphan `size` is normalized via replace, unrelated parameters survive, and back/forward restores selection. |
| OPT-2 | At subtotal `301,00`, ` sale10 ` yields discount `30,10` and payable `270,90` in summary and header. Repeat application and invalid input preserve the single discount. Edit quantity, reload, remove the code and empty the cart to verify recalculation and persistence rules. |
| UX-1, QA-1 | Delay/reject API, retry, produce no matches and empty cart, fail an image and block storage. Verify distinct feedback, usable navigation and preservation of unresolved rows. At 1280, 768, 375 and 320 CSS px check layout and `scrollWidth <= clientWidth`, then test visible focus, tab order, field labels, announcements and reduced motion. |

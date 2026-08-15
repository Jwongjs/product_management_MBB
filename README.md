# Product Management App

A small React app for maintaining a product list. It has the following functionalities such as create & update products, adjust quantities, and remove a product once its quantity reaches zero.

## Run

```bash
npm install
npm run dev
```

```bash
npm test          # unit tests (Vitest)
npm run typecheck # tsc --noEmit
npm run lint      # oxlint
npm run build
```

## Stack

- React 19 (function components + hooks only)
- TypeScript in `strict` mode, with no `any` and no non-null assertions
- Vite (build tool / dev server)
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Vitest for unit tests
- In-memory state only, with no backend or persistence

## Assumptions

The brief leaves several things open. Hence, these are the calls I made and the reasoning
behind each one. 

| Question | What I assumed |
|---|---|
| Who uses this? | An internal back-office maintainer. "Product Maintenance" reads like enterprise CRUD language rather than a storefront, so I've assumed a single user with no roles and no login. |
| What refers to a "product"?| A stock line with a count that depletes, rather than a configured banking product with rates and eligibility rules. I leaned the sample rows towards the cards-domain analogues where that kind of depletion could happen: card stock at a personalisation bureau, fulfilment consumables, a rewards redemption catalogue. I kept the application itself generic though, with no product codes, rates or effective dates, since theming it around the domain felt like over-fitting something the brief didnt mention. |
| Where does data live? | In memory, via `useReducer` + Context. I seeded five sample products so the screens aren't empty on first load, which does mean nothing survives a refresh. |
| What fields? | `{ id, name, category, description, price, quantity, imageUrl }`. Name and quantity are the required core. I added category and price so the form covers a genuine mix of input types (text, select, textarea, number) with real validation on each. Description and image are optional and carry no rules. Products without an image fall back to a tile generated from the name, so there shouldn't be a blank box or a broken image anywhere. |
| Which screen does what? | Products is a **read-only catalog**: browse as a grid or a table, sort, search, and open any product for its full detail in a modal; Maintenance is the **working surface**: create, edit, adjust quantity, remove, with search and pagination over the list. |
| How do the two views connect? | Header tabs rather than a router. With two views and no deep-linking requirement, a routing dependency didn't seem worth it, and tabs have a benefit of keeping each view's local state (sort, layout, search) intact when switching between them. |
| TypeScript or JavaScript? | TypeScript in `strict` mode, with no `any` and no non-null assertions. |

## Architecture

```
src/
├── types.ts    the shared domain vocabulary
├── __tests__/  every unit test, one file per module
├── state/      productsReducer.ts, every product rule, pure and unit-tested
│               ProductsProvider.tsx, useReducer + Context
├── hooks/      useProducts.ts, the single access point into that state
├── lib/        validateProduct.ts, sortProducts.ts, searchProducts.ts,
│               tile.ts, styles.ts …
└── components/ AppHeader, ConfirmRemoveDialog
    ├── maintenance/  MaintenanceView, ProductForm, ImageDropZone,
    │                 CurrentProducts, CurrentProductRow
    ├── listing/      ProductListing (grid or table), ProductCard, ProductRow,
    │                 ProductDetailDialog
    └── shared/       Modal, Pagination, SearchField, QuantityStepper,
                      OutOfStockBadge, FieldError
```

One-way dependency: components call into state, instead of the other way around.

- Components (`components/`) read state and call intents like `incrementQuantity`. They hold no business rules of their own.
- State (`state/`, `lib/`) has no idea components, the DOM, or React rendering exist. It just takes data in and returns data out.

## Tests

```bash
npm test
```

**63 tests, 4 pure modules.** 

| Module | Tests | Covers |
|---|---|---|
| Reducer | 22 | Quantity floor, removable-at-zero guard, immutability of updates |
| Validator | 19 | Duplicate-name detection, numeric limits on price and quantity |
| Sort comparator | 11 | Every ordering shared by both views |
| Search filter | 11 | What a query does and doesn't match |

*All run under npm test*

**4 different checks (including one test)**
Each checks have their own purpose, as shown below:

| Check | Command | Catches |
|---|---|---|
| Typecheck | `npm run typecheck` | Type mismatches |
| Lint | `npm run lint` | Unused/unreachable code |
| Test | `npm test` | Wrong business logic |
| Build | `npm run build` | Compile/bundle failures |

**Two things the tests caught:**

- **Price-rounding bug.** `Math.round(10.005 * 100) / 100` rounds down to `10.00`, since `10.005` isn't exact in binary floating point. Fixed with an exponent shift instead.
- **A wrong assumption of mine.** Expected a search query to match 3 products; it correctly matched 2. Code was right, my expectation wasn't.

**Not covered by automation:**

- Component/render behaviour (no jsdom, no Testing Library)
- End-to-end flows (no backend or persistence to integrate against)

So I tried closing that gap by testing it manually: running the app and walking both views (create, edit, adjust quantity, remove, search, page, open a detail) before submission.

## Out of scope

Deliberately not built, may be considered as future implementations.

- **Authentication and roles.** One user, no access control as of now.
- **A database.** There's nothing to store to currently. All state lives in memory for the session and is gone on refresh.
- **Dark mode.** For additional user preference settings.
- **Toast notifications.** Saving navigates to the Products view where the result is
  already visible in current state.
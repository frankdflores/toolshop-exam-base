# Prompt 06 — Functional implementation (Exercise 2.2)

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| AI tool | Claude Code (VS Code extension), model Claude Opus 5.5 |
| Exam exercise | Exercise 2.2 — Functional implementation (+ §2.1 line numbers, AI usage table) |

## Prompt (verbatim)

> Please implement with all previous considerations 2.2 Functional Implementation filling Implementation checklist also save the evidence with the HTML report: screenshot in `evidence/report.png` and Include the AI usage — manual adjustments

## What the AI did

1. Implemented the §2.1 design: `testIdAttribute: 'data-test'` in `playwright.config.ts`, Page Objects
   in `src/pages/` (`BasePage`, `HomePage`, `ProductPage`, `CartPage`, `LoginPage`, `CheckoutPage`),
   data in `src/data/` (`products.ts`, `productApi.ts`), fixtures in `tests/fixtures.ts`, and the
   TC01/TC02 specs with one `test.step()` per §1.1 step.
2. Ran `npm run typecheck` + `npx playwright test tests/cart tests/checkout` and fixed each failure
   after probing the live site:
   - Search wait timed out → the UI sends `QUERY /products/search` with the term in the body (no `?q=`).
   - `add-to-cart` disabled → "Pliers" was **out of stock** (`in_stock: false`). The **student chose**
     to discover the first in-stock search result from the API at run time.
   - `country` is a `<select>` → `selectOption({ label })`.
   - Cart rows not rendered in 5 s → `openCart()` waits for `GET /carts/{id}`.
   - `proceed-3` disabled → required `house_number` field added to the address dataset.
3. Final result: **2 passed**, green on 3 runs in a row. `npm run typecheck` clean.
4. Took the HTML report screenshot → `evidence/report.png`.
5. Updated `SUBMISSION.md`: §2.1 table with real `file:line` + design decisions, §2.2 checklist,
   execution output, report checkbox, AI usage table (5 rows). Aligned §1.1 TC01/TC02 with
   `{productName}` (first in-stock product) and `house_number`.

## Files created / changed

```
playwright.config.ts                                     (testIdAttribute)
src/pages/{BasePage,HomePage,ProductPage,CartPage,LoginPage,CheckoutPage}.ts   (new)
src/data/{products,productApi}.ts                        (new)
tests/fixtures.ts                                        (new)
tests/cart/TC01-search-and-add-to-cart.spec.ts           (implemented)
tests/checkout/TC02-checkout-authenticated-user.spec.ts  (implemented)
evidence/report.png                                      (new)
SUBMISSION.md                                            (§1.1 alignment, §2.1, §2.2, AI usage)
evidence/prompts/06-functional-implementation-2-2.md     (new)
evidence/README.md                                       (index row added)
```

## Manual review / adjustments by the student

- Chose the "first in-stock product from the API" approach when "Pliers" was out of stock.
<!-- Add anything else you checked or changed after the AI output. -->

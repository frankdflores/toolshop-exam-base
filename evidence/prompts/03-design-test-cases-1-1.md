# Prompt 03 — Test case design (Exercise 1.1)

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| AI tool | Claude Code (VS Code extension), model Claude Opus 5.5 |
| Exam exercise | Exercise 1.1 — Test case design |

## Prompt (verbatim)

> Please read SUBMISSION.md and update Exercice 1.1 Test case design update the fields to have 3 TCs with required fields and steps and expectations

## What the AI did

1. Read `SUBMISSION.md`, `EXAM.md` and the `spec-requirements-standard` skill (rules Q1–Q13).
2. Asked about the scope of TC03. The draft said "quantity > 1" with type "negative". The student chose
   **quantity 2, type boundary**, traced to REQ-1.
3. Got the expected price from the API (`GET /products/search?q=Pliers`): "Pliers" = 12.01.
4. Ran a read-only Playwright probe against the live site (no login, no order) to confirm the
   `data-test` ids and exact texts: `search-caption` = "Searched for: Pliers", the toast
   "Product added to shopping cart.", the cart `product-quantity` / `product-price` / `line-price` /
   `cart-total` values, and quantity 2 → `$24.02`.
5. Filled TC01 (search + add to cart), TC02 (authenticated checkout) and TC03 (quantity 2) with:
   requirement, objective, type, priority/suite, automation, provisioned preconditions,
   classified test data, postconditions, and one action with an exact expected result per step.

## Files created / changed

```
SUBMISSION.md                                   (§1.1 TC01–TC03 completed)
evidence/prompts/03-design-test-cases-1-1.md    (new)
evidence/README.md                              (index row added)
```

## Points to verify manually

- The TC02 checkout texts ("you are already logged in", "Payment was successful",
  "Thanks for your order! Your invoice number is INV-…") and the address/payment `data-test` ids
  come from knowledge of Toolshop. The probe did not run them because it does not create orders.
  Confirm them when implementing TC02.

## Manual review / adjustments by the student

<!-- Fill in: what you checked or changed after the AI output, or "None". -->

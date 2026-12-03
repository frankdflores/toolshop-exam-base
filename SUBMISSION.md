# Submission — Web Automation Final Exam

| Field | Value |
|---|---|
| Student | `Frank Danny Flores Choque` |
| Date | `2026-12-03` |
| Branch | `exam/flores-danny` |
| Pull Request | `<URL of the PR to anaelince/toolshop-exam-base>` |
| AI tool(s) used | `Claude` |
| Guide prompt used | `<none / Guide Prompt 1 / Guide Prompt 2 / both>` |

> Complete **every** section. Delete the `<...>` placeholder text.
> Anything not in this file or in the repository is not graded.

---

## Exercise 1 — Test analysis and design (45%)

### 1.1 Test case design (20%)

At least 2 TCs: one per requirement. Copy the block for each TC.

> Notation: `data-test` ids are written in backticks (e.g. `search-query`). Values in braces
> (`{unitPrice}`) are **captured** once and reused. Paths are relative to `BASE_URL`.
> Expected prices are never hardcoded: they come from the API
> `GET /products/search?q=Pliers` (on 2026-12-03 the product "Pliers" = `12.01`).

#### TC01 — `Search "Pliers" and add it to the cart`

| Field | Content |
|---|---|
| Requirement | REQ-1 Search and cart — the product, quantity and price shown in the cart are correct |
| Objective | Verify that an anonymous user can find "Pliers" with the search, add 1 unit, and see the correct name, quantity, unit price and total in the cart |
| Type | positive |
| Priority / Suite | High / smoke |
| Automation | Automatable — `tests/cart/TC01-search-and-add-to-cart.spec.ts` |
| Preconditions | P1: anonymous session with an empty cart — provisioned by a fresh browser context (test scope). P2: the product "Pliers" exists in the catalogue — read-only shared reference data, read from the API before the UI steps |
| Test data | Search term `Pliers` (Reference, dataset) · product name `Pliers` (Reference) · quantity `1` (Reference) · `{unitPrice}` = `price` of the product named exactly `Pliers` in `GET /products/search?q=Pliers` (Reference, API discovery) · `{searchResults}` = the `name` list from the same API call |
| Postconditions | The cart holds 1 × Pliers only inside this browser context. The context is discarded at the end of the test, so no cleanup is needed and nothing is shared with other tests |

| # | Step (one action) | Expected result (exact and verifiable) |
|---|---|---|
| 1 | Open `/` | The search box `search-query` is visible and the cart badge `cart-quantity` is not shown (empty cart) |
| 2 | Type `Pliers` in `search-query` | `search-query` has the value `Pliers` |
| 3 | Click Search (`search-submit`) | `search-caption` has the text `Searched for: Pliers`, and the `product-name` cards equal `{searchResults}` (4 products) |
| 4 | Click the card whose `product-name` is exactly `Pliers` | The URL matches `/product/{id}`, `product-name` = `Pliers`, `unit-price` = `{unitPrice}`, and `quantity` = `1` |
| 5 | Click Add to cart (`add-to-cart`) | The toast `Product added to shopping cart.` is visible and `cart-quantity` = `1` |
| 6 | Click the cart icon (`nav-cart`) | The URL is `/checkout` and the cart has exactly 1 row |
| 7 | Read the cart row | `product-title` = `Pliers`, `product-quantity` = `1`, `product-price` = `${unitPrice}`, `line-price` = `${unitPrice}`, `cart-total` = `${unitPrice}` |

#### TC02 — `Authenticated user completes the checkout`

| Field | Content |
|---|---|
| Requirement | REQ-2 Checkout — an authenticated user completes the purchase flow from the cart to the order confirmation |
| Objective | Verify that a logged-in customer can go from a cart with 1 product through sign-in, billing address and payment to an order confirmation with an invoice number |
| Type | positive |
| Priority / Suite | High / smoke |
| Automation | Automatable — `tests/checkout/TC02-checkout-authenticated-user.spec.ts` |
| Preconditions | P1: the customer is logged in — provisioned through the UI at `/auth/login` with credentials from `.env` (test scope). P2: the cart holds 1 × Pliers — provisioned through the UI (search → add to cart, the same as TC01 steps 1–5) inside the same test, so TC02 does not depend on TC01 |
| Test data | Email `process.env.CUSTOMER_EMAIL` and password `process.env.CUSTOMER_PASSWORD` (Secret, env — never written in code) · product `Pliers` with `{unitPrice}` from the API (Reference, discovery) · billing address: street `Test street 98`, city `Vienna`, state `Vienna`, country `Austria`, postcode `1010` (Transactional, dataset — only typed if the field is empty) · payment method `Cash on Delivery` (value `cash-on-delivery`) (Reference) |
| Postconditions | 1 new order/invoice `{invoiceNumber}` exists for the shared customer account and the cart is empty. The customer API cannot delete orders, so this is accepted as a residual state (see the risk in T8). No other data is changed |

| # | Step (one action) | Expected result (exact and verifiable) |
|---|---|---|
| 1 | Open `/auth/login` | The `email`, `password` and `login-submit` elements are visible |
| 2 | Fill `email` and `password` with the env credentials and click `login-submit` | The URL is `/account` and `page-title` = `My account` |
| 3 | Search `Pliers`, open the product named exactly `Pliers`, and click `add-to-cart` (P2) | The toast `Product added to shopping cart.` is visible and `cart-quantity` = `1` |
| 4 | Click the cart icon (`nav-cart`) | The URL is `/checkout`, `product-title` = `Pliers`, and `cart-total` = `${unitPrice}` |
| 5 | Click Proceed to checkout (`proceed-1`) | The sign-in step shows `you are already logged in` (no login form) |
| 6 | Click Proceed to checkout (`proceed-2`) | The billing address form is visible (`street`, `city`, `state`, `country`, `postal_code`) |
| 7 | Fill each empty address field with the dataset value and click `proceed-3` | The payment step is visible with the `payment-method` select |
| 8 | Select `cash-on-delivery` in `payment-method` | `payment-method` has the value `cash-on-delivery` and `finish` is enabled |
| 9 | Click Confirm (`finish`) | `payment-success-message` = `Payment was successful` |
| 10 | Click Confirm (`finish`) again | The order confirmation shows `Thanks for your order! Your invoice number is {invoiceNumber}`, where `{invoiceNumber}` matches `/INV-\d+/`, and `cart-quantity` is no longer shown |

#### TC03 — `Add "Pliers" with quantity 2 to the cart`

| Field | Content |
|---|---|
| Requirement | REQ-1 Search and cart — quantity > 1: the cart quantity and price are correct for more than one unit |
| Objective | Verify that when 2 units of "Pliers" are added in one action, the cart shows quantity 2 and a line total and cart total of exactly 2 × the unit price (no rounding error) |
| Type | boundary (first value above the default quantity of 1) |
| Priority / Suite | Medium / regression |
| Automation | Automatable — can be added as `tests/cart/TC03-add-product-with-quantity-two.spec.ts` |
| Preconditions | P1: anonymous session with an empty cart — fresh browser context (test scope). P2: the product "Pliers" exists — read-only reference data from the API |
| Test data | Search term `Pliers` (Reference) · quantity `2` (Reference, boundary) · `{unitPrice}` from `GET /products/search?q=Pliers` (Reference, API discovery) · `{expectedTotal}` = `(2 × {unitPrice}).toFixed(2)` (derived; on 2026-12-03 = `24.02`) |
| Postconditions | The cart holds 2 × Pliers only inside this browser context. The context is discarded, so no cleanup is needed |

| # | Step (one action) | Expected result (exact and verifiable) |
|---|---|---|
| 1 | Open `/` | `search-query` is visible and `cart-quantity` is not shown |
| 2 | Type `Pliers` in `search-query` | `search-query` has the value `Pliers` |
| 3 | Click Search (`search-submit`) | `search-caption` = `Searched for: Pliers` |
| 4 | Click the card whose `product-name` is exactly `Pliers` | `product-name` = `Pliers`, `unit-price` = `{unitPrice}`, and `quantity` = `1` |
| 5 | Click Increase quantity (`increase-quantity`) once | `quantity` has the value `2` |
| 6 | Click Add to cart (`add-to-cart`) | The toast `Product added to shopping cart.` is visible and `cart-quantity` = `2` |
| 7 | Click the cart icon (`nav-cart`) | The URL is `/checkout` and the cart has exactly 1 row |
| 8 | Read the cart row | `product-title` = `Pliers`, `product-quantity` = `2`, `product-price` = `${unitPrice}`, `line-price` = `${expectedTotal}`, `cart-total` = `${expectedTotal}` |

### 1.2 Initial script audit (25%)

List **each** problem separately. Categories: Selector · Synchronization · Assertion · Coverage · Configuration · Structure/Maintainability.

| ID | Line(s) | Category | Problem found | Why it can make the test fail (risk) | Severity (High/Medium/Low) |
|---|---|---|---|---|---|
| P01 | 10 | Selector | `button.btn-secondary` is a Bootstrap style class, not an identifier. On the home page it matches **2** buttons: the "Filters" toggle (`data-test="filters"`) and Search (`data-test="search-submit"`) | **Fails today:** strict mode violation at `click()`. Any new button that uses the same theme class breaks it again. If Playwright were non-strict, it would click "Filters" and never search | High |
| P02 | 9 | Selector | `input.form-control` is a generic Bootstrap class that every text input on the site uses (search, login, address, quantity…) | Unique on the home page only by chance (count = 1). A new input (newsletter, header search) causes a strict mode violation or types `Pliers` in the wrong field | High |
| P03 | 14 | Selector | `.card` + `.first()` selects by **position** and style class, not by the product name `Pliers` | The first card is "Combination Pliers", which is **out of stock**: its `add-to-cart` button is `disabled`, so line 18 times out. Any change to sort order, stock or the catalogue changes which product the test opens | High |
| P04 | 12, 16, 20 | Synchronization | Fixed sleeps with `waitForTimeout(3000/2000/2000)` instead of waiting for a UI state or network response | +7 s on every run even when the page is ready. When the API is slower than the sleep, the next step acts on stale state (P05). Playwright's auto-waiting is bypassed | High |
| P05 | 14 | Synchronization | There is no wait for the search **results** before clicking. The home page already shows 9 `.card` elements before the search finishes | If the search response arrives after the 3 s sleep, `.card.first()` clicks a home page product instead of a search result. The test then validates the wrong product without noticing | High |
| P06 | 22–23 | Assertion | `expect(await locator.textContent()).toBe('1')` reads the badge **once** and asserts on a plain string. It is not a web-first assertion and does not retry | The cart badge updates asynchronously after the add-to-cart API call. If it is not rendered yet, `textContent()` returns `null`/old text and the test fails (or passes on a stale value). `toHaveText('1')` retries until it matches | High |
| P07 | 22–23 | Coverage | Only the cart **badge count** is checked. The test never opens the cart to check the product name, quantity and price | REQ-1 ("product, quantity and price shown in the cart are correct") is not covered. A wrong product or wrong price in the cart would still pass | High |
| P08 | 7–18 | Assertion / Coverage | No intermediate assertions: home page loaded, `Searched for: Pliers` shown, the right product page opened, the "Product added to shopping cart." toast | When something breaks, the failure appears steps later with a misleading message (as in P03: the timeout on line 18 hides that the wrong product was opened) | Medium |
| P09 | 7 | Configuration | Absolute URL `https://practicesoftwaretesting.com/` hardcoded instead of `page.goto('/')` with `baseURL` from `playwright.config.ts` / `.env` | The test cannot run against another environment (local, staging) without editing code. It ignores `BASE_URL` | Medium |
| P10 | 9 | Configuration / Data | Test data inline (`'Pliers'`, `'1'`) and no expected price at all. Nothing comes from a dataset or the API | The expected values cannot be reused or changed in one place. The price cannot be validated deterministically | Medium |
| P11 | 9, 10, 18, 22 | Selector | No locator uses the app's test contract. Toolshop exposes `data-test` (`search-query`, `search-submit`, `add-to-cart`, `cart-quantity`), and `testIdAttribute` is not set in the config | CSS/ID selectors are tied to styling and markup, so a redesign breaks them. `getByTestId` / `getByRole` are stable and readable | Medium |
| P12 | 6–24 | Structure / Maintainability | One flat test: no TC ID in the title, no `test.step()`, no Page Object, locators repeated inline, no `describe` | Reports are hard to read and trace to REQ-1. Every UI change must be fixed in each test that copies these selectors | Low |

**Result of running the initial script** (`npm run test:legacy`, 2026-12-03, Chromium):

```text
Running 1 test using 1 worker

  ✘  1 [chromium] › tests/legacy/initial-script.spec.ts:6:1 › User can add a product to cart (3.0s)

  1) [chromium] › tests/legacy/initial-script.spec.ts:6:1 › User can add a product to cart

    Error: locator.click: Error: strict mode violation: locator('button.btn-secondary') resolved to 2 elements:
        1) <button type="button" data-test="filters" ... class="btn btn-secondary d-block d-md-none btn-block mb-3">…</button>
           aka locator('button').filter({ hasText: 'Filters' })
        2) <button type="submit" data-test="search-submit" class="btn btn-secondary">Search </button>
           aka locator('[data-test="search-submit"]')

       9 |   await page.locator('input.form-control').fill('Pliers');
    > 10 |   await page.locator('button.btn-secondary').click();
      11 |
      12 |   await page.waitForTimeout(3000);

        at tests/legacy/initial-script.spec.ts:10:46

  1 failed
    [chromium] › tests/legacy/initial-script.spec.ts:6:1 › User can add a product to cart
```

**Summary:** 0 passed / 1 failed. The test stops at **line 10** (P01, strict mode violation).
Even with that fixed, a manual check of the live site shows it would still fail at **line 18**.
`.card.first()` opens "Combination Pliers", which is out of stock, so `#btn-add-to-cart` is
disabled and the click times out (P03).

---

## Exercise 2 — Strategy and implementation (55%)

### 2.1 Solution proposal (20%)

One row per problem in table 1.2 (same ID).

| ID | Recommended technical solution | Playwright API / technique | Where it is applied (file:line) |
|---|---|---|---|
> The code is not written yet. The last column names the planned file and member. Line numbers
> will be added after the implementation (§2.2).

| ID | Recommended technical solution | Playwright API / technique | Where it is applied (file:line) |
|---|---|---|---|
| P01 | Find the Search button by its test id, not by the Bootstrap class. The `data-test` value is unique, so there is no strict mode violation | `getByTestId('search-submit')` (with `testIdAttribute: 'data-test'`) | `src/pages/HomePage.ts` → `searchSubmit` |
| P02 | Find the search box by its test id, so it cannot match any other `form-control` input | `getByTestId('search-query')`, then `fill()` + `toHaveValue('Pliers')` | `src/pages/HomePage.ts` → `searchInput` |
| P03 | Pick the product by its **exact name** instead of by position. The test opens "Pliers", never "Combination Pliers" | `getByTestId('product-name').filter({ hasText: /^\s*Pliers\s*$/ })` + `toHaveText('Pliers')` on the product page | `src/pages/HomePage.ts` → `productByName()` · `tests/cart/TC01-search-and-add-to-cart.spec.ts` (step 4) |
| P04 | Remove every `waitForTimeout`. Wait on a network response or a UI state, and let Playwright's auto-waiting handle the clicks | `page.waitForResponse()`, `expect().toBeVisible()` / `toHaveURL()` / `toHaveText()` | `src/pages/HomePage.ts` → `submitSearch()` · TC01 + TC02 specs (every step) |
| P05 | Wait for the **search results**, not for a fixed time. First wait for the `/products/search?q=Pliers` response, then check the caption and the card list before clicking | `waitForResponse(r => r.url().includes('/products/search'))` + `expect(searchCaption).toHaveText('Searched for: Pliers')` + `expect(productNames).toHaveText(searchResults)` | `src/pages/HomePage.ts` → `submitSearch()` · `tests/cart/TC01-search-and-add-to-cart.spec.ts` (step 3) |
| P06 | Replace the one-time read with a web-first assertion that retries until the badge updates | `await expect(page.getByTestId('cart-quantity')).toHaveText('1')` | `src/pages/BasePage.ts` → `cartBadge` · TC01 step 5, TC02 step 3 |
| P07 | Open the cart and check product, quantity, unit price, line price and total. Expected prices come from the API, not from a literal | `getByTestId('nav-cart').click()`, `toHaveURL(/\/checkout/)`, `toHaveCount(1)`, `toHaveText()` on `product-title`, `product-quantity`, `product-price`, `line-price`, `cart-total` | `src/pages/CartPage.ts` · `tests/cart/TC01-search-and-add-to-cart.spec.ts` (steps 6–7) |
| P08 | Add one assertion after **every** step, so a failure shows the step that broke. Group the actions with `test.step()` | `test.step()` + `toBeVisible()`, `toHaveText()`, `toHaveURL()` (home loaded, caption, product page, toast, cart) | `tests/cart/TC01-search-and-add-to-cart.spec.ts` · `tests/checkout/TC02-checkout-authenticated-user.spec.ts` |
| P09 | Use relative paths. The host comes from `baseURL`, which reads `BASE_URL` from `.env` | `page.goto('/')` through `BasePage.navigate()`; `use.baseURL` in the config | `src/pages/BasePage.ts` → `navigate()` · `playwright.config.ts` (`use.baseURL`) |
| P10 | Move the reference data into a dataset. Read the expected price from the API before the UI steps. Credentials come only from `.env` | `request.get('/products/search?q=Pliers')` (`APIRequestContext`) inside a fixture; `process.env.CUSTOMER_EMAIL` / `CUSTOMER_PASSWORD` | `src/data/products.ts` · `src/data/productApi.ts` → `getUnitPrice()` · `tests/fixtures.ts` → `unitPrice` |
| P11 | Use the app's `data-test` contract for every locator. Fall back to role, label or placeholder only when there is no test id | `testIdAttribute: 'data-test'` + `getByTestId()`; `getByRole('alert')` for the toast | `playwright.config.ts` (`use.testIdAttribute`) · all `src/pages/*.ts` |
| P12 | Split the code into Page Objects, inject them with fixtures, and put each TC in its own spec. Titles start with the TC ID and the flow is split into `test.step()` | `test.extend<Fixtures>()`, `test.describe()`, `test.step()`, POM classes that extend `BasePage` | `src/pages/` · `tests/fixtures.ts` · `tests/cart/TC01-…spec.ts` · `tests/checkout/TC02-…spec.ts` |

**Design decisions** (folder structure, Page Objects, fixtures, data and credential handling):

- **Folder structure.** `src/pages/` holds the Page Objects, `src/data/` holds the test data and
  the API helper, `tests/fixtures.ts` holds the fixtures, and `tests/{feature}/TC{NN}-{name}.spec.ts`
  holds the specs. This keeps the fixed spec paths from the exam and splits the code into *where
  things are* (POM), *what data is used* (data) and *what is verified* (spec).
- **Page Objects.** There is one class per screen: `HomePage`, `ProductPage`, `CartPage`,
  `LoginPage` and `CheckoutPage`. Each one extends `BasePage` (`navigate()`, `cartBadge`,
  `navCart`). Locators are `get` properties, so they are built after `this.page` is set. Page
  Objects contain locators and actions only, never `expect()`. Assertions stay in the spec, where
  they map to the expected results in §1.1. If the cart UI changes, only `CartPage.ts` changes.
- **Fixtures.** `tests/fixtures.ts` extends `test` to inject the Page Objects and the discovered data
  (`unitPrice`, `searchResults`). Specs import `test`/`expect` from this file. This removes the setup
  code that each spec would repeat, and each fixture gets a fresh page per test.
- **Locator strategy.** `testIdAttribute: 'data-test'` is set in `playwright.config.ts`. The order of
  preference is `getByTestId` → `getByRole` / `getByLabel` / `getByPlaceholder`. CSS is used only
  when there is no other option, and then with a comment. The product is picked by its exact name,
  never by position.
- **Synchronization.** There is no `waitForTimeout`. The search waits for its API response
  (`waitForResponse`). Everything else uses auto-waiting and web-first assertions (`toHaveURL`,
  `toHaveText`, `toBeVisible`) after each navigation or action.
- **Test data.** Reference data (search term, product name, quantity, billing address, payment
  method) lives in `src/data/products.ts`. The expected price is **never hardcoded**. It is read from
  `GET /products/search?q=Pliers` at run time and formatted with `toFixed(2)`. Derived values (line
  price and total) are calculated from it.
- **Credentials.** They are read from `process.env.CUSTOMER_EMAIL` / `CUSTOMER_PASSWORD`, which
  `dotenv` loads from `.env` (not committed). There are no literals in the code.
- **Independence.** Every test gets a new browser context, so each one starts with an empty
  anonymous cart. TC02 logs in and builds its own cart instead of depending on TC01, so both tests
  can run alone or with `fullyParallel: true`. The order that TC02 creates on the shared account
  cannot be deleted through the customer API, so it is accepted and documented as residual state
  (T8).

### 2.2 Functional implementation (35%)

| TC | Spec file | Status |
|---|---|---|
| TC01 | `tests/cart/TC01-search-and-add-to-cart.spec.ts` | `<passes / fails>` |
| TC02 | `tests/checkout/TC02-checkout-authenticated-user.spec.ts` | `<passes / fails>` |

**Implementation checklist** (mark with `x`):

- [ ] No `waitForTimeout` in my code
- [ ] `getByTestId` / `getByRole` / `getByLabel` / `getByPlaceholder` locators (CSS only when justified with a comment)
- [ ] Web-first assertions (`await expect(locator)...`) — no `expect(await ...textContent())`
- [ ] TC01 validates **product, quantity and price** in the cart
- [ ] TC02 reaches the **order confirmation** and validates it
- [ ] After every navigation I assert that the page loaded
- [ ] Credentials read from `.env` / `process.env`, not written in code
- [ ] Tests are independent (each one can run on its own)
- [ ] `npm run typecheck` with no errors

**Execution evidence** (`npx playwright test tests/cart tests/checkout`):

```text
<paste the full command output here — it must show the tests passing>
```

HTML report: screenshot in `evidence/report.png` — [ ] included

### AI usage — manual adjustments

In addition to the `// AI-ADJUSTMENT:` comment in each spec, summarize here:

| # | What the AI suggested | What was wrong / why it did not work | What you adjusted manually |
|---|---|---|---|
| 1 | `<...>` | `<...>` | `<...>` |
| 2 | | | |

<!-- If you did not use AI, write: "No AI was used." -->

---

## Theory section (complementary)

Answer in your own words, 2 to 5 lines per question. Where it applies, use an example from the
initial script or from your implementation.

**T1. Auto-waiting.** Which checks (*actionability checks*) does Playwright run before executing
a `click()`? Why does that make `waitForTimeout()` unnecessary?

> Answer:

**T2. Web-first assertions.** What is the difference between
`expect(await locator.textContent()).toBe('1')` and `await expect(locator).toHaveText('1')`?
Which one reduces flakiness, and why?

> Answer:

**T3. Locators.** Rank from most to least recommended and justify:
`locator('.card').first()` · `getByRole('button', { name: 'Add to cart' })` ·
`getByTestId('add-to-cart')` · `locator('//div[3]/button')`.
When is it acceptable to use CSS or XPath?

> Answer:

**T4. Strict mode.** What is a *strict mode violation* in Playwright? Explain why it happens when
running the initial script and how you fixed it.

> Answer:

**T5. Network vs. UI synchronization.** When would you use `page.waitForResponse()` and when a
UI assertion (`toBeVisible`, `toHaveURL`, `toHaveCount`)? Give an example in Toolshop.

> Answer:

**T6. Page Object Model.** What should a Page Object contain and what should it not contain (for
example, assertions)? What concrete benefit does it give if the cart UI changes?

> Answer:

**T7. Fixtures.** What advantage do Playwright *fixtures* have over `beforeEach`/`afterEach`?
Describe a fixture with *setup* and *teardown* that would be useful for these tests (for example,
for the cart).

> Answer:

**T8. Independence and test data.** Everyone uses the same `customer@…` account and tests run in
parallel (`fullyParallel: true`). What risk does this create for the cart and the checkout? Why
should the expected price and the credentials not be *hardcoded* in the test, and where would you
get the expected price from deterministically?

> Answer:

**T9. API for setup.** How would you use the Toolshop API (Swagger) to make TC02 faster and more
stable? Which part of the flow must still be validated through the UI?

> Answer:

**T10. Responsible AI usage.** Name two risks of accepting AI-generated automation code without
review, and how you detected or mitigated them in this exam.

> Answer:

---

## Final comments (optional)

`<known limitations, improvements you would make with more time, difficulties you faced>`

---
paths:
  - "playwright.config.ts"
  - "package.json"
  - ".env.example"
---

# Playwright Configuration (Toolshop exam)

## `playwright.config.ts` settings

| Setting | Value | Notes |
|---------|-------|-------|
| `testDir` | `./tests` | All spec files live here |
| `baseURL` | `process.env.BASE_URL ?? 'https://practicesoftwaretesting.com'` | `.env` loaded by `dotenv` at the top of the config |
| `fullyParallel` | `true` | Tests must be independent |
| `retries` | `2` on CI, `0` local | Do not rely on retries to pass |
| `workers` | `1` on CI | |
| `trace` | `on-first-retry` | |
| `screenshot` | `only-on-failure` | |
| `reporter` | `html` (`open: 'never'`) + `list` | HTML report at `playwright-report/` → screenshot to `evidence/report.png` |
| Browsers | chromium only | |
| `testIdAttribute` | not set yet | Toolshop uses `data-test` → add `testIdAttribute: 'data-test'` under `use` before using `getByTestId` |

Any config change must be justified in `SUBMISSION.md` (commit type `chore(config)`).

## Environment variables (`.env`, never committed)

`BASE_URL` · `API_URL` · `CUSTOMER_EMAIL` · `CUSTOMER_PASSWORD`

## npm scripts

| Script | Command | Use |
|--------|---------|-----|
| `test` | `playwright test` | Full run |
| `test:headed` | `playwright test --headed` | Debug with visible browser |
| `test:ui` | `playwright test --ui` | UI mode |
| `test:legacy` | `playwright test tests/legacy` | Run the legacy script (audit input) |
| `typecheck` | `tsc --noEmit` | Run after every code change |
| `report` | `playwright show-report` | Open last HTML report |

Graded run: `npx playwright test tests/cart tests/checkout`.

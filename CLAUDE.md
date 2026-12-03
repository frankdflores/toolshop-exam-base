# Toolshop Exam — Claude Code Configuration

Playwright + TypeScript final exam against Toolshop (<https://practicesoftwaretesting.com>,
API <https://api.practicesoftwaretesting.com>). Tasks: `EXAM.md` · Deliverable: `SUBMISSION.md` ·
Setup and submission rules: `README.md`.

## Skills (`.claude/skills/`)

AI Automation SDLC standards, migrated from the Kiro meta-prompts in the web-automation course
(`docs/skills/*-prompt.md`). Invoke a sub-skill directly for targeted work; use the hub for everything.

| Skill | Governs |
|---|---|
| `automation-architect` | Hub — full pipeline ("apply architecture"), structure check, scaffold, git, docs sync, TC lifecycle |
| `ui-pom-standard` | Page Object structure |
| `ui-locator-wait-standard` | Locator hierarchy, uniqueness, actions, waits, polling |
| `spec-code-standard` | Imports, fixtures, credentials in specs |
| `spec-organisation-standard` | Spec location, naming, TC IDs, `test.step()` |
| `spec-quality-lifecycle-standard` | TC lifecycle orchestrator: preconditions, assertions, anti-flakiness |
| `spec-requirements-standard` | TC specification quality (Exercise 1.1) |
| `spec-data-standard` | Test data isolation, sourcing, environments |
| `api-setup-teardown-standard` | API layer for setup/teardown (optional here) |
| `git-workflow-docs-standard` | Branch, commits, push, PR, docs sync |
| `framework-reference` | Loads all `.claude/rules/` framework references at once |

Path-scoped rules in `.claude/rules/` load automatically when matching files are touched.
A PostToolUse hook (`.claude/hooks/docs-sync-on-push.cjs`) warns after `git push` if
`SUBMISSION.md` or `evidence/report.png` look stale.

## Project overrides

The skills were written for a multi-site reference framework. In this repo these rules
**take precedence** over any conflicting path, naming, import or git convention in a skill:

- **Do not modify `tests/legacy/initial-script.spec.ts`** — it is audit input. Report its problems; never auto-fix it.
- **Spec locations are fixed:** `tests/cart/TC01-search-and-add-to-cart.spec.ts` and
  `tests/checkout/TC02-checkout-authenticated-user.spec.ts`. Convention: `tests/{feature}/TC{NN}-{name}.spec.ts`.
  Do not move specs into `tests/ui/{suite}/…`.
- **TC IDs:** two digits (`TC01`); test titles `TC01 - <expected behaviour>`.
- **Single site, no `sites/{site}/` layers.** Optional folders: `src/pages/` (Page Objects, `BasePage`),
  `src/data/` (test data), `tests/fixtures.ts` or `src/fixtures/index.ts` (fixtures), `src/api/` (API layer).
- **Imports:** no path aliases configured → relative imports are fine. `test`/`expect` come from the
  fixtures file if one exists, otherwise from `@playwright/test`.
- **Credentials:** from `process.env.CUSTOMER_EMAIL` / `process.env.CUSTOMER_PASSWORD` — never literals.
- **Locators:** Toolshop exposes `data-test` → set `testIdAttribute: 'data-test'` in `playwright.config.ts`
  and prefer `getByTestId`, then role / label / placeholder.
- **Waits:** `page.waitForTimeout()` is forbidden. Synchronise on UI state or network responses.
- **Assertions:** web-first only (`toBeVisible`, `toHaveText`, `toHaveURL`, …).
- **AI usage:** each spec keeps an `// AI-ADJUSTMENT: ...` comment describing what was fixed manually.
- **Docs:** "docs sync" means `SUBMISSION.md` (Exercises 1–2, theory, execution output) and
  `evidence/report.png`. There is no `docs/wiki/` or `docs/test-cases/`; TC specs go in `SUBMISSION.md` §1.1.
- **Verify** with `npm run typecheck` and `npx playwright test tests/cart tests/checkout`.

## Git

- Branch `exam/<lastname>-<firstname>` on the student's fork; never push to `main`.
- Commits: `type(scope): description` — `feat` · `fix` · `refactor` · `chore` · `docs`; lowercase, imperative, no trailing period.
- PR to `anaelince/toolshop-exam-base:main`, title `[Final Exam] Lastname Firstname`, template body.
  **Open the PR only when the user explicitly asks** (window 09:45–10:00). It is never merged.
- Never commit `.env`, `node_modules/`, `test-results/`, `playwright-report/`.

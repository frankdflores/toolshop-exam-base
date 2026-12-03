---
paths:
  - "package.json"
  - "package-lock.json"
  - "tsconfig.json"
---

# Tech Stack (Toolshop exam)

## Dependencies

| Dependency | Version | Impact on rules |
|------------|---------|-----------------|
| `@playwright/test` | ^1.64.1 | `test.step()` ✅ · native tag option ✅ · `getByTestId` + `testIdAttribute` ✅ |
| `typescript` | ^7.0.2 | strict mode · ES2022 target |
| `dotenv` | ^18.0.8 | `.env` loaded in `playwright.config.ts` |
| Node.js | `@types/node` ^26 | |

## TypeScript compiler settings (`tsconfig.json`)

| Setting | Value | Why it matters for skills |
|---------|-------|--------------------------|
| `target` | `ES2022` | `useDefineForClassFields: true` — Page Object locators MUST be `get` properties |
| `module` / `moduleResolution` | `NodeNext` | |
| `strict` | `true` | No implicit any |
| `noEmit` | `true` | Type-check only (`npm run typecheck`) |
| `include` | `playwright.config.ts`, `tests/**/*.ts`, `src/**/*.ts` | New code in `src/` is type-checked |
| `paths` | not defined | No path aliases — relative imports are allowed |

## Playwright version compatibility

| API / Feature | Min version | Used by |
|---------------|-------------|---------|
| `test.step()` | 1.22 | `spec-organisation-standard` R5 |
| `test()` tag option `{ tag: [] }` | 1.42 | `spec-organisation-standard` |
| `getByRole` / `getByLabel` / `getByTestId` · `testIdAttribute` | 1.27 | `ui-locator-wait-standard` R1 |
| `expect.poll` `intervals` · `toPass` | 1.29 | `ui-locator-wait-standard` R17 |
| `locator.pressSequentially()` | 1.38 | `ui-locator-wait-standard` R9 |

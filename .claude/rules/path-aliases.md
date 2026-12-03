---
paths:
  - "src/**/*.ts"
  - "tests/**/*.ts"
  - "tsconfig.json"
---

# Import Policy (Toolshop exam)

`tsconfig.json` defines **no** `paths`, so relative imports (`../src/pages/HomePage`) are
allowed and `spec-code-standard` R1 (PATH_ALIASES_ON_ALL_IMPORTS) is suspended.

If aliases are added later, use this map (mirrors the reference framework, without the
`sites/` layer) and re-enable R1:

| Alias | Resolves to |
|-------|-------------|
| `@pages/*` | `src/pages/*` |
| `@data/*` | `src/data/*` |
| `@fixtures` | `tests/fixtures.ts` or `src/fixtures/index.ts` |
| `@api/*` | `src/api/*` |

Adding aliases is a `chore(config)` change and must be explained in `SUBMISSION.md`.

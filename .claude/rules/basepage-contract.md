---
paths:
  - "src/pages/**/*.ts"
  - "src/fixtures/**/*.ts"
  - "tests/fixtures.ts"
---

# BasePage Contract

Page Objects are optional in this exam. If you create them, they follow this contract.

## Source: `src/pages/BasePage.ts`

```typescript
import { Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /** Exposes the underlying Playwright Page for fixtures that need to pass it to another PO. */
  get currentPage(): Page {
    return this.page;
  }

  async navigate(path: string = '/'): Promise<void> {
    await this.page.goto(path);
  }
}
```

## Rules derived from this contract

- All Page Objects extend `BasePage`
- **No constructor override** and **no `navigate()` override**
- `navigate()` takes a relative path — `baseURL` comes from `playwright.config.ts`
- Locators are `get` properties, NOT constructor fields — ES2022 `useDefineForClassFields: true`
  runs field initializers before `super()` assigns `this.page`
- No `expect()` inside Page Objects — assertions belong in specs

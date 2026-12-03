import { Locator, Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /** Exposes the underlying Playwright Page for fixtures that need to pass it to another PO. */
  get currentPage(): Page {
    return this.page;
  }

  async navigate(path: string = '/'): Promise<void> {
    await this.page.goto(path);
  }

  /** Cart badge in the navbar — only rendered when the cart is not empty. */
  get cartBadge(): Locator {
    return this.page.getByTestId('cart-quantity');
  }

  get navCart(): Locator {
    return this.page.getByTestId('nav-cart');
  }

  /** Opens the cart and waits until its content is loaded (`GET /carts/{id}`), not for a fixed time. */
  async openCart(): Promise<void> {
    const cartLoaded = this.page.waitForResponse(
      (res) => /\/carts\/[\w-]+$/.test(res.url()) && res.request().method() === 'GET' && res.ok(),
    );
    await this.navCart.click();
    await cartLoaded;
  }
}

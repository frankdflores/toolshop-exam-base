import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  get searchInput(): Locator {
    return this.page.getByTestId('search-query');
  }

  get searchSubmit(): Locator {
    return this.page.getByTestId('search-submit');
  }

  get searchCaption(): Locator {
    return this.page.getByTestId('search-caption');
  }

  get productNames(): Locator {
    return this.page.getByTestId('product-name');
  }

  /** Card title whose text is exactly `name` (not "Combination Pliers", "Long Nose Pliers"…). */
  productByName(name: string): Locator {
    return this.productNames.filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) });
  }

  async typeSearch(term: string): Promise<void> {
    await this.searchInput.fill(term);
  }

  /**
   * Submits the search and waits for the search API response, not for a fixed time.
   * The UI sends an HTTP `QUERY /products/search` with the term in the body (not `?q=` in the URL).
   */
  async submitSearch(term: string): Promise<void> {
    const response = this.page.waitForResponse(
      (res) =>
        res.url().includes('/products/search') &&
        (res.request().postData() ?? res.url()).includes(term) &&
        res.ok(),
    );
    await this.searchSubmit.click();
    await response;
  }

  async openProduct(name: string): Promise<void> {
    await this.productByName(name).click();
  }
}

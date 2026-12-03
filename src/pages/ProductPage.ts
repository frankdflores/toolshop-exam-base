import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  get productName(): Locator {
    return this.page.getByTestId('product-name');
  }

  get unitPrice(): Locator {
    return this.page.getByTestId('unit-price');
  }

  get quantity(): Locator {
    return this.page.getByTestId('quantity');
  }

  get increaseQuantity(): Locator {
    return this.page.getByTestId('increase-quantity');
  }

  get addToCartButton(): Locator {
    return this.page.getByTestId('add-to-cart');
  }

  get addedToast(): Locator {
    return this.page.getByRole('alert').filter({ hasText: 'Product added to shopping cart.' });
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }
}

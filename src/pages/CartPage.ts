import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/** Checkout wizard step 1 (cart) plus the "Proceed" buttons of the following steps. */
export class CartPage extends BasePage {
  get productTitles(): Locator {
    return this.page.getByTestId('product-title');
  }

  get productQuantity(): Locator {
    return this.page.getByTestId('product-quantity');
  }

  get productPrice(): Locator {
    return this.page.getByTestId('product-price');
  }

  get linePrice(): Locator {
    return this.page.getByTestId('line-price');
  }

  get cartTotal(): Locator {
    return this.page.getByTestId('cart-total');
  }

  get proceedFromCart(): Locator {
    return this.page.getByTestId('proceed-1');
  }

  get proceedFromSignIn(): Locator {
    return this.page.getByTestId('proceed-2');
  }

  get proceedFromAddress(): Locator {
    return this.page.getByTestId('proceed-3');
  }

  get alreadyLoggedInMessage(): Locator {
    return this.page.getByText(/you are already logged in/i);
  }
}

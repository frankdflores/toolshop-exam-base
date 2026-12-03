import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { BillingAddress } from '../data/products';

/** Checkout wizard steps 3 (billing address) and 4 (payment) + order confirmation. */
export class CheckoutPage extends BasePage {
  addressField(name: keyof BillingAddress): Locator {
    return this.page.getByTestId(name);
  }

  get paymentMethod(): Locator {
    return this.page.getByTestId('payment-method');
  }

  get finish(): Locator {
    return this.page.getByTestId('finish');
  }

  get paymentSuccessMessage(): Locator {
    return this.page.getByTestId('payment-success-message');
  }

  get orderConfirmation(): Locator {
    return this.page.getByText(/Thanks for your order! Your invoice number is/);
  }

  /**
   * The address is pre-filled from the customer profile; only empty fields are typed so the
   * profile data is not overwritten.
   */
  async fillEmptyAddressFields(address: BillingAddress): Promise<void> {
    for (const [field, value] of Object.entries(address) as [keyof BillingAddress, string][]) {
      const input = this.addressField(field);
      if ((await input.inputValue()).trim() === '') {
        // `country` is a <select> (options by country name); the other fields are text inputs.
        if (field === 'country') {
          await input.selectOption({ label: value });
        } else {
          await input.fill(value);
        }
      }
    }
  }

  async choosePayment(method: string): Promise<void> {
    await this.paymentMethod.selectOption(method);
  }
}

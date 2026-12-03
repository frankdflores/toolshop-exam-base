import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  get email(): Locator {
    return this.page.getByTestId('email');
  }

  get password(): Locator {
    return this.page.getByTestId('password');
  }

  get submit(): Locator {
    return this.page.getByTestId('login-submit');
  }

  get pageTitle(): Locator {
    return this.page.getByTestId('page-title');
  }

  async login(email: string, password: string): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}

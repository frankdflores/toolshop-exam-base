import { test, expect } from '../fixtures';
import { BILLING_ADDRESS, PAYMENT_METHOD, SEARCH } from '../../src/data/products';

// Requirement 2 — Checkout (SUBMISSION.md → Exercise 1.1, TC02).
// Credentials come from .env (CUSTOMER_EMAIL / CUSTOMER_PASSWORD) — never written in code.
//
// AI-ADJUSTMENT: the AI's first draft overwrote the billing address with fill() on every field and
// clicked `finish` only once. The address is now typed only into empty fields (the profile pre-fills
// it), and `finish` is clicked twice: first it shows "Payment was successful", then it confirms the order.
// The hardcoded "Pliers" was out of stock, so the product is now discovered from the API (`product`).

const email = process.env.CUSTOMER_EMAIL;
const password = process.env.CUSTOMER_PASSWORD;

test.describe('Checkout', () => {
  test.beforeEach(() => {
    if (!email || !password) {
      throw new Error('CUSTOMER_EMAIL / CUSTOMER_PASSWORD must be set in .env');
    }
  });

  test('TC02 - authenticated user completes the checkout and gets an invoice number', async ({
    loginPage,
    homePage,
    productPage,
    cartPage,
    checkoutPage,
    product,
    page,
  }) => {
    await test.step('1. Open the login page', async () => {
      await loginPage.navigate('/auth/login');
      await expect(loginPage.email).toBeVisible();
      await expect(loginPage.password).toBeVisible();
      await expect(loginPage.submit).toBeVisible();
    });

    await test.step('2. Log in with the .env credentials', async () => {
      await loginPage.login(email!, password!);
      await expect(page).toHaveURL(/\/account$/);
      await expect(loginPage.pageTitle).toHaveText('My account');
    });

    await test.step('3. Precondition: add 1 unit of the in-stock product to the cart', async () => {
      await homePage.navigate('/');
      await expect(homePage.searchInput).toBeVisible();
      await homePage.typeSearch(SEARCH.term);
      await homePage.submitSearch(SEARCH.term);
      await expect(homePage.searchCaption).toHaveText(`Searched for: ${SEARCH.term}`);
      await homePage.openProduct(product.name);
      await expect(productPage.productName).toHaveText(product.name);
      await productPage.addToCart();
      await expect(productPage.addedToast).toBeVisible();
      await expect(productPage.cartBadge).toHaveText(String(SEARCH.quantity));
    });

    await test.step('4. Open the cart', async () => {
      await productPage.openCart();
      await expect(page).toHaveURL(/\/checkout$/);
      await expect(cartPage.productTitles).toHaveText(product.name);
      await expect(cartPage.cartTotal).toHaveText(`$${product.unitPrice}`);
    });

    await test.step('5. Proceed from the cart to the sign-in step', async () => {
      await cartPage.proceedFromCart.click();
      await expect(cartPage.alreadyLoggedInMessage).toBeVisible();
    });

    await test.step('6. Proceed to the billing address', async () => {
      await cartPage.proceedFromSignIn.click();
      for (const field of Object.keys(BILLING_ADDRESS) as (keyof typeof BILLING_ADDRESS)[]) {
        await expect(checkoutPage.addressField(field)).toBeVisible();
      }
    });

    await test.step('7. Complete the empty address fields and proceed to payment', async () => {
      await checkoutPage.fillEmptyAddressFields(BILLING_ADDRESS);
      await expect(cartPage.proceedFromAddress).toBeEnabled();
      await cartPage.proceedFromAddress.click();
      await expect(checkoutPage.paymentMethod).toBeVisible();
    });

    await test.step('8. Choose "Cash on Delivery"', async () => {
      await checkoutPage.choosePayment(PAYMENT_METHOD);
      await expect(checkoutPage.paymentMethod).toHaveValue(PAYMENT_METHOD);
      await expect(checkoutPage.finish).toBeEnabled();
    });

    await test.step('9. Confirm the payment', async () => {
      await checkoutPage.finish.click();
      await expect(checkoutPage.paymentSuccessMessage).toHaveText('Payment was successful');
    });

    await test.step('10. Confirm the order and validate the invoice number', async () => {
      await checkoutPage.finish.click();
      await expect(checkoutPage.orderConfirmation).toHaveText(
        /Thanks for your order! Your invoice number is INV-\d+/,
      );
      await expect(checkoutPage.cartBadge).toBeHidden();
    });
  });
});

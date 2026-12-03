import { test, expect } from '../fixtures';
import { SEARCH } from '../../src/data/products';

// Requirement 1 — Search and cart (SUBMISSION.md → Exercise 1.1, TC01).
//
// AI-ADJUSTMENT: the AI first picked the product with `.first()` like the legacy script, which opens an
// out-of-stock product. Then it hardcoded "Pliers" — also out of stock on 2026-12-03. Now the product is
// the first in-stock search result from the API (`product` fixture) and is clicked by exact name.
// The search wait also had to be fixed: the UI sends `QUERY /products/search` with the term in the body.

test.describe('Cart', () => {
  test('TC01 - user can search a product and see the correct product, quantity and price in the cart', async ({
    homePage,
    productPage,
    cartPage,
    product,
    searchResults,
    page,
  }) => {
    await test.step('1. Open the home page', async () => {
      await homePage.navigate('/');
      await expect(homePage.searchInput).toBeVisible();
      await expect(homePage.cartBadge).toBeHidden();
    });

    await test.step('2. Type the search term', async () => {
      await homePage.typeSearch(SEARCH.term);
      await expect(homePage.searchInput).toHaveValue(SEARCH.term);
    });

    await test.step('3. Submit the search', async () => {
      await homePage.submitSearch(SEARCH.term);
      await expect(homePage.searchCaption).toHaveText(`Searched for: ${SEARCH.term}`);
      await expect(homePage.productNames).toHaveText(searchResults);
    });

    await test.step('4. Open the in-stock product by its exact name', async () => {
      await homePage.openProduct(product.name);
      await expect(page).toHaveURL(/\/product\/\w+/);
      await expect(productPage.productName).toHaveText(product.name);
      await expect(productPage.unitPrice).toHaveText(product.unitPrice);
      await expect(productPage.quantity).toHaveValue(String(SEARCH.quantity));
    });

    await test.step('5. Add the product to the cart', async () => {
      await productPage.addToCart();
      await expect(productPage.addedToast).toBeVisible();
      await expect(productPage.cartBadge).toHaveText(String(SEARCH.quantity));
    });

    await test.step('6. Open the cart', async () => {
      await productPage.openCart();
      await expect(page).toHaveURL(/\/checkout$/);
      await expect(cartPage.productTitles).toHaveCount(1);
    });

    await test.step('7. Validate product, quantity and price in the cart', async () => {
      await expect(cartPage.productTitles).toHaveText(product.name);
      await expect(cartPage.productQuantity).toHaveValue(String(SEARCH.quantity));
      await expect(cartPage.productPrice).toHaveText(`$${product.unitPrice}`);
      await expect(cartPage.linePrice).toHaveText(`$${product.unitPrice}`);
      await expect(cartPage.cartTotal).toHaveText(`$${product.unitPrice}`);
    });
  });
});

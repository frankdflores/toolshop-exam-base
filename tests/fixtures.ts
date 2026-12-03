import { test as base, expect } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import { ProductPage } from '../src/pages/ProductPage';
import { CartPage } from '../src/pages/CartPage';
import { LoginPage } from '../src/pages/LoginPage';
import { CheckoutPage } from '../src/pages/CheckoutPage';
import { SEARCH } from '../src/data/products';
import { DiscoveredProduct, getInStockProduct, searchProducts } from '../src/data/productApi';

interface Fixtures {
  homePage: HomePage;
  productPage: ProductPage;
  cartPage: CartPage;
  loginPage: LoginPage;
  checkoutPage: CheckoutPage;
  /** First in-stock product of the search, with its unit price — discovered from the API. */
  product: DiscoveredProduct;
  /** Expected product names of the search, discovered from the API. */
  searchResults: string[];
}

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  productPage: async ({ page }, use) => use(new ProductPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  product: async ({ request }, use) => use(await getInStockProduct(request, SEARCH.term)),
  searchResults: async ({ request }, use) =>
    use((await searchProducts(request, SEARCH.term)).map((p) => p.name)),
});

export { expect };

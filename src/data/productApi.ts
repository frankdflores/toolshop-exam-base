import { APIRequestContext } from '@playwright/test';

const API_URL = process.env.API_URL ?? 'https://api.practicesoftwaretesting.com';

interface ProductSummary {
  name: string;
  price: number;
  in_stock: boolean;
}

/** Product the test will buy: name + unit price formatted as the UI shows it. */
export interface DiscoveredProduct {
  name: string;
  unitPrice: string;
}

/** Reads the search results from the API — the source of truth for expected names, prices and stock. */
export async function searchProducts(request: APIRequestContext, term: string): Promise<ProductSummary[]> {
  const response = await request.get(`${API_URL}/products/search`, { params: { q: term } });
  if (!response.ok()) {
    throw new Error(`GET /products/search?q=${term} failed: ${response.status()}`);
  }
  const body = await response.json();
  return (Array.isArray(body) ? body : body.data) as ProductSummary[];
}

/**
 * First search result that is in stock. Stock on the shared Toolshop instance changes
 * (e.g. "Pliers" went out of stock), so the product is discovered at run time, never hardcoded.
 */
export async function getInStockProduct(request: APIRequestContext, term: string): Promise<DiscoveredProduct> {
  const product = (await searchProducts(request, term)).find((p) => p.in_stock);
  if (!product) {
    throw new Error(`No in-stock product in the API search for "${term}"`);
  }
  return { name: product.name, unitPrice: Number(product.price).toFixed(2) };
}

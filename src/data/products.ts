/**
 * Reference + transactional test data (Exercise 1.1 "Test data" column).
 * No product names or prices here: the product is the first in-stock search result,
 * discovered from the API at run time (see productApi.ts).
 */

export const SEARCH = {
  term: 'Pliers',
  quantity: 1,
} as const;

export interface BillingAddress {
  street: string;
  house_number: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
}

/** Only typed when the profile did not pre-fill the field. */
export const BILLING_ADDRESS: BillingAddress = {
  street: 'Test street 98',
  house_number: '98',
  city: 'Vienna',
  state: 'Vienna',
  country: 'Austria',
  postal_code: '1010',
};

export const PAYMENT_METHOD = 'cash-on-delivery';

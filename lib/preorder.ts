/** Hoodie preorder pricing. Pure (no imports) so the browser form, the API route and the tests all agree on the total. */

export type PricingConfig = {
  item: { price: number };
  shipping: number;
  taxRate: number;
  taxShipping: boolean;
};

export type OrderTotals = {
  quantity: number;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
};

const cents = (n: number) => Math.round(n * 100) / 100;

export function orderTotals(cfg: PricingConfig, quantity: number, ship: boolean): OrderTotals {
  const subtotal = cents(cfg.item.price * quantity);
  const shipping = ship ? cfg.shipping : 0;
  const tax = cents((subtotal + (cfg.taxShipping ? shipping : 0)) * cfg.taxRate);
  return { quantity, subtotal, shipping, tax, total: cents(subtotal + shipping + tax) };
}

/** $45 → "$45.00" */
export const money = (n: number) => `$${n.toFixed(2)}`;

/** paypal.me link with the amount filled in (PayPal.me takes up to 2 decimals). */
export const paypalLink = (user: string, amount: number) => `https://paypal.me/${user}/${amount.toFixed(2)}USD`;

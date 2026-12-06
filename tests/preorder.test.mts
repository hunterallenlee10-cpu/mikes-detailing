import { test } from "node:test";
import assert from "node:assert/strict";
import { money, orderTotals, paypalLink } from "../lib/preorder.ts";

const CFG = { item: { price: 45 }, shipping: 15, taxRate: 0.06, taxShipping: false };

test("one hoodie, pickup: $45 + 6% tax", () => {
  assert.deepEqual(orderTotals(CFG, 1, false), { quantity: 1, subtotal: 45, shipping: 0, tax: 2.7, total: 47.7 });
});

test("one hoodie, shipped: flat $15, shipping not taxed", () => {
  assert.deepEqual(orderTotals(CFG, 1, true), { quantity: 1, subtotal: 45, shipping: 15, tax: 2.7, total: 62.7 });
});

test("shipping is flat per order, not per hoodie", () => {
  const t = orderTotals(CFG, 3, true);
  assert.equal(t.shipping, 15);
  assert.equal(t.tax, 8.1);
  assert.equal(t.total, 158.1);
});

test("taxShipping: true taxes the shipping too", () => {
  assert.equal(orderTotals({ ...CFG, taxShipping: true }, 1, true).tax, 3.6);
});

test("PayPal link has the exact total", () => {
  assert.equal(paypalLink("MikesAutoCareService", 47.7), "https://paypal.me/MikesAutoCareService/47.70USD");
  assert.equal(money(62.7), "$62.70");
});

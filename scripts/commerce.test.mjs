import test from "node:test";
import assert from "node:assert/strict";
import { priceCart, products, formatMoney } from "@zirut/commerce";
import { createPasswordHash, verifyPassword } from "@zirut/db/password";

const product = products[0];
const line = { productId: product.id, size: product.sizes[0], quantity: 2 };

test("checkout derives price from the catalogue", () => {
  const [priced] = priceCart([{ ...line, unitAmount: 1 }]);
  assert.equal(priced.unitAmount, product.pricePaise);
  assert.equal(priced.name, product.name);
  assert.equal(formatMoney(priced.unitAmount * priced.quantity), "₹358");
});

test("checkout rejects duplicate SKUs, wrong sizes and invalid quantities", () => {
  assert.throws(() => priceCart([line, line]));
  assert.throws(() => priceCart([{ ...line, size: "1 kg" }]));
  assert.throws(() => priceCart([{ ...line, productId: "invalid" }]));
  for (const quantity of [0, 100, 1.5])
    assert.throws(() => priceCart([{ ...line, quantity }]));
});

test("administrator password hashes are salted and verify exact passwords", async () => {
  const password = "example temporary password";
  const first = await createPasswordHash(password);
  const second = await createPasswordHash(password);
  assert.notEqual(first, second);
  assert.equal(await verifyPassword(password, first), true);
  assert.equal(await verifyPassword(password + "!", first), false);
  assert.equal(await verifyPassword(password), false);
});

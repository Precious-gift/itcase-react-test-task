import { beforeAll, expect, it } from "vitest";
import { createStore } from "../../app/store.js";
import { getProducts, getSizes } from "../../services/api.js";
import { addOne, cartReducer, remove, setQuantity } from "./cartSlice.js";
import { readCart, STORAGE_KEY } from "./persistence.js";
import {
  quantityLimit,
  reconcileCart,
  summarizeCart,
  updateCartQuantity,
} from "./selectors.js";

const shirt = { productId: 1, colorId: 1, sizeId: 1 };
const white = { ...shirt, colorId: 2 };
const otherSize = { ...shirt, sizeId: 2 };
const tank = { ...shirt, productId: 2 };
let products;
let sizes;

beforeAll(async () => {
  [products, sizes] = await Promise.all([getProducts(), getSizes()]);
});

function memoryStorage(initial = null) {
  let value = initial;
  return {
    getItem: () => value,
    setItem(key, next) {
      expect(key).toBe(STORAGE_KEY);
      value = next;
    },
  };
}

it("uses all three tuple fields, guards quantities and removes explicitly", () => {
  let cart;
  for (const tuple of [shirt, white, otherSize, tank, shirt])
    cart = cartReducer(cart, addOne(tuple));
  expect(cart.lines.map(({ quantity }) => quantity)).toEqual([2, 1, 1, 1]);
  for (const quantity of [
    0,
    -1,
    1.5,
    Number.MAX_SAFE_INTEGER + 1,
    Number.MAX_SAFE_INTEGER,
  ]) {
    expect(cartReducer(cart, setQuantity({ ...shirt, quantity }))).toBe(cart);
  }
  cart = cartReducer(cart, setQuantity({ ...shirt, quantity: 1 }));
  expect(cart.lines[0].quantity).toBe(1);
  expect(cartReducer(cart, remove(white)).lines).toHaveLength(3);
});

it("projects totals with safe ceilings and validates available variants", () => {
  const store = createStore(memoryStorage());
  const update = (tuple, quantity) =>
    store.dispatch(updateCartQuantity(tuple, products, sizes, quantity));
  expect(update({ ...shirt, colorId: 3 }).error).toBe("invalid");
  const { summary } = update(shirt);
  const limit = quantityLimit(summary, summary.rows[0]);
  expect(update(shirt, limit).summary.units).toBe(limit);
  expect(update(shirt).error).toBe("limit");
  expect(update(shirt, limit + 1).error).toBe("limit");
  expect(store.getState().cart.lines[0].quantity).toBe(limit);
});

it("guards aggregate units even when prices are zero", () => {
  const freeProduct = {
    ...products[0],
    colors: products[0].colors.map((color) => ({ ...color, price: "0.00" })),
  };
  const store = createStore(memoryStorage());
  store.dispatch(updateCartQuantity(shirt, [freeProduct], sizes));
  store.dispatch(
    updateCartQuantity(shirt, [freeProduct], sizes, Number.MAX_SAFE_INTEGER),
  );
  expect(
    store.dispatch(updateCartQuantity(white, [freeProduct], sizes)).error,
  ).toBe("limit");
});

it("retains first valid duplicates and reconciles saved rows only after catalogue data", () => {
  const saved = JSON.stringify({
    version: 1,
    promo: "SALE10",
    lines: [
      { ...shirt, quantity: 0 },
      { ...shirt, quantity: 2 },
      { ...shirt, quantity: 5 },
      { ...white, quantity: Number.MAX_SAFE_INTEGER },
      { ...tank, sizeId: 999, quantity: 1 },
      { ...otherSize, quantity: 1 },
    ],
  });
  const storage = memoryStorage(saved);
  const store = createStore(storage);
  expect(store.getState().cartStorage.ready).toBe(false);
  expect(storage.getItem()).toBe(saved);
  store.dispatch(reconcileCart(products, sizes));
  const { cart, cartStorage } = store.getState();
  expect(cartStorage).toMatchObject({ ready: true, discarded: true });
  expect(cart.lines).toEqual([
    { ...shirt, quantity: 2 },
    { ...otherSize, quantity: 1 },
  ]);
  expect(summarizeCart(cart, products, sizes).payable).toBe(33210);
  expect(JSON.parse(storage.getItem())).toEqual({ version: 1, ...cart });
});

it.each([
  "not JSON",
  '{"version":2,"lines":[]}',
  '{"version":1,"lines":"wrong"}',
])("starts safely empty with malformed storage %s", (raw) => {
  expect(readCart(memoryStorage(raw))).toMatchObject({
    cart: { lines: [], promo: null },
    discarded: true,
  });
});

it("keeps cart usable when reading or writing storage throws", () => {
  const blocked = () => {
    throw new Error("blocked");
  };
  const store = createStore({ getItem: blocked, setItem: blocked });
  expect(store.getState().cartStorage.readFailed).toBe(true);
  store.dispatch(updateCartQuantity(shirt, products, sizes));
  expect(store.getState().cartStorage.writeFailed).toBe(true);
  expect(store.getState().cart.lines).toEqual([{ ...shirt, quantity: 1 }]);
});

import {
  emptyCart,
  lineKey,
  positiveInteger,
  validTuple,
} from "./cartSlice.js";

export const STORAGE_KEY = "itcase.cart.v1";
const VERSION = 1;

export const browserStorage = {
  getItem(key) {
    return window.localStorage.getItem(key);
  },
  setItem(key, value) {
    window.localStorage.setItem(key, value);
  },
};

export function readCart(storage) {
  let raw;
  try {
    raw = storage.getItem(STORAGE_KEY);
  } catch {
    return { cart: emptyCart, readFailed: true, discarded: false };
  }
  if (raw === null)
    return { cart: emptyCart, readFailed: false, discarded: false };

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { cart: emptyCart, readFailed: false, discarded: true };
  }
  if (parsed?.version !== VERSION || !Array.isArray(parsed.lines)) {
    return { cart: emptyCart, readFailed: false, discarded: true };
  }

  const lines = [];
  const seen = new Set();
  for (const row of parsed.lines) {
    if (
      !validTuple(row) ||
      !positiveInteger(row.quantity) ||
      seen.has(lineKey(row))
    )
      continue;
    seen.add(lineKey(row));
    const { productId, colorId, sizeId, quantity } = row;
    lines.push({ productId, colorId, sizeId, quantity });
  }
  const promo = lines.length && parsed.promo === "SALE10" ? "SALE10" : null;
  return {
    cart: { lines, promo },
    readFailed: false,
    discarded: lines.length !== parsed.lines.length,
  };
}

export function writeCart(storage, cart) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: VERSION, ...cart }));
    return true;
  } catch {
    return false;
  }
}

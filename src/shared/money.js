export const MAX_SAFE = BigInt(Number.MAX_SAFE_INTEGER);

export function parsePrice(price) {
  if (typeof price !== "string" || !/^\d+(?:\.\d{1,2})?$/.test(price)) {
    return null;
  }
  const [whole, fraction = ""] = price.split(".");
  const cents = BigInt(whole) * 100n + BigInt(fraction.padEnd(2, "0"));
  return cents <= MAX_SAFE ? Number(cents) : null;
}

export function formatMoney(cents) {
  const amount = BigInt(cents);
  return `${amount / 100n},${String(amount % 100n).padStart(2, "0")}`;
}

export function calculateTotals(subtotal, promo) {
  const discount =
    promo === "SALE10" ? Number((BigInt(subtotal) + 5n) / 10n) : 0;
  return { subtotal, discount, payable: subtotal - discount };
}

import { MAX_SAFE, calculateTotals, parsePrice } from "../../shared/money.js";
import {
  addOne,
  lineKey,
  positiveInteger,
  replaceCart,
  setQuantity,
  validTuple,
} from "./cartSlice.js";

function findVariant(line, products, sizes) {
  const product = products.find(({ id }) => id === line.productId);
  const color = product?.colors.find(({ id }) => id === line.colorId);
  const size = sizes.find(({ id }) => id === line.sizeId);
  const unitPrice = parsePrice(color?.price);
  if (!size || !color?.sizes.includes(size.id) || unitPrice === null)
    return null;
  return { product, color, size, unitPrice };
}

export function summarizeCart(cart, products = [], sizes = []) {
  const rows = [];
  let units = 0n;
  let subtotal = 0n;

  for (const line of cart.lines) {
    const variant = findVariant(line, products, sizes);
    if (!variant) continue;

    const quantity = BigInt(line.quantity);
    const lineTotal = BigInt(variant.unitPrice) * quantity;
    if (units + quantity > MAX_SAFE || subtotal + lineTotal > MAX_SAFE)
      continue;

    rows.push({ line, ...variant, lineTotal: Number(lineTotal) });
    units += quantity;
    subtotal += lineTotal;
  }
  return {
    rows,
    units: Number(units),
    ...calculateTotals(Number(subtotal), cart.promo),
  };
}

export function quantityLimit(summary, row) {
  const remainingUnits = MAX_SAFE - BigInt(summary.units - row.line.quantity);
  if (row.unitPrice === 0) return Number(remainingUnits);
  const remainingSubtotal = MAX_SAFE - BigInt(summary.subtotal - row.lineTotal);
  const affordable = remainingSubtotal / BigInt(row.unitPrice);
  return Number(remainingUnits < affordable ? remainingUnits : affordable);
}

export function updateCartQuantity(tuple, products, sizes, requestedQuantity) {
  return (dispatch, getState) => {
    const { cart, cartStorage } = getState();
    if (!cartStorage.ready) return { error: "pending" };
    if (!validTuple(tuple) || !findVariant(tuple, products, sizes))
      return { error: "invalid" };

    const index = cart.lines.findIndex(
      (line) => lineKey(line) === lineKey(tuple),
    );
    const current = index === -1 ? 0 : cart.lines[index].quantity;
    const quantity = requestedQuantity ?? current + 1;
    if (!positiveInteger(quantity)) {
      return {
        error: quantity > Number.MAX_SAFE_INTEGER ? "limit" : "invalid",
      };
    }
    if (requestedQuantity !== undefined && index === -1)
      return { error: "invalid" };

    const { productId, colorId, sizeId } = tuple;
    const next = { productId, colorId, sizeId, quantity };
    const lines = [...cart.lines];
    if (index === -1) lines.push(next);
    else lines[index] = next;

    const summary = summarizeCart({ ...cart, lines }, products, sizes);
    if (summary.rows.length !== lines.length) return { error: "limit" };

    dispatch(
      requestedQuantity === undefined ? addOne(tuple) : setQuantity(next),
    );
    return { summary };
  };
}

export function reconcileCart(products, sizes) {
  return (dispatch, getState) => {
    const { cart, cartStorage } = getState();
    if (cartStorage.ready) return;
    const summary = summarizeCart(cart, products, sizes);
    const discarded = summary.rows.length !== cart.lines.length;
    if (discarded) {
      const lines = summary.rows.map(({ line }) => line);
      dispatch(replaceCart({ lines, promo: lines.length ? cart.promo : null }));
    }
    dispatch({ type: "cartStorage/reconciled", payload: discarded });
  };
}

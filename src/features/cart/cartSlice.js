import { createSlice } from "@reduxjs/toolkit";
import { MAX_SAFE } from "../../shared/money.js";

export const emptyCart = { lines: [], promo: null };

export function positiveInteger(value) {
  return Number.isSafeInteger(value) && value > 0;
}

export function validTuple(tuple) {
  return Boolean(
    tuple &&
      positiveInteger(tuple.productId) &&
      positiveInteger(tuple.colorId) &&
      positiveInteger(tuple.sizeId),
  );
}

export function lineKey({ productId, colorId, sizeId }) {
  return `${productId}:${colorId}:${sizeId}`;
}

function matches(line, tuple) {
  return (
    line.productId === tuple.productId &&
    line.colorId === tuple.colorId &&
    line.sizeId === tuple.sizeId
  );
}

function fitsUnits(lines, replaced, quantity) {
  return (
    lines.reduce(
      (total, line) => total + (line === replaced ? 0n : BigInt(line.quantity)),
      BigInt(quantity),
    ) <= MAX_SAFE
  );
}

const cartSlice = createSlice({
  name: "cart",
  initialState: emptyCart,
  reducers: {
    addOne(state, { payload: tuple }) {
      if (!validTuple(tuple)) return;
      const line = state.lines.find((item) => matches(item, tuple));
      const quantity = (line?.quantity ?? 0) + 1;
      if (!positiveInteger(quantity) || !fitsUnits(state.lines, line, quantity))
        return;
      if (line) line.quantity = quantity;
      else {
        const { productId, colorId, sizeId } = tuple;
        state.lines.push({ productId, colorId, sizeId, quantity });
      }
    },
    setQuantity(state, { payload }) {
      if (!validTuple(payload) || !positiveInteger(payload.quantity)) return;
      const line = state.lines.find((item) => matches(item, payload));
      if (line && fitsUnits(state.lines, line, payload.quantity))
        line.quantity = payload.quantity;
    },
    remove(state, { payload }) {
      if (!validTuple(payload)) return;
      state.lines = state.lines.filter((item) => !matches(item, payload));
      if (!state.lines.length) state.promo = null;
    },
    setPromo(state, { payload }) {
      if (payload === null || (payload === "SALE10" && state.lines.length))
        state.promo = payload;
    },
    replaceCart(_state, { payload }) {
      return payload;
    },
  },
});

export const { addOne, setQuantity, remove, setPromo, replaceCart } =
  cartSlice.actions;
export const cartReducer = cartSlice.reducer;
export const selectCart = (state) => state.cart;

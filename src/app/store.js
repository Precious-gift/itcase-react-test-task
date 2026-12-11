import { configureStore } from "@reduxjs/toolkit";
import { cartReducer } from "../features/cart/cartSlice.js";
import {
  browserStorage,
  readCart,
  writeCart,
} from "../features/cart/persistence.js";

function cartStorageReducer(state = {}, { type, payload }) {
  if (type === "cartStorage/reconciled") {
    return { ...state, ready: true, discarded: state.discarded || payload };
  }
  if (type === "cartStorage/writeResult")
    return { ...state, writeFailed: !payload };
  return state;
}

export function createStore(storage = browserStorage) {
  const { cart, readFailed, discarded } = readCart(storage);
  let lastCart = cart;
  let wasReady = cart.lines.length === 0;
  const store = configureStore({
    reducer: { cart: cartReducer, cartStorage: cartStorageReducer },
    preloadedState: {
      cart,
      cartStorage: {
        ready: wasReady,
        readFailed,
        discarded,
        writeFailed: false,
      },
    },
  });

  store.subscribe(() => {
    const { cart: current, cartStorage } = store.getState();
    if (!cartStorage.ready) return;

    const changed =
      current !== lastCart || (!wasReady && cartStorage.discarded);
    wasReady = true;
    lastCart = current;
    if (changed) {
      const saved = writeCart(storage, current);
      if (saved === cartStorage.writeFailed) {
        store.dispatch({ type: "cartStorage/writeResult", payload: saved });
      }
    }
  });

  return store;
}

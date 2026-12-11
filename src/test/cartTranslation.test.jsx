import { onlineManager } from "@tanstack/react-query";
import { act, fireEvent, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { createStore } from "../app/store.js";
import { getProducts } from "../services/api.js";
import { renderApp } from "./renderApp.jsx";

vi.mock("../services/api.js", async (importOriginal) => {
  const api = await importOriginal();
  return { ...api, getProducts: vi.fn(api.getProducts) };
});

function replaceText(element, text, translation) {
  const walker = document.createTreeWalker(
    element,
    window.NodeFilter.SHOW_TEXT,
  );
  while (walker.nextNode()) {
    if (walker.currentNode.textContent !== text) continue;
    const translated = document.createElement("font");
    translated.textContent = translation;
    walker.currentNode.replaceWith(translated);
    return;
  }
  throw new Error(`Missing text: ${text}`);
}

function savedCart(promo = null) {
  return {
    getItem: () =>
      JSON.stringify({
        version: 1,
        lines: [{ productId: 1, colorId: 1, sizeId: 1, quantity: 1 }],
        promo,
      }),
    setItem: vi.fn(),
  };
}

it("keeps header totals and the discount current after translation replaces text", async () => {
  const storage = savedCart();
  renderApp({
    entries: ["/products/1?color=1&size=1"],
    store: createStore(storage),
  });
  const header = await screen.findByRole("link", {
    name: "Корзина · 1 шт. · 123,00",
  });
  const add = screen.getByRole("button", { name: "В корзину" });
  replaceText(header, "Корзина · 1 шт. · 123,00", "Cart · 1 item · 123.00");
  fireEvent.click(add);
  expect(header.textContent).toBe("Корзина · 2 шт. · 246,00");

  fireEvent.click(header);
  const summary = within(screen.getByRole("region", { name: "Итого" }));
  const input = screen.getByRole("textbox", { name: "Промокод" });
  fireEvent.change(input, { target: { value: "SALE10" } });
  fireEvent.click(screen.getByRole("button", { name: "Применить" }));
  expect(header.textContent).toBe("Корзина · 2 шт. · 221,40");
  const discount = summary.getByText("−24,60");
  replaceText(discount, "−24,60", "−24.60");
  replaceText(header, "Корзина · 2 шт. · 221,40", "Cart · 2 items · 221.40");
  fireEvent.click(
    screen.getByRole("button", { name: /^Увеличить количество/ }),
  );
  expect(header.textContent).toBe("Корзина · 3 шт. · 332,10");
  expect(discount.textContent).toBe("−36,90");
  fireEvent.click(screen.getByRole("button", { name: "Удалить промокод" }));
  expect(header.textContent).toBe("Корзина · 3 шт. · 369,00");
  fireEvent.click(screen.getByRole("button", { name: /^Удалить —/ }));
  expect(header.textContent).toBe("Корзина · 0 шт. · 0,00");
});

it("clears a translated loading badge after saved cart data resolves", async () => {
  const products = await getProducts();
  let finish;
  vi.mocked(getProducts).mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        finish = resolve;
      }),
  );
  const storage = savedCart("SALE10");
  renderApp({ entries: ["/cart"], store: createStore(storage) });
  const header = screen.getByRole("link", { name: "Корзина · Загрузка…" });
  const loadingLabel = header.querySelector("span");
  replaceText(header, "Корзина · Загрузка…", "Cart · Loading…");
  expect(storage.setItem).not.toHaveBeenCalled();
  await act(async () => finish(products));
  expect(await screen.findByText("110,70", { selector: "dd" })).toBeTruthy();
  // An in-flight translation may still write to the element it saw at startup.
  loadingLabel.textContent = "Cart · Loading…";
  expect(header.textContent).toBe("Корзина · 1 шт. · 110,70");
  expect(storage.setItem).not.toHaveBeenCalled();
});

it("rehydrates a directly opened cart when the browser reports offline", async () => {
  const wasOnline = onlineManager.isOnline();
  onlineManager.setOnline(false);
  const storage = savedCart();
  const view = renderApp({ entries: ["/cart"], store: createStore(storage) });
  try {
    expect(await screen.findByRole("region", { name: "Итого" })).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Корзина · 1 шт. · 123,00" }),
    ).toBeTruthy();
    expect(storage.setItem).not.toHaveBeenCalled();
  } finally {
    view.unmount();
    onlineManager.setOnline(wasOnline);
  }
});

import { expect, it } from "vitest";
import { fireEvent, screen, within } from "@testing-library/react";
import { createStore } from "../app/store.js";
import { STORAGE_KEY } from "../features/cart/persistence.js";
import { renderApp } from "./renderApp.jsx";

it("applies, persists and removes one normalized SALE10 discount", async () => {
  const storage = {
    value: JSON.stringify({
      version: 1,
      lines: [
        { productId: 1, colorId: 1, sizeId: 1, quantity: 2 },
        { productId: 5, colorId: 2, sizeId: 3, quantity: 1 },
      ],
      promo: null,
    }),
    getItem() {
      return this.value;
    },
    setItem(key, value) {
      expect(key).toBe(STORAGE_KEY);
      this.value = value;
    },
  };
  let view = renderApp({ entries: ["/cart"], store: createStore(storage) });
  await screen.findByRole("link", { name: "Корзина · 3 шт. · 301,00" });

  function apply(code) {
    fireEvent.change(screen.getByRole("textbox", { name: "Промокод" }), {
      target: { value: code },
    });
    fireEvent.click(screen.getByRole("button", { name: "Применить" }));
  }

  apply(" sale10 ");
  const summary = within(screen.getByRole("region", { name: "Итого" }));
  expect(summary.getByText("−30,10")).toBeTruthy();
  expect(summary.getByText("270,90")).toBeTruthy();
  expect(
    screen.getByRole("link", { name: "Корзина · 3 шт. · 270,90" }),
  ).toBeTruthy();
  apply("SALE10");
  apply("INVALID");
  expect(screen.getByRole("alert").textContent).toBe("Промокод недействителен");
  expect(summary.getByText("−30,10")).toBeTruthy();
  fireEvent.click(
    screen.getByRole("button", {
      name: "Уменьшить количество — Футболка, черный, XS",
    }),
  );
  expect(summary.getByText("−17,80")).toBeTruthy();
  expect(
    screen.getByRole("link", { name: "Корзина · 2 шт. · 160,20" }),
  ).toBeTruthy();
  view.unmount();

  view = renderApp({ entries: ["/cart"], store: createStore(storage) });
  await screen.findByRole("link", { name: "Корзина · 2 шт. · 160,20" });
  fireEvent.click(screen.getByRole("button", { name: "Удалить промокод" }));
  expect(document.activeElement).toBe(
    screen.getByRole("textbox", { name: "Промокод" }),
  );
  expect(
    screen.getByRole("link", { name: "Корзина · 2 шт. · 178,00" }),
  ).toBeTruthy();
  apply("SALE10");
  for (const button of screen.getAllByRole("button", { name: /^Удалить —/ }))
    fireEvent.click(button);
  expect(JSON.parse(storage.getItem())).toEqual({
    version: 1,
    lines: [],
    promo: null,
  });
});

import { expect, it } from "vitest";
import { fireEvent, screen, within } from "@testing-library/react";
import { createStore } from "../app/store.js";
import { renderApp } from "./renderApp.jsx";

it("adds composite variants, restores three lines and supports quantity edits and removal", async () => {
  const storage = {
    value: null,
    getItem() {
      return this.value;
    },
    setItem(_key, value) {
      this.value = value;
    },
  };
  const visit = renderApp({ store: createStore(storage) });
  fireEvent.click(await screen.findByRole("link", { name: "Футболка" }));
  fireEvent.click(await screen.findByRole("button", { name: "XS" }));
  const add = screen.getByRole("button", { name: "В корзину" });
  fireEvent.click(add);
  expect(
    screen.getByText("Товар добавлен в корзину. Всего 1 шт."),
  ).toBeTruthy();
  fireEvent.click(add);
  fireEvent.click(screen.getByRole("button", { name: "белый" }));
  fireEvent.click(add);
  fireEvent.click(screen.getByRole("button", { name: "черный" }));
  fireEvent.click(screen.getByRole("button", { name: "S" }));
  fireEvent.click(add);

  fireEvent.click(
    screen.getByRole("link", { name: "Корзина · 4 шт. · 494,00" }),
  );
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
  expect(screen.getByText("Цена за шт.: 125,00")).toBeTruthy();
  expect(
    within(screen.getByRole("region", { name: "Итого" })).getAllByText(
      "494,00",
    ),
  ).toHaveLength(2);
  visit.unmount();

  renderApp({ entries: ["/cart"], store: createStore(storage) });
  expect(
    screen.getByRole("link", { name: "Корзина · Загрузка…" }),
  ).toBeTruthy();
  const firstLine = (await screen.findAllByRole("listitem"))[0];
  const quantity = within(firstLine).getByRole("textbox", {
    name: "Количество — Футболка, черный, XS",
  });
  expect(quantity.value).toBe("2");
  fireEvent.change(quantity, { target: { value: "0" } });
  fireEvent.keyDown(quantity, { key: "Enter" });
  expect(quantity.value).toBe("2");
  expect(quantity.getAttribute("aria-invalid")).toBe("true");
  fireEvent.change(quantity, { target: { value: "3" } });
  fireEvent.blur(quantity);
  expect(
    screen.getByRole("link", { name: "Корзина · 5 шт. · 617,00" }),
  ).toBeTruthy();
  const decrement = within(firstLine).getByRole("button", {
    name: /^Уменьшить/,
  });
  fireEvent.click(decrement);
  fireEvent.click(decrement);
  expect(decrement.disabled).toBe(true);
  fireEvent.click(within(firstLine).getByRole("button", { name: /^Удалить/ }));
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: "Удалить — Футболка, белый, XS" }),
  );
  for (const button of screen.getAllByRole("button", { name: /^Удалить —/ }))
    fireEvent.click(button);
  expect(document.activeElement).toBe(
    screen.getByRole("heading", { name: "Корзина пуста" }),
  );
  expect(
    screen.getByRole("link", { name: "Корзина · 0 шт. · 0,00" }),
  ).toBeTruthy();
});

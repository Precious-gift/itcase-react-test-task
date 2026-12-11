import { expect, it } from "vitest";
import { fireEvent, screen } from "@testing-library/react";
import { renderApp } from "./renderApp.jsx";

it("combines real fixture controls and clears an empty search", async () => {
  renderApp();
  const cards = () =>
    screen
      .getAllByRole("listitem")
      .map((card) => card.querySelector("h2").textContent);
  expect(screen.getByRole("status").textContent).toBe("Загрузка товаров…");
  await screen.findByRole("link", { name: "Футболка" });
  const all = ["Футболка", "Майка", "Худи", "Шорты", "Кепка", "Пальто"];
  expect(cards()).toEqual(all);
  const search = screen.getByRole("searchbox");
  const sort = screen.getByRole("combobox");
  const stock = screen.getByRole("checkbox");
  fireEvent.change(sort, { target: { value: "asc" } });
  expect(cards()).toEqual([
    "Кепка",
    "Майка",
    "Футболка",
    "Шорты",
    "Худи",
    "Пальто",
  ]);
  fireEvent.change(sort, { target: { value: "desc" } });
  expect(cards()).toEqual([
    "Пальто",
    "Худи",
    "Шорты",
    "Футболка",
    "Майка",
    "Кепка",
  ]);
  fireEvent.click(stock);
  expect(cards()).toHaveLength(5);
  fireEvent.change(search, { target: { value: " КА " } });
  fireEvent.change(sort, { target: { value: "asc" } });
  expect(cards()).toEqual(["Кепка", "Майка", "Футболка"]);
  fireEvent.change(search, { target: { value: "нет результата" } });
  expect(screen.getByText("Товары не найдены")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Сбросить фильтры" }));
  expect(document.activeElement).toBe(search);
  expect(cards()).toEqual(all);
});

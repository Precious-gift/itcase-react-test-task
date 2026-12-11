import { expect, it } from "vitest";
import { fireEvent, screen } from "@testing-library/react";
import { renderApp } from "./renderApp.jsx";

it("keeps navigation across routes and focuses the destination heading", () => {
  renderApp({ entries: ["/unknown"] });
  expect(
    screen.getByRole("heading", { name: "Страница не найдена" }),
  ).toBeTruthy();
  expect(document.activeElement).toBe(document.body);
  expect(
    screen
      .getByRole("link", { name: "Перейти к содержанию" })
      .getAttribute("href"),
  ).toBe("#main");
  fireEvent.click(screen.getByRole("link", { name: /^Корзина/ }));
  expect(document.activeElement).toBe(
    screen.getByRole("heading", { name: "Корзина" }),
  );
  expect(
    screen.getByRole("link", { name: /^Корзина/ }).getAttribute("aria-current"),
  ).toBe("page");
  fireEvent.click(screen.getByRole("link", { name: "Каталог" }));
  expect(document.activeElement).toBe(
    screen.getByRole("heading", { name: "Каталог" }),
  );
});

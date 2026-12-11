import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeAll, beforeEach, expect, it, vi } from "vitest";
import { createStore } from "../app/store.js";
import { STORAGE_KEY } from "../features/cart/persistence.js";
import { getProducts, getSizes } from "../services/api.js";
import { renderApp } from "./renderApp.jsx";

vi.mock("../services/api.js", async (original) => {
  const api = await original();
  return {
    ...api,
    getProducts: vi.fn(api.getProducts),
    getSizes: vi.fn(api.getSizes),
  };
});

let originalProducts;
let originalSizes;
beforeAll(async () => {
  const api = await vi.importActual("../services/api.js");
  [originalProducts, originalSizes] = await Promise.all([
    api.getProducts(),
    api.getSizes(),
  ]);
});
beforeEach(() => {
  vi.mocked(getProducts).mockReset().mockResolvedValue(originalProducts);
  vi.mocked(getSizes).mockReset().mockResolvedValue(originalSizes);
});

it("reports pending catalogue data, exposes a failed load, then retries", async () => {
  let reject;
  vi.mocked(getProducts).mockImplementationOnce(
    () =>
      new Promise((_resolve, fail) => {
        reject = fail;
      }),
  );
  renderApp();
  expect(screen.getByRole("status").textContent).toBe("Загрузка товаров…");
  await act(async () => reject(new Error("catalogue unavailable")));
  expect((await screen.findByRole("alert")).textContent).toBe(
    "Не удалось загрузить товары",
  );
  expect(screen.getByRole("link", { name: /^Корзина/ })).toBeTruthy();
  const retry = screen.getByRole("button", { name: "Повторить" });
  retry.focus();
  fireEvent.click(retry);
  expect(await screen.findByRole("link", { name: "Футболка" })).toBeTruthy();
  expect(document.activeElement).toBe(
    screen.getByRole("heading", { name: "Каталог" }),
  );
});

it("keeps settled products and current filters when a refresh fails", async () => {
  const view = renderApp();
  const search = await screen.findByRole("searchbox");
  fireEvent.change(search, { target: { value: "кепка" } });
  vi.mocked(getProducts).mockRejectedValueOnce(new Error("refresh failed"));
  await act(() => view.queryClient.refetchQueries({ queryKey: ["products"] }));
  expect(await screen.findByRole("alert")).toBeTruthy();
  expect(search.value).toBe("кепка");
  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  expect(screen.getByRole("link", { name: "Кепка" })).toBeTruthy();
});

it("distinguishes an empty API list from no filter matches", async () => {
  vi.mocked(getProducts).mockResolvedValueOnce([]);
  renderApp();
  expect(await screen.findByText("В каталоге пока нет товаров")).toBeTruthy();
  expect(screen.queryByText("Товары не найдены")).toBeNull();
});

it("reports a product request failure separately from a missing product", async () => {
  vi.mocked(getProducts).mockRejectedValueOnce(new Error("error"));
  renderApp({ entries: ["/products/999"] });
  expect((await screen.findByRole("alert")).textContent).toBe(
    "Не удалось загрузить товар",
  );
  expect(screen.queryByRole("heading", { name: "Товар не найден" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Повторить" }));
  expect(
    await screen.findByRole("heading", { name: "Товар не найден" }),
  ).toBeTruthy();
});

it.each(["products", "sizes"])(
  "preserves saved rows during rejected %s requests and reconciles on retry",
  async (query) => {
    vi.mocked(
      query === "products" ? getProducts : getSizes,
    ).mockRejectedValueOnce(new Error("offline"));
    const raw = JSON.stringify({
      version: 1,
      lines: [
        { productId: 1, colorId: 1, sizeId: 1, quantity: 2 },
        { productId: 999, colorId: 1, sizeId: 1, quantity: 1 },
      ],
      promo: "SALE10",
    });
    const storage = { getItem: () => raw, setItem: vi.fn() };
    renderApp({ entries: ["/cart"], store: createStore(storage) });
    expect(screen.getByText("Загрузка корзины…")).toBeTruthy();
    expect(
      await screen.findByRole("link", {
        name: "Корзина · Не удалось загрузить",
      }),
    ).toBeTruthy();
    expect(screen.queryByRole("region", { name: "Итого" })).toBeNull();
    expect(storage.setItem).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Повторить" }));
    expect(
      await screen.findByRole("link", { name: "Корзина · 2 шт. · 221,40" }),
    ).toBeTruthy();
    expect(screen.getByText(/Некоторые сохранённые позиции/)).toBeTruthy();
    expect(storage.setItem).toHaveBeenCalledWith(
      STORAGE_KEY,
      JSON.stringify({
        version: 1,
        lines: [{ productId: 1, colorId: 1, sizeId: 1, quantity: 2 }],
        promo: "SALE10",
      }),
    );
  },
);

it("shows storage errors while keeping the cart usable in memory", async () => {
  const unavailable = () => {
    throw new Error("storage unavailable");
  };
  const store = createStore({ getItem: unavailable, setItem: unavailable });
  renderApp({ entries: ["/products/1?color=1&size=1"], store });
  const button = await screen.findByRole("button", { name: "В корзину" });
  await waitFor(() => expect(button.disabled).toBe(false));
  fireEvent.click(button);
  fireEvent.click(
    screen.getByRole("link", { name: "Корзина · 1 шт. · 123,00" }),
  );
  expect(screen.getByText("Не удалось восстановить корзину")).toBeTruthy();
  expect(screen.getByText(/Не удалось сохранить корзину/)).toBeTruthy();
  expect(screen.getByRole("listitem")).toBeTruthy();
});

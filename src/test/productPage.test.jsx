import { expect, it } from "vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import { useLocation, useNavigate } from "react-router-dom";
import { renderApp } from "./renderApp.jsx";

function HistoryControls() {
  const { search } = useLocation();
  const navigate = useNavigate();
  return (
    <>
      <output aria-label="Текущий URL">{search}</output>
      <button type="button" onClick={() => navigate(-1)}>
        Назад
      </button>
      <button type="button" onClick={() => navigate(1)}>
        Вперёд
      </button>
    </>
  );
}

function translateButtonText(button, translations) {
  const walker = document.createTreeWalker(button, window.NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  // Model an external translator replacing text nodes with translated elements.
  for (const node of nodes) {
    const translation = translations[node.textContent];
    if (translation !== undefined) {
      const replacement = document.createElement("font");
      replacement.textContent = translation;
      node.replaceWith(replacement);
    }
  }
}

it("changes colour and size after browser translation replaces button text", async () => {
  renderApp({
    entries: ["/products/2?color=1&size=3"],
    controls: <HistoryControls />,
  });
  const yellow = await screen.findByRole("button", { name: "желтый" });
  const blue = screen.getByRole("button", { name: "синий" });
  const medium = screen.getByRole("button", { name: "M" });
  const small = screen.getByRole("button", { name: "S" });
  translateButtonText(yellow, { желтый: "Yellow" });
  translateButtonText(blue, { синий: "Blue" });
  translateButtonText(medium, { M: "M" });
  translateButtonText(small, { S: "S" });
  expect(screen.getByRole("button", { name: "Blue" })).toBe(blue);

  fireEvent.click(blue);
  expect(screen.getByRole("button", { name: "Blue" })).toBe(blue);
  expect(blue.getAttribute("aria-pressed")).toBe("true");
  expect(yellow.getAttribute("aria-pressed")).toBe("false");
  expect(medium.disabled).toBe(true);
  expect(medium.getAttribute("aria-pressed")).toBe("false");
  expect(screen.getByLabelText("Текущий URL").textContent).toBe("?color=2");
  expect(screen.getByRole("button", { name: "В корзину" }).disabled).toBe(true);

  fireEvent.click(small);
  fireEvent.click(yellow);
  expect(screen.getByRole("button", { name: "Yellow" })).toBe(yellow);
  expect(yellow.getAttribute("aria-pressed")).toBe("true");
  expect(small.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByLabelText("Текущий URL").textContent).toBe(
    "?color=1&size=2",
  );
  expect(screen.getByRole("button", { name: "В корзину" }).disabled).toBe(
    false,
  );
});

it("restores variants, switches images, and reads back/forward history", async () => {
  renderApp({
    entries: ["/products/2?color=1&size=3&ref=catalogue"],
    controls: <HistoryControls />,
  });
  const size = await screen.findByRole("button", { name: "M" });
  expect(size.getAttribute("aria-pressed")).toBe("true");
  expect(
    screen.getByRole("group", { name: "Размер" }).querySelectorAll("button"),
  ).toHaveLength(6);

  fireEvent.click(screen.getByRole("button", { name: "Фото 2 из 2" }));
  const photo = screen.getByRole("img", { name: "Майка, желтый, вид сзади" });
  fireEvent.error(photo);
  expect(screen.getByText("Фото недоступно")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "синий" }));
  expect(
    screen.getByRole("img", { name: "Майка, синий, вид спереди" }),
  ).toBeTruthy();
  expect(screen.getByRole("button", { name: "M — недоступен" }).disabled).toBe(
    true,
  );
  expect(screen.getByRole("button", { name: "В корзину" }).disabled).toBe(true);
  expect(screen.getByLabelText("Текущий URL").textContent).toBe(
    "?color=2&ref=catalogue",
  );

  fireEvent.click(screen.getByRole("button", { name: "Назад" }));
  expect(
    screen.getByRole("button", { name: "M" }).getAttribute("aria-pressed"),
  ).toBe("true");
  expect(
    screen.getByRole("img", { name: "Майка, желтый, вид спереди" }),
  ).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Вперёд" }));
  expect(
    screen.getByRole("button", { name: "синий" }).getAttribute("aria-pressed"),
  ).toBe("true");
  fireEvent.click(screen.getByRole("button", { name: "S" }));
  fireEvent.click(screen.getByRole("button", { name: "желтый" }));
  expect(
    screen.getByRole("button", { name: "S" }).getAttribute("aria-pressed"),
  ).toBe("true");
});

it("replaces an invalid URL while preserving other params and a single-image variant", async () => {
  renderApp({
    entries: ["/products/3?color=1&color=2&size=3&ref=a"],
    controls: <HistoryControls />,
  });
  await waitFor(() =>
    expect(screen.getByLabelText("Текущий URL").textContent).toBe(
      "?color=1&ref=a",
    ),
  );
  fireEvent.click(screen.getByRole("button", { name: "бежевый" }));
  expect(screen.queryByRole("group", { name: "Фотографии товара" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Назад" }));
  expect(screen.getByLabelText("Текущий URL").textContent).toBe(
    "?color=1&ref=a",
  );
});

it("allows gallery browsing for a sold-out product without an add action", async () => {
  renderApp({ entries: ["/products/6"] });
  await screen.findByText("Товар закончился");
  expect(screen.getByRole("button", { name: "В корзину" }).disabled).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Фото 2 из 2" }));
  expect(screen.getByRole("img", { name: /Пальто.*вид сзади/ })).toBeTruthy();
});

it.each(["999", "abc"])(
  "shows a working catalogue link for missing product %s",
  async (id) => {
    renderApp({ entries: [`/products/${id}`] });
    expect(
      await screen.findByRole("heading", { name: "Товар не найден" }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("link", { name: "Назад в каталог" }));
    expect(document.activeElement.textContent).toBe("Каталог");
  },
);

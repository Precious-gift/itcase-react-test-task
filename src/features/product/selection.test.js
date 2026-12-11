import { expect, it } from "vitest";
import { getProducts } from "../../services/api.js";
import { readSelection, selectionParams } from "./selection.js";

it("restores canonical variants and normalizes invalid URL values", async () => {
  const products = await getProducts();
  const top = products[1];
  const restore = (query) => readSelection(top, new URLSearchParams(query));
  expect(restore("color=1&size=3")).toMatchObject({
    color: { id: 1 },
    size: 3,
  });
  expect(restore("color=01&size=3")).toMatchObject({
    color: { id: 1 },
    size: undefined,
  });
  expect(restore("color=1&color=2&size=3")).toMatchObject({
    color: { id: 1 },
    size: undefined,
  });
  expect(restore("color=2&size=2&size=2").size).toBeUndefined();
  expect(restore("color=3&size=1")).toMatchObject({
    color: { id: 3 },
    size: undefined,
  });
  expect(readSelection(products[5], new URLSearchParams()).color.id).toBe(1);
  const params = new URLSearchParams("tracking=1&color=1&size=3");
  expect(selectionParams(params, top.colors[1], 3).toString()).toBe(
    "tracking=1&color=2",
  );
  expect(selectionParams(params, top.colors[1], 2).toString()).toBe(
    "tracking=1&color=2&size=2",
  );
});

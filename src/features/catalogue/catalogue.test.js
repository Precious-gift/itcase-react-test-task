import { beforeAll, describe, expect, it } from "vitest";
import { getProducts } from "../../services/api.js";
import {
  defaultFilters,
  filterProducts,
  isInStock,
  minimumPrice,
} from "./catalogue.js";

describe("original catalogue fixtures", () => {
  let products;
  beforeAll(async () => {
    const fixtures = await getProducts();
    products = Object.freeze(
      fixtures.map((product) =>
        Object.freeze({
          ...product,
          colors: Object.freeze([...product.colors]),
        }),
      ),
    );
  });

  it("uses the cheapest colour even when sold out", () => {
    expect(products.map(minimumPrice)).toEqual([
      12000, 8800, 23900, 14900, 5500, 49900,
    ]);
    expect(products.map(isInStock)).toEqual([
      true,
      true,
      true,
      true,
      true,
      false,
    ]);
  });

  it.each([
    [{}, [1, 2, 3, 4, 5, 6]],
    [{ sort: "asc" }, [5, 2, 1, 4, 3, 6]],
    [{ sort: "desc" }, [6, 3, 4, 1, 2, 5]],
    [{ inStock: true }, [1, 2, 3, 4, 5]],
    [{ search: " КА ", inStock: true, sort: "asc" }, [5, 2, 1]],
    [{ search: "zzz" }, []],
  ])("composes filters %j", (filters, ids) => {
    expect(
      filterProducts(products, { ...defaultFilters, ...filters }).map(
        ({ id }) => id,
      ),
    ).toEqual(ids);
    expect(products.map(({ id }) => id)).toEqual([1, 2, 3, 4, 5, 6]);
  });
});

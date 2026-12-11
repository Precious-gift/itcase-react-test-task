import { parsePrice } from "../../shared/money.js";

export const defaultFilters = { search: "", inStock: false, sort: "default" };

export function isInStock(product) {
  return product.colors.some((color) => color.sizes.length > 0);
}

export function minimumPrice(product) {
  let minimum = null;
  for (const color of product.colors) {
    const price = parsePrice(color.price);
    if (price !== null && (minimum === null || price < minimum))
      minimum = price;
  }
  return minimum;
}

export function filterProducts(products, { search, inStock, sort }) {
  const term = search.trim().toLocaleLowerCase("ru");
  const matches = products.filter(
    (product) =>
      product.name.toLocaleLowerCase("ru").includes(term) &&
      (!inStock || isInStock(product)),
  );
  if (sort === "default") return matches;

  const direction = sort === "asc" ? 1 : -1;
  return matches
    .map((product) => ({ product, price: minimumPrice(product) }))
    .sort((a, b) => {
      if (a.price === null) return b.price === null ? 0 : 1;
      if (b.price === null) return -1;
      return direction * (a.price - b.price);
    })
    .map(({ product }) => product);
}

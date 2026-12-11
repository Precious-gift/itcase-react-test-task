function singleId(params, key) {
  const values = params.getAll(key);
  return values.length === 1 && /^[1-9]\d*$/.test(values[0]) ? values[0] : null;
}

export function readSelection(product, params) {
  const explicitColor = product.colors.find(
    (color) => String(color.id) === singleId(params, "color"),
  );
  const color =
    explicitColor ??
    product.colors.find((item) => item.sizes.length > 0) ??
    product.colors[0];
  const size = explicitColor?.sizes.find(
    (id) => String(id) === singleId(params, "size"),
  );
  return { color, size };
}

export function selectionParams(params, color, size) {
  const next = new URLSearchParams(params);
  if (color) next.set("color", String(color.id));
  else next.delete("color");
  if (color?.sizes.includes(size)) next.set("size", String(size));
  else next.delete("size");
  return next;
}

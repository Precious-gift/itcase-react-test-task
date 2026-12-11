import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  Link,
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { useProducts, useSizes } from "../features/catalogue/queries.js";
import { isInStock } from "../features/catalogue/catalogue.js";
import { updateCartQuantity } from "../features/cart/selectors.js";
import { Gallery } from "../features/product/Gallery.jsx";
import { VariantPicker } from "../features/product/VariantPicker.jsx";
import {
  readSelection,
  selectionParams,
} from "../features/product/selection.js";
import styles from "../features/product/Product.module.css";
import { formatMoney, parsePrice } from "../shared/money.js";
import { StatusMessage } from "../shared/StatusMessage.jsx";

export function ProductPage() {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const cart = useOutletContext();
  const [feedback, setFeedback] = useState(null);
  const products = useProducts();
  const product = products.data?.find(({ id }) => String(id) === productId);
  const sizes = useSizes(Boolean(product));
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { hash } = useLocation();
  const rawSearch = params.toString();
  const { color, size: urlSize } = product
    ? readSelection(product, params)
    : {};
  const size = sizes.data?.some(({ id }) => id === urlSize)
    ? urlSize
    : undefined;
  const canonical =
    product && sizes.data
      ? selectionParams(params, color, size).toString()
      : rawSearch;

  useEffect(() => {
    if (rawSearch !== canonical)
      navigate({ search: canonical, hash }, { replace: true });
  }, [canonical, hash, navigate, rawSearch]);

  function select(nextColor, nextSize) {
    setFeedback(null);
    const search = selectionParams(params, nextColor, nextSize).toString();
    if (search !== rawSearch) navigate({ search, hash });
  }

  function add() {
    const tuple = { productId: product.id, colorId: color.id, sizeId: size };
    const result = dispatch(
      updateCartQuantity(tuple, products.data, sizes.data),
    );
    const text = result.error
      ? result.error === "limit"
        ? "Достигнут допустимый предел корзины"
        : "Не удалось добавить товар"
      : `Товар добавлен в корзину. Всего ${result.summary.units} шт.`;
    setFeedback({
      key: `${productId}:${rawSearch}`,
      error: Boolean(result.error),
      text,
    });
  }

  const currentFeedback =
    feedback?.key === `${productId}:${rawSearch}` ? feedback : null;
  const missing = products.data && !product;
  const error = products.isError || (product && sizes.isError);
  const pending = products.isPending || (product && sizes.isPending);
  const price = parsePrice(color?.price);
  const hint =
    product &&
    (!isInStock(product)
      ? "Товар закончился"
      : !color?.sizes.length
        ? "Нет доступных размеров для этого цвета"
        : !size
          ? "Выберите размер"
          : "");

  return (
    <>
      <Link className="action-link" to="/">
        Назад в каталог
      </Link>
      <h1 tabIndex={-1}>
        {product?.name ?? (missing ? "Товар не найден" : "Товар")}
      </h1>
      {pending && <StatusMessage>Загрузка товара…</StatusMessage>}
      {error && (
        <StatusMessage
          error
          retrying={products.isFetching || sizes.isFetching}
          onRetry={() => {
            if (products.isError) products.refetch();
            if (product && sizes.isError) sizes.refetch();
          }}
        >
          Не удалось загрузить товар
        </StatusMessage>
      )}
      {product && (
        <div className={styles.detail}>
          <Gallery
            key={`${product.id}:${color?.id}`}
            productName={product.name}
            color={color}
          />
          <div className={styles.information}>
            <p className="muted">{product.brand}</p>
            {color && <p>{color.description}</p>}
            <p className={styles.price}>
              {price === null ? "Цена недоступна" : formatMoney(price)}
            </p>
            {sizes.data && (
              <VariantPicker
                colors={product.colors}
                sizes={sizes.data}
                color={color}
                size={size}
                onColor={(nextColor) => select(nextColor, size)}
                onSize={(nextSize) => select(color, nextSize)}
              />
            )}
            <button
              type="button"
              className="primary"
              disabled={!size || price === null || cart.pending}
              onClick={add}
              aria-describedby={hint || cart.pending ? "add-hint" : undefined}
            >
              В корзину
            </button>
            {(hint || cart.pending) && (
              <p id="add-hint" className="muted">
                {hint ||
                  (cart.error
                    ? "Не удалось загрузить корзину"
                    : "Загрузка корзины…")}
              </p>
            )}
            <p role="status" className="feedback success-text">
              {!currentFeedback?.error && currentFeedback?.text}
            </p>
            {currentFeedback?.error && (
              <p role="alert" className="error-text">
                {currentFeedback.text}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

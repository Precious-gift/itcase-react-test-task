import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ProductImage } from "../../shared/ProductImage.jsx";
import { formatMoney } from "../../shared/money.js";
import styles from "./Cart.module.css";

export function CartLine({ row, limit, onQuantity, onRemove }) {
  const { product, color, size, line, unitPrice, lineTotal } = row;
  const name = `${product.name}, ${color.name}, ${size.name}`;
  const inputId = useId();
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState("");
  const atLimit = line.quantity >= limit;
  const description = [
    error && `${inputId}-error`,
    atLimit && `${inputId}-limit`,
  ]
    .filter(Boolean)
    .join(" ");

  function update(quantity) {
    const result = onQuantity(line, quantity);
    if (result.error) {
      setError(
        result.error === "limit"
          ? "Достигнут допустимый предел корзины"
          : "Введите целое количество от 1",
      );
    } else setError("");
    setDraft(null);
  }

  function commit() {
    if (draft !== null) update(/^\d+$/.test(draft) ? Number(draft) : NaN);
  }

  return (
    <li className={styles.line}>
      <div className={styles.item}>
        <ProductImage src={color.images[0]} alt="" className={styles.image} />
        <div>
          <h2>
            <Link
              to={`/products/${product.id}?color=${color.id}&size=${size.id}`}
            >
              {product.name}
            </Link>
          </h2>
          <p className="muted">
            Цвет: {color.name} · Размер: {size.name}
          </p>
          <p>Цена за шт.: {formatMoney(unitPrice)}</p>
        </div>
      </div>
      <div className={styles.lineActions}>
        <div>
          <label htmlFor={inputId}>Количество</label>
          <div className={styles.stepper}>
            <button
              type="button"
              aria-label={`Уменьшить количество — ${name}`}
              disabled={line.quantity <= 1}
              onClick={() => update(line.quantity - 1)}
            >
              −
            </button>
            <input
              id={inputId}
              aria-label={`Количество — ${name}`}
              type="text"
              inputMode="numeric"
              value={draft ?? line.quantity}
              aria-invalid={Boolean(error)}
              aria-describedby={description || undefined}
              onChange={(event) => {
                setDraft(event.target.value);
                setError("");
              }}
              onBlur={commit}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  commit();
                }
              }}
            />
            <button
              type="button"
              aria-label={`Увеличить количество — ${name}`}
              disabled={atLimit}
              aria-describedby={atLimit ? `${inputId}-limit` : undefined}
              onClick={() => update(line.quantity + 1)}
            >
              +
            </button>
          </div>
          {error && (
            <p id={`${inputId}-error`} className="error-text" role="alert">
              {error}
            </p>
          )}
          {atLimit && (
            <p id={`${inputId}-limit`} className="muted">
              Достигнут допустимый предел корзины
            </p>
          )}
        </div>
        <p className={styles.lineTotal}>
          Сумма <strong>{formatMoney(lineTotal)}</strong>
        </p>
        <button
          type="button"
          data-remove
          aria-label={`Удалить — ${name}`}
          onClick={onRemove}
        >
          Удалить
        </button>
      </div>
    </li>
  );
}

import { useLayoutEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useOutletContext } from "react-router-dom";
import { PromoForm } from "../features/cart/PromoForm.jsx";
import { CartLine } from "../features/cart/CartLine.jsx";
import { lineKey, remove, setPromo } from "../features/cart/cartSlice.js";
import {
  quantityLimit,
  updateCartQuantity,
} from "../features/cart/selectors.js";
import styles from "../features/cart/Cart.module.css";
import { calculateTotals, formatMoney } from "../shared/money.js";
import { StatusMessage } from "../shared/StatusMessage.jsx";

export function CartPage() {
  const cart = useOutletContext();
  const dispatch = useDispatch();
  const [status, setStatus] = useState("");
  const list = useRef(null);
  const emptyHeading = useRef(null);
  const focusEmpty = useRef(false);
  const { summary, storage } = cart;
  const count = summary?.rows.length ?? 0;

  useLayoutEffect(() => {
    if (count === 0 && focusEmpty.current) {
      emptyHeading.current?.focus();
      focusEmpty.current = false;
    }
  }, [count]);

  function updateQuantity(line, quantity) {
    const result = dispatch(
      updateCartQuantity(line, cart.data.products, cart.data.sizes, quantity),
    );
    if (!result.error)
      setStatus(
        `Количество изменено. К оплате ${formatMoney(result.summary.payable)}`,
      );
    return result;
  }

  function changePromo(code) {
    dispatch(setPromo(code));
    const { payable } = calculateTotals(summary.subtotal, code);
    setStatus(
      `${code ? "Промокод применён" : "Промокод удалён"}. К оплате ${formatMoney(payable)}`,
    );
  }

  function removeLine(row, index) {
    const buttons = list.current.querySelectorAll("button[data-remove]");
    const next = buttons[index + 1] ?? buttons[index - 1];
    if (next) next.focus();
    else focusEmpty.current = true;
    dispatch(remove(row.line));
    setStatus(
      `Позиция удалена: ${row.product.name}, ${row.color.name}, ${row.size.name}`,
    );
  }

  return (
    <>
      <h1 tabIndex={-1}>Корзина</h1>
      {storage.readFailed && (
        <StatusMessage error>Не удалось восстановить корзину</StatusMessage>
      )}
      {storage.writeFailed && (
        <StatusMessage error>
          Не удалось сохранить корзину. После обновления изменения могут
          пропасть
        </StatusMessage>
      )}
      {storage.discarded && storage.ready && (
        <StatusMessage>
          Некоторые сохранённые позиции недоступны и были удалены
        </StatusMessage>
      )}
      {cart.pending && !cart.error && (
        <StatusMessage>Загрузка корзины…</StatusMessage>
      )}
      {(cart.error || cart.refreshingWithError) && (
        <StatusMessage error onRetry={cart.retry} retrying={cart.retrying}>
          Не удалось загрузить корзину
        </StatusMessage>
      )}
      {summary && count === 0 && (
        <section className="status-panel">
          <h2 tabIndex={-1} ref={emptyHeading}>
            Корзина пуста
          </h2>
          <Link className="action-link" to="/">
            Перейти в каталог
          </Link>
        </section>
      )}
      {summary && count > 0 && (
        <div className={styles.layout}>
          <ul className={styles.lines} ref={list}>
            {summary.rows.map((row, index) => (
              <CartLine
                key={lineKey(row.line)}
                row={row}
                limit={quantityLimit(summary, row)}
                onQuantity={updateQuantity}
                onRemove={() => removeLine(row, index)}
              />
            ))}
          </ul>
          <section className={styles.summary} aria-labelledby="summary-title">
            <h2 id="summary-title">Итого</h2>
            <dl>
              <div className={styles.summaryRow}>
                <dt>Промежуточный итог</dt>
                <dd>{formatMoney(summary.subtotal)}</dd>
              </div>
            </dl>
            <PromoForm promo={cart.cart.promo} onChange={changePromo} />
            <dl>
              {cart.cart.promo && (
                <div className={styles.summaryRow}>
                  <dt>Скидка</dt>
                  <dd>{`−${formatMoney(summary.discount)}`}</dd>
                </div>
              )}
              <div className={`${styles.summaryRow} ${styles.payable}`}>
                <dt>К оплате</dt>
                <dd>{formatMoney(summary.payable)}</dd>
              </div>
            </dl>
          </section>
        </div>
      )}
      <p role="status" className="feedback">
        {status}
      </p>
    </>
  );
}

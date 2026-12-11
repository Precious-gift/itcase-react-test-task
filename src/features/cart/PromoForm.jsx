import { useId, useRef, useState } from "react";
import styles from "./Cart.module.css";

export function PromoForm({ promo, onChange }) {
  const id = useId();
  const input = useRef(null);
  const [draft, setDraft] = useState("");
  const [invalid, setInvalid] = useState(false);

  function apply(event) {
    event.preventDefault();
    const normalized = draft.trim().toUpperCase();
    if (normalized !== "SALE10") {
      setInvalid(true);
      return;
    }
    onChange(normalized);
    setDraft("");
    setInvalid(false);
  }

  return (
    <form className={styles.promoForm} onSubmit={apply}>
      <label htmlFor={id}>
        Промокод
        <input
          ref={input}
          id={id}
          type="text"
          value={draft}
          aria-invalid={invalid}
          autoComplete="off"
          aria-describedby={invalid ? `${id}-error` : undefined}
          onChange={(event) => {
            setDraft(event.target.value);
            setInvalid(false);
          }}
        />
      </label>
      {invalid && (
        <p className="error-text" role="alert" id={`${id}-error`}>
          Промокод недействителен
        </p>
      )}
      <button type="submit">Применить</button>
      {promo && (
        <>
          <p>Применён промокод {promo}</p>
          <button
            type="button"
            onClick={() => {
              setInvalid(false);
              onChange(null);
              input.current?.focus();
            }}
          >
            Удалить промокод
          </button>
        </>
      )}
    </form>
  );
}

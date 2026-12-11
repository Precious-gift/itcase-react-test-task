import styles from "./Product.module.css";

export function VariantPicker({ colors, sizes, color, size, onColor, onSize }) {
  return (
    <>
      <fieldset>
        <legend>Цвет</legend>
        <div className={styles.options}>
          {colors.map((item) => {
            const selected = item.id === color?.id;
            const label = item.sizes.length
              ? item.name
              : `${item.name} · Нет в наличии`;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onColor(item)}
              >
                {selected && <span aria-hidden="true">✓ </span>}
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>
      <fieldset aria-describedby="size-note">
        <legend>Размер</legend>
        <div className={styles.options}>
          {sizes.map((item) => {
            const available = color?.sizes.includes(item.id);
            const selected = size === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={!available}
                aria-pressed={selected}
                aria-label={available ? item.name : `${item.name} — недоступен`}
                onClick={() => onSize(item.id)}
              >
                {selected && <span aria-hidden="true">✓ </span>}
                {available ? <span>{item.name}</span> : <s>{item.name}</s>}
              </button>
            );
          })}
        </div>
        <p id="size-note" className="muted">
          Зачёркнутые размеры недоступны для этого цвета.
        </p>
      </fieldset>
    </>
  );
}

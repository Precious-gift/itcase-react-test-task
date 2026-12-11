import styles from "./Catalogue.module.css";

export function CatalogueControls({ filters, onChange, searchRef }) {
  return (
    <div className={styles.controls}>
      <label className={styles.field}>
        Поиск по названию
        <input
          ref={searchRef}
          type="search"
          value={filters.search}
          onChange={(event) =>
            onChange({ ...filters, search: event.target.value })
          }
        />
      </label>
      <label className={styles.stock}>
        <input
          type="checkbox"
          checked={filters.inStock}
          onChange={(event) =>
            onChange({ ...filters, inStock: event.target.checked })
          }
        />
        В наличии
      </label>
      <label className={styles.field}>
        Сортировка по цене
        <select
          value={filters.sort}
          onChange={(event) =>
            onChange({ ...filters, sort: event.target.value })
          }
        >
          <option value="default">По умолчанию</option>
          <option value="asc">По возрастанию</option>
          <option value="desc">По убыванию</option>
        </select>
      </label>
    </div>
  );
}

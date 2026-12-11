import { useRef, useState } from "react";
import { CatalogueControls } from "../features/catalogue/CatalogueControls.jsx";
import { ProductCard } from "../features/catalogue/ProductCard.jsx";
import {
  defaultFilters,
  filterProducts,
} from "../features/catalogue/catalogue.js";
import { useProducts } from "../features/catalogue/queries.js";
import { StatusMessage } from "../shared/StatusMessage.jsx";
import styles from "../features/catalogue/Catalogue.module.css";

export function CataloguePage() {
  const { data, isPending, isError, isFetching, refetch } = useProducts();
  const [filters, setFilters] = useState(defaultFilters);
  const search = useRef(null);
  const matches = data ? filterProducts(data, filters) : [];

  function reset() {
    setFilters(defaultFilters);
    search.current?.focus();
  }

  return (
    <>
      <h1 tabIndex={-1}>Каталог</h1>
      {isPending && <StatusMessage>Загрузка товаров…</StatusMessage>}
      {isError && (
        <StatusMessage error onRetry={() => refetch()} retrying={isFetching}>
          Не удалось загрузить товары
        </StatusMessage>
      )}
      {data && (
        <>
          <CatalogueControls
            filters={filters}
            onChange={setFilters}
            searchRef={search}
          />
          {matches.length > 0 && (
            <ul className={styles.grid}>
              {matches.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ul>
          )}
          {data.length === 0 && (
            <StatusMessage>В каталоге пока нет товаров</StatusMessage>
          )}
          {data.length > 0 && matches.length === 0 && (
            <div className="status-panel">
              <p role="status">Товары не найдены</p>
              <button type="button" onClick={reset}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}

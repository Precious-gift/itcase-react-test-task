import { useLayoutEffect, useRef } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useCartSummary } from "../features/cart/useCartSummary.js";
import { formatMoney } from "../shared/money.js";
import { ErrorBoundary } from "../shared/ErrorBoundary.jsx";
import styles from "./Layout.module.css";

export function Layout() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const lastPath = useRef(pathname);
  const cart = useCartSummary();
  const label = cart.error
    ? "Не удалось загрузить"
    : cart.pending
      ? "Загрузка…"
      : `${cart.summary.units} шт. · ${formatMoney(cart.summary.payable)}`;
  useLayoutEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    main.current.querySelector("h1")?.focus();
  }, [pathname]);

  return (
    <>
      <a className={styles.skip} href="#main">
        Перейти к содержанию
      </a>
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Основная навигация">
          <NavLink to="/" end>
            Каталог
          </NavLink>
          <NavLink to="/cart" end>
            <span key={label}>{`Корзина · ${label}`}</span>
          </NavLink>
        </nav>
      </header>
      <main id="main" className={styles.main} ref={main} tabIndex={-1}>
        <ErrorBoundary key={pathname}>
          <Outlet context={cart} />
        </ErrorBoundary>
      </main>
    </>
  );
}

import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <>
      <h1 tabIndex={-1}>Страница не найдена</h1>
      <Link to="/">Перейти в каталог</Link>
    </>
  );
}

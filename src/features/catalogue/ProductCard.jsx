import { Link } from "react-router-dom";
import { ProductImage } from "../../shared/ProductImage.jsx";
import { formatMoney } from "../../shared/money.js";
import { isInStock, minimumPrice } from "./catalogue.js";
import styles from "./Catalogue.module.css";

export function ProductCard({ product }) {
  const stocked = isInStock(product);
  const price = minimumPrice(product);
  const color = product.colors[0];

  return (
    <li className={styles.card}>
      <Link to={`/products/${product.id}`} aria-label={product.name}>
        <ProductImage
          className={styles.image}
          src={color?.images[0]}
          alt={color ? `${product.name}, ${color.name}` : product.name}
          lazy
        />
        <div className={styles.cardInfo}>
          <h2>{product.name}</h2>
          <p>
            {price === null ? "Цена недоступна" : `от ${formatMoney(price)}`}
          </p>
          <p className={stocked ? "success-text" : "muted"}>
            {stocked ? "В наличии" : "Нет в наличии"}
          </p>
        </div>
      </Link>
    </li>
  );
}

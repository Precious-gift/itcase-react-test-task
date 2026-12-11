import { useState } from "react";
import { ProductImage } from "../../shared/ProductImage.jsx";
import styles from "./Product.module.css";

const views = {
  front: "вид спереди",
  back: "вид сзади",
  side: "вид сбоку",
  detail: "деталь",
};

export function Gallery({ productName, color }) {
  const [index, setIndex] = useState(0);
  const images = color?.images ?? [];
  const src = images[index];
  const view = src?.match(/_(front|back|side|detail)\./)?.[1];
  const alt = [productName, color?.name, views[view]]
    .filter(Boolean)
    .join(", ");

  return (
    <div className={styles.gallery}>
      <ProductImage src={src} alt={alt} className={styles.mainImage} />
      {images.length > 1 && (
        <div
          className={styles.options}
          aria-label="Фотографии товара"
          role="group"
        >
          {images.map((image, position) => (
            <button
              key={image}
              type="button"
              className={styles.thumb}
              aria-label={`Фото ${position + 1} из ${images.length}`}
              aria-pressed={position === index}
              onClick={() => setIndex(position)}
            >
              <ProductImage src={image} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

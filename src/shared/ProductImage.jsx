import { useState } from "react";

export function ProductImage({ src, alt, className, lazy = false }) {
  const [failedSource, setFailedSource] = useState(null);
  const missing = !src || failedSource === src;

  return (
    <div className={`product-image ${className ?? ""}`}>
      {missing ? (
        <span
          role={alt ? "img" : undefined}
          aria-label={alt ? `${alt}. Фото недоступно` : undefined}
        >
          Фото недоступно
        </span>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={lazy ? "lazy" : undefined}
          onError={() => setFailedSource(src)}
        />
      )}
    </div>
  );
}

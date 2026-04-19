import type { Product } from "../../types";
import { formatPrice } from "../../utils/currency";
import { getPrimaryProductImage } from "../../utils/productImages";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <a className="product-image" href={`#/products/${product.id}`} aria-label={`Xem ${product.name}`}>
        <img src={getPrimaryProductImage(product)} alt={product.name} />
        <span>{product.badge}</span>
      </a>
      <div className="product-info">
        <p>
          {product.category} / {product.gender}
        </p>
        <h3>
          <a href={`#/products/${product.id}`}>{product.name}</a>
        </h3>
        <div className="meta-row">
          <span>{product.color}</span>
          <span>Còn {product.stock}</span>
        </div>
        <div className="sizes" aria-label={`Size cho ${product.name}`}>
          {product.sizes.map((size) => (
            <span key={size}>{size}</span>
          ))}
        </div>
        <div className="price-row">
          <strong>{formatPrice(product.price)}</strong>
          {product.oldPrice ? <del>{formatPrice(product.oldPrice)}</del> : null}
        </div>
        <a className="product-detail-link" href={`#/products/${product.id}`}>
          Xem chi tiết
        </a>
      </div>
    </article>
  );
}

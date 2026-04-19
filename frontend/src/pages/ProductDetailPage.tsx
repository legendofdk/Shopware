import { useState } from "react";
import type { Product } from "../types";
import { formatPrice } from "../utils/currency";
import { getPrimaryProductImage, getProductImages } from "../utils/productImages";

type ProductDetailPageProps = {
  product?: Product;
  relatedProducts: Product[];
  onAddToCart: (product: Product, size: string, quantity: number) => Promise<void>;
};

export function ProductDetailPage({
  product,
  relatedProducts,
  onAddToCart,
}: ProductDetailPageProps) {
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? "M");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product ? getPrimaryProductImage(product) : "");

  if (!product) {
    return (
      <section className="product-detail-page">
        <p className="eyebrow">Not found</p>
        <h2>Không tìm thấy sản phẩm.</h2>
        <a className="secondary-link" href="#/products">
          Quay lại sản phẩm
        </a>
      </section>
    );
  }

  return (
    <>
      <section className="product-detail-page" aria-labelledby="product-detail-title">
        <div className="product-detail-media">
          <img src={selectedImage || getPrimaryProductImage(product)} alt={product.name} />
          <div className="product-thumbnail-list" aria-label="Ảnh sản phẩm">
            {getProductImages(product).map((image) => (
              <button
                className={image === selectedImage ? "active" : ""}
                key={image}
                onClick={() => setSelectedImage(image)}
              >
                <img src={image} alt={product.name} />
              </button>
            ))}
          </div>
        </div>
        <div className="product-detail-info">
          <p className="eyebrow">
            {product.category} / {product.gender}
          </p>
          <h1 id="product-detail-title">{product.name}</h1>
          <div className="price-row product-detail-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice ? <del>{formatPrice(product.oldPrice)}</del> : null}
          </div>
          <p>
            Màu {product.color}. Còn {product.stock} sản phẩm. Chọn size và số lượng trước khi
            thêm vào giỏ.
          </p>

          <div className="detail-control">
            <span>Size</span>
            <div className="detail-size-list">
              {product.sizes.map((size) => (
                <button
                  className={selectedSize === size ? "active" : ""}
                  key={size}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <label className="detail-control">
            Số lượng
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value))}
            />
          </label>

          <button
            className="detail-add-button"
            disabled={product.stock <= 0}
            onClick={() => onAddToCart(product, selectedSize, quantity)}
          >
            Thêm vào giỏ
          </button>
        </div>
      </section>

      {relatedProducts.length > 0 ? (
        <section className="page-section" aria-labelledby="related-title">
          <div className="section-heading">
            <p className="eyebrow">Related</p>
            <h2 id="related-title">Sản phẩm cùng danh mục</h2>
          </div>
          <div className="mini-product-list related-products">
            {relatedProducts.map((item) => (
              <a href={`#/products/${item.id}`} key={item.id}>
                <img src={getPrimaryProductImage(item)} alt={item.name} />
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>
                  <strong>{formatPrice(item.price)}</strong>
                </div>
              </a>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

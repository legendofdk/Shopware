import { HeroSection } from "../components/home/HeroSection";
import type { Product } from "../types";
import { getPrimaryProductImage } from "../utils/productImages";

type HomePageProps = {
  products: Product[];
};

export function HomePage({ products }: HomePageProps) {
  const featuredProducts = products.slice(0, 3);
  const newProducts = products.slice(-3).reverse();
  const saleProducts = products.filter((product) => product.oldPrice).slice(0, 3);
  const categories = Array.from(new Set(products.map((product) => product.category))).slice(0, 6);
  const editorialProducts = products.slice(0, 2);

  return (
    <>
      <HeroSection />

      <section className="home-editorial-section" aria-labelledby="editorial-title">
        <div className="section-heading">
          <p className="eyebrow">Curated looks</p>
          <h2 id="editorial-title">Trang phục cho nhịp sống hiện đại</h2>
        </div>
        <div className="editorial-grid">
          {editorialProducts.map((product) => (
            <a href={`#/products/${product.id}`} key={product.id}>
              <img src={getPrimaryProductImage(product)} alt={product.name} />
              <span>{product.category}</span>
              <strong>{product.name}</strong>
            </a>
          ))}
        </div>
      </section>

      <section className="home-category-section" aria-labelledby="category-title">
        <div className="section-heading">
          <p className="eyebrow">Shop by category</p>
          <h2 id="category-title">Mua nhanh theo danh mục</h2>
        </div>
        <div className="category-showcase">
          {categories.map((category) => {
            const product = products.find((item) => item.category === category);

            return (
              <a href="#/products" key={category}>
                {product ? <img src={getPrimaryProductImage(product)} alt={category} /> : null}
                <span>{category}</span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="home-featured-section" aria-labelledby="featured-title">
        <div className="section-heading">
          <p className="eyebrow">Featured</p>
          <h2 id="featured-title">Sản phẩm nổi bật trong mùa này</h2>
        </div>
        <div className="home-campaign-grid">
          {featuredProducts.map((product) => (
            <a href={`#/products/${product.id}`} key={product.id}>
              <img src={getPrimaryProductImage(product)} alt={product.name} />
              <div>
                <span>{product.badge}</span>
                <strong>{product.name}</strong>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="home-split-section" aria-labelledby="new-arrivals-title">
        <div>
          <p className="eyebrow">New arrivals</p>
          <h2 id="new-arrivals-title">Hàng mới về</h2>
          <p>Những mẫu vừa cập nhật cho tủ đồ hằng ngày.</p>
          <a className="secondary-link" href="#/products">
            Xem tất cả
          </a>
        </div>
        <div className="mini-product-list">
          {newProducts.map((product) => (
            <a href={`#/products/${product.id}`} key={product.id}>
              <img src={getPrimaryProductImage(product)} alt={product.name} />
              <div>
                <h3>{product.name}</h3>
                <p>{product.category}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {saleProducts.length > 0 ? (
        <>
          <section className="page-section" aria-labelledby="sale-title">
            <div className="section-heading">
              <p className="eyebrow">Sale edit</p>
              <h2 id="sale-title">Những lựa chọn đang được chú ý</h2>
            </div>
            <div className="home-campaign-grid compact">
              {saleProducts.map((product) => (
                <a href={`#/products/${product.id}`} key={product.id}>
                  <img src={getPrimaryProductImage(product)} alt={product.name} />
                  <div>
                    <span>{product.badge}</span>
                    <strong>{product.name}</strong>
                  </div>
                </a>
              ))}
            </div>
          </section>
        </>
      ) : null}
    </>
  );
}

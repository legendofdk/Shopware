import type { CartItem, OrderTotals } from "../types";
import { formatPrice } from "../utils/currency";

type CartPageProps = {
  cart: CartItem[];
  totals: OrderTotals;
  onRemoveItem: (id: number, size: string) => void;
  onUpdateQuantity: (id: number, size: string, quantity: number) => void;
};

export function CartPage({ cart, totals, onRemoveItem, onUpdateQuantity }: CartPageProps) {
  return (
    <section className="cart-page" aria-labelledby="cart-title">
      <div className="section-heading">
        <p className="eyebrow">Cart</p>
        <h2 id="cart-title">Giỏ hàng của bạn</h2>
      </div>

      {cart.length === 0 ? (
        <p className="empty-cart">Chưa có sản phẩm trong giỏ.</p>
      ) : (
        <div className="cart-page-layout">
          <div className="cart-page-items">
            {cart.map((item) => (
              <article className="cart-page-item" key={`${item.id}-${item.size}`}>
                <img src={item.image} alt={item.name} />
                <div>
                  <h3>{item.name}</h3>
                  <p>
                    Size {item.size} / {item.color} / {formatPrice(item.price)}
                  </p>
                </div>
                <div className="quantity-row">
                  <button onClick={() => onUpdateQuantity(item.id, item.size, item.quantity - 1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.id, item.size, item.quantity + 1)}>
                    +
                  </button>
                  <button onClick={() => onRemoveItem(item.id, item.size)}>Xóa</button>
                </div>
              </article>
            ))}
          </div>
          <aside className="summary">
            <h3>Tóm tắt</h3>
            <p>
              Tạm tính <strong>{formatPrice(totals.subtotal)}</strong>
            </p>
            <p>
              Phí ship <strong>{formatPrice(totals.shippingFee)}</strong>
            </p>
            <p className="summary-total">
              Tổng cộng <strong>{formatPrice(totals.total)}</strong>
            </p>
            <a className="primary-link" href="#/checkout">
              Đi tới checkout
            </a>
          </aside>
        </div>
      )}
    </section>
  );
}

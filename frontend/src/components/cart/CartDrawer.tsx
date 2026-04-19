import type { CartItem } from "../../types";
import { formatPrice } from "../../utils/currency";

type CartDrawerProps = {
  cart: CartItem[];
  isOpen: boolean;
  total: number;
  onClose: () => void;
  onRemoveItem: (id: number, size: string) => void;
  onUpdateQuantity: (id: number, size: string, quantity: number) => void;
};

export function CartDrawer({
  cart,
  isOpen,
  total,
  onClose,
  onRemoveItem,
  onUpdateQuantity,
}: CartDrawerProps) {
  return (
    <aside className={`cart-drawer ${isOpen ? "open" : ""}`} aria-label="Giỏ hàng">
      <div className="drawer-header">
        <h2>Giỏ hàng</h2>
        <button onClick={onClose}>Đóng</button>
      </div>
      {cart.length === 0 ? (
        <p className="empty-cart">Chưa có sản phẩm trong giỏ.</p>
      ) : (
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={`${item.id}-${item.size}`}>
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>
                  Size {item.size} / {formatPrice(item.price)}
                </p>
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
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="drawer-footer">
        <div>
          <span>Tổng</span>
          <strong>{formatPrice(total)}</strong>
        </div>
        {cart.length > 0 ? (
          <a className="drawer-checkout" href="#/checkout" onClick={onClose}>
            Thanh toán
          </a>
        ) : null}
      </div>
    </aside>
  );
}

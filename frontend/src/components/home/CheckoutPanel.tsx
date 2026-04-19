import type { FormEvent } from "react";
import type { OrderTotals } from "../../types";
import { formatPrice } from "../../utils/currency";

type CheckoutPanelProps = {
  hasCartItems: boolean;
  totals: OrderTotals;
  onCreateOrder: (input: {
    receiverName: string;
    receiverPhone: string;
    shippingAddress: string;
    paymentMethod: string;
  }) => Promise<void>;
};

export function CheckoutPanel({ hasCartItems, totals, onCreateOrder }: CheckoutPanelProps) {
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    await onCreateOrder({
      receiverName: String(form.get("receiverName") ?? ""),
      receiverPhone: String(form.get("receiverPhone") ?? ""),
      shippingAddress: String(form.get("shippingAddress") ?? ""),
      paymentMethod: String(form.get("paymentMethod") ?? "cod"),
    });
  }

  return (
    <section className="checkout-panel" id="checkout" aria-labelledby="checkout-title">
      <div>
        <p className="eyebrow">Checkout</p>
        <h2 id="checkout-title">Thông tin nhận hàng</h2>
        <p>Form mẫu cho luồng đặt hàng COD hoặc thanh toán online ở bước backend.</p>
      </div>
      <form onSubmit={handleSubmit}>
        <label>
          Họ tên
          <input name="receiverName" required placeholder="Nguyễn Minh Anh" />
        </label>
        <label>
          Số điện thoại
          <input name="receiverPhone" required placeholder="0901234567" />
        </label>
        <label>
          Địa chỉ
          <input
            name="shippingAddress"
            required
            placeholder="Số nhà, phường/xã, quận/huyện, tỉnh/thành"
          />
        </label>
        <label>
          Phương thức thanh toán
          <select name="paymentMethod" defaultValue="cod">
            <option value="cod">Thanh toán khi nhận hàng</option>
            <option value="online">Thanh toán online</option>
          </select>
        </label>
        <button disabled={!hasCartItems} type="submit">
          Đặt hàng
        </button>
      </form>
      <aside className="summary">
        <h3>Tóm tắt đơn hàng</h3>
        <p>
          Tạm tính <strong>{formatPrice(totals.subtotal)}</strong>
        </p>
        <p>
          Phí ship <strong>{formatPrice(totals.shippingFee)}</strong>
        </p>
        <p className="summary-total">
          Tổng cộng <strong>{formatPrice(totals.total)}</strong>
        </p>
      </aside>
    </section>
  );
}

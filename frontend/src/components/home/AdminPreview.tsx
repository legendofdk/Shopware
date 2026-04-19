import { formatPrice } from "../../utils/currency";

export function AdminPreview() {
  return (
    <section className="admin-preview" id="admin" aria-labelledby="admin-title">
      <div>
        <p className="eyebrow">Admin quick view</p>
        <h2 id="admin-title">Bảng điều khiển vận hành</h2>
      </div>
      <div className="metric-list">
        <div>
          <span>Doanh thu hôm nay</span>
          <strong>{formatPrice(12450000)}</strong>
        </div>
        <div>
          <span>Đơn mới</span>
          <strong>32</strong>
        </div>
        <div>
          <span>Sắp hết hàng</span>
          <strong>7 SKU</strong>
        </div>
        <div>
          <span>Tỉ lệ hoàn tất</span>
          <strong>91%</strong>
        </div>
      </div>
    </section>
  );
}

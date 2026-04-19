import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useState } from "react";
import { api, type AdminDashboard } from "../services/api";
import type { Order, Product, User } from "../types";
import { formatPrice } from "../utils/currency";
import { getPrimaryProductImage } from "../utils/productImages";

type AdminPageProps = {
  user: User | null;
  products: Product[];
  onCreateProduct: (input: Omit<Product, "id">, imageFiles: File[]) => Promise<void>;
  onUpdateProduct: (
    id: number,
    input: Omit<Product, "id">,
    imageFiles: File[],
  ) => Promise<void>;
  onDeleteProduct: (id: number) => Promise<void>;
  onNotify: (message: string) => void;
};

type AdminTab = "dashboard" | "products" | "orders" | "users";
type EditableImage = {
  id: string;
  url: string;
  file?: File;
  existing: boolean;
};

const adminTabs: Array<{ id: AdminTab; label: string }> = [
  { id: "dashboard", label: "Dashboard" },
  { id: "products", label: "Sản phẩm" },
  { id: "orders", label: "Đơn hàng" },
  { id: "users", label: "Khách hàng" },
];

const orderStatuses = [
  "pending",
  "confirmed",
  "processing",
  "shipping",
  "delivered",
  "completed",
  "cancelled",
  "refunded",
];

const paymentStatuses = ["unpaid", "pending", "paid", "failed", "refunded"];
function productFromForm(
  form: FormData,
  images: EditableImage[],
  current?: Product,
): Omit<Product, "id"> {
  const imageUrls = images.map((image) => image.url);

  return {
    name: String(form.get("name") ?? current?.name ?? ""),
    category: String(form.get("category") ?? current?.category ?? "Áo thun"),
    gender: String(form.get("gender") ?? current?.gender ?? "Unisex"),
    color: String(form.get("color") ?? current?.color ?? ""),
    price: Number(form.get("price") ?? current?.price ?? 0),
    oldPrice: Number(form.get("oldPrice") || 0) || undefined,
    image: imageUrls[0] ?? current?.image ?? "",
    images: imageUrls,
    badge: String(form.get("badge") ?? current?.badge ?? "Mới"),
    stock: Number(form.get("stock") ?? current?.stock ?? 0),
    sizes: String(form.get("sizes") ?? current?.sizes.join(",") ?? "M")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    status: String(form.get("status") ?? current?.status ?? "active"),
  };
}

export function AdminPage({
  user,
  products,
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
  onNotify,
}: AdminPageProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [dashboard, setDashboard] = useState<AdminDashboard | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editableImages, setEditableImages] = useState<EditableImage[]>([]);

  useEffect(() => {
    if (!editingProduct) {
      setEditableImages([]);
      return;
    }

    const images = editingProduct.images?.length ? editingProduct.images : [editingProduct.image];
    setEditableImages(
      images.filter(Boolean).map((url) => ({
        id: url,
        url,
        existing: true,
      })),
    );
  }, [editingProduct]);

  useEffect(() => {
    if (user?.role === "admin") {
      void loadAdminData();
    }
  }, [user]);

  async function loadAdminData() {
    try {
      const [dashboardData, orderData, userData] = await Promise.all([
        api.getAdminDashboard(),
        api.getOrders(),
        api.getAdminUsers(),
      ]);
      setDashboard(dashboardData.dashboard);
      setOrders(orderData.orders);
      setUsers(userData.users);
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Không tải được dữ liệu admin.");
    }
  }

  async function handleProductSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const imageFiles = editableImages
      .filter((image) => image.file)
      .map((image) => image.file as File);

    try {
      if (editingProduct) {
        await onUpdateProduct(editingProduct.id, productFromForm(form, editableImages, editingProduct), imageFiles);
        setEditingProduct(null);
        onNotify("Đã cập nhật sản phẩm.");
      } else {
        await onCreateProduct(productFromForm(form, editableImages), imageFiles);
        onNotify("Đã thêm sản phẩm.");
      }

      formElement.reset();
      setEditableImages([]);
      await loadAdminData();
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Không lưu được sản phẩm.");
    }
  }

  function handleImageSelection(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    const nextImages = files.map((file) => ({
      id: `${file.name}-${file.lastModified}-${crypto.randomUUID()}`,
      url: URL.createObjectURL(file),
      file,
      existing: false,
    }));

    setEditableImages((current) => [...current, ...nextImages]);
    event.target.value = "";
  }

  function removeEditableImage(id: string) {
    setEditableImages((current) => {
      const target = current.find((image) => image.id === id);
      if (target?.file) {
        URL.revokeObjectURL(target.url);
      }

      return current.filter((image) => image.id !== id);
    });
  }

  async function updateOrder(order: Order, form: FormData) {
    try {
      await api.updateOrderStatus(order.id, {
        orderStatus: String(form.get("orderStatus") ?? order.orderStatus),
        paymentStatus: String(form.get("paymentStatus") ?? order.paymentStatus),
      });
      await loadAdminData();
      onNotify(`Đã cập nhật đơn ${order.orderCode}.`);
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Không cập nhật được đơn hàng.");
    }
  }

  if (user?.role !== "admin") {
    return (
      <section className="admin-manager" aria-labelledby="admin-title">
        <div>
          <p className="eyebrow">Admin</p>
          <h2 id="admin-title">Trang quản trị</h2>
          <p>Đăng nhập bằng tài khoản admin để quản lý shop.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-page" aria-labelledby="admin-title">
      <aside className="account-sidebar">
        <p className="eyebrow">Admin</p>
        <h2 id="admin-title">Quản trị shop</h2>
        <div className="account-tabs">
          {adminTabs.map((tab) => (
            <button
              className={activeTab === tab.id ? "active" : ""}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </aside>

      <div className="account-content">
        {activeTab === "dashboard" && dashboard ? (
          <div className="account-panel">
            <h3>Dashboard tổng quan</h3>
            <div className="account-metrics">
              <div>
                <span>Doanh thu</span>
                <strong>{formatPrice(dashboard.revenue)}</strong>
              </div>
              <div>
                <span>Tổng đơn</span>
                <strong>{dashboard.totalOrders}</strong>
              </div>
              <div>
                <span>Đơn mới</span>
                <strong>{dashboard.pendingOrders}</strong>
              </div>
              <div>
                <span>Sản phẩm</span>
                <strong>{dashboard.totalProducts}</strong>
              </div>
              <div>
                <span>Khách hàng</span>
                <strong>{dashboard.totalUsers}</strong>
              </div>
            </div>

            <div className="admin-dashboard-lists">
              <div>
                <h4>Sắp hết hàng</h4>
                {dashboard.lowStockProducts.map((product) => (
                  <p key={product.id}>
                    {product.name} <strong>{product.stock}</strong>
                  </p>
                ))}
              </div>
              <div>
                <h4>Bán chạy</h4>
                {dashboard.bestSellers.length === 0 ? <p>Chưa có dữ liệu.</p> : null}
                {dashboard.bestSellers.map((product) => (
                  <p key={product.productId}>
                    {product.name} <strong>{product.sold}</strong>
                  </p>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {activeTab === "products" ? (
          <div className="account-panel">
            <div className="admin-product-heading">
              <div>
                <p className="eyebrow">Product editor</p>
                <h3>{editingProduct ? "Sửa sản phẩm" : "Thêm sản phẩm mới"}</h3>
                <p>Nhập thông tin theo từng nhóm. Các trường bắt buộc đã được đánh dấu sẵn.</p>
              </div>
              {editingProduct ? (
                <button
                  type="button"
                  onClick={() => {
                    setEditingProduct(null);
                    setEditableImages([]);
                  }}
                >
                  Thêm sản phẩm khác
                </button>
              ) : null}
            </div>

            <form className="admin-product-form" onSubmit={handleProductSubmit}>
              <section>
                <h4>Thông tin cơ bản</h4>
                <div className="admin-form-grid">
                  <label>
                    Tên sản phẩm
                    <input name="name" required defaultValue={editingProduct?.name} placeholder="Áo sơ mi linen" />
                  </label>
                  <label>
                    Danh mục
                    <input
                      name="category"
                      required
                      defaultValue={editingProduct?.category}
                      placeholder="Áo thun, Quần, Đầm..."
                    />
                  </label>
                  <label>
                    Dành cho
                    <select name="gender" defaultValue={editingProduct?.gender ?? "Unisex"}>
                      <option>Nam</option>
                      <option>Nữ</option>
                      <option>Unisex</option>
                    </select>
                  </label>
                  <label>
                    Màu sắc
                    <input name="color" required defaultValue={editingProduct?.color} placeholder="Trắng" />
                  </label>
                </div>
              </section>

              <section>
                <h4>Giá và tồn kho</h4>
                <div className="admin-form-grid">
                  <label>
                    Giá bán
                    <input
                      name="price"
                      required
                      type="number"
                      min="0"
                      defaultValue={editingProduct?.price}
                      placeholder="690000"
                    />
                  </label>
                  <label>
                    Giá trước giảm
                    <input
                      name="oldPrice"
                      type="number"
                      min="0"
                      defaultValue={editingProduct?.oldPrice}
                      placeholder="790000"
                    />
                  </label>
                  <label>
                    Số lượng trong kho
                    <input
                      name="stock"
                      required
                      type="number"
                      min="0"
                      defaultValue={editingProduct?.stock}
                      placeholder="20"
                    />
                  </label>
                  <label>
                    Nhãn hiển thị
                    <input name="badge" defaultValue={editingProduct?.badge ?? "Mới"} placeholder="Mới" />
                  </label>
                </div>
              </section>

              <section>
                <h4>Size / biến thể</h4>
                <label className="size-manual-field">
                  Nhập các size, cách nhau bằng dấu phẩy
                  <input
                    name="sizes"
                    required
                    defaultValue={editingProduct?.sizes.join(", ") ?? "S, M, L"}
                    placeholder="Ví dụ: S, M, L hoặc 38, 39, 40, 41"
                  />
                  <span>
                    Dùng cho quần áo, giày dép hoặc phụ kiện. Ví dụ: `S, M, L`, `38, 39, 40`,
                    `Freesize`.
                  </span>
                </label>
              </section>

              <section>
                <h4>Ảnh sản phẩm</h4>
                <div className="admin-image-editor">
                  <div className="admin-image-preview">
                    {editableImages.length > 0 ? (
                      <div className="admin-image-preview-list">
                        {editableImages.map((image, index) => (
                          <figure key={image.id}>
                            <img src={image.url} alt={`Ảnh sản phẩm ${index + 1}`} />
                            <button type="button" onClick={() => removeEditableImage(image.id)}>
                              x
                            </button>
                            {index === 0 ? <figcaption>Đại diện</figcaption> : null}
                          </figure>
                        ))}
                      </div>
                    ) : (
                      <span>Chọn một hoặc nhiều ảnh từ máy của bạn</span>
                    )}
                  </div>
                  <div className="admin-image-fields">
                    <label>
                      Chọn ảnh sản phẩm
                      <input name="imageFiles" type="file" accept="image/*" multiple onChange={handleImageSelection} />
                      <span>
                        Có thể chọn nhiều ảnh cùng lúc. Ảnh đầu tiên trong danh sách sẽ làm ảnh đại diện.
                      </span>
                    </label>
                  </div>
                </div>
              </section>

              <section>
                <h4>Hiển thị</h4>
                <div className="admin-form-grid">
                  <label>
                    Trạng thái bán hàng
                    <select name="status" defaultValue={editingProduct?.status ?? "active"}>
                      <option value="active">Đang bán</option>
                      <option value="inactive">Tạm ẩn</option>
                      <option value="draft">Bản nháp</option>
                    </select>
                  </label>
                </div>
              </section>

              <div className="admin-form-actions">
                <button type="submit">{editingProduct ? "Lưu thay đổi" : "Thêm sản phẩm"}</button>
                {editingProduct ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProduct(null);
                      setEditableImages([]);
                    }}
                  >
                    Hủy sửa
                  </button>
                ) : null}
              </div>
            </form>

            <div className="admin-product-list">
              {products.map((product) => (
                <div key={product.id}>
                  <img src={getPrimaryProductImage(product)} alt={product.name} />
                  <span>{product.name}</span>
                  <div className="admin-product-thumbs">
                    {(product.images?.length ? product.images : [product.image]).slice(0, 4).map((image) => (
                      <img src={image} alt={product.name} key={image} />
                    ))}
                  </div>
                  <strong>
                    {formatPrice(product.price)} / kho {product.stock}
                  </strong>
                  <button onClick={() => setEditingProduct(product)}>Sửa</button>
                  <button onClick={() => onDeleteProduct(product.id)}>Xóa</button>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "orders" ? (
          <div className="account-panel">
            <h3>Quản lý đơn hàng</h3>
            <div className="admin-order-list">
              {orders.map((order) => (
                <form
                  key={order.id}
                  onSubmit={(event) => {
                    event.preventDefault();
                    void updateOrder(order, new FormData(event.currentTarget));
                  }}
                >
                  <div>
                    <h4>{order.orderCode}</h4>
                    <p>
                      {order.receiverName} / {formatPrice(order.total)}
                    </p>
                  </div>
                  <select name="orderStatus" defaultValue={order.orderStatus}>
                    {orderStatuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                  <select name="paymentStatus" defaultValue={order.paymentStatus}>
                    {paymentStatuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                  <button type="submit">Cập nhật</button>
                </form>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "users" ? (
          <div className="account-panel">
            <h3>Khách hàng</h3>
            <div className="admin-user-list">
              {users.map((item) => (
                <article key={item.id}>
                  <div>
                    <h4>{item.fullName}</h4>
                    <p>
                      {item.email} / {item.phone || "Chưa có SĐT"} / {item.role}
                    </p>
                  </div>
                  <span>{item.orderCount ?? 0} đơn</span>
                  <strong>{formatPrice(item.totalSpent ?? 0)}</strong>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

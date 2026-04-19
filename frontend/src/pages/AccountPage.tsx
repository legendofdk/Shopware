import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { AuthPanel } from "../components/auth/AuthPanel";
import { api } from "../services/api";
import type { Address, Order, User } from "../types";
import { formatPrice } from "../utils/currency";

type AccountPageProps = {
  user: User | null;
  authMode: "login" | "register";
  onAuthModeChange: (mode: "login" | "register") => void;
  onLogin: (input: { email: string; password: string }) => Promise<void>;
  onRegister: (input: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => Promise<void>;
  onLogout: () => void;
  onUserUpdate: (user: User) => void;
  onNotify: (message: string) => void;
};

type AccountTab = "overview" | "profile" | "addresses" | "orders" | "password";

const tabs: Array<{ id: AccountTab; label: string }> = [
  { id: "overview", label: "Tổng quan" },
  { id: "profile", label: "Hồ sơ" },
  { id: "addresses", label: "Sổ địa chỉ" },
  { id: "orders", label: "Đơn hàng" },
  { id: "password", label: "Đổi mật khẩu" },
];

const emptyAddress = {
  receiverName: "",
  phone: "",
  province: "",
  district: "",
  ward: "",
  detail: "",
  isDefault: false,
};

export function AccountPage({
  user,
  authMode,
  onAuthModeChange,
  onLogin,
  onRegister,
  onLogout,
  onUserUpdate,
  onNotify,
}: AccountPageProps) {
  const [activeTab, setActiveTab] = useState<AccountTab>("overview");
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!user) {
      return;
    }

    void loadAccountData();
  }, [user]);

  async function loadAccountData() {
    try {
      const [addressData, orderData] = await Promise.all([api.getAddresses(), api.getOrders()]);
      setAddresses(addressData.addresses);
      setOrders(orderData.orders);
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Không tải được dữ liệu tài khoản.");
    }
  }

  async function handleProfileSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const data = await api.updateProfile({
        fullName: String(form.get("fullName") ?? ""),
        phone: String(form.get("phone") ?? ""),
      });
      onUserUpdate(data.user);
      onNotify("Đã cập nhật hồ sơ.");
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Không cập nhật được hồ sơ.");
    }
  }

  async function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    try {
      await api.changePassword({
        currentPassword: String(form.get("currentPassword") ?? ""),
        newPassword: String(form.get("newPassword") ?? ""),
      });
      formElement.reset();
      onNotify("Đã đổi mật khẩu.");
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Không đổi được mật khẩu.");
    }
  }

  async function handleAddressSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    try {
      await api.createAddress({
        ...emptyAddress,
        receiverName: String(form.get("receiverName") ?? ""),
        phone: String(form.get("phone") ?? ""),
        province: String(form.get("province") ?? ""),
        district: String(form.get("district") ?? ""),
        ward: String(form.get("ward") ?? ""),
        detail: String(form.get("detail") ?? ""),
        isDefault: form.get("isDefault") === "on",
      });
      formElement.reset();
      await loadAccountData();
      onNotify("Đã thêm địa chỉ.");
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Không thêm được địa chỉ.");
    }
  }

  async function setDefaultAddress(address: Address) {
    try {
      await api.updateAddress(address.id, { ...address, isDefault: true });
      await loadAccountData();
      onNotify("Đã đặt địa chỉ mặc định.");
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Không cập nhật được địa chỉ.");
    }
  }

  async function deleteAddress(id: number) {
    try {
      await api.deleteAddress(id);
      await loadAccountData();
      onNotify("Đã xóa địa chỉ.");
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Không xóa được địa chỉ.");
    }
  }

  async function cancelOrder(id: number) {
    try {
      const data = await api.cancelOrder(id);
      setSelectedOrder(data.order);
      await loadAccountData();
      onNotify(`Đã hủy đơn ${data.order.orderCode}.`);
    } catch (error) {
      onNotify(error instanceof Error ? error.message : "Không hủy được đơn hàng.");
    }
  }

  if (!user) {
    return (
      <AuthPanel
        user={user}
        authMode={authMode}
        onAuthModeChange={onAuthModeChange}
        onLogin={onLogin}
        onRegister={onRegister}
        onLogout={onLogout}
      />
    );
  }

  return (
    <section className="account-page" aria-labelledby="account-title">
      <div className="account-sidebar">
        <p className="eyebrow">Account</p>
        <h2 id="account-title">Tài khoản</h2>
        <p>{user.fullName}</p>
        <div className="account-tabs">
          {tabs.map((tab) => (
            <button
              className={activeTab === tab.id ? "active" : ""}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button className="logout-button" onClick={onLogout}>
          Đăng xuất
        </button>
      </div>

      <div className="account-content">
        {activeTab === "overview" ? (
          <div className="account-panel">
            <h3>Tổng quan</h3>
            <div className="account-metrics">
              <div>
                <span>Đơn hàng</span>
                <strong>{orders.length}</strong>
              </div>
              <div>
                <span>Địa chỉ</span>
                <strong>{addresses.length}</strong>
              </div>
              <div>
                <span>Email</span>
                <strong>{user.email}</strong>
              </div>
            </div>
          </div>
        ) : null}

        {activeTab === "profile" ? (
          <form className="account-panel account-form" onSubmit={handleProfileSubmit}>
            <h3>Hồ sơ cá nhân</h3>
            <label>
              Họ tên
              <input name="fullName" defaultValue={user.fullName} required />
            </label>
            <label>
              Email
              <input value={user.email} disabled />
            </label>
            <label>
              Số điện thoại
              <input name="phone" defaultValue={user.phone} />
            </label>
            <button type="submit">Lưu hồ sơ</button>
          </form>
        ) : null}

        {activeTab === "addresses" ? (
          <div className="account-panel">
            <h3>Sổ địa chỉ</h3>
            <form className="address-form" onSubmit={handleAddressSubmit}>
              <input name="receiverName" required placeholder="Người nhận" />
              <input name="phone" required placeholder="Số điện thoại" />
              <input name="province" placeholder="Tỉnh/thành" />
              <input name="district" placeholder="Quận/huyện" />
              <input name="ward" placeholder="Phường/xã" />
              <input name="detail" required placeholder="Địa chỉ chi tiết" />
              <label className="checkbox-label">
                <input name="isDefault" type="checkbox" />
                Đặt làm mặc định
              </label>
              <button type="submit">Thêm địa chỉ</button>
            </form>

            <div className="address-list">
              {addresses.map((address) => (
                <article key={address.id}>
                  <h4>
                    {address.receiverName} {address.isDefault ? <span>Mặc định</span> : null}
                  </h4>
                  <p>
                    {address.phone} / {address.detail}, {address.ward}, {address.district},{" "}
                    {address.province}
                  </p>
                  <div>
                    {!address.isDefault ? (
                      <button onClick={() => setDefaultAddress(address)}>Đặt mặc định</button>
                    ) : null}
                    <button onClick={() => deleteAddress(address.id)}>Xóa</button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "orders" ? (
          <div className="account-panel">
            <h3>Đơn hàng của tôi</h3>
            <div className="order-list">
              {orders.map((order) => (
                <article key={order.id}>
                  <div>
                    <h4>{order.orderCode}</h4>
                    <p>
                      {new Date(order.createdAt).toLocaleDateString("vi-VN")} /{" "}
                      {order.orderStatus} / {order.paymentStatus}
                    </p>
                  </div>
                  <strong>{formatPrice(order.total)}</strong>
                  <button onClick={() => setSelectedOrder(order)}>Chi tiết</button>
                  {order.orderStatus === "pending" ? (
                    <button onClick={() => cancelOrder(order.id)}>Hủy đơn</button>
                  ) : null}
                </article>
              ))}
            </div>

            {selectedOrder ? (
              <div className="order-detail">
                <h4>Chi tiết {selectedOrder.orderCode}</h4>
                <p>
                  Người nhận: {selectedOrder.receiverName} / {selectedOrder.receiverPhone}
                </p>
                <p>Địa chỉ: {selectedOrder.shippingAddress}</p>
                {selectedOrder.items.map((item) => (
                  <div key={`${item.productId}-${item.size}`}>
                    <span>
                      {item.name} / Size {item.size} x {item.quantity}
                    </span>
                    <strong>{formatPrice(item.price * item.quantity)}</strong>
                  </div>
                ))}
                <p className="summary-total">
                  Tổng cộng <strong>{formatPrice(selectedOrder.total)}</strong>
                </p>
              </div>
            ) : null}
          </div>
        ) : null}

        {activeTab === "password" ? (
          <form className="account-panel account-form" onSubmit={handlePasswordSubmit}>
            <h3>Đổi mật khẩu</h3>
            <label>
              Mật khẩu hiện tại
              <input name="currentPassword" required type="password" />
            </label>
            <label>
              Mật khẩu mới
              <input name="newPassword" required type="password" minLength={6} />
            </label>
            <button type="submit">Đổi mật khẩu</button>
          </form>
        ) : null}
      </div>
    </section>
  );
}

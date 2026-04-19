import type { FormEvent } from "react";
import type { User } from "../../types";

type AuthPanelProps = {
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
};

export function AuthPanel({
  user,
  authMode,
  onAuthModeChange,
  onLogin,
  onRegister,
  onLogout,
}: AuthPanelProps) {
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");

    if (authMode === "login") {
      await onLogin({ email, password });
      return;
    }

    await onRegister({
      fullName: String(form.get("fullName") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email,
      password,
    });
  }

  return (
    <section className="auth-panel" aria-labelledby="auth-title">
      <div>
        <p className="eyebrow">Account</p>
        <h2 id="auth-title">Đăng nhập để lưu giỏ hàng và đặt hàng.</h2>
        <p>
          Tài khoản admin mẫu: <strong>admin@shop.local</strong> / <strong>admin123</strong>
        </p>
      </div>

      {user ? (
        <div className="auth-card">
          <h3>Xin chào, {user.fullName}</h3>
          <p>
            Email: {user.email} / Role: {user.role}
          </p>
          <button onClick={onLogout}>Đăng xuất</button>
        </div>
      ) : (
        <form className="auth-card" onSubmit={handleSubmit}>
          <div className="tab-row">
            <button
              type="button"
              className={authMode === "login" ? "active" : ""}
              onClick={() => onAuthModeChange("login")}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              className={authMode === "register" ? "active" : ""}
              onClick={() => onAuthModeChange("register")}
            >
              Đăng ký
            </button>
          </div>
          {authMode === "register" ? (
            <>
              <label>
                Họ tên
                <input name="fullName" required placeholder="Nguyễn Minh Anh" />
              </label>
              <label>
                Số điện thoại
                <input name="phone" placeholder="0901234567" />
              </label>
            </>
          ) : null}
          <label>
            Email
            <input name="email" required type="email" placeholder="you@example.com" />
          </label>
          <label>
            Mật khẩu
            <input name="password" required type="password" minLength={6} placeholder="******" />
          </label>
          <button type="submit">{authMode === "login" ? "Đăng nhập" : "Tạo tài khoản"}</button>
        </form>
      )}
    </section>
  );
}

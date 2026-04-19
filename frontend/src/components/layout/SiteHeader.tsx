type SiteHeaderProps = {
  userName?: string;
  currentPage: string;
};

export function SiteHeader({ userName, currentPage }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <a className="brand" href="#/home" aria-label="Luma Wear">
        <span>Luma</span> Wear
      </a>
      <nav aria-label="Điều hướng chính">
        <a className={currentPage === "home" ? "active" : ""} href="#/home">
          Trang chủ
        </a>
        <a
          className={currentPage === "products" || currentPage === "product-detail" ? "active" : ""}
          href="#/products"
        >
          Sản phẩm
        </a>
        <a className={currentPage === "account" ? "active" : ""} href="#/account">
          Tài khoản
        </a>
      </nav>
      {userName ? <span className="user-pill">{userName}</span> : null}
    </header>
  );
}

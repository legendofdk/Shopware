export function HeroSection() {
  return (
    <section className="shop-intro" aria-labelledby="shop-title">
      <div className="intro-copy">
        <p className="eyebrow">New season edit</p>
        <h1 id="shop-title">Bộ sưu tập mới cho những ngày chuyển mùa.</h1>
        <p>
          Phom dáng dễ mặc, chất liệu thoải mái và bảng màu linh hoạt cho lịch trình mỗi ngày.
        </p>
        <div className="intro-actions">
          <a className="primary-link" href="#/products">
            Xem bộ sưu tập
          </a>
        </div>
      </div>
      <div className="intro-media" aria-label="Bộ sưu tập thời trang">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80"
          alt="Người mẫu mặc trang phục thời trang ngoài phố"
        />
      </div>
    </section>
  );
}

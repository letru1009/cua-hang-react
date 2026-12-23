function HeroBanner() {
  const handleExplore = () => {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero-banner">
      <div className="hero-content">
        <span className="hero-label">
          HAIRCARE.VN - CHĂM SÓC TÓC TỪ THIÊN NHIÊN
        </span>

        <h1>
          Mái tóc khỏe đẹp
          <span> bắt đầu từ hôm nay</span>
        </h1>

        <p>
          Khám phá các sản phẩm dầu gội, dầu xả
          và chăm sóc tóc phù hợp với nhu cầu
          của bạn.
        </p>

        <button
          className="hero-button"
          onClick={handleExplore}
        >
          Khám phá sản phẩm →
        </button>

        <div className="hero-features">
          <span>✓ Chăm sóc tóc mỗi ngày</span>
          <span>✓ Đa dạng sản phẩm</span>
          <span>✓ Mua sắm tiện lợi</span>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="/images/dau-goi.jpg"
          alt="Sản phẩm dầu gội"
        />
      </div>
    </section>
  );
}

export default HeroBanner;
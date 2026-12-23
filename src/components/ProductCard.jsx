
function ProductCard({ product, onAddToCart }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
        <span className="product-badge">Sản phẩm</span>
      </div>

      <div className="product-info">
        <p className="product-category">
          {product.category}
        </p>

        <h3 className="product-title">
          {product.title}
        </h3>

        <div className="product-rating">
          <span className="rating-star">★</span>
          <span>{product.rating?.rate ?? "Chưa có đánh giá"}</span>
          <span className="rating-count">
            ({product.rating?.count ?? 0} đánh giá)
          </span>
        </div>

        <div className="product-bottom">
          <strong className="product-price">
            {formatPrice(product.price)}
          </strong>

          <button
            className="add-cart-button"
            onClick={() => onAddToCart?.(product)}
          >
            + Thêm vào giỏ
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;

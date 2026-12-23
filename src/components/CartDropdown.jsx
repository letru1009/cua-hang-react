
function CartDropdown({
  cartItems,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  totalPrice,
  cartCount,
  onClose,
  onCheckout,
}) {
  const formatPrice = (price) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);

  return (
    <div className="cart-dropdown">
      <div className="cart-dropdown-header">
        <h3>Giỏ hàng của bạn ({cartCount})</h3>

        <button
          type="button"
          className="cart-close-button"
          onClick={onClose}
          aria-label="Đóng giỏ hàng"
        >
          ×
        </button>
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-dropdown-empty">
          <span>🛒</span>
          <p>Giỏ hàng của bạn đang trống.</p>

          <button type="button" onClick={onClose}>
            Tiếp tục mua sắm
          </button>
        </div>
      ) : (
        <>
          <div className="cart-dropdown-list">
            {cartItems.map((item) => (
              <div className="cart-dropdown-item" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="cart-dropdown-info">
                  <h4>{item.title}</h4>

                  <p className="cart-dropdown-price">
                    {formatPrice(item.price)}
                  </p>

                  <div className="cart-dropdown-actions">
                    <button
                      type="button"
                      onClick={() => decreaseQuantity(item.id)}
                      aria-label="Giảm số lượng"
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() => increaseQuantity(item.id)}
                      aria-label="Tăng số lượng"
                    >
                      +
                    </button>

                    <button
                      type="button"
                      className="cart-dropdown-remove"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Xóa
                    </button>
                  </div>
                </div>

                <strong className="cart-dropdown-subtotal">
                  {formatPrice(item.price * item.quantity)}
                </strong>
              </div>
            ))}
          </div>

          <div className="cart-dropdown-footer">
            <div className="cart-dropdown-total">
              <span>Tổng tiền:</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </div>

            <button
              type="button"
              className="cart-dropdown-checkout"
              onClick={onCheckout}
            >
              Tiến hành thanh toán
            </button>

            <button
              type="button"
              className="cart-dropdown-continue"
              onClick={onClose}
            >
              Tiếp tục mua sắm
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartDropdown;

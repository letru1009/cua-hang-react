
import { useState } from "react";
import CartDropdown from "./CartDropdown";

function Header({
  keyword,
  setKeyword,
  cartCount = 0,
  cartItems = [],
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  totalPrice = 0,
  onCheckout,
}) {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen((previous) => !previous);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  const handleCheckout = () => {
    closeCart();

    if (onCheckout) {
      onCheckout();
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <a href="/" className="logo">
          <span>🌿</span> HairCare.vn
        </a>

        <nav className="header-nav">
          <a href="/">Trang chủ</a>
          <a href="#categories">Danh mục</a>
          <a href="#products">Sản phẩm</a>
        </nav>

        <div className="header-search">
          <input
            className="search-input"
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
        </div>

        <div className="cart-wrapper">
          <button
            type="button"
            className="cart-button"
            onClick={toggleCart}
            aria-expanded={isCartOpen}
          >
            🛒 Giỏ hàng ({cartCount})
          </button>

          {isCartOpen && (
            <CartDropdown
              cartItems={cartItems}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              removeFromCart={removeFromCart}
              totalPrice={totalPrice}
              cartCount={cartCount}
              onClose={closeCart}
              onCheckout={handleCheckout}
            />
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;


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
}) {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen((previous) => !previous);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">

        {/* LOGO */}
        <a href="/" className="logo">
          <span>🌿</span> HairCare.vn
        </a>

        {/* MENU */}
        <nav className="header-nav">
          <a href="/">Trang chủ</a>
          <a href="#categories">Danh mục</a>
          <a href="#products">Sản phẩm</a>
        </nav>

        {/* TÌM KIẾM */}
        <div className="header-search">
          <input
            className="search-input"
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        {/* GIỎ HÀNG */}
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
            />
          )}
        </div>

      </div>
    </header>
  );
}

export default Header;

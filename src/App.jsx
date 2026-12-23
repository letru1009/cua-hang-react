import { useState, useEffect } from "react";

import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import CategoryList from "./components/CategoryList";
import ProductCard from "./components/ProductCard";

import productsData from "./data/products";

function App() {
  const [keyword, setKeyword] = useState("");
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [message, setMessage] = useState("");

  // Lưu giỏ hàng mỗi khi thay đổi
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Lọc sản phẩm
  const filteredProducts = productsData.filter((product) =>
    product.title.toLowerCase().includes(keyword.toLowerCase())
  );

  // Tổng số lượng sản phẩm trong giỏ
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Định dạng tiền Việt Nam
  const formatPrice = (price) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);

  // Thêm sản phẩm vào giỏ
  const handleAddToCart = (product) => {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return previousItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousItems, { ...product, quantity: 1 }];
    });

    setMessage(`Đã thêm "${product.title}" vào giỏ hàng!`);

    setTimeout(() => {
      setMessage("");
    }, 2500);
  };

  // Tăng số lượng
  const increaseQuantity = (id) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Giảm số lượng
  const decreaseQuantity = (id) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Xóa một sản phẩm
  const removeFromCart = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  // Xóa toàn bộ giỏ hàng
  const clearCart = () => {
    setCartItems([]);
  };

  // Tính tổng tiền
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="app">
      <Header
        keyword={keyword}
        setKeyword={setKeyword}
        cartCount={cartCount}
        cartItems={cartItems}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        removeFromCart={removeFromCart}
        totalPrice={totalPrice}
      />

      <HeroBanner />

      <CategoryList />

      {/* DANH SÁCH SẢN PHẨM */}
      <main className="container" id="products">
        <h2>Sản phẩm nổi bật</h2>

        <p className="product-result">
          Tìm thấy {filteredProducts.length} sản phẩm
        </p>

        <div className="grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-message">
            Không tìm thấy sản phẩm phù hợp.
          </p>
        )}
      </main>

      {/* THÔNG BÁO */}
      {message && (
        <div className="cart-message">
          {message}
        </div>
      )}
    </div>
  );
}

export default App;
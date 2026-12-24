
import { useState } from "react";

import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import CategoryList from "./components/CategoryList";
import ProductCard from "./components/ProductCard";
import productsData from "./data/products";

function App() {
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [message, setMessage] = useState("");

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderCode, setOrderCode] = useState("");

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    paymentMethod: "cod",
  });

  const filteredProducts = productsData.filter((product) => {
    const matchesKeyword = product.title
      .toLowerCase()
      .includes(keyword.toLowerCase());
    const matchesCategory =
      !selectedCategory || product.category === selectedCategory;

    return matchesKeyword && matchesCategory;
  });

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const formatPrice = (price) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);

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
  };

  const increaseQuantity = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCartItems((items) =>
      items.filter((item) => item.id !== id)
    );
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      setMessage("Giỏ hàng đang trống!");
      return;
    }

    setCustomer({
      name: "",
      phone: "",
      address: "",
      paymentMethod: "cod",
    });

    setOrderSuccess(false);
    setIsCheckoutOpen(true);
  };

  const handleCustomerChange = (event) => {
    const { name, value } = event.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePlaceOrder = (event) => {
    event.preventDefault();

    if (cartItems.length === 0) {
      setIsCheckoutOpen(false);
      return;
    }

    const newOrderCode =
      "HC" + Date.now().toString().slice(-8);

    setOrderCode(newOrderCode);
    setOrderSuccess(true);
    setCartItems([]);
    setMessage("");
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setOrderSuccess(false);
  };

  const handleCategorySelect = (categoryName) => {
    setSelectedCategory(categoryName);
    setKeyword("");
    setMessage("");

    document
      .getElementById("products")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleShowAllProducts = () => {
    setSelectedCategory("");
    setKeyword("");
  };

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
        onCheckout={handleCheckout}
      />

      <HeroBanner />

      <CategoryList
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategorySelect}
      />

      <main className="container" id="products">
        <div className="products-heading">
          <h2>
            {selectedCategory
              ? `Sản phẩm ${selectedCategory}`
              : "Sản phẩm nổi bật"}
          </h2>

          {selectedCategory && (
            <button
              type="button"
              className="category-reset"
              onClick={handleShowAllProducts}
            >
              Xem tất cả
            </button>
          )}
        </div>

        {message && (
          <p role="status" style={{ color: "#268044" }}>
            {message}
          </p>
        )}

        <div className="grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))
          ) : (
            <p className="empty-message">
              {selectedCategory && keyword === ""
                ? "Chưa có sản phẩm trong danh mục này."
                : "Không tìm thấy sản phẩm phù hợp."}
            </p>
          )}
        </div>
      </main>

      {isCheckoutOpen && (
        <div className="checkout-overlay">
          <div
            className="checkout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
          >
            {orderSuccess ? (
              <div className="checkout-success">
                <div className="checkout-success-icon">
                  ✓
                </div>

                <h2>Đặt hàng thành công!</h2>

                <p>
                  Cảm ơn bạn đã mua sắm tại HairCare.vn.
                </p>

                <p>
                  Mã đơn hàng:
                  <strong> {orderCode}</strong>
                </p>

                <p>
                  Chúng tôi đã ghi nhận thông tin đơn hàng
                  của bạn.
                </p>

                <button
                  type="button"
                  className="checkout-submit"
                  onClick={closeCheckout}
                >
                  Tiếp tục mua sắm
                </button>
              </div>
            ) : (
              <>
                <div className="checkout-heading">
                  <h2 id="checkout-title">
                    Thông tin thanh toán
                  </h2>

                  <button
                    type="button"
                    onClick={closeCheckout}
                    aria-label="Đóng thanh toán"
                  >
                    ×
                  </button>
                </div>

                <form onSubmit={handlePlaceOrder}>
                  <label htmlFor="customer-name">
                    Họ và tên
                  </label>

                  <input
                    id="customer-name"
                    type="text"
                    name="name"
                    value={customer.name}
                    onChange={handleCustomerChange}
                    placeholder="Nhập họ và tên"
                    required
                  />

                  <label htmlFor="customer-phone">
                    Số điện thoại
                  </label>

                  <input
                    id="customer-phone"
                    type="tel"
                    name="phone"
                    value={customer.phone}
                    onChange={handleCustomerChange}
                    placeholder="Nhập số điện thoại"
                    pattern="[0-9]{10,11}"
                    title="Vui lòng nhập số điện thoại gồm 10 đến 11 chữ số"
                    required
                  />

                  <label htmlFor="customer-address">
                    Địa chỉ nhận hàng
                  </label>

                  <textarea
                    id="customer-address"
                    name="address"
                    value={customer.address}
                    onChange={handleCustomerChange}
                    placeholder="Nhập địa chỉ nhận hàng"
                    rows="3"
                    required
                  />

                  <p>
                    <strong>Phương thức thanh toán</strong>
                  </p>

                  <label className="checkout-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={customer.paymentMethod === "cod"}
                      onChange={handleCustomerChange}
                    />
                    Thanh toán khi nhận hàng (COD)
                  </label>

                  <label className="checkout-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank"
                      checked={customer.paymentMethod === "bank"}
                      onChange={handleCustomerChange}
                    />
                    Chuyển khoản ngân hàng (mô phỏng)
                  </label>

                  <div className="checkout-total">
                    <span>Tổng thanh toán:</span>
                    <strong>{formatPrice(totalPrice)}</strong>
                  </div>

                  <button
                    type="submit"
                    className="checkout-submit"
                  >
                    Xác nhận đặt hàng
                  </button>

                  <p className="checkout-note">
                    Đây là chức năng thanh toán mô phỏng.
                    Website chưa kết nối ngân hàng hoặc cổng
                    thanh toán trực tuyến.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

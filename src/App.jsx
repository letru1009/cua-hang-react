import { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";

function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("Đang tải...");
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => {
        if (!res.ok) throw new Error("Máy chủ trả về lỗi " + res.status);
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setStatus("");
      })
      .catch(err => setStatus("Lỗi: " + err.message));
  }, []);

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div>
      <h1>Cửa hàng</h1>
      <input
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
        placeholder="Tìm sản phẩm..."
      />
      <p>{status}</p>
      <div className="grid">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default App;
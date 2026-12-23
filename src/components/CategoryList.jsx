const categories = [
  {
    id: 1,
    name: "Dầu gội",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500",
    description: "Làm sạch và chăm sóc tóc",
  },
  {
    id: 2,
    name: "Dầu xả",
    image:
      "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=500",
    description: "Giúp tóc mềm mại và dễ chải",
  },
  {
    id: 3,
    name: "Dưỡng tóc",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500",
    description: "Nuôi dưỡng tóc mỗi ngày",
  },
  {
    id: 4,
    name: "Ủ tóc",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500",
    description: "Chăm sóc tóc chuyên sâu",
  },
  {
    id: 5,
    name: "Xịt dưỡng tóc",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500",
    description: "Bảo vệ và chăm sóc tóc",
  },
  {
    id: 6,
    name: "Tinh dầu tóc",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500",
    description: "Tăng độ bóng mượt cho tóc",
  },
];

function CategoryList() {
  return (
    <section className="category-section" id="categories">
      <div className="section-heading">
        <span>KHÁM PHÁ HAIRCARE.VN</span>

        <h2>Danh mục sản phẩm</h2>

        <p>
          Lựa chọn sản phẩm phù hợp với mái tóc của bạn.
        </p>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <div className="category-card" key={category.id}>
            <div className="category-image">
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="category-info">
              <h3>{category.name}</h3>

              <p>{category.description}</p>

              <span>Khám phá →</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategoryList;
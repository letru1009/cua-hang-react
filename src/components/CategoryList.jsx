
const categories = [
  {
    id: 1,
    name: "Dầu gội",
    image: "/images/danh-muc/dau-goi.jpg",
    description: "Làm sạch và chăm sóc tóc",
  },
  {
    id: 2,
    name: "Dầu xả",
    image: "/images/danh-muc/dau-xa.jpg",
    description: "Giúp tóc mềm mại và dễ chải",
  },
  {
    id: 3,
    name: "Dưỡng tóc",
    image: "/images/danh-muc/duong-toc.jpg",
    description: "Nuôi dưỡng tóc mỗi ngày",
  },
  {
    id: 4,
    name: "Ủ tóc",
    image: "/images/danh-muc/u-toc.jpg",
    description: "Chăm sóc tóc chuyên sâu",
  },
  {
    id: 5,
    name: "Xịt dưỡng tóc",
    image: "/images/danh-muc/xit-duong-toc.jpg",
    description: "Bảo vệ và chăm sóc tóc",
  },
  {
    id: 6,
    name: "Tinh dầu tóc",
    image: "/images/danh-muc/tinh-dau-toc.jpg",
    description: "Tăng độ bóng mượt cho tóc",
  },
];

function CategoryList({
  selectedCategory,
  onSelectCategory,
}) {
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
        {categories.map((category) => {
          const isSelected =
            selectedCategory === category.name;

          return (
            <article
              className={`category-card ${
                isSelected ? "is-active" : ""
              }`}
              key={category.id}
            >
              <button
                type="button"
                className="category-card-button"
                aria-label={`Xem sản phẩm ${category.name}`}
                aria-pressed={isSelected}
                onClick={() =>
                  onSelectCategory?.(category.name)
                }
              >
                <span className="category-image">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display =
                        "none";
                    }}
                  />
                </span>

                <span className="category-info">
                  <span className="category-name">
                    {category.name}
                  </span>
                  <span className="category-description">
                    {category.description}
                  </span>
                  <span className="category-action">
                    Khám phá →
                  </span>
                </span>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default CategoryList;

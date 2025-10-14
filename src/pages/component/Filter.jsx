import React, { useState } from "react";
import "../../css/Publice CSS/Filter.css";
import { Link } from "react-router-dom";

const Filter = ({ products }) => {
  const [brand, setBrand] = useState("all");
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 500000]);
  const [size, setSize] = useState("all");
  const [color, setColor] = useState("all");

  // 🔽 Track which filter is open
  const [openFilter, setOpenFilter] = useState(null);

  const toggleFilter = (filterName) => {
    setOpenFilter(openFilter === filterName ? null : filterName);
  };

  // Filtering logic
  const filteredProducts = products
    ? products.filter((p) => {
      const brandMatch = brand === "all" || p?.brand === brand;
      const categoryMatch =
        category === "all" || p?.productCategory === category;
      const colorMatch =
        color === "all" || p?.colors?.some((col) => col?.name === color);

      const priceMatch =
        p?.discountPrice >= priceRange[0] && p?.discountPrice <= priceRange[1];

      return brandMatch && categoryMatch && colorMatch && priceMatch;
    })
    : [];

  return (
    <div className="filter-section">
      {/* Sidebar Filters */}
      <div className="filter-container">
        {/* Brand */}
        <div className="filter-item">
          <button
            className="filter-toggle"
            onClick={() => toggleFilter("brand")}
          >
            Brand{" "}
            <span
              className={`filter-arrow ${openFilter === "brand" ? "open" : ""
                }`}
            >
              ⌄
            </span>
          </button>
          {openFilter === "brand" && (
            <div className="filter-options">
              {["all", "Nike", "Adidas", "Jordan"].map((b) => (
                <div
                  key={b}
                  className={`filter-option ${brand === b ? "active" : ""}`}
                  onClick={() => setBrand(b)}
                >
                  {b}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Category */}
        <div className="filter-item">
          <button
            className="filter-toggle"
            onClick={() => toggleFilter("category")}
          >
            Category{" "}
            <span
              className={`filter-arrow ${openFilter === "category" ? "open" : ""
                }`}
            >
              ⌄
            </span>
          </button>
          {openFilter === "category" && (
            <div className="filter-options">
              {["all", "Shoes", "Bags", "Watches"].map((c) => (
                <div
                  key={c}
                  className={`filter-option ${category === c ? "active" : ""}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Price */}
        <div className="filter-item">
          <button
            className="filter-toggle"
            onClick={() => toggleFilter("price")}
          >
            Price{" "}
            <span
              className={`filter-arrow ${openFilter === "price" ? "open" : ""
                }`}
            >
              ⌄
            </span>
          </button>
          {openFilter === "price" && (
            <div className="price-inputs">
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
              />
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
              />
            </div>
          )}
        </div>

        {/* Sizes */}
        <div className="filter-item">
          <button
            className="filter-toggle"
            onClick={() => toggleFilter("size")}
          >
            Size{" "}
            <span
              className={`filter-arrow ${openFilter === "size" ? "open" : ""
                }`}
            >
              ⌄
            </span>
          </button>
          {openFilter === "size" && (
            <div className="size-options">
              {["6 UK", "7 UK", "8 UK", "9 UK", "10 UK", "11 UK"].map((s) => (
                <button
                  key={s}
                  className={`size-btn ${size === s ? "active" : ""}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Colors */}
        <div className="filter-item">
          <button
            className="filter-toggle"
            onClick={() => toggleFilter("color")}
          >
            Color{" "}
            <span
              className={`filter-arrow ${openFilter === "color" ? "open" : ""
                }`}
            >
              ⌄
            </span>
          </button>
          {openFilter === "color" && (
            <div className="color-options">
              {["Black", "White", "Red", "Blue"].map((clr) => (
                <div
                  key={clr}
                  className={`color-swatch ${color === clr ? "active" : ""}`}
                  style={{ backgroundColor: clr.toLowerCase() }}
                  onClick={() => setColor(clr)}
                />
              ))}
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              setBrand("all");
              setCategory("all");
              setPriceRange([0, 1000000]); // adjust default price range
              setSize(null);
              setColor(null);
            }}
            className="reset-btn"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Product List */}
      <section className="product-list">
        {products ? (
          filteredProducts.length > 0 ? (
            filteredProducts.map((p, index) => (
              <Link
                key={p._id} // use unique ID instead of index
                to={`/productDetail/${p._id}`}
                className="product-card-link"
              >
                <div className="product-card">
                  <img
                    src={
                      p?.productImg?.[0]
                        ? `http://localhost:5000/images/${p.productImg[0]}`
                        : "/imagesss/not-img.jpg"
                    }
                    alt={p?.productName || "Product Image"}
                  />

                </div>
              </Link>
            ))
          ) : (
            <p className="no-products">No products match your filters.</p>
          )
        ) : (
          <p className="loading">Loading...</p>
        )}
      </section>

    </div>
  );
};

export default Filter;

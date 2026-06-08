import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const product = products.find((p) => p.id === id);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || "");
  const [selectedSize, setSelectedSize] = useState(product?.sizes[1] || "");

  if (!product) {
    return (
      <div className="container section text-center">
        <h2>Design Not Found</h2>
        <p className="text-muted mt-1 mb-1">
          This design might have sold out or never existed.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor);
    navigate("/cart");
  };

  return (
    <main className="product-detail">
      <div className="container">
        <Link to="/" className="product-detail__back">
          ← Back to Shop
        </Link>

        <div className="product-detail__layout">
          {/* Gallery */}
          <div className="product-detail__gallery">
            <div className="product-detail__main-image">
              <img
                src={product.images[0]}
                alt={product.name}
              />
            </div>
          </div>

          {/* Info */}
          <div className="product-detail__info">
            <div>
              <span className="product-detail__category">
                {product.category}
              </span>
              {product.limitedRun && (
                <span
                  className="badge badge-limited"
                  style={{ marginLeft: "0.5rem" }}
                >
                  Limited #{product.runNumber}
                </span>
              )}
            </div>

            <h1 className="product-detail__title">{product.name}</h1>
            <p className="product-detail__tagline">{product.tagline}</p>
            <div className="product-detail__price">
              ${product.price.toFixed(2)}
            </div>

            <p className="product-detail__description">
              {product.description}
            </p>

            <ul className="product-detail__features">
              {product.features.map((feat, i) => (
                <li key={i}>{feat}</li>
              ))}
            </ul>

            {/* Color Selector */}
            <div className="product-detail__options">
              <div>
                <p className="product-detail__label">Color</p>
                <div className="product-detail__color-swatches">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      className={`product-detail__color-swatch ${
                        selectedColor === color
                          ? "product-detail__color-swatch--active"
                          : ""
                      }`}
                      onClick={() => setSelectedColor(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="product-detail__label">Size</p>
                <div className="product-detail__size-options">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`product-detail__size-btn ${
                        selectedSize === size
                          ? "product-detail__size-btn--active"
                          : ""
                      }`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="product-detail__actions">
              <button
                onClick={handleAddToCart}
                className="btn btn-primary btn-lg"
                style={{ flex: 1 }}
              >
                Add to Cart — ${product.price.toFixed(2)}
              </button>
            </div>

            {/* Limited Run Stamp */}
            {product.limitedRun && (
              <div className="product-detail__stamp-area">
                <div className="limited-stamp">
                  Limited
                  <br />
                  Run
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
import { Link } from "react-router-dom";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const formatPrice = (price) => `$${price.toFixed(2)}`;

  return (
    <Link to={`/product/${product.id}`} className="product-card card">
      <div className="product-card__image">
        <img src={product.images[0]} alt={product.name} loading="lazy" />
        {product.limitedRun && (
          <span className="badge badge-limited product-card__badge">
            Limited #{product.runNumber}
          </span>
        )}
      </div>
      <div className="product-card__info">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__tagline">{product.tagline}</p>
        <div className="product-card__bottom">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          <span className="product-card__colors">
            {product.colors.length} colors
          </span>
        </div>
      </div>
    </Link>
  );
}
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Header.css";

export default function Header() {
  const { itemCount } = useCart();

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">◈</span>
          <span className="header__logo-text">ThreadLab</span>
        </Link>

        <nav className="header__nav">
          <Link to="/" className="header__link">
            Shop
          </Link>
          <Link to="/cart" className="header__link header__cart">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {itemCount > 0 && <span className="header__cart-badge">{itemCount}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}
import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Home.css";

export default function Home() {
  const featured = products.filter((p) => p.limitedRun).slice(0, 4);

  return (
    <main>
      {/* Hero */}
      <section className="home-hero">
        <div className="container">
          <p className="home-hero__subtitle">Shirts for the Hands That Heal</p>
          <h1>
            Wear <span>Your Vibe.</span>
          </h1>
          <p>
            Quirky quote tees for massage therapists who bring the pressure — and
            the personality. Soft fabrics, bold phrases, and a fit that moves with
            you through every session.
          </p>
          <div className="home-hero__actions">
            <Link to="/" className="btn btn-primary btn-lg">
              Shop Quote Tees
            </Link>
            <Link to="/" className="btn btn-outline btn-lg" style={{ color: "white", borderColor: "white" }}>
              View All Designs
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="home-featured section">
        <div className="container">
          <div className="home-featured__header">
            <h2>Limited Edition Drops</h2>
            <Link to="/" className="btn btn-outline btn-sm">
              View All
            </Link>
          </div>
          <div className="home-featured__grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container home-values section">
        <div className="home-value">
          <div className="home-value__icon">💬</div>
          <h3>Quote-Perfect Prints</h3>
          <p>Crisp, sharp text printing that makes every pun and punchline pop. No cracking after washes.</p>
        </div>
        <div className="home-value">
          <div className="home-value__icon">🧘</div>
          <h3>Shift-Ready Comfort</h3>
          <p>Soft, stretchy fabrics that move with you through long treatment sessions. Clinic-appropriate styles.</p>
        </div>
        <div className="home-value">
          <div className="home-value__icon">⚡</div>
          <h3>Fast & Free Shipping</h3>
          <p>Orders ship in 1–2 business days. Free shipping on orders over $50. Easy 30-day returns.</p>
        </div>
      </section>
    </main>
  );
}
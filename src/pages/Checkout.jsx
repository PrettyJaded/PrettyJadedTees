import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate payment processing (Stripe integration to be added)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setProcessing(false);
    setSuccess(true);
    clearCart();
  };

  const formatPrice = (price) => `$${price.toFixed(2)}`;

  if (cart.length === 0 && !success) {
    return (
      <main className="checkout">
        <div className="container text-center" style={{ padding: "4rem 0" }}>
          <h2>Your cart is empty</h2>
          <p className="text-muted mt-1 mb-1">
            Add some designs before checking out.
          </p>
          <Link to="/" className="btn btn-primary">
            Shop Designs
          </Link>
        </div>
      </main>
    );
  }

  if (success) {
    return (
      <main className="checkout">
        <div className="container">
          <div className="checkout__success">
            <div className="checkout__success-icon">✓</div>
            <h2>Order Confirmed!</h2>
            <p>
              Your ThreadLab order is being printed and will ship within 1–2
              business days. You'll receive a confirmation email shortly.
            </p>
            <Link to="/" className="btn btn-primary btn-lg">
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout">
      <div className="container">
        <h1 className="checkout__title">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="checkout__layout">
            {/* Form fields */}
            <div>
              <div className="checkout__form-section">
                <h3>Contact</h3>
                <div className="checkout__form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div className="checkout__form-section">
                <h3>Shipping</h3>
                <div className="checkout__form-group">
                  <label htmlFor="name">Full Name</label>
                  <input id="name" type="text" required />
                </div>
                <div className="checkout__form-group">
                  <label htmlFor="address">Address</label>
                  <input id="address" type="text" required />
                </div>
                <div className="checkout__form-row">
                  <div className="checkout__form-group">
                    <label htmlFor="city">City</label>
                    <input id="city" type="text" required />
                  </div>
                  <div className="checkout__form-group">
                    <label htmlFor="state">State</label>
                    <input id="state" type="text" required />
                  </div>
                </div>
                <div className="checkout__form-row">
                  <div className="checkout__form-group">
                    <label htmlFor="zip">ZIP Code</label>
                    <input id="zip" type="text" required />
                  </div>
                  <div className="checkout__form-group">
                    <label htmlFor="country">Country</label>
                    <input id="country" type="text" defaultValue="United States" />
                  </div>
                </div>
              </div>

              <div className="checkout__form-section">
                <h3>Payment</h3>
                <p>
                  Secure payment via Stripe. Your card details are encrypted.
                </p>
                <div className="checkout__card-element">
                  <div
                    style={{
                      padding: "0.5rem 0",
                      color: "var(--steel-gray)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    💳 Card number: 4242 4242 4242 4242 (Test mode)
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="checkout__summary">
              <h3>Order Summary</h3>
              {cart.map((item) => (
                <div key={item.id} className="checkout__summary-item">
                  <div className="checkout__summary-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="checkout__summary-item-info">
                    <p className="checkout__summary-item-name">{item.name}</p>
                    <p className="checkout__summary-item-meta">
                      {item.color} / {item.size} × {item.quantity}
                    </p>
                  </div>
                  <p className="checkout__summary-item-price">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
              <div className="checkout__summary-total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg checkout__pay-btn"
                disabled={processing}
              >
                {processing
                  ? "Processing…"
                  : `Pay ${formatPrice(total)}`}
              </button>
              <p className="checkout__notice">
                Your order is printed on demand and ships in 1–2 business days.
                Free returns within 30 days.
              </p>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
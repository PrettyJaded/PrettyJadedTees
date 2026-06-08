import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

export default function Cart() {
  const { cart, removeItem, updateQuantity, subtotal, shipping, total } =
    useCart();

  const formatPrice = (price) => `$${price.toFixed(2)}`;

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <div className="container">
          <div className="cart-page__empty">
            <h1 className="cart-page__title">Your Cart</h1>
            <p>Your cart is empty. Let's fix that.</p>
            <Link to="/" className="btn btn-primary btn-lg">
              Shop Designs
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="container">
        <h1 className="cart-page__title">Your Cart</h1>

        <div className="cart-page__layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item fade-in">
                <div className="cart-item__image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item__info">
                  <h3 className="cart-item__name">{item.name}</h3>
                  <p className="cart-item__meta">
                    {item.color} / {item.size}
                  </p>
                  <p className="cart-item__price">{formatPrice(item.price)}</p>
                  <div className="cart-item__actions">
                    <div className="cart-item__qty">
                      <button
                        className="cart-item__qty-btn"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                      >
                        −
                      </button>
                      <span className="cart-item__qty-value">
                        {item.quantity}
                      </span>
                      <button
                        className="cart-item__qty-btn"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="cart-item__remove"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="cart-summary__row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="cart-summary__row">
              <span>Shipping</span>
              <span>
                {shipping === 0 ? (
                  <span className="cart-summary__free">FREE</span>
                ) : (
                  formatPrice(shipping)
                )}
              </span>
            </div>
            <div className="cart-summary__row cart-summary__row--total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            {subtotal < 50 && (
              <p className="text-sm text-muted" style={{ marginTop: "0.5rem" }}>
                Add ${(50 - subtotal).toFixed(2)} more for free shipping
              </p>
            )}

            <Link
              to="/checkout"
              className="btn btn-primary btn-lg cart-summary__checkout"
            >
              Proceed to Checkout
            </Link>
            <Link to="/" className="cart-summary__continue">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
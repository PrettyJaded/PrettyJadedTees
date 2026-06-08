/**
 * Payment utility for Checkout page.
 * Integrates with our backend API for Stripe payment processing.
 * Falls back to mock mode when backend is not running.
 */

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

/**
 * Create a Stripe PaymentIntent via our backend
 */
export async function createPaymentIntent(amount) {
  try {
    const response = await fetch(`${API_BASE}/api/payments/create-intent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn("Payment backend not available, using mock mode.");
    return {
      clientSecret: null,
      mock: true,
      message: "Backend not running. Use test card: 4242 4242 4242 4242",
    };
  }
}

/**
 * Submit order to Printful via our backend
 */
export async function submitOrder(recipient, items) {
  try {
    const response = await fetch(`${API_BASE}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ recipient, items }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.warn("Order backend not available, using mock mode.");
    return {
      id: `mock-${Date.now()}`,
      status: "draft",
      estimatedDelivery: "3–7 business days",
      mock: true,
    };
  }
}

/**
 * Get shipping rates for cart items
 */
export async function getShippingRates(recipient, items) {
  try {
    const response = await fetch(`${API_BASE}/api/shipping/rates`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ recipient, items }),
    });
    const data = await response.json();
    return data.rates || [];
  } catch {
    return [
      { id: "standard", name: "Standard", rate: 4.99 },
    ];
  }
}

/**
 * Fetch all products from our backend (which proxies Printful)
 */
export async function fetchProducts() {
  try {
    const response = await fetch(`${API_BASE}/api/products`);
    const data = await response.json();
    return data;
  } catch {
    return { products: [], mock: true };
  }
}
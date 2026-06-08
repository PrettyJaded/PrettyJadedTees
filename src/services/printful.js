/**
 * Printful API Service
 * 
 * Handles all communication with the Printful REST API.
 * To activate: set PRINTFUL_API_KEY in your .env file.
 * 
 * API Docs: https://developers.printful.com/docs/
 * Base URL: https://api.printful.com
 */

const PRINTFUL_BASE_URL = "https://api.printful.com";

/**
 * Get API key from environment
 */
function getApiKey() {
  const key = import.meta.env.VITE_PRINTFUL_API_KEY || "";
  return key;
}

/**
 * Generic fetch wrapper for Printful API
 */
async function fetchPrintful(endpoint, options = {}) {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.warn("Printful API key not configured. Using mock data.");
    return null;
  }

  const url = `${PRINTFUL_BASE_URL}${endpoint}`;
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    ...options.headers,
  };

  try {
    const response = await fetch(url, { ...options, headers });
    if (!response.ok) {
      throw new Error(`Printful API error: ${response.status} ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Printful API request failed:", error);
    throw error;
  }
}

/**
 * Product & Catalog Operations
 */

// List all products in our store
export async function getStoreProducts() {
  const data = await fetchPrintful("/store/products");
  return data?.result || [];
}

// Get a specific product by ID
export async function getProduct(productId) {
  const data = await fetchPrintful(`/store/products/${productId}`);
  return data?.result || null;
}

// Get variant details (size, color, pricing)
export async function getVariant(variantId) {
  const data = await fetchPrintful(`/store/variants/${variantId}`);
  return data?.result || null;
}

// Calculate shipping rates for items
export async function getShippingRates(recipient, items) {
  const data = await fetchPrintful("/shipping/rates", {
    method: "POST",
    body: JSON.stringify({ recipient, items }),
  });
  return data?.result || [];
}

/**
 * Order Operations
 */

// Submit a new order to Printful
export async function createOrder(recipient, items, retailCosts) {
  const orderPayload = {
    recipient: {
      name: recipient.name,
      company: recipient.company || "",
      address1: recipient.address1,
      address2: recipient.address2 || "",
      city: recipient.city,
      state_code: recipient.state_code,
      country_code: recipient.country_code || "US",
      zip: recipient.zip,
      phone: recipient.phone || "",
      email: recipient.email,
    },
    items: items.map((item) => ({
      sync_variant_id: item.syncVariantId,
      quantity: item.quantity,
      retail_price: item.retailPrice,
    })),
  };

  const data = await fetchPrintful("/orders", {
    method: "POST",
    body: JSON.stringify(orderPayload),
  });
  return data?.result || null;
}

// Confirm a draft order (starts fulfillment)
export async function confirmOrder(orderId) {
  const data = await fetchPrintful(`/orders/${orderId}/confirm`, {
    method: "POST",
  });
  return data?.result || null;
}

// Get order status
export async function getOrderStatus(orderId) {
  const data = await fetchPrintful(`/orders/${orderId}`);
  return data?.result || null;
}

/**
 * Mock implementation for development
 * Returns placeholder data until Printful API key is configured
 */

export function getMockProducts() {
  return [
    {
      id: "tl-001",
      name: "Abstract Thoughts",
      printful_variant_id: 1234,
      price: 34.99,
      base_cost: 14.95,
    },
    {
      id: "tl-002",
      name: "Signal Strength",
      printful_variant_id: 1235,
      price: 32.99,
      base_cost: 13.45,
    },
  ];
}

export default {
  getStoreProducts,
  getProduct,
  getVariant,
  getShippingRates,
  createOrder,
  confirmOrder,
  getOrderStatus,
  getMockProducts,
};
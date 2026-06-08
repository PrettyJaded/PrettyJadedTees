/**
 * ThreadLab Backend API Server
 * 
 * Express server that handles:
 * - Printful order submission
 * - Stripe payment processing
 * - Webhook endpoints
 * - Product catalog proxy
 * 
 * Usage: node server/index.js
 * Requires: PRINTFUL_API_KEY and STRIPE_SECRET_KEY in .env
 */

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Stripe from "stripe";
import fetch from "node-fetch";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const PRINTFUL_BASE = "https://api.printful.com";

// Initialize Stripe (if configured)
const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

// ========== Printful Proxy ==========

function getPrintfulHeaders() {
  return {
    Authorization: `Bearer ${process.env.PRINTFUL_API_KEY}`,
    "Content-Type": "application/json",
  };
}

/**
 * GET /api/products
 * Fetches all products from Printful store
 */
app.get("/api/products", async (req, res) => {
  try {
    if (!process.env.PRINTFUL_API_KEY) {
      return res.json({
        products: [],
        message: "Printful not configured. Using mock data.",
        mock: true,
      });
    }
    const response = await fetch(`${PRINTFUL_BASE}/store/products`, {
      headers: getPrintfulHeaders(),
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Failed to fetch products:", error);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

/**
 * POST /api/shipping/rates
 * Calculates shipping rates via Printful
 */
app.post("/api/shipping/rates", async (req, res) => {
  try {
    if (!process.env.PRINTFUL_API_KEY) {
      // Mock shipping rates
      return res.json({
        rates: [
          { id: "standard", name: "Standard", rate: 4.99, minDeliveryDays: 3, maxDeliveryDays: 7 },
          { id: "express", name: "Express", rate: 12.99, minDeliveryDays: 1, maxDeliveryDays: 3 },
        ],
        mock: true,
      });
    }
    const response = await fetch(`${PRINTFUL_BASE}/shipping/rates`, {
      method: "POST",
      headers: getPrintfulHeaders(),
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Failed to get shipping rates:", error);
    res.status(500).json({ error: "Failed to get shipping rates" });
  }
});

/**
 * POST /api/orders
 * Creates an order in Printful for fulfillment
 */
app.post("/api/orders", async (req, res) => {
  try {
    const { recipient, items } = req.body;

    if (!recipient || !items || items.length === 0) {
      return res.status(400).json({ error: "Missing recipient or items" });
    }

    if (!process.env.PRINTFUL_API_KEY) {
      // Mock order creation
      return res.json({
        id: `mock-${Date.now()}`,
        status: "draft",
        estimatedDelivery: "3-7 business days",
        mock: true,
        message: "Printful not configured. Order logged for development.",
      });
    }

    const orderPayload = {
      recipient: {
        name: recipient.name,
        address1: recipient.address1,
        address2: recipient.address2 || "",
        city: recipient.city,
        state_code: recipient.state_code,
        country_code: recipient.country_code || "US",
        zip: recipient.zip,
        email: recipient.email,
      },
      items: items.map((item) => ({
        sync_variant_id: item.syncVariantId,
        quantity: item.quantity,
        retail_price: item.retailPrice,
      })),
    };

    const response = await fetch(`${PRINTFUL_BASE}/orders`, {
      method: "POST",
      headers: getPrintfulHeaders(),
      body: JSON.stringify(orderPayload),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Printful order failed");
    }

    // Auto-confirm the order
    const orderId = data.result?.id;
    if (orderId) {
      await fetch(`${PRINTFUL_BASE}/orders/${orderId}/confirm`, {
        method: "POST",
        headers: getPrintfulHeaders(),
      });
    }

    res.json(data.result);
  } catch (error) {
    console.error("Failed to create order:", error);
    res.status(500).json({ error: error.message || "Failed to create order" });
  }
});

/**
 * GET /api/orders/:id
 * Checks order status from Printful
 */
app.get("/api/orders/:id", async (req, res) => {
  try {
    if (!process.env.PRINTFUL_API_KEY) {
      return res.json({
        id: req.params.id,
        status: "fulfilled",
        mock: true,
      });
    }
    const response = await fetch(`${PRINTFUL_BASE}/orders/${req.params.id}`, {
      headers: getPrintfulHeaders(),
    });
    const data = await response.json();
    res.json(data.result);
  } catch (error) {
    console.error("Failed to get order:", error);
    res.status(500).json({ error: "Failed to get order" });
  }
});

// ========== Stripe Payment ==========

/**
 * POST /api/payments/create-intent
 * Creates a Stripe PaymentIntent
 */
app.post("/api/payments/create-intent", async (req, res) => {
  try {
    if (!stripe) {
      return res.json({
        clientSecret: null,
        mock: true,
        message: "Stripe not configured. Use test card 4242 4242 4242 4242.",
      });
    }

    const { amount, currency = "usd" } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert dollars to cents
      currency,
      automatic_payment_methods: { enabled: true },
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error("Failed to create payment intent:", error);
    res.status(500).json({ error: "Failed to create payment intent" });
  }
});

/**
 * POST /api/webhooks/stripe
 * Handles Stripe webhook events
 */
app.post("/api/webhooks/stripe", express.raw({ type: "application/json" }), async (req, res) => {
  const sig = req.headers["stripe-signature"];

  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
    return res.status(200).json({ received: true, mock: true });
  }

  try {
    const event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    // Handle payment_intent.succeeded
    if (event.type === "payment_intent.succeeded") {
      console.log("Payment succeeded:", event.data.object.id);
      // Trigger Printful order fulfillment here
    }

    res.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    res.status(400).json({ error: "Webhook signature verification failed" });
  }
});

// ========== Webhook Receiver for Printful ==========

/**
 * POST /api/webhooks/printful
 * Receives Printful webhook events (order updates)
 */
app.post("/api/webhooks/printful", async (req, res) => {
  const event = req.body;
  console.log("Printful webhook received:", event.type);

  switch (event.type) {
    case "order_created":
      // Order has been created
      break;
    case "order_updated":
      // Order status changed (e.g., "fulfilled", "failed")
      break;
    case "order_failed":
      // Order fulfillment failed
      break;
    case "product_updated":
      // Product details changed
      break;
    default:
      console.log("Unhandled Printful event:", event.type);
  }

  res.status(200).json({ received: true });
});

// ========== Health Check ==========

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    printful: !!process.env.PRINTFUL_API_KEY,
    stripe: !!stripe,
  });
});

// ========== Start Server ==========

app.listen(PORT, "0.0.0.0", () => {
  console.log(`ThreadLab API server running on http://0.0.0.0:${PORT}`);
  console.log(`  Printful: ${process.env.PRINTFUL_API_KEY ? "✅ Connected" : "⚠️ Not configured (mock mode)"}`);
  console.log(`  Stripe:   ${stripe ? "✅ Connected" : "⚠️ Not configured (mock mode)"}`);
});
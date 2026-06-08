# Print-on-Demand Integration Plan

## Provider Comparison: Printful vs Printify

| Criteria | **Printful** (Recommended) | Printify |
|---|---|---|
| **Business Model** | Single provider — owns printing facilities | Marketplace of ~20+ print providers |
| **T-Shirt Base Cost** | $10–16 (Gildan/Hanes), $15–20 (premium) | $6–15 (varies by provider) |
| **Print Quality** | ✅ Consistent, excellent DTG | ⚠️ Varies by provider (some great, some poor) |
| **Shipping Times** | 2–5 business days (US), 5–10 (intl) | 3–7 business days (varies by provider) |
| **Shipping Cost** | Moderate ($3.99–$6.99 US) | Lower on average ($2.99–$5.99 US) |
| **Branding** | ✅ Custom packing slips, inserts (Growth plan) | ❌ Limited branding options |
| **Mockup Generator** | ✅ Built-in, high quality | ✅ Built-in |
| **API Quality** | ✅ RESTful, well-documented, webhooks | ✅ REST API, good docs |
| **Free Plan** | ✅ Yes (no monthly fee) | ✅ Yes (up to 5 stores) |
| **Product Catalog** | ~280+ products | ~900+ products (through providers) |
| **Eco Options** | ✅ Organic cotton, eco-friendly bags | ⚠️ Depends on provider |
| **Returns Handling** | ✅ Handles returns automatically | ⚠️ Varies by provider |

## Recommendation: Printful

**Why Printful for ThreadLab:**

1. **Brand consistency** — Single provider means every shirt has the same quality, which is critical for a premium brand charging $28–$39
2. **Print quality** — Consistently excellent DTG printing matches our "high-quality" value proposition
3. **Eco-friendly options** — 100% organic cotton tees available, aligns with brand values
4. **Branding** — Custom packing slips and packaging inserts available (Growth plan at $9/mo or free at $0 base)
5. **API maturity** — RESTful API with webhooks, OAuth2, and excellent documentation
6. **Returns** — Printful handles customer returns at their facilities
7. **Mockups** — Built-in mockup generator for product photos
8. **No lock-in** — Free plan to start, no monthly fees on base plan

## Integration Architecture

```
┌─────────────────────┐      ┌────────────────┐      ┌──────────────┐
│   ThreadLab Store   │─────▶│   Node.js API   │─────▶│   Printful   │
│   (Vite + React)    │◀────│   (Express)     │◀────│   REST API   │
│                     │      │                 │      │              │
│   Cart + Checkout   │      │   Auth: API Key │      │  /orders     │
│   Stripe Payment    │      │   Webhooks      │      │  /products   │
└─────────────────────┘      └────────────────┘      │  /sync/variant│
                                                      └──────────────┘
```

## Printful API Key Endpoints

### Products & Catalog
- `GET /store/products` — List all products in our store
- `GET /store/variants/{id}` — Get variant details (size, color, price)
- `POST /sync/products` — Add a product from catalog to our store

### Orders
- `POST /orders` — Create a new order
- `GET /orders/{id}` — Get order status
- `POST /orders/{id}/confirm` — Confirm draft order (fulfillment)

### Shipping
- `POST /shipping/rates` — Calculate shipping rates upfront

### Webhooks
- `product_updated` — Product changes
- `order_created` — Order created
- `order_updated` — Status changes (fulfilled, failed, etc.)

## Implementation Steps

### Phase 1: Account Setup
1. Create Printful account (free)
2. Generate API token from Settings → API
3. Set up store connection with API key
4. Configure fulfillment addresses (origin)
5. Set up Printful webhook endpoints

### Phase 2: Product Sync
1. Create product templates in Printful (design files + placement)
2. Use `POST /sync/products` to add products to our store catalog
3. Store Printful variant IDs in product database
4. Configure pricing (product cost + markup = retail price)

### Phase 3: Order Flow (Checkout → Fulfillment)

```
Customer checks out (Stripe payment) 
        │
        ▼
Backend receives order data
        │
        ▼
Create shipping rate calculation via Printful API
        │
        ▼
Submit order to Printful: POST /orders
        │
        ▼
Printful creates, prints, and ships
        │
        ▼
Webhook notifies our backend of status updates
        │
        ▼
Customer sees tracking info on order page
```

### Phase 4: Webhook Integration
- `POST /api/webhooks/printful` — Endpoint to receive Printful events
- Handle `order_created`, `order_updated`, `order_failed` events
- Update order status in our database

## Recommended Printful Products for ThreadLab (Massage Therapy Niche)

For quote tees worn by massage therapists, fabric softness, stretch, and clinic-appropriate look matter most. Text-heavy designs demand sharp DTG printing — Printful's current-gen DTG printers produce crisp text at 300+ DPI.

| Product | Base Cost | Retail | Margin | Best For |
|---|---|---|---|---|
| Gildan 5000 Heavy Cotton | $10.95 | $28.99 | 62% | Classic unisex quote tees |
| Bella+Canvas 3001 Tri-Blend | $13.45 | $32.99 | 59% | Soft, stretchy, shift-ready |
| Organic Ring-Spun T-shirt | $14.95 | $34.99 | 57% | Premium feel, eco-friendly |
| Premium Weighted T-shirt | $16.95 | $39.99 | 58% | Premium/limited-run quotes |
| Ladies' Organic Tee | $14.50 | $34.99 | 59% | Women's fit quote designs |
| Next Level 6210 Tri-Blend | $12.75 | $31.99 | 60% | Ultra-soft, drapes well |

**Text Printing Notes:**
- Printful uses DTG (Direct to Garment) — excellent for text-heavy quote designs
- Bella+Canvas tri-blend fabric produces the sharpest text contrast
- Women's fit: use tri-blend (cotton/poly/rayon) for stretch + recovery during treatments
- Avoid heavy 240gsm for women's fit — 150–180gsm tri-blend for movement

## Next Steps for Store Developer
1. Create Printful account → Configure API key in `.env`
2. Build Node.js API proxy server (Express) in `~/threadlab-store/server/`
3. Install `@printful/api-sdk` or use direct REST calls
4. Implement Printful API service module
5. Replace mock product data with real Printful catalog sync
6. Implement order submission during checkout
7. Set up webhook handler for order status updates

## Printful API Quick Reference

```javascript
// Authentication
const API_KEY = process.env.PRINTFUL_API_KEY;
const BASE_URL = 'https://api.printful.com';

// Headers
{
  'Authorization': `Bearer ${API_KEY}`,
  'Content-Type': 'application/json'
}

// Create order
POST ${BASE_URL}/orders
{
  "recipient": {
    "name": "Customer Name",
    "address1": "123 Main St",
    "city": "Los Angeles",
    "state_code": "CA",
    "country_code": "US",
    "zip": "90001"
  },
  "items": [{
    "sync_variant_id": 123456,
    "quantity": 1,
    "retail_price": 34.99
  }]
}
```

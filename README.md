# ThreadLab Store

**Shirts for the Hands That Heal.** — Online storefront for massage therapy quote tees.

## Tech Stack
- **Frontend:** Vite + React 19 + React Router 7
- **Payment:** Stripe (via @stripe/react-stripe-js)
- **Fulfillment:** Printful (print-on-demand)
- **Backend API:** Node.js + Express (server/)
- **Hosting:** Vercel (frontend) / Render or Railway (API server)

## Quick Start

```bash
# Install frontend dependencies
npm install

# Install server dependencies
cd server && npm install && cd ..

# Copy environment file
cp .env.example .env

# Start development
npm run dev        # Frontend on :5173
cd server && npm start  # API on :3001
```

## Deploying

### Frontend (Vercel — Recommended)
1. Push repo to GitHub
2. Import to [Vercel](https://vercel.com)
3. Vercel auto-detects Vite config from `vercel.json`
4. Set environment variables in Vercel dashboard:
   - `VITE_API_URL` = your API server URL

### Frontend (Netlify)
1. Push repo to GitHub
2. Import to [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`
5. SPA routing handled by `netlify.toml`

### Backend API (Render / Railway)
1. Deploy the `server/` directory as a Node.js service
2. Build command: `npm install`
3. Start command: `node index.js`
4. Set environment variables: `PRINTFUL_API_KEY`, `STRIPE_SECRET_KEY`, etc.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | No | Backend URL (defaults to localhost:3001) |
| `PRINTFUL_API_KEY` | For orders | Printful API key for order fulfillment |
| `STRIPE_SECRET_KEY` | For payments | Stripe secret key (sk_) |
| `STRIPE_PUBLISHABLE_KEY` | For payments | Stripe publishable key (pk_) |
| `STRIPE_WEBHOOK_SECRET` | For webhooks | Stripe webhook signing secret |

**Mock mode:** All features work with mock data when API keys aren't set. Perfect for development.

## Project Structure

```
threadlab-store/
├── public/           # Static assets, _redirects
├── server/           # Express API (Printful + Stripe)
│   ├── index.js      # Main server
│   └── package.json  # Server dependencies
├── src/
│   ├── components/   # Header, Footer, ProductCard
│   ├── context/      # CartContext (state management)
│   ├── data/         # Mock product data
│   ├── pages/        # Home, ProductDetail, Cart, Checkout
│   └── services/     # Printful API, Stripe API clients
├── vercel.json       # Vercel deployment config
├── netlify.toml      # Netlify deployment config
└── .env.example      # Environment variable template
```

## Scripts
- `npm run dev` — Start Vite dev server
- `npm run build` — Production build
- `npm run preview` — Preview production build
- `cd server && npm start` — Start backend API
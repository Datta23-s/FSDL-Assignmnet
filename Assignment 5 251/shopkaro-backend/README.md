# ShopKaro Production Setup and Deployment Guide

This project is now prepared for real-world deployment with:

- Secure headers using `helmet`
- API and auth route rate limiting using `express-rate-limit`
- Response compression
- Structured request logging with `morgan`
- CORS managed via environment variables
- Environment-based config (`.env.example`)
- Graceful shutdown for hosting platforms

## 1. Prerequisites

- Node.js 18+
- MongoDB Atlas (recommended for production) or self-hosted MongoDB

## 2. Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create your environment file:

```bash
copy .env.example .env
```

3. Fill values in `.env`:

```env
NODE_ENV=development
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/shopkaro
JWT_SECRET=replace-with-a-long-random-secret
CORS_ORIGINS=http://localhost:3000
```

4. Start server:

```bash
npm start
```

5. Open app:

`http://localhost:3000`

## 3. Production Environment Variables

Set these on your cloud platform:

- `NODE_ENV=production`
- `PORT` (platform usually injects this)
- `MONGO_URI` (MongoDB Atlas connection string)
- `JWT_SECRET` (strong random secret)
- `CORS_ORIGINS` (comma-separated list, for example `https://shopkaro.vercel.app,https://www.shopkaro.com`)

## 4. Deploy to Render (recommended)

1. Push this folder to GitHub.
2. Create a **Web Service** in Render.
3. Configure:
   - Build command: `npm install`
   - Start command: `npm start`
4. Add environment variables from section 3.
5. Deploy.

## 5. Deploy to Railway

1. Create new project from GitHub repo.
2. Railway auto-detects Node.
3. Add env variables from section 3.
4. Deploy.

## 6. API and Frontend Notes

- Frontend now calls API using relative base path `/api`.
- This means frontend + backend can be hosted together on one domain without code changes.

## 7. Current Production Features Included

- User registration/login with JWT auth
- Cart persistence per user
- Order placement and order history
- Backend order recalculation and integrity checks
- Product search/sort/filter UI
- Checkout validation and UX feedback

## 8. To Reach Amazon/Flipkart-Level Product Scope

The current project is a strong assignment-level foundation. Marketplace-level apps also require:

- Payment gateway integration (Razorpay/Stripe)
- Inventory and seller management dashboard
- Product reviews and ratings
- Wishlist and saved items
- Coupons and promotions engine
- Order tracking integrations
- Admin analytics and reporting
- CDN + object storage for media
- Automated test suite (unit/integration/e2e)
- CI/CD pipelines and observability (logs, metrics, alerts)

These can be implemented in phases on top of this codebase.

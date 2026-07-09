# ReDriven Market - Used Items Sales App

A full-stack marketplace web application to buy and sell used items like cars, bikes, electronics, and furniture.

## Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- Vanilla HTML, CSS, JavaScript frontend

## Features

- Modern responsive UI
- User registration and login pages
- Sell and buy actions require login
- Profile section with My Purchases checkout history
- Browse latest listings
- Filter by category, keyword, location, sold/available status, and price range
- Post a new listing from the frontend
- Buy an item from the listing card using a checkout modal
- Toggle listing status (available/sold)
- Auto-seed sample listings on first run

## Project Structure

- `server.js` - Express server entry
- `config/db.js` - MongoDB connection
- `models/Listing.js` - Listing schema
- `models/User.js` - User schema for auth
- `routes/listings.js` - REST API routes
- `routes/auth.js` - Login and register routes
- `data/seedListings.js` - Initial sample dataset
- `public/` - Frontend files

## Setup

1. Install dependencies:
   npm install

2. Create `.env` file from `.env.example`:
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/used_items_marketplace
   JWT_SECRET=replace_with_a_long_random_secret

3. Configure MongoDB (choose one):

   Option A: Local MongoDB
   - Install MongoDB Community Server
   - Start MongoDB service
   - Keep `MONGODB_URI=mongodb://127.0.0.1:27017/used_items_marketplace`

   Option B: MongoDB Atlas
   - Create a free cluster in MongoDB Atlas
   - Create a database user and allow your IP in Network Access
   - Copy your connection string and set:
     MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/used_items_marketplace?retryWrites=true&w=majority

4. Start the app:
   npm run dev

5. Open in browser:
   http://localhost:5000

## API Endpoints

- `GET /api/health` - health check
- `POST /api/auth/register` - create user account
- `POST /api/auth/login` - login user
- `GET /api/auth/me` - logged-in user profile
- `GET /api/listings` - list with optional filters
- `POST /api/listings` - create listing (auth required)
- `PATCH /api/listings/:id/sold` - toggle sold status
- `GET /api/orders/my` - logged-in user's purchases
- `POST /api/orders` - confirm purchase and mark item sold (auth required)

## Sample Query Parameters

For `GET /api/listings`:

- `category=car|bike|electronics|furniture|other`
- `q=keyword`
- `minPrice=10000`
- `maxPrice=800000`
- `location=pune`
- `isSold=true|false`

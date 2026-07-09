const path = require("path");
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const listingsRouter = require("./routes/listings");
const ordersRouter = require("./routes/orders");
const authRouter = require("./routes/auth");
const Listing = require("./models/Listing");
const Order = require("./models/Order");
const seedListings = require("./data/seedListings");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "Server is running" });
});

app.use("/api/auth", authRouter);
app.use("/api/listings", listingsRouter);
app.use("/api/orders", ordersRouter);

async function seedIfEmpty() {
  const count = await Listing.countDocuments();
  if (count === 0) {
    await Listing.insertMany(seedListings);
    console.log("Seed data inserted");
  }

  const orderCount = await Order.countDocuments();
  if (orderCount === 0) {
    console.log("Orders collection ready");
  }
}

async function startServer() {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined. Add it in your .env file.");
    }

    await connectDB();
    await seedIfEmpty();
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Startup failed:", error.message);
    process.exit(1);
  }
}

startServer();

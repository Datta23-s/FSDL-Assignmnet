const express = require("express");
const Listing = require("../models/Listing");
const requireAuth = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { category, q, minPrice, maxPrice, location, isSold } = req.query;

    const filters = {};

    if (category && category !== "all") {
      filters.category = category;
    }

    if (q) {
      const regex = new RegExp(q.trim(), "i");
      filters.$or = [{ title: regex }, { brand: regex }, { description: regex }];
    }

    if (location) {
      filters.location = new RegExp(location.trim(), "i");
    }

    if (minPrice || maxPrice) {
      filters.price = {};
      if (minPrice) filters.price.$gte = Number(minPrice);
      if (maxPrice) filters.price.$lte = Number(maxPrice);
    }

    if (isSold === "true" || isSold === "false") {
      filters.isSold = isSold === "true";
    }

    const listings = await Listing.find(filters).sort({ createdAt: -1 });

    res.json({ success: true, count: listings.length, data: listings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/", requireAuth, async (req, res) => {
  try {
    const listing = await Listing.create({ ...req.body, sellerUserId: req.userId });
    res.status(201).json({ success: true, data: listing });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.patch("/:id/sold", async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({ success: false, message: "Listing not found" });
    }

    listing.isSold = !listing.isSold;
    await listing.save();

    res.json({ success: true, data: listing });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;

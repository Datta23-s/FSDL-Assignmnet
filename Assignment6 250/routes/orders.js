const express = require("express");
const Listing = require("../models/Listing");
const Order = require("../models/Order");
const requireAuth = require("../middleware/auth");

const router = express.Router();

router.get("/my", requireAuth, async (req, res) => {
  try {
    const orders = await Order.find({ buyerUserId: req.userId }).sort({ createdAt: -1 });
    return res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
});

router.post("/", requireAuth, async (req, res) => {
  try {
    const {
      listingId,
      buyerName,
      buyerPhone,
      buyerEmail,
      buyerLocation,
      paymentMethod,
      paymentReference,
      cardHolderName,
      cardLast4,
    } = req.body;

    if (!listingId || !buyerName || !buyerPhone || !buyerLocation || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message:
          "listingId, buyerName, buyerPhone, buyerLocation, and paymentMethod are required",
      });
    }

    const listing = await Listing.findById(listingId);

    if (!listing) {
      return res.status(404).json({ success: false, message: "Listing not found" });
    }

    if (listing.isSold) {
      return res.status(409).json({ success: false, message: "This item is already sold" });
    }

    const order = await Order.create({
      buyerUserId: req.userId,
      listingId: listing._id,
      listingTitle: listing.title,
      buyerName,
      buyerPhone,
      buyerEmail,
      buyerLocation,
      paymentMethod,
      paymentReference,
      cardHolderName,
      cardLast4,
      amount: listing.price,
    });

    listing.isSold = true;
    await listing.save();

    res.status(201).json({
      success: true,
      message: "Purchase confirmed",
      data: { order, listing },
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
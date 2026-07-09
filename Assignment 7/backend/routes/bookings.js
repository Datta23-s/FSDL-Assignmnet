const express = require("express");

const Booking = require("../models/Booking");
const Listing = require("../models/Listing");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

function buildTxnId() {
  return `TXN-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

router.post("/", requireAuth, async (req, res) => {
  try {
    if (req.user.role !== "boy") {
      return res.status(403).json({ message: "Only boy users can create bookings" });
    }

    const { listingId, moveInDate, advanceAmount, paymentMethod } = req.body;

    if (!listingId || !moveInDate || !advanceAmount) {
      return res.status(400).json({ message: "listingId, moveInDate, and advanceAmount are required" });
    }

    const listing = await Listing.findById(listingId);

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (!listing.ownerId) {
      return res.status(400).json({ message: "This listing cannot be booked yet. Ask owner to republish listing." });
    }

    const totalAmount = Number(listing.price);
    const advance = Number(advanceAmount);
    const minimumAdvance = Math.max(500, Math.ceil(totalAmount * 0.1));

    if (Number.isNaN(advance) || advance < minimumAdvance) {
      return res.status(400).json({
        message: `Advance must be at least Rs ${minimumAdvance}`,
      });
    }

    if (advance > totalAmount) {
      return res.status(400).json({ message: "Advance cannot exceed total rent" });
    }

    const booking = await Booking.create({
      listingId: listing._id,
      ownerId: listing.ownerId,
      boyId: req.user.id,
      boyName: req.user.fullName,
      boyEmail: req.user.email,
      moveInDate,
      totalAmount,
      paidAmount: advance,
      remainingAmount: totalAmount - advance,
      status: totalAmount - advance === 0 ? "confirmed" : "partially_paid",
      payments: [
        {
          amount: advance,
          method: paymentMethod || "UPI",
          transactionId: buildTxnId(),
        },
      ],
    });

    return res.status(201).json(booking);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.get("/me", requireAuth, async (req, res) => {
  try {
    const query = req.user.role === "owner" ? { ownerId: req.user.id } : { boyId: req.user.id };

    const bookings = await Booking.find(query)
      .populate("listingId", "title location price ownerPhone ownerEmail ownerName")
      .sort({ createdAt: -1 });

    return res.json(bookings);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.get("/:id", requireAuth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("listingId", "title location price ownerPhone ownerEmail ownerName")
      .populate("ownerId", "fullName email")
      .populate("boyId", "fullName email");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const isOwner = booking.ownerId && booking.ownerId._id.toString() === req.user.id;
    const isBoy = booking.boyId && booking.boyId._id.toString() === req.user.id;

    if (!isOwner && !isBoy) {
      return res.status(403).json({ message: "Access denied for this booking" });
    }

    return res.json(booking);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.post("/:id/decision", requireAuth, async (req, res) => {
  try {
    const { decision, note } = req.body;

    if (req.user.role !== "owner") {
      return res.status(403).json({ message: "Only owners can take booking decisions" });
    }

    if (!["accepted", "rejected"].includes(decision)) {
      return res.status(400).json({ message: "decision must be accepted or rejected" });
    }

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.ownerId.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only decide on your own bookings" });
    }

    booking.ownerDecision = decision;
    booking.ownerDecisionNote = note ? String(note).trim() : "";
    booking.ownerDecisionAt = new Date();

    if (decision === "rejected") {
      booking.status = "cancelled";
    }

    await booking.save();
    return res.json(booking);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.post("/:id/pay", requireAuth, async (req, res) => {
  try {
    const { amount, method } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (req.user.role !== "boy" || booking.boyId.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only pay for your own bookings" });
    }

    if (booking.ownerDecision === "rejected" || booking.status === "cancelled") {
      return res.status(400).json({ message: "Booking is rejected/cancelled. Payment is not allowed." });
    }

    const payAmount = Number(amount);

    if (Number.isNaN(payAmount) || payAmount <= 0) {
      return res.status(400).json({ message: "Payment amount must be greater than 0" });
    }

    if (payAmount > booking.remainingAmount) {
      return res.status(400).json({ message: "Amount exceeds remaining balance" });
    }

    booking.paidAmount += payAmount;
    booking.remainingAmount -= payAmount;
    booking.status = booking.remainingAmount === 0 ? "confirmed" : "partially_paid";
    booking.payments.push({
      amount: payAmount,
      method: method || "UPI",
      transactionId: buildTxnId(),
    });

    await booking.save();
    return res.json(booking);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

module.exports = router;

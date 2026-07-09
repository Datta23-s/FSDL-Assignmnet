const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
      min: 1,
    },
    method: {
      type: String,
      enum: ["UPI", "Card", "NetBanking", "Cash"],
      default: "UPI",
    },
    transactionId: {
      type: String,
      required: true,
    },
    paidAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const bookingSchema = new mongoose.Schema(
  {
    listingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Listing",
      required: true,
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    boyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    boyName: {
      type: String,
      required: true,
      trim: true,
    },
    boyEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    moveInDate: {
      type: Date,
      required: true,
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 1,
    },
    paidAmount: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    remainingAmount: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    status: {
      type: String,
      enum: ["initiated", "partially_paid", "confirmed", "cancelled"],
      default: "initiated",
    },
    ownerDecision: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
    ownerDecisionNote: {
      type: String,
      trim: true,
      default: "",
    },
    ownerDecisionAt: {
      type: Date,
    },
    payments: {
      type: [paymentSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);

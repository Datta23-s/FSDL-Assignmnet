const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    buyerUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    listingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Listing",
      required: true,
    },
    listingTitle: {
      type: String,
      required: true,
      trim: true,
    },
    buyerName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    buyerPhone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
    },
    buyerEmail: {
      type: String,
      trim: true,
      maxlength: 120,
    },
    buyerLocation: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    paymentMethod: {
      type: String,
      required: true,
      enum: ["upi", "card", "cash", "bank_transfer"],
    },
    paymentReference: {
      type: String,
      trim: true,
      maxlength: 80,
    },
    cardHolderName: {
      type: String,
      trim: true,
      maxlength: 80,
    },
    cardLast4: {
      type: String,
      trim: true,
      maxlength: 4,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ["confirmed"],
      default: "confirmed",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Order", orderSchema);
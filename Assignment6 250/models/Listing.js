const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    category: {
      type: String,
      required: true,
      enum: ["car", "bike", "electronics", "furniture", "other"],
    },
    brand: {
      type: String,
      trim: true,
      maxlength: 80,
    },
    year: {
      type: Number,
      min: 1980,
      max: 2100,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    location: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    mileageOrUsage: {
      type: String,
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    imageUrl: {
      type: String,
      trim: true,
      default: "",
    },
    sellerName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    sellerPhone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
    },
    sellerUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    isSold: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Listing", listingSchema);

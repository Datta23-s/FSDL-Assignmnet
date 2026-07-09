const express = require("express");
const Listing = require("../models/Listing");
const { requireAuth, requireOwner } = require("../middleware/auth");

const router = express.Router();

router.post("/", requireAuth, requireOwner, async (req, res) => {
  try {
    const listing = await Listing.create({
      ...req.body,
      ownerId: req.user.id,
      ownerName: req.user.fullName,
      ownerEmail: req.user.email,
    });
    return res.status(201).json(listing);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const { minPrice, maxPrice, location } = req.query;

    const query = {};

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    const listings = await Listing.find(query).sort({ createdAt: -1 });
    return res.json(listings);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.put("/:id", requireAuth, requireOwner, async (req, res) => {
  try {
    const existingListing = await Listing.findById(req.params.id);

    if (!existingListing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (!existingListing.ownerId || existingListing.ownerId.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only edit your own listings" });
    }

    const updatePayload = {
      ...req.body,
      ownerName: req.user.fullName,
      ownerEmail: req.user.email,
    };

    const updated = await Listing.findByIdAndUpdate(req.params.id, updatePayload, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Listing not found" });
    }

    return res.json(updated);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", requireAuth, requireOwner, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    if (!listing.ownerId || listing.ownerId.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only delete your own listings" });
    }

    const deleted = await Listing.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Listing not found" });
    }

    return res.json({ message: "Listing deleted" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

module.exports = router;

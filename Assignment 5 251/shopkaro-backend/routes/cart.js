const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

// GET /api/cart - Get cart for logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id });
    res.json({ items: cart ? cart.items : [] });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch cart.', error: err.message });
  }
});

// POST /api/cart - Save/update entire cart
router.post('/', auth, async (req, res) => {
  try {
    const { items } = req.body;

    const cart = await Cart.findOneAndUpdate(
      { userId: req.user._id },
      { userId: req.user._id, items },
      { upsert: true, new: true }
    );

    res.json({ message: 'Cart saved.', items: cart.items });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save cart.', error: err.message });
  }
});

// DELETE /api/cart - Clear cart
router.delete('/', auth, async (req, res) => {
  try {
    await Cart.findOneAndUpdate({ userId: req.user._id }, { items: [] });
    res.json({ message: 'Cart cleared.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to clear cart.', error: err.message });
  }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

const PRODUCT_CATALOG = {
  1: { name: 'Premium Wireless Headphones', price: 4999, stock: 20 },
  2: { name: 'Smart Watch Pro', price: 12999, stock: 20 },
  3: { name: 'Designer Backpack', price: 2499, stock: 25 },
  4: { name: 'Bluetooth Speaker', price: 3499, stock: 25 },
  5: { name: 'Premium Sunglasses', price: 1999, stock: 30 },
  6: { name: 'Coffee Maker Machine', price: 8999, stock: 15 },
  7: { name: 'Running Shoes', price: 3999, stock: 30 },
  8: { name: 'Bestselling Novel', price: 499, stock: 50 },
  9: { name: 'Yoga Mat Premium', price: 1499, stock: 35 },
  10: { name: 'Wireless Mouse', price: 899, stock: 40 },
  11: { name: 'Denim Jacket', price: 2999, stock: 28 },
  12: { name: 'Air Purifier', price: 9999, stock: 12 },
  13: { name: 'Gaming Keyboard RGB', price: 2999, stock: 30 },
  14: { name: '4K Action Camera', price: 7499, stock: 18 },
  15: { name: 'Portable SSD 1TB', price: 6899, stock: 22 },
  16: { name: 'Noise Isolating Earbuds', price: 2199, stock: 35 },
  17: { name: 'Smart LED Table Lamp', price: 1799, stock: 26 },
  18: { name: 'Cotton Casual Shirt', price: 1299, stock: 40 },
  19: { name: 'Women Floral Dress', price: 2199, stock: 34 },
  20: { name: 'Leather Wallet', price: 999, stock: 45 },
  21: { name: 'Classic Analog Watch', price: 3499, stock: 20 },
  22: { name: 'Sports Cap', price: 699, stock: 50 },
  23: { name: 'Non-stick Cookware Set', price: 4599, stock: 16 },
  24: { name: 'Memory Foam Pillow', price: 1599, stock: 38 },
  25: { name: 'Floor Cleaning Mop Kit', price: 1199, stock: 36 },
  26: { name: 'Wall Art Frame Set', price: 1899, stock: 24 },
  27: { name: 'Electric Kettle 1.8L', price: 1499, stock: 28 },
  28: { name: 'Personal Finance Guide', price: 599, stock: 45 },
  29: { name: 'Learn JavaScript Fast', price: 799, stock: 42 },
  30: { name: 'Healthy Cooking Recipes', price: 549, stock: 45 },
  31: { name: 'Mystery Thriller Collection', price: 999, stock: 33 },
  32: { name: 'Children Story Bundle', price: 699, stock: 40 },
  33: { name: 'Vitamin C Face Serum', price: 899, stock: 42 },
  34: { name: 'Herbal Shampoo', price: 499, stock: 50 },
  35: { name: 'Matte Lipstick Set', price: 1199, stock: 36 },
  36: { name: 'Resistance Bands Kit', price: 999, stock: 34 },
  37: { name: 'Cricket Bat English Willow', price: 5299, stock: 14 },
  38: { name: 'Skipping Rope Pro', price: 599, stock: 48 },
  39: { name: 'Organic Honey 500g', price: 449, stock: 60 },
  40: { name: 'Premium Basmati Rice 5kg', price: 699, stock: 55 },
  41: { name: 'Building Blocks Set', price: 1499, stock: 30 },
  42: { name: 'Remote Control Car', price: 1999, stock: 25 }
};

function computeOrderTotals(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 10000 ? 0 : 200;
  const tax = subtotal * 0.18;
  const total = subtotal + shipping + tax;
  return { subtotal, shipping, tax, total };
}

function isCloseNumber(a, b) {
  return Math.abs(Number(a) - Number(b)) < 0.01;
}

// GET /api/orders - Get all orders for logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders.', error: err.message });
  }
});

// POST /api/orders - Place a new order
router.post('/', auth, async (req, res) => {
  try {
    const { orderId, items, subtotal, shipping, tax, total, shippingInfo, paymentMethod } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order must contain at least one item.' });
    }

    const validatedItems = [];
    for (const item of items) {
      const productId = Number(item.id);
      const quantity = Number(item.quantity);
      const catalogItem = PRODUCT_CATALOG[productId];

      if (!catalogItem) {
        return res.status(400).json({ message: `Product ${productId} is not available.` });
      }

      if (!Number.isInteger(quantity) || quantity <= 0) {
        return res.status(400).json({ message: `Invalid quantity for ${catalogItem.name}.` });
      }

      if (quantity > catalogItem.stock) {
        return res.status(409).json({ message: `Only ${catalogItem.stock} unit(s) left for ${catalogItem.name}.` });
      }

      validatedItems.push({
        ...item,
        id: productId,
        name: catalogItem.name,
        price: catalogItem.price,
        quantity
      });
    }

    const expectedTotals = computeOrderTotals(validatedItems);
    if (
      !isCloseNumber(subtotal, expectedTotals.subtotal) ||
      !isCloseNumber(shipping, expectedTotals.shipping) ||
      !isCloseNumber(tax, expectedTotals.tax) ||
      !isCloseNumber(total, expectedTotals.total)
    ) {
      return res.status(409).json({
        message: 'Order totals changed due to latest price/shipping updates. Please review your cart.',
        expectedTotals
      });
    }

    const order = await Order.create({
      userId: req.user._id,
      orderId,
      items: validatedItems,
      subtotal: expectedTotals.subtotal,
      shipping: expectedTotals.shipping,
      tax: expectedTotals.tax,
      total: expectedTotals.total,
      shippingInfo,
      paymentMethod,
      status: 'Confirmed'
    });

    // Clear cart after order is placed
    await Cart.findOneAndUpdate({ userId: req.user._id }, { items: [] });

    res.status(201).json({ message: 'Order placed successfully!', order });
  } catch (err) {
    res.status(500).json({ message: 'Failed to place order.', error: err.message });
  }
});

module.exports = router;

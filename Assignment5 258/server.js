// ================================================
//  TrendHub Backend Server
//  Stack: Node.js + Express + MongoDB (Mongoose)
// ================================================
//  SETUP:
//    npm init -y
//    npm install express mongoose cors dotenv bcryptjs jsonwebtoken
//    Create .env with MONGO_URI and JWT_SECRET
//    node server.js
// ================================================

require('dotenv').config();
const express   = require('express');
const mongoose  = require('mongoose');
const cors      = require('cors');
const bcrypt    = require('bcryptjs');
const jwt       = require('jsonwebtoken');
const path      = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// ---- MIDDLEWARE ----
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname))); // serve index.html

// ---- DB CONNECTION ----
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/trendhub')
  .then(() => {
    console.log('✅ MongoDB connected');
    seedProducts(); // auto-seed sample products if DB is empty
  })
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ================================================
//  SCHEMAS & MODELS
// ================================================

// -- User --
const userSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  email:     { type: String, required: true, unique: true, lowercase: true },
  phone:     { type: String },
  password:  { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', userSchema);

// -- Product --
const productSchema = new mongoose.Schema({
  name:          { type: String, required: true },
  category:      { type: String, required: true },
  price:         { type: Number, required: true },
  originalPrice: { type: Number },
  discount:      { type: Number, default: 0 },
  image:         { type: String },
  description:   { type: String },
  rating:        { type: Number, default: 0 },
  stock:         { type: Number, default: 100 },
  createdAt:     { type: Date, default: Date.now }
});
const Product = mongoose.model('Product', productSchema);

// -- Order --
const orderSchema = new mongoose.Schema({
  customer: {
    name:   String,
    email:  String,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
  },
  items: [{
    productId: String,
    name:      String,
    price:     Number,
    qty:       Number,
    image:     String,
    category:  String
  }],
  shippingAddress: {
    firstName: String,
    lastName:  String,
    email:     String,
    phone:     String,
    address:   String,
    city:      String,
    state:     String,
    pincode:   String,
    country:   String
  },
  paymentMethod: { type: String },
  subtotal:      { type: Number, required: true },
  shipping:      { type: Number, default: 0 },
  tax:           { type: Number, default: 0 },
  total:         { type: Number, required: true },
  status:        { type: String, default: 'Processing', enum: ['Processing','Shipped','Delivered','Cancelled'] },
  createdAt:     { type: Date, default: Date.now }
});
const Order = mongoose.model('Order', orderSchema);

// ================================================
//  AUTH MIDDLEWARE
// ================================================
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'trendhub_secret');
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// ================================================
//  ROUTES — AUTH
// ================================================

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Name, email, and password are required' });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const user   = await User.create({ name, email, phone, password: hashed });
    const token  = jwt.sign({ _id: user._id, email: user.email }, process.env.JWT_SECRET || 'trendhub_secret', { expiresIn: '7d' });

    res.status(201).json({ message: 'Registered successfully', token, user: { _id: user._id, name: user.name, email: user.email, phone: user.phone } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid email or password' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: 'Invalid email or password' });

    const token = jwt.sign({ _id: user._id, email: user.email }, process.env.JWT_SECRET || 'trendhub_secret', { expiresIn: '7d' });
    res.json({ message: 'Login successful', token, user: { _id: user._id, name: user.name, email: user.email, phone: user.phone } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================================================
//  ROUTES — PRODUCTS
// ================================================

// Get all products (with optional category filter)
app.get('/api/products', async (req, res) => {
  try {
    const filter = req.query.category ? { category: req.query.category } : {};
    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single product
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a product (admin use)
app.post('/api/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a product
app.put('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a product
app.delete('/api/products/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================================================
//  ROUTES — ORDERS
// ================================================

// Place order
app.post('/api/orders', async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get orders (all, or filtered by userId)
app.get('/api/orders', async (req, res) => {
  try {
    const filter = req.query.userId ? { 'customer.userId': req.query.userId } : {};
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single order
app.get('/api/orders/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update order status
app.patch('/api/orders/:id/status', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ================================================
//  SEED PRODUCTS (runs once when DB is empty)
// ================================================
async function seedProducts() {
  const count = await Product.countDocuments();
  if (count > 0) return; // already seeded

  console.log('🌱 Seeding sample products...');
  await Product.insertMany([
    { name: 'Apple iPhone 15 Pro', category: 'Electronics', price: 134900, originalPrice: 149900, discount: 10, image: 'https://images.unsplash.com/photo-1696446702798-8f8b8d1a8b7b?w=400&h=400&fit=crop', description: 'Latest iPhone with A17 Pro chip, titanium design, and advanced camera system', rating: 4.8 },
    { name: 'Samsung Galaxy S24 Ultra', category: 'Electronics', price: 124999, originalPrice: 134999, discount: 7, image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop', description: 'Premium Android smartphone with S Pen and AI features', rating: 4.7 },
    { name: 'Sony WH-1000XM5 Headphones', category: 'Electronics', price: 29990, originalPrice: 34990, discount: 14, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop', description: 'Industry-leading noise cancellation with premium sound quality', rating: 4.9 },
    { name: 'Apple MacBook Air M2', category: 'Electronics', price: 114900, originalPrice: 119900, discount: 4, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop', description: 'Thin and light laptop with M2 chip and stunning Retina display', rating: 4.8 },
    { name: 'Nike Air Max 270', category: 'Fashion', price: 8995, originalPrice: 12995, discount: 31, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', description: 'Comfortable lifestyle sneakers with Max Air cushioning', rating: 4.5 },
    { name: "Levi's Men's Denim Jacket", category: 'Fashion', price: 3499, originalPrice: 4999, discount: 30, image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=400&fit=crop', description: 'Classic denim trucker jacket in authentic indigo wash', rating: 4.6 },
    { name: 'Fossil Gen 6 Smartwatch', category: 'Electronics', price: 18995, originalPrice: 24995, discount: 24, image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop', description: 'Wear OS smartwatch with health tracking and customizable faces', rating: 4.3 },
    { name: 'Canon EOS R50 Camera', category: 'Electronics', price: 54995, originalPrice: 64995, discount: 15, image: 'https://images.unsplash.com/photo-1606980725038-38b781c22538?w=400&h=400&fit=crop', description: 'Mirrorless camera perfect for content creators and vloggers', rating: 4.7 },
    { name: 'Adidas Ultraboost Running Shoes', category: 'Fashion', price: 12999, originalPrice: 16999, discount: 24, image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop', description: 'Premium running shoes with responsive Boost cushioning', rating: 4.7 },
    { name: 'Philips Air Fryer', category: 'Home & Living', price: 8999, originalPrice: 12999, discount: 31, image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop', description: 'Healthy cooking with rapid air technology', rating: 4.6 },
    { name: 'Samsung 55" 4K Smart TV', category: 'Electronics', price: 49990, originalPrice: 64990, discount: 23, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop', description: 'Crystal UHD 4K TV with smart features and vibrant colors', rating: 4.5 },
    { name: 'The Alchemist - Paulo Coelho', category: 'Books', price: 299, originalPrice: 399, discount: 25, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop', description: 'International bestseller about following your dreams', rating: 4.9 }
  ]);
  console.log('✅ Sample products seeded!');
}

// ================================================
//  START SERVER
// ================================================
app.listen(PORT, () => {
  console.log(`🚀 TrendHub server running at http://localhost:${PORT}`);
  console.log(`📦 API endpoints available at http://localhost:${PORT}/api`);
});
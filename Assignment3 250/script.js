// ── Product Data (merged from old + new) ──────────────────────────────────
const products = [
    {
        id: 1,
        name: "Apple iPhone 15 Pro",
        category: "electronics",
        price: 129999,
        oldPrice: 149999,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop",
        description: "Latest iPhone with A17 Pro chip and titanium design",
        rating: 4.8,
        reviews: 312
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        category: "electronics",
        price: 124999,
        oldPrice: 139999,
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=300&fit=crop",
        description: "Flagship Android phone with S Pen and AI features",
        rating: 4.7,
        reviews: 245
    },
    {
        id: 3,
        name: "Sony WH-1000XM5",
        category: "electronics",
        price: 29999,
        oldPrice: 34999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
        description: "Premium noise-cancelling wireless headphones",
        rating: 4.9,
        reviews: 528
    },
    {
        id: 4,
        name: 'MacBook Pro 16"',
        category: "electronics",
        price: 249999,
        oldPrice: 279999,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
        description: "Powerful laptop with M3 Pro chip for professionals",
        rating: 4.9,
        reviews: 189
    },
    {
        id: 5,
        name: "Men's Leather Jacket",
        category: "fashion",
        price: 4999,
        oldPrice: 7999,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop",
        description: "Genuine leather jacket with modern fit",
        rating: 4.5,
        reviews: 134
    },
    {
        id: 6,
        name: "Women's Saree",
        category: "fashion",
        price: 1299,
        oldPrice: 1999,
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&h=300&fit=crop",
        description: "Traditional Indian saree ",
        rating: 4.6,
        reviews: 214
    },
    {
        id: 7,
        name: "Nike Air Max Shoes",
        category: "sports",
        price: 8999,
        oldPrice: 11999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
        description: "Comfortable running shoes with air cushioning",
        rating: 4.7,
        reviews: 378
    },
    {
        id: 8,
        name: "Smart Watch Series 8",
        category: "electronics",
        price: 24999,
        oldPrice: 29999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
        description: "Fitness tracking and health monitoring smartwatch",
        rating: 4.6,
        reviews: 95
    },
    {
        id: 9,
        name: "Sofa Set 3+2",
        category: "home",
        price: 45999,
        oldPrice: 59999,
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
        description: "Comfortable fabric sofa set for living room",
        rating: 4.4,
        reviews: 67
    },
    {
        id: 10,
        name: 'LED Smart TV 55"',
        category: "electronics",
        price: 54999,
        oldPrice: 69999,
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop",
        description: "4K Ultra HD Smart TV with HDR support",
        rating: 4.5,
        reviews: 156
    },
    {
        id: 11,
        name: "Yoga Mat Premium",
        category: "sports",
        price: 1499,
        oldPrice: 2199,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop",
        description: "Non-slip yoga mat with extra cushioning",
        rating: 4.3,
        reviews: 183
    },
    {
        id: 12,
        name: "Coffee Maker Machine",
        category: "home",
        price: 8999,
        oldPrice: 12999,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=300&fit=crop",
        description: "Automatic coffee maker with grinder",
        rating: 4.4,
        reviews: 302
    }
];

// ── Global State ───────────────────────────────────────────────────────────
let cart    = JSON.parse(localStorage.getItem('cart'))        || [];
let orders  = JSON.parse(localStorage.getItem('orders'))      || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// ── Init ───────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
    renderProducts(products);
    updateCartCount();
    updateUserDisplay();
    setupEventListeners();
});

// ── Event Listeners ────────────────────────────────────────────────────────
function setupEventListeners() {
    // Login button: use delegation so it works after DOM is rebuilt on logout
    document.getElementById('authNavItem')?.addEventListener('click', function(e) {
        const btn = e.target.closest('#loginBtn');
        if (btn) {
            e.preventDefault();
            if (!currentUser) {
                new bootstrap.Modal(document.getElementById('authModal')).show();
            }
        }
    });

    // Cart button
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', function (e) {
            e.preventDefault();
            showCart();
        });
    }

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function () {
            if (!currentUser) {
                alert('Please login to proceed to checkout');
                new bootstrap.Modal(document.getElementById('authModal')).show();
                return;
            }
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            showCheckout();
        });
    }

    // Checkout form
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function (e) {
            e.preventDefault();
            placeOrder();
        });
    }

    // Search & filter
    document.getElementById('searchBox')?.addEventListener('input', filterProducts);
    document.getElementById('categoryFilter')?.addEventListener('change', filterProducts);
}

// ── Render Products (new card design) ─────────────────────────────────────
function generateStars(rating) {
    let s = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating))      s += '<i class="fas fa-star"></i>';
        else if (i - rating < 1)          s += '<i class="fas fa-star-half-alt"></i>';
        else                              s += '<i class="far fa-star"></i>';
    }
    return s;
}

function renderProducts(list) {
    const container = document.getElementById('productContainer');
    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = `
            <div class="text-center w-100 py-5 text-muted">
                <i class="fas fa-search fa-2x mb-3 d-block"></i>No products found.
            </div>`;
        return;
    }

    container.innerHTML = list.map(p => `
        <div class="product-col">
            <div class="product-card">
                <div class="product-img-wrap">
                    <img src="${p.image}" alt="${p.name}" loading="lazy"
                         onerror="this.src='https://placehold.co/400x300/f0eeeb/aaa?text=No+Image'">
                    <span class="badge-cat">${p.category}</span>
                    <button class="wishlist-btn" title="Add to wishlist">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
                <div class="card-body">
                    <div class="product-name">${p.name}</div>
                    <div class="product-rating">
                        ${generateStars(p.rating)}
                        <span>(${p.reviews})</span>
                    </div>
                    <div class="product-price">
                        ₹${p.price.toLocaleString('en-IN')}
                        <span class="old-price">₹${p.oldPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <button class="btn-add" onclick="addToCart(${p.id})">
                        <i class="fas fa-cart-plus"></i>Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ── Filter Products ────────────────────────────────────────────────────────
function filterProducts() {
    const q   = (document.getElementById('searchBox')?.value || '').toLowerCase();
    const cat = document.getElementById('categoryFilter')?.value || 'all';

    const filtered = products.filter(p =>
        (cat === 'all' || p.category === cat) &&
        (p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
    );

    renderProducts(filtered);
}

// ── Cart ───────────────────────────────────────────────────────────────────
function addToCart(productId) {
    const product  = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(i => i.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    showNotification('Product added to cart! 🛒');

    // Button feedback
    document.querySelectorAll('.btn-add').forEach(btn => {
        if (btn.getAttribute('onclick') === `addToCart(${productId})`) {
            btn.innerHTML = '<i class="fas fa-check"></i> Added!';
            btn.style.background = '#2ecc71';
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-cart-plus"></i>Add to Cart';
                btn.style.background = '';
            }, 1200);
        }
    });
}

function updateCartCount() {
    const count = cart.reduce((t, i) => t + i.quantity, 0);
    const badge = document.getElementById('cartCount');
    if (badge) badge.textContent = count;
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function showCart() {
    displayCartItems();
    new bootstrap.Modal(document.getElementById('cartModal')).show();
}

function displayCartItems() {
    const container = document.getElementById('cartItems');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h4>Your cart is empty</h4>
                <p>Add some products to get started!</p>
            </div>`;
        updateCartSummary();
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="px-3">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
            <div class="fw-bold">₹${(item.price * item.quantity).toLocaleString('en-IN')}</div>
        </div>
    `).join('');

    updateCartSummary();
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) { removeFromCart(productId); return; }
    saveCart();
    displayCartItems();
    updateCartCount();
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    displayCartItems();
    updateCartCount();
    showNotification('Product removed from cart');
}

function updateCartSummary() {
    const subtotal = cart.reduce((t, i) => t + i.price * i.quantity, 0);
    const tax      = subtotal * 0.18;
    const shipping = subtotal > 50000 ? 0 : 200;
    const total    = subtotal + tax + shipping;

    const fmt = n => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    document.getElementById('subtotal').textContent = fmt(subtotal);
    document.getElementById('tax').textContent      = fmt(tax);
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : fmt(shipping);
    document.getElementById('total').textContent    = fmt(total);
}

// ── Auth ───────────────────────────────────────────────────────────────────
// switchTab, togglePw, checkStrength are defined inline in index.html

function handleLogin() {
    const email = document.getElementById('loginEmail')?.value.trim();
    const pw    = document.getElementById('loginPassword')?.value;
    if (!email || !pw) { alert('Please fill in all fields.'); return; }

    // Validate proper email format (must contain @ and a domain)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address (e.g. you@example.com).');
        return;
    }

    // Simulate auth (replace with real API call if needed)
    currentUser = { name: email.split('@')[0], email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUserDisplay();

    closeAuthModal();
    showNotification(`Welcome back, ${currentUser.name}! 👋`);

    prefillCheckout();
}

function handleRegister() {
    const first  = document.getElementById('regFirst')?.value.trim();
    const last   = document.getElementById('regLast')?.value.trim();
    const email  = document.getElementById('regEmail')?.value.trim();
    const phone  = document.getElementById('regPhone')?.value.trim();
    const pw     = document.getElementById('regPassword')?.value;
    const agreed = document.getElementById('agreeTerms')?.checked;

    if (!first || !email || !phone || !pw) { alert('Please fill in all fields.'); return; }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) { alert('Please enter a valid email address (e.g. you@example.com).'); return; }
    if (!agreed) { alert('Please agree to the Terms of Service.'); return; }

    // Save to backend
    fetch('http://localhost:5000/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: `${first} ${last}`, email, phone })
    })
    .then(res => res.ok ? res.json() : Promise.reject(res))
    .then(() => {
        currentUser = { name: first, email, phone };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserDisplay();
        closeAuthModal();
        showNotification(`Account created! Welcome, ${first}! 🎉`);
        prefillCheckout();
    })
    .catch(() => {
        // Fallback: still log in locally if server is down
        currentUser = { name: first, email, phone };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserDisplay();
        closeAuthModal();
        showNotification(`Welcome, ${first}! (offline mode)`);
        prefillCheckout();
    });
}

// ── Modal cleanup (removes stuck backdrop & body classes) ──────────────────
function closeAuthModal() {
    const modalEl = document.getElementById('authModal');
    const instance = bootstrap.Modal.getInstance(modalEl);
    if (instance) {
        instance.hide();
    }
    // Force-clean any stuck backdrop and body state
    modalEl.addEventListener('hidden.bs.modal', function handler() {
        document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
        modalEl.removeEventListener('hidden.bs.modal', handler);
    }, { once: true });
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserDisplay();
    showNotification('Logged out successfully');
}

function updateUserDisplay() {
    const navItem = document.getElementById('authNavItem');
    if (!navItem) return;

    if (currentUser) {
        // Show dropdown with user name + logout option
        navItem.innerHTML = `
            <a class="nav-link dropdown-toggle" href="#" id="userDropdown"
               data-bs-toggle="dropdown" aria-expanded="false">
                <i class="fas fa-user-circle"></i> ${currentUser.name}
            </a>
            <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                <li><span class="dropdown-item-text text-muted small">${currentUser.email}</span></li>
                <li><hr class="dropdown-divider"></li>
                <li>
                    <a class="dropdown-item text-danger" href="#" onclick="logout(); return false;">
                        <i class="fas fa-sign-out-alt me-1"></i> Logout
                    </a>
                </li>
            </ul>`;
    } else {
        // Show plain login link
        navItem.innerHTML = `
            <a class="nav-link" href="#" id="loginBtn">
                <i class="fas fa-user"></i> Login
            </a>`;
        // Re-attach click listener
        const btn = document.getElementById('loginBtn');
        if (btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                new bootstrap.Modal(document.getElementById('authModal')).show();
            });
        }
    }
}

function prefillCheckout() {
    if (!currentUser) return;
    if (document.getElementById('shippingName'))  document.getElementById('shippingName').value  = currentUser.name  || '';
    if (document.getElementById('shippingPhone')) document.getElementById('shippingPhone').value = currentUser.phone || '';
}

// ── Checkout ───────────────────────────────────────────────────────────────
function showCheckout() {
    bootstrap.Modal.getInstance(document.getElementById('cartModal'))?.hide();
    setTimeout(() => {
        new bootstrap.Modal(document.getElementById('checkoutModal')).show();
    }, 400);
}

function placeOrder() {
    const subtotal = cart.reduce((t, i) => t + i.price * i.quantity, 0);
    const tax      = subtotal * 0.18;
    const shipping = subtotal > 50000 ? 0 : 200;
    const total    = subtotal + tax + shipping;

    const order = {
        orderId : 'ORD' + Date.now(),
        date    : new Date().toLocaleString('en-IN'),
        customer: {
            name   : document.getElementById('shippingName').value,
            phone  : document.getElementById('shippingPhone').value,
            address: document.getElementById('shippingAddress').value,
            city   : document.getElementById('shippingCity').value,
            state  : document.getElementById('shippingState').value,
            pincode: document.getElementById('shippingPincode').value
        },
        items  : [...cart],
        payment: {
            method  : document.querySelector('input[name="paymentMethod"]:checked').value,
            subtotal, tax, shipping, total
        }
    };

    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    cart = [];
    saveCart();
    updateCartCount();

    bootstrap.Modal.getInstance(document.getElementById('checkoutModal'))?.hide();
    setTimeout(() => showOrderConfirmation(order), 400);
}

function showOrderConfirmation(order) {
    document.getElementById('orderId').textContent = order.orderId;

    const fmt = n => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    const paymentNames = { cod: 'Cash on Delivery', upi: 'UPI', card: 'Credit/Debit Card' };

    document.getElementById('orderSummary').innerHTML = `
        <div class="order-summary">
            <h5>Order Details</h5>
            <div class="mb-3">
                <strong>Order Date:</strong> ${order.date}<br>
                <strong>Payment Method:</strong> ${paymentNames[order.payment.method] || order.payment.method}
            </div>
            <h6>Shipping Address</h6>
            <p>
                ${order.customer.name}<br>
                ${order.customer.address}<br>
                ${order.customer.city}, ${order.customer.state} – ${order.customer.pincode}<br>
                Phone: ${order.customer.phone}
            </p>
            <h6>Items Ordered</h6>
            ${order.items.map(i => `
                <div class="order-item">
                    <span>${i.name} (×${i.quantity})</span>
                    <span>${fmt(i.price * i.quantity)}</span>
                </div>
            `).join('')}
            <div class="order-total mt-3">
                <div class="d-flex justify-content-between"><span>Subtotal:</span><span>${fmt(order.payment.subtotal)}</span></div>
                <div class="d-flex justify-content-between"><span>Tax (GST 18%):</span><span>${fmt(order.payment.tax)}</span></div>
                <div class="d-flex justify-content-between"><span>Shipping:</span><span>${order.payment.shipping === 0 ? 'FREE' : fmt(order.payment.shipping)}</span></div>
                <hr>
                <div class="d-flex justify-content-between fw-bold fs-5">
                    <span>Total:</span><span>${fmt(order.payment.total)}</span>
                </div>
            </div>
        </div>
    `;

    new bootstrap.Modal(document.getElementById('orderConfirmModal')).show();
}

// ── Toast Notification ─────────────────────────────────────────────────────
function showNotification(message) {
    const wrap = document.createElement('div');
    wrap.innerHTML = `
        <div class="toast align-items-center text-white bg-success border-0 position-fixed top-0 end-0 m-3"
             role="alert" style="z-index:9999;">
            <div class="d-flex">
                <div class="toast-body">${message}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        </div>`;
    document.body.appendChild(wrap);
    const toastEl = wrap.querySelector('.toast');
    const toast   = new bootstrap.Toast(toastEl, { delay: 3000 });
    toast.show();
    toastEl.addEventListener('hidden.bs.toast', () => wrap.remove());
}
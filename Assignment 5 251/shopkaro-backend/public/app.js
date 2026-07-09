// Product Database
const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        price: 4999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
        category: "Electronics",
        description: "High-quality wireless headphones with noise cancellation",
        badge: "Bestseller"
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        price: 12999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
        category: "Electronics",
        description: "Advanced smartwatch with health tracking features",
        badge: "New"
    },
    {
        id: 3,
        name: "Designer Backpack",
        price: 2499,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
        category: "Fashion",
        description: "Stylish and durable backpack for daily use",
        badge: "Sale"
    },
    {
        id: 4,
        name: "Bluetooth Speaker",
        price: 3499,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
        category: "Electronics",
        description: "Portable speaker with amazing sound quality",
        badge: "Hot"
    },
    {
        id: 5,
        name: "Premium Sunglasses",
        price: 1999,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop",
        category: "Fashion",
        description: "UV protected designer sunglasses",
        badge: "Trending"
    },
    {
        id: 6,
        name: "Coffee Maker Machine",
        price: 8999,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop",
        category: "Home",
        description: "Automatic coffee maker for perfect brew",
        badge: "New"
    },
    {
        id: 7,
        name: "Running Shoes",
        price: 3999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
        category: "Fashion",
        description: "Comfortable running shoes for athletes",
        badge: "Bestseller"
    },
    {
        id: 8,
        name: "Bestselling Novel",
        price: 499,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=500&fit=crop",
        category: "Books",
        description: "Award-winning fiction novel",
        badge: "Sale"
    },
    {
        id: 9,
        name: "Yoga Mat Premium",
        price: 1499,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
        category: "Home",
        description: "Non-slip yoga mat with extra cushioning",
        badge: "Hot"
    },
    {
        id: 10,
        name: "Wireless Mouse",
        price: 899,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
        category: "Electronics",
        description: "Ergonomic wireless mouse for productivity",
        badge: "New"
    },
    {
        id: 11,
        name: "Denim Jacket",
        price: 2999,
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&h=500&fit=crop",
        category: "Fashion",
        description: "Classic denim jacket for all seasons",
        badge: "Trending"
    },
    {
        id: 12,
        name: "Air Purifier",
        price: 9999,
        image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&h=500&fit=crop",
        category: "Home",
        description: "HEPA filter air purifier for clean air",
        badge: "Bestseller"
    },
    {
        id: 13,
        name: "Gaming Keyboard RGB",
        price: 2999,
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500&h=500&fit=crop",
        category: "Electronics",
        description: "Mechanical keyboard with customizable RGB lighting",
        badge: "Hot"
    },
    {
        id: 14,
        name: "4K Action Camera",
        price: 7499,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop",
        category: "Electronics",
        description: "Compact action camera with ultra HD recording",
        badge: "New"
    },
    {
        id: 15,
        name: "Portable SSD 1TB",
        price: 6899,
        image: "https://images.unsplash.com/photo-1593642532400-2682810df593?w=500&h=500&fit=crop",
        category: "Electronics",
        description: "High-speed external SSD with metal body",
        badge: "Trending"
    },
    {
        id: 16,
        name: "Noise Isolating Earbuds",
        price: 2199,
        image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=500&h=500&fit=crop",
        category: "Electronics",
        description: "In-ear earbuds with rich bass and clear calls",
        badge: "Sale"
    },
    {
        id: 17,
        name: "Smart LED Table Lamp",
        price: 1799,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop",
        category: "Electronics",
        description: "Touch-controlled lamp with adjustable brightness",
        badge: "New"
    },
    {
        id: 18,
        name: "Cotton Casual Shirt",
        price: 1299,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&h=500&fit=crop",
        category: "Fashion",
        description: "Breathable cotton shirt for everyday wear",
        badge: "Bestseller"
    },
    {
        id: 19,
        name: "Women Floral Dress",
        price: 2199,
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=500&fit=crop",
        category: "Fashion",
        description: "Elegant floral dress for casual outings",
        badge: "Trending"
    },
    {
        id: 20,
        name: "Leather Wallet",
        price: 999,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=500&fit=crop",
        category: "Fashion",
        description: "Slim premium wallet with multiple card slots",
        badge: "Hot"
    },
    {
        id: 21,
        name: "Classic Analog Watch",
        price: 3499,
        image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500&h=500&fit=crop",
        category: "Fashion",
        description: "Minimal analog watch with stainless steel strap",
        badge: "New"
    },
    {
        id: 22,
        name: "Sports Cap",
        price: 699,
        image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=500&h=500&fit=crop",
        category: "Fashion",
        description: "Adjustable cap with sweat-wicking fabric",
        badge: "Sale"
    },
    {
        id: 23,
        name: "Non-stick Cookware Set",
        price: 4599,
        image: "https://images.pexels.com/photos/6996083/pexels-photo-6996083.jpeg?auto=compress&cs=tinysrgb&w=800",
        category: "Home",
        description: "7-piece durable cookware set for daily cooking",
        badge: "Bestseller"
    },
    {
        id: 24,
        name: "Memory Foam Pillow",
        price: 1599,
        image: "https://images.pexels.com/photos/4239031/pexels-photo-4239031.jpeg?auto=compress&cs=tinysrgb&w=800",
        category: "Home",
        description: "Orthopedic pillow for neck and back support",
        badge: "Trending"
    },
    {
        id: 25,
        name: "Floor Cleaning Mop Kit",
        price: 1199,
        image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=500&h=500&fit=crop",
        category: "Home",
        description: "Spin mop with bucket and refill heads",
        badge: "Sale"
    },
    {
        id: 26,
        name: "Wall Art Frame Set",
        price: 1899,
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500&h=500&fit=crop",
        category: "Home",
        description: "Decorative 3-piece wall frame set",
        badge: "New"
    },
    {
        id: 27,
        name: "Electric Kettle 1.8L",
        price: 1499,
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=500&h=500&fit=crop",
        category: "Home",
        description: "Fast boiling kettle with auto shutoff",
        badge: "Hot"
    },
    {
        id: 28,
        name: "Personal Finance Guide",
        price: 599,
        image: "https://images.unsplash.com/photo-1455885666463-9d0f39f0f8d2?w=500&h=500&fit=crop",
        category: "Books",
        description: "Practical strategies for saving and investing",
        badge: "Trending"
    },
    {
        id: 29,
        name: "Learn JavaScript Fast",
        price: 799,
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=500&h=500&fit=crop",
        category: "Books",
        description: "Beginner-friendly coding guide with projects",
        badge: "Bestseller"
    },
    {
        id: 30,
        name: "Healthy Cooking Recipes",
        price: 549,
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&h=500&fit=crop",
        category: "Books",
        description: "Simple and tasty recipes for everyday meals",
        badge: "Sale"
    },
    {
        id: 31,
        name: "Mystery Thriller Collection",
        price: 999,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&h=500&fit=crop",
        category: "Books",
        description: "Pack of gripping mystery and thriller novels",
        badge: "Hot"
    },
    {
        id: 32,
        name: "Children Story Bundle",
        price: 699,
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500&h=500&fit=crop",
        category: "Books",
        description: "Illustrated story books for young readers",
        badge: "New"
    },
    {
        id: 33,
        name: "Vitamin C Face Serum",
        price: 899,
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500&h=500&fit=crop",
        category: "Beauty",
        description: "Brightening serum for glowing skin",
        badge: "Trending"
    },
    {
        id: 34,
        name: "Herbal Shampoo",
        price: 499,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop",
        category: "Beauty",
        description: "Sulfate-free shampoo with natural extracts",
        badge: "Bestseller"
    },
    {
        id: 35,
        name: "Matte Lipstick Set",
        price: 1199,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&h=500&fit=crop",
        category: "Beauty",
        description: "Long-lasting matte shades for all occasions",
        badge: "Sale"
    },
    {
        id: 36,
        name: "Resistance Bands Kit",
        price: 999,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop",
        category: "Sports",
        description: "5-level resistance bands for full-body workouts",
        badge: "Hot"
    },
    {
        id: 37,
        name: "Cricket Bat English Willow",
        price: 5299,
        image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500&h=500&fit=crop",
        category: "Sports",
        description: "Lightweight bat crafted for power and control",
        badge: "New"
    },
    {
        id: 38,
        name: "Skipping Rope Pro",
        price: 599,
        image: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=500&h=500&fit=crop",
        category: "Sports",
        description: "Adjustable speed rope for cardio sessions",
        badge: "Trending"
    },
    {
        id: 39,
        name: "Organic Honey 500g",
        price: 449,
        image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=500&h=500&fit=crop",
        category: "Grocery",
        description: "Raw organic honey sourced from natural farms",
        badge: "Bestseller"
    },
    {
        id: 40,
        name: "Premium Basmati Rice 5kg",
        price: 699,
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=500&fit=crop",
        category: "Grocery",
        description: "Aromatic long-grain basmati rice",
        badge: "Sale"
    },
    {
        id: 41,
        name: "Building Blocks Set",
        price: 1499,
        image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500&h=500&fit=crop",
        category: "Toys",
        description: "Creative building block kit for kids",
        badge: "Hot"
    },
    {
        id: 42,
        name: "Remote Control Car",
        price: 1999,
        image: "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=500&h=500&fit=crop",
        category: "Toys",
        description: "Rechargeable RC car with high-speed control",
        badge: "New"
    }
];

// ── API CONFIG ──────────────────────────────────────────────
const API = (window.SHOPKARO_API_BASE || '/api').replace(/\/$/, '');

// App State
let cart = [];
let orders = [];
let currentUser = null;
let currentFilter = 'all';
let currentSearchQuery = '';
let currentSortOrder = 'default';
let currentProductDetail = null;
let detailQuantity = 1;
let authToken = localStorage.getItem('shopkaro_token') || null;
const curatedImageMap = {
    1: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
    2: 'https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&w=800',
    3: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800',
    4: 'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800',
    5: 'https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg?auto=compress&cs=tinysrgb&w=800',
    6: 'https://images.pexels.com/photos/4350218/pexels-photo-4350218.jpeg?auto=compress&cs=tinysrgb&w=800',
    7: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
    8: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800',
    9: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=800',
    10: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg?auto=compress&cs=tinysrgb&w=800',
    11: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=800',
    12: 'https://images.pexels.com/photos/5946082/pexels-photo-5946082.jpeg?auto=compress&cs=tinysrgb&w=800',
    13: 'https://images.pexels.com/photos/7915437/pexels-photo-7915437.jpeg?auto=compress&cs=tinysrgb&w=800',
    14: 'https://images.pexels.com/photos/274973/pexels-photo-274973.jpeg?auto=compress&cs=tinysrgb&w=800',
    15: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800',
    16: 'https://images.pexels.com/photos/3945667/pexels-photo-3945667.jpeg?auto=compress&cs=tinysrgb&w=800',
    17: 'https://images.pexels.com/photos/112811/pexels-photo-112811.jpeg?auto=compress&cs=tinysrgb&w=800',
    18: 'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=800',
    19: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=800',
    20: 'https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=800',
    21: 'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800',
    22: 'https://images.pexels.com/photos/1124466/pexels-photo-1124466.jpeg?auto=compress&cs=tinysrgb&w=800',
    23: 'https://images.pexels.com/photos/6996083/pexels-photo-6996083.jpeg?auto=compress&cs=tinysrgb&w=800',
    24: 'https://images.pexels.com/photos/4239031/pexels-photo-4239031.jpeg?auto=compress&cs=tinysrgb&w=800',
    25: 'https://images.pexels.com/photos/4239013/pexels-photo-4239013.jpeg?auto=compress&cs=tinysrgb&w=800',
    26: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    27: 'https://images.pexels.com/photos/3685457/pexels-photo-3685457.jpeg?auto=compress&cs=tinysrgb&w=800',
    28: 'https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg?auto=compress&cs=tinysrgb&w=800',
    29: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
    30: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    31: 'https://images.pexels.com/photos/1765033/pexels-photo-1765033.jpeg?auto=compress&cs=tinysrgb&w=800',
    32: 'https://images.pexels.com/photos/3755511/pexels-photo-3755511.jpeg?auto=compress&cs=tinysrgb&w=800',
    33: 'https://images.pexels.com/photos/5069432/pexels-photo-5069432.jpeg?auto=compress&cs=tinysrgb&w=800',
    34: 'https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800',
    35: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=800',
    36: 'https://images.pexels.com/photos/6550833/pexels-photo-6550833.jpeg?auto=compress&cs=tinysrgb&w=800',
    37: 'https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?auto=compress&cs=tinysrgb&w=800',
    38: 'https://images.pexels.com/photos/45056/rope-jump-sport-fitness-45056.jpeg?auto=compress&cs=tinysrgb&w=800',
    39: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=800',
    40: 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=800',
    41: 'https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=800',
    42: 'https://images.pexels.com/photos/163036/mario-luigi-figures-funny-163036.jpeg?auto=compress&cs=tinysrgb&w=800'
};

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    const colorClass = type === 'success' ? 'text-bg-success' : type === 'error' ? 'text-bg-danger' : 'text-bg-dark';
    toast.className = `toast align-items-center border-0 ${colorClass}`;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.setAttribute('aria-atomic', 'true');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">${message}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>`;
    container.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast, { delay: 2500 });
    bsToast.show();
    toast.addEventListener('hidden.bs.toast', () => toast.remove());
}

function setButtonLoading(button, isLoading, loadingText = 'Please wait...') {
    if (!button) return;
    if (isLoading) {
        button.dataset.originalText = button.innerHTML;
        button.disabled = true;
        button.innerHTML = `<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>${loadingText}`;
    } else {
        button.disabled = false;
        button.innerHTML = button.dataset.originalText || button.innerHTML;
    }
}

function setFieldInvalid(inputEl, message) {
    if (!inputEl) return;
    inputEl.classList.add('is-invalid');
    const feedback = inputEl.parentElement.querySelector('.invalid-feedback');
    if (feedback && message) feedback.textContent = message;
}

function clearFieldInvalid(inputEl) {
    if (!inputEl) return;
    inputEl.classList.remove('is-invalid');
}

function validateCheckoutForm() {
    const shippingPhone = document.getElementById('shippingPhone');
    const shippingAddress = document.getElementById('shippingAddress');
    const shippingCity = document.getElementById('shippingCity');
    const shippingState = document.getElementById('shippingState');
    const shippingPincode = document.getElementById('shippingPincode');
    const paymentMethod = document.getElementById('paymentMethod');
    const cardNumber = document.getElementById('cardNumber');
    const cardExpiry = document.getElementById('cardExpiry');
    const cardCvv = document.getElementById('cardCvv');

    [shippingPhone, shippingAddress, shippingCity, shippingState, shippingPincode, cardNumber, cardExpiry, cardCvv].forEach(clearFieldInvalid);

    let valid = true;
    if (!/^\d{10}$/.test(shippingPhone.value.trim())) {
        setFieldInvalid(shippingPhone, 'Enter a valid 10-digit phone number.');
        valid = false;
    }
    if (shippingAddress.value.trim().length < 10) {
        setFieldInvalid(shippingAddress, 'Address must be at least 10 characters.');
        valid = false;
    }
    if (!shippingCity.value.trim()) {
        setFieldInvalid(shippingCity, 'City is required.');
        valid = false;
    }
    if (!shippingState.value.trim()) {
        setFieldInvalid(shippingState, 'State is required.');
        valid = false;
    }
    if (!/^\d{6}$/.test(shippingPincode.value.trim())) {
        setFieldInvalid(shippingPincode, 'Enter a valid 6-digit PIN code.');
        valid = false;
    }

    if (paymentMethod.value === 'card') {
        const cardDigits = cardNumber.value.replace(/\s+/g, '');
        if (!/^\d{16}$/.test(cardDigits)) {
            setFieldInvalid(cardNumber, 'Enter a valid 16-digit card number.');
            valid = false;
        }
        if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(cardExpiry.value.trim())) {
            setFieldInvalid(cardExpiry, 'Use MM/YY format.');
            valid = false;
        }
        if (!/^\d{3,4}$/.test(cardCvv.value.trim())) {
            setFieldInvalid(cardCvv, 'Enter a valid CVV.');
            valid = false;
        }
    }

    return valid;
}

// ── HELPERS ─────────────────────────────────────────────────
function authHeaders() {
    return { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + authToken };
}

async function apiCall(path, options = {}) {
    try {
        const res = await fetch(API + path, options);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Request failed');
        return data;
    } catch (err) {
        throw err;
    }
}

// ── INITIALIZE ───────────────────────────────────────────────
async function init() {
    renderFeaturedProducts();
    renderAllProducts();
    const savedUser = localStorage.getItem('shopkaro_user');
    if (savedUser && authToken) {
        currentUser = JSON.parse(savedUser);
        checkLoginStatus();
        await loadCartFromDB();
    } else {
        checkLoginStatus();
    }
    updateCartBadge();
}

// ── CART SYNC ────────────────────────────────────────────────
async function loadCartFromDB() {
    if (!authToken) return;
    try {
        const data = await apiCall('/cart', { headers: authHeaders() });
        cart = data.items || [];
        updateCartBadge();
    } catch (e) { console.warn('Cart load failed:', e.message); }
}

async function saveCartToDB() {
    if (!authToken) return;
    try {
        await apiCall('/cart', {
            method: 'POST',
            headers: authHeaders(),
            body: JSON.stringify({ items: cart })
        });
    } catch (e) { console.warn('Cart save failed:', e.message); }
}

// ── AUTH ─────────────────────────────────────────────────────
function checkLoginStatus() {
    if (currentUser) {
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('userNav').onclick = handleLogout;
    } else {
        document.getElementById('userName').textContent = 'Login';
        document.getElementById('userNav').onclick = () => showPage('login');
    }
}

async function handleLogin(event) {
    event.preventDefault();
    const submitBtn = event.target.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true, 'Logging in...');
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    try {
        const data = await apiCall('/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        authToken = data.token;
        currentUser = data.user;
        localStorage.setItem('shopkaro_token', authToken);
        localStorage.setItem('shopkaro_user', JSON.stringify(currentUser));
        checkLoginStatus();
        await loadCartFromDB();
        showPage('home');
        showToast('Login successful! Welcome back, ' + currentUser.name + '!', 'success');
    } catch (err) {
        showToast(err.message || 'Login failed. Please try again.', 'error');
    } finally {
        setButtonLoading(submitBtn, false);
    }
}

async function handleRegister(event) {
    event.preventDefault();
    const submitBtn = event.target.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true, 'Registering...');
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    try {
        const data = await apiCall('/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        authToken = data.token;
        currentUser = data.user;
        localStorage.setItem('shopkaro_token', authToken);
        localStorage.setItem('shopkaro_user', JSON.stringify(currentUser));
        checkLoginStatus();
        showPage('home');
        showToast('Registration successful! Welcome, ' + currentUser.name + '!', 'success');
    } catch (err) {
        showToast(err.message || 'Registration failed. Please try again.', 'error');
    } finally {
        setButtonLoading(submitBtn, false);
    }
}

function handleLogout() {
    currentUser = null;
    authToken = null;
    cart = [];
    orders = [];
    localStorage.removeItem('shopkaro_token');
    localStorage.removeItem('shopkaro_user');
    updateCartBadge();
    checkLoginStatus();
    showPage('home');
    showToast('Logged out successfully!', 'info');
}

function showLogin() { showPage('login'); }
function showRegister() { showPage('register'); }

// ── NAVIGATION ───────────────────────────────────────────────
function showPage(pageName) {
    const pages = ['home', 'products', 'productDetail', 'cart', 'checkout', 'confirmation', 'orders', 'login', 'register'];
    pages.forEach(page => {
        document.getElementById(page + 'Page').classList.add('hidden');
    });
    document.getElementById(pageName + 'Page').classList.remove('hidden');
    if (pageName === 'productDetail') renderProductDetail();
    if (pageName === 'cart') renderCart();
    if (pageName === 'checkout') renderCheckout();
    if (pageName === 'orders') renderOrders();
    window.scrollTo(0, 0);
}

// ── PRODUCTS ─────────────────────────────────────────────────
function renderFeaturedProducts() {
    const featured = products.slice(0, 6);
    document.getElementById('featuredProducts').innerHTML = featured.map(createProductCard).join('');
}

function renderAllProducts() {
    let result = currentFilter === 'all'
        ? [...products]
        : products.filter(p => p.category === currentFilter);

    const query = currentSearchQuery.trim().toLowerCase();
    if (query) {
        result = result.filter((p) =>
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
    }

    if (currentSortOrder === 'price-asc') {
        result.sort((a, b) => a.price - b.price);
    } else if (currentSortOrder === 'price-desc') {
        result.sort((a, b) => b.price - a.price);
    } else if (currentSortOrder === 'name-asc') {
        result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (currentSortOrder === 'name-desc') {
        result.sort((a, b) => b.name.localeCompare(a.name));
    }

    if (result.length === 0) {
        document.getElementById('allProducts').innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <i class="fas fa-search"></i>
                    <h3>No matching products found</h3>
                    <p>Try a different keyword or category.</p>
                </div>
            </div>`;
        return;
    }

    document.getElementById('allProducts').innerHTML = result.map(createProductCard).join('');
}

function getProductMeta(product) {
    const rating = (4 + ((product.id % 9) / 10)).toFixed(1);
    const reviewCount = 120 + (product.id * 37);
    const discountPercent = 10 + (product.id % 25);
    const mrp = Math.round(product.price * (100 / (100 - discountPercent)));
    const estimatedDeliveryDays = 2 + (product.id % 4);

    const highlightsByCategory = {
        Electronics: ['1 year warranty', 'Fast delivery', 'Verified brand seller'],
        Fashion: ['Easy 7-day returns', 'Premium quality fabric', 'Trending style'],
        Home: ['Durable material', 'Value for money', 'Customer favorite'],
        Books: ['Best-rated title', 'High print quality', 'Fast dispatch'],
        Beauty: ['Dermatologically tested', 'Authentic product', 'Top rated by buyers'],
        Sports: ['Built for performance', 'Lightweight design', 'Top choice for beginners'],
        Grocery: ['Fresh stock', 'Trusted source', 'Safe packaging'],
        Toys: ['Kid-friendly material', 'Best gift option', 'Loved by parents']
    };

    return {
        rating,
        reviewCount,
        discountPercent,
        mrp,
        estimatedDeliveryDays,
        highlights: highlightsByCategory[product.category] || ['Best quality product', 'Fast delivery', 'Trusted by customers']
    };
}

function getReliableImage(product) {
    if (product && curatedImageMap[product.id]) {
        return curatedImageMap[product.id];
    }
    if (product && typeof product.image === 'string' && product.image.trim().length > 0) {
        return product.image;
    }
    return getLocalFallbackSvg(product.category, product.name);
}

function getKeywordBackup(category, title, productId) {
    const text = `${category || ''} ${title || ''}`.toLowerCase();
    let tags = ['product'];

    if (text.includes('headphone') || text.includes('earbud') || text.includes('speaker')) tags = ['audio'];
    else if (text.includes('watch')) tags = ['smartwatch'];
    else if (text.includes('camera')) tags = ['camera'];
    else if (text.includes('mouse') || text.includes('keyboard') || text.includes('ssd')) tags = ['computer'];
    else if (text.includes('shirt') || text.includes('dress') || text.includes('jacket') || text.includes('cap')) tags = ['fashion'];
    else if (text.includes('wallet') || text.includes('sunglasses')) tags = ['accessories'];
    else if (text.includes('cookware') || text.includes('kettle') || text.includes('coffee')) tags = ['kitchen'];
    else if (text.includes('pillow')) tags = ['pillow'];
    else if (text.includes('mop')) tags = ['cleaning'];
    else if (text.includes('air purifier')) tags = ['air-purifier'];
    else if (text.includes('book') || text.includes('novel') || text.includes('guide') || text.includes('story')) tags = ['book'];
    else if (text.includes('serum') || text.includes('shampoo') || text.includes('lipstick')) tags = ['cosmetics'];
    else if (text.includes('bat') || text.includes('rope') || text.includes('bands') || text.includes('yoga')) tags = ['fitness'];
    else if (text.includes('honey') || text.includes('rice')) tags = ['grocery'];
    else if (text.includes('blocks') || text.includes('car')) tags = ['toy'];
    else if ((category || '').toLowerCase() === 'electronics') tags = ['electronics'];
    else if ((category || '').toLowerCase() === 'fashion') tags = ['fashion'];
    else if ((category || '').toLowerCase() === 'home') tags = ['home'];
    else if ((category || '').toLowerCase() === 'books') tags = ['book'];
    else if ((category || '').toLowerCase() === 'beauty') tags = ['cosmetics'];
    else if ((category || '').toLowerCase() === 'sports') tags = ['fitness'];
    else if ((category || '').toLowerCase() === 'grocery') tags = ['grocery'];
    else if ((category || '').toLowerCase() === 'toys') tags = ['toy'];

    return `https://loremflickr.com/800/800/${tags.join(',')}?lock=${productId}`;
}

function getLocalFallbackSvg(category, title) {
    const categoryName = (category || 'Product').replace(/[&<>]/g, '');
    const titleName = (title || 'ShopKaro').replace(/[&<>]/g, '');
    const bgMap = {
        Electronics: '#1f3a5f',
        Fashion: '#6d1f4b',
        Home: '#16697a',
        Books: '#3d405b',
        Beauty: '#9d174d',
        Sports: '#1d3557',
        Grocery: '#2b7a4b',
        Toys: '#9a5f00'
    };
    const bg = bgMap[categoryName] || '#374151';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800"><rect width="800" height="800" fill="${bg}"/><text x="50%" y="42%" text-anchor="middle" fill="#ffffff" font-size="56" font-family="Poppins, Arial, sans-serif" font-weight="700">${categoryName}</text><text x="50%" y="52%" text-anchor="middle" fill="#ffffff" font-size="34" font-family="Poppins, Arial, sans-serif" opacity="0.95">${titleName}</text><text x="50%" y="62%" text-anchor="middle" fill="#ffffff" font-size="28" font-family="Poppins, Arial, sans-serif" opacity="0.75">ShopKaro</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function handleImageError(img) {
    const step = Number(img.dataset.fallbackStep || '0');
    const id = Number(img.dataset.productId || '0');
    const category = img.dataset.category || 'Product';
    const title = img.dataset.title || 'ShopKaro';

    if (step === 0) {
        img.dataset.fallbackStep = '1';
        img.src = getKeywordBackup(category, title, id || Math.floor(Math.random() * 1000));
        return;
    }

    if (step === 1) {
        img.dataset.fallbackStep = '2';
        img.src = getLocalFallbackSvg(category, title);
        return;
    }

    img.onerror = null;
}

function handleProductCardKeydown(event, productId) {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProductDetail(productId);
    }
}

function openProductDetail(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) {
        showToast('Product not found.', 'error');
        return;
    }

    currentProductDetail = product;
    detailQuantity = 1;
    showPage('productDetail');
}

function updateDetailQuantityDisplay() {
    const quantityEl = document.getElementById('detailQuantity');
    if (quantityEl) quantityEl.textContent = detailQuantity;
}

function updateDetailQty(change) {
    detailQuantity = Math.min(10, Math.max(1, detailQuantity + change));
    updateDetailQuantityDisplay();
}

function renderRelatedProducts() {
    const relatedContainer = document.getElementById('relatedProducts');
    if (!relatedContainer || !currentProductDetail) return;

    const sameCategory = products
        .filter((item) => item.category === currentProductDetail.category && item.id !== currentProductDetail.id)
        .slice(0, 4);

    const fallbackProducts = products
        .filter((item) => item.id !== currentProductDetail.id && !sameCategory.some((rel) => rel.id === item.id))
        .slice(0, Math.max(0, 4 - sameCategory.length));

    const related = [...sameCategory, ...fallbackProducts];
    relatedContainer.innerHTML = related.map(createProductCard).join('');
}

function renderProductDetail() {
    if (!currentProductDetail) {
        showPage('products');
        return;
    }

    const product = currentProductDetail;
    const meta = getProductMeta(product);
    const imageEl = document.getElementById('detailProductImage');
    const stars = Math.round(Number(meta.rating));

    if (imageEl) {
        imageEl.src = getReliableImage(product);
        imageEl.alt = product.name;
        imageEl.dataset.productId = product.id;
        imageEl.dataset.category = product.category;
        imageEl.dataset.title = product.name;
        imageEl.dataset.fallbackStep = '0';
    }

    document.getElementById('detailProductTitle').textContent = product.name;
    document.getElementById('detailProductDescription').textContent = product.description;
    document.getElementById('detailProductCategory').textContent = product.category;
    document.getElementById('detailProductPrice').textContent = `₹${product.price.toLocaleString('en-IN')}`;
    document.getElementById('detailProductMrp').textContent = `₹${meta.mrp.toLocaleString('en-IN')}`;
    document.getElementById('detailProductDiscount').textContent = `${meta.discountPercent}% off`;
    document.getElementById('detailProductRating').innerHTML = `
        <span class="detail-stars" aria-label="${meta.rating} out of 5 stars">${'★'.repeat(stars)}${'☆'.repeat(5 - stars)}</span>
        <span class="detail-rating-score">${meta.rating}</span>
        <span class="detail-review-count">(${meta.reviewCount.toLocaleString('en-IN')} ratings)</span>`;
    document.getElementById('detailDeliveryInfo').textContent = `FREE delivery in ${meta.estimatedDeliveryDays} days`; 

    const highlightsEl = document.getElementById('detailHighlights');
    highlightsEl.innerHTML = meta.highlights.map((item) => `<li>${item}</li>`).join('');

    updateDetailQuantityDisplay();
    renderRelatedProducts();
}

async function addCurrentDetailToCart(event) {
    if (!currentProductDetail) return;
    await addToCart(currentProductDetail.id, event, detailQuantity);
}

async function buyCurrentDetailNow(event) {
    if (!currentProductDetail) return;
    await addToCart(currentProductDetail.id, event, detailQuantity, false);
    showPage('checkout');
}

function createProductCard(product) {
    const imageUrl = getReliableImage(product);
    return `
        <div class="col-md-6 col-lg-4">
            <div class="product-card product-card-clickable" role="button" tabindex="0" onclick="openProductDetail(${product.id})" onkeydown="handleProductCardKeydown(event, ${product.id})">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                <img src="${imageUrl}" alt="${product.name}" class="product-image" data-product-id="${product.id}" data-category="${product.category}" data-title="${product.name}" data-fallback-step="0" onerror="handleImageError(this)">
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price"><span class="currency">₹</span>${product.price.toLocaleString('en-IN')}</div>
                    <button class="btn-add-cart" onclick="addToCart(${product.id}, event)">
                        <i class="fas fa-shopping-cart me-2"></i>Add to Cart
                    </button>
                </div>
            </div>
        </div>`;
}

function filterProducts(category) {
    currentFilter = category;
    renderAllProducts();
    document.querySelectorAll('.category-pill').forEach(pill => pill.classList.remove('active'));
    if (window.event && window.event.target) {
        window.event.target.classList.add('active');
    }
}

function handleSearch(value) {
    currentSearchQuery = value;
    renderAllProducts();
}

function handleSort(value) {
    currentSortOrder = value;
    renderAllProducts();
}

// ── CART ─────────────────────────────────────────────────────
async function addToCart(productId, clickEvent = null, quantityToAdd = 1, showSuccessToast = true) {
    if (clickEvent) {
        clickEvent.stopPropagation();
        clickEvent.preventDefault();
    }

    if (!currentUser) {
        showToast('Please login to add items to your cart.', 'error');
        showPage('login');
        return;
    }

    const product = products.find(p => p.id === productId);
    const safeQuantity = Math.max(1, Number(quantityToAdd) || 1);
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += safeQuantity;
    } else {
        cart.push({ ...product, image: getReliableImage(product), quantity: safeQuantity });
    }

    await saveCartToDB();
    updateCartBadge();

    const btn = clickEvent ? clickEvent.currentTarget : null;
    if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check me-2"></i>Added!';
        btn.style.background = 'var(--success)';
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 1200);
    }

    if (showSuccessToast) {
        const itemLabel = safeQuantity > 1 ? `${safeQuantity} items` : 'Item';
        showToast(`${itemLabel} added to cart.`, 'success');
    }
}

function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartBadge').textContent = totalItems;
}

function renderCart() {
    const cartItemsDiv = document.getElementById('cartItems');
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Start adding some products!</p>
                <button class="btn-checkout" onclick="showPage('products')" style="max-width:300px;margin-top:2rem;">Browse Products</button>
            </div>`;
        updateCartSummary(0, 0, 0, 0);
        return;
    }
    const html = cart.map(item => `
        <div class="cart-item">
            <img src="${getReliableImage(item)}" alt="${item.name}" class="cart-item-image" data-product-id="${item.id}" data-category="${item.category}" data-title="${item.name}" data-fallback-step="0" onerror="handleImageError(this)">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</p>
            </div>
            <div>
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="btn-remove mt-2" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
            <div class="ms-auto">
                <h4 class="cart-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</h4>
            </div>
        </div>`).join('');
    cartItemsDiv.innerHTML = html;
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 10000 ? 0 : 200;
    const tax = subtotal * 0.18;
    updateCartSummary(subtotal, shipping, tax, subtotal + shipping + tax);
}

function updateCartSummary(subtotal, shipping, tax, total) {
    document.getElementById('cartSubtotal').textContent = '₹' + subtotal.toLocaleString('en-IN');
    document.getElementById('cartShipping').textContent = shipping === 0 ? 'FREE' : '₹' + shipping.toLocaleString('en-IN');
    document.getElementById('cartTax').textContent = '₹' + Math.round(tax).toLocaleString('en-IN');
    document.getElementById('cartTotal').textContent = '₹' + Math.round(total).toLocaleString('en-IN');
}

async function updateQuantity(productId, change) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += change;
        if (cartItem.quantity <= 0) { await removeFromCart(productId); return; }
        await saveCartToDB();
        renderCart();
        updateCartBadge();
    }
}

async function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    await saveCartToDB();
    renderCart();
    updateCartBadge();
}

// ── CHECKOUT ─────────────────────────────────────────────────
function renderCheckout() {
    if (!currentUser) { showToast('Please login to proceed with checkout', 'error'); showPage('login'); return; }
    if (cart.length === 0) { showToast('Your cart is empty!', 'error'); showPage('products'); return; }
    document.getElementById('shippingName').value = currentUser.name || '';
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 10000 ? 0 : 200;
    const tax = subtotal * 0.18;
    const total = subtotal + shipping + tax;
    document.getElementById('checkoutSummary').innerHTML = `
        <div class="summary-row"><span>Subtotal:</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
        <div class="summary-row"><span>Shipping:</span><span>${shipping === 0 ? 'FREE' : '₹' + shipping.toLocaleString('en-IN')}</span></div>
        <div class="summary-row"><span>Tax (18% GST):</span><span>₹${Math.round(tax).toLocaleString('en-IN')}</span></div>
        <div class="summary-row"><strong>Total:</strong><strong class="summary-total">₹${Math.round(total).toLocaleString('en-IN')}</strong></div>`;
    const cardNumber = document.getElementById('cardNumber');
    const cardExpiry = document.getElementById('cardExpiry');
    const cardCvv = document.getElementById('cardCvv');
    cardNumber.oninput = function() {
        this.value = this.value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    };
    cardExpiry.oninput = function() {
        const digits = this.value.replace(/\D/g, '').slice(0, 4);
        this.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    };
    cardCvv.oninput = function() {
        this.value = this.value.replace(/\D/g, '').slice(0, 4);
    };
    document.getElementById('paymentMethod').onchange = function() {
        const cardDetails = document.getElementById('cardDetails');
        const isCard = this.value === 'card';
        cardDetails.classList.toggle('hidden', !isCard);
        cardNumber.required = isCard;
        cardExpiry.required = isCard;
        cardCvv.required = isCard;
    };
}

async function handleCheckout(event) {
    event.preventDefault();
    if (!validateCheckoutForm()) {
        showToast('Please fix the checkout form errors.', 'error');
        return;
    }
    const submitBtn = event.target.querySelector('button[type="submit"]');
    setButtonLoading(submitBtn, true, 'Placing order...');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 10000 ? 0 : 200;
    const tax = subtotal * 0.18;
    const total = subtotal + shipping + tax;
    const order = {
        orderId: 'ORD' + Date.now(),
        date: new Date().toLocaleString('en-IN'),
        items: [...cart],
        subtotal, shipping, tax, total,
        shippingInfo: {
            name: document.getElementById('shippingName').value,
            phone: document.getElementById('shippingPhone').value,
            address: document.getElementById('shippingAddress').value,
            city: document.getElementById('shippingCity').value,
            state: document.getElementById('shippingState').value,
            pincode: document.getElementById('shippingPincode').value
        },
        paymentMethod: document.getElementById('paymentMethod').value,
        status: 'Confirmed'
    };
    try {
        const data = await apiCall('/orders', {
            method: 'POST',
            headers: authHeaders(),
            body: JSON.stringify(order)
        });
        cart = [];
        updateCartBadge();
        showOrderConfirmation(data.order || { ...order, id: order.orderId });
        showToast('Order placed successfully!', 'success');
    } catch (err) {
        showToast('Failed to place order: ' + err.message, 'error');
    } finally {
        setButtonLoading(submitBtn, false);
    }
}

function showOrderConfirmation(order) {
    document.getElementById('orderId').textContent = order.id || order.orderId;
    document.getElementById('orderDetailsList').innerHTML = order.items.map(item => `
        <div class="order-item">
            <div><strong>${item.name}</strong><div style="color:#666;font-size:.9rem;">Quantity: ${item.quantity}</div></div>
            <div style="font-weight:700;color:var(--primary);">₹${(item.price * item.quantity).toLocaleString('en-IN')}</div>
        </div>`).join('');
    document.getElementById('confirmSubtotal').textContent = '₹' + order.subtotal.toLocaleString('en-IN');
    document.getElementById('confirmShipping').textContent = order.shipping === 0 ? 'FREE' : '₹' + order.shipping.toLocaleString('en-IN');
    document.getElementById('confirmTax').textContent = '₹' + Math.round(order.tax).toLocaleString('en-IN');
    document.getElementById('confirmTotal').textContent = '₹' + Math.round(order.total).toLocaleString('en-IN');
    document.getElementById('confirmAddress').innerHTML = `
        ${order.shippingInfo.name}<br>${order.shippingInfo.phone}<br>
        ${order.shippingInfo.address}<br>
        ${order.shippingInfo.city}, ${order.shippingInfo.state} - ${order.shippingInfo.pincode}`;
    showPage('confirmation');
}

// ── ORDERS ───────────────────────────────────────────────────
async function renderOrders() {
    if (!currentUser) { showToast('Please login to view orders', 'error'); showPage('login'); return; }
    const ordersDiv = document.getElementById('ordersList');
    ordersDiv.innerHTML = '<p style="text-align:center;padding:2rem;">Loading orders...</p>';
    try {
        const data = await apiCall('/orders', { headers: authHeaders() });
        orders = data.orders || [];
        if (orders.length === 0) {
            ordersDiv.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-box-open"></i>
                    <h3>No orders yet</h3>
                    <p>Start shopping to see your orders here!</p>
                    <button class="btn-checkout" onclick="showPage('products')" style="max-width:300px;margin-top:2rem;">Browse Products</button>
                </div>`;
            return;
        }
        ordersDiv.innerHTML = orders.map(order => `
            <div class="order-details" style="margin-bottom:2rem;">
                <div class="d-flex justify-content-between align-items-start mb-3">
                    <div>
                        <h4><i class="fas fa-box me-2"></i>Order #${order.orderId}</h4>
                        <p style="color:#666;margin:0;">Placed on ${new Date(order.createdAt).toLocaleString('en-IN')}</p>
                    </div>
                    <div><span class="product-badge" style="position:static;">${order.status}</span></div>
                </div>
                ${order.items.map(item => `
                    <div class="order-item">
                        <div><strong>${item.name}</strong><div style="color:#666;font-size:.9rem;">Quantity: ${item.quantity}</div></div>
                        <div style="font-weight:700;color:var(--primary);">₹${(item.price * item.quantity).toLocaleString('en-IN')}</div>
                    </div>`).join('')}
                <div style="margin-top:1.5rem;padding-top:1.5rem;border-top:2px solid var(--primary);">
                    <div class="d-flex justify-content-between" style="font-size:1.3rem;color:var(--primary);font-weight:800;">
                        <strong>Total Paid:</strong>
                        <strong>₹${Math.round(order.total).toLocaleString('en-IN')}</strong>
                    </div>
                </div>
                <div style="margin-top:1rem;background:var(--light);padding:1rem;border-radius:10px;">
                    <strong>Shipping Address:</strong><br>
                    ${order.shippingInfo.name}, ${order.shippingInfo.address}, ${order.shippingInfo.city}, ${order.shippingInfo.state} - ${order.shippingInfo.pincode}
                </div>
            </div>`).join('');
    } catch (err) {
        ordersDiv.innerHTML = '<p style="color:red;text-align:center;">Failed to load orders: ' + err.message + '</p>';
    }
}

// ── BOOT ─────────────────────────────────────────────────────
window.onload = init;

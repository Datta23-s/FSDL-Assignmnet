const API_BASE = "/api/listings";
const PLACEHOLDER_IMG =
  "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80";

const listingsGrid = document.getElementById("listingsGrid");
const resultsLabel = document.getElementById("resultsLabel");
const filtersForm = document.getElementById("filtersForm");
const listingForm = document.getElementById("listingForm");
const listingCardTemplate = document.getElementById("listingCardTemplate");
const formMessage = document.getElementById("formMessage");
const buyModal = document.getElementById("buyModal");
const closeBuyModal = document.getElementById("closeBuyModal");
const buyForm = document.getElementById("buyForm");
const buyFormMessage = document.getElementById("buyFormMessage");
const buyItemName = document.getElementById("buyItemName");
const buyItemPrice = document.getElementById("buyItemPrice");
const paymentMethod = document.getElementById("paymentMethod");
const paymentReferenceGroup = document.getElementById("paymentReferenceGroup");
const upiInfo = document.getElementById("upiInfo");
const cardFields = document.getElementById("cardFields");
const cashInfo = document.getElementById("cashInfo");
const receiptPanel = document.getElementById("receiptPanel");
const receiptContent = document.getElementById("receiptContent");
const backToMarketplace = document.getElementById("backToMarketplace");
const loginLink = document.getElementById("loginLink");
const registerLink = document.getElementById("registerLink");
const profileMenuBtn = document.getElementById("profileMenuBtn");
const logoutBtn = document.getElementById("logoutBtn");
const profilePanel = document.getElementById("profilePanel");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const myPurchasesGrid = document.getElementById("myPurchasesGrid");
const purchaseCountLabel = document.getElementById("purchaseCountLabel");

const totalCountEl = document.getElementById("totalCount");
const availableCountEl = document.getElementById("availableCount");
const categoryCountEl = document.getElementById("categoryCount");

let activePurchaseListing = null;

function getToken() {
  return localStorage.getItem("authToken") || "";
}

function getStoredUser() {
  const raw = localStorage.getItem("authUser");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (_error) {
    return null;
  }
}

function clearAuth() {
  localStorage.removeItem("authToken");
  localStorage.removeItem("authUser");
}

function redirectToLogin() {
  const returnTo = encodeURIComponent("/");
  window.location.href = `/login.html?returnTo=${returnTo}`;
}

function ensureAuthenticated(actionLabel) {
  if (getToken()) return true;
  alert(`Please login first to ${actionLabel}.`);
  redirectToLogin();
  return false;
}

function updateAuthUi() {
  const user = getStoredUser();
  const isLoggedIn = Boolean(user && getToken());

  loginLink.classList.toggle("hidden", isLoggedIn);
  registerLink.classList.toggle("hidden", isLoggedIn);
  profileMenuBtn.classList.toggle("hidden", !isLoggedIn);
  logoutBtn.classList.toggle("hidden", !isLoggedIn);

  if (isLoggedIn) {
    const initials = String(user.name || "U")
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
    profileMenuBtn.textContent = initials || "U";
  }
}

function renderPurchases(orders) {
  if (!orders.length) {
    myPurchasesGrid.innerHTML = '<div class="empty-state">No purchases yet.</div>';
    purchaseCountLabel.textContent = "0 checkout item(s)";
    return;
  }

  purchaseCountLabel.textContent = `${orders.length} checkout item(s)`;
  myPurchasesGrid.innerHTML = orders
    .map(
      (order) => `
      <article class="purchase-card">
        <h4>${order.listingTitle}</h4>
        <p>Amount: ${formatPrice(order.amount)}</p>
        <p>Payment: ${order.paymentMethod.replace("_", " ")}</p>
        <p>Date: ${new Date(order.createdAt).toLocaleString("en-IN")}</p>
      </article>
    `
    )
    .join("");
}

async function loadProfileData() {
  if (!getToken()) {
    profilePanel.classList.add("hidden");
    return;
  }

  try {
    const headers = { Authorization: `Bearer ${getToken()}` };

    const [meRes, ordersRes] = await Promise.all([
      fetch("/api/auth/me", { headers }),
      fetch("/api/orders/my", { headers }),
    ]);

    const mePayload = await meRes.json();
    const ordersPayload = await ordersRes.json();

    if (!meRes.ok || !mePayload.success) {
      throw new Error(mePayload.message || "Could not load profile");
    }

    if (!ordersRes.ok || !ordersPayload.success) {
      throw new Error(ordersPayload.message || "Could not load purchases");
    }

    const user = mePayload.data.user;
    localStorage.setItem("authUser", JSON.stringify(user));
    profileName.textContent = user.name;
    profileEmail.textContent = user.email;
    renderPurchases(ordersPayload.data);
    profilePanel.classList.remove("hidden");
    updateAuthUi();
  } catch (error) {
    profileName.textContent = "-";
    profileEmail.textContent = error.message;
    myPurchasesGrid.innerHTML = '<div class="empty-state">Could not load purchases.</div>';
    profilePanel.classList.remove("hidden");
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

function buildQueryFromForm(form) {
  const data = new FormData(form);
  const query = new URLSearchParams();

  data.forEach((value, key) => {
    const trimmed = String(value).trim();
    if (trimmed) {
      query.append(key, trimmed);
    }
  });

  return query.toString();
}

function showEmptyState(message) {
  listingsGrid.innerHTML = `<div class="empty-state">${message}</div>`;
}

function openBuyModal(listing) {
  if (!ensureAuthenticated("buy items")) {
    return;
  }

  const user = getStoredUser();
  activePurchaseListing = listing;
  buyForm.reset();
  buyForm.listingId.value = listing._id;
  if (user) {
    buyForm.buyerName.value = user.name || "";
    buyForm.buyerEmail.value = user.email || "";
  }
  buyItemName.textContent = listing.title;
  buyItemPrice.textContent = formatPrice(listing.price);
  buyFormMessage.textContent = "";
  buyModal.classList.remove("hidden");
  buyModal.setAttribute("aria-hidden", "false");
}

function closeBuyDialog() {
  activePurchaseListing = null;
  buyModal.classList.add("hidden");
  buyModal.setAttribute("aria-hidden", "true");
}

function setPaymentVisibility() {
  const method = paymentMethod.value;
  const isCard = method === "card";
  const isUpi = method === "upi";
  const isCash = method === "cash";

  paymentReferenceGroup.classList.toggle("hidden", isCash);
  upiInfo.classList.toggle("hidden", !isUpi);
  cardFields.classList.toggle("hidden", !isCard);
  cashInfo.classList.toggle("hidden", !isCash);
}

function renderReceipt(order, listing) {
  const paymentLabelMap = {
    upi: "UPI",
    card: "Card",
    cash: "Cash on Delivery",
    bank_transfer: "Bank Transfer",
  };

  receiptContent.innerHTML = `
    <div class="receipt-card receipt-highlight">
      <p>Item</p>
      <h3>${listing.title}</h3>
      <span>${listing.category}</span>
    </div>
    <div class="receipt-card">
      <p>Amount Paid</p>
      <h3>${formatPrice(order.amount)}</h3>
    </div>
    <div class="receipt-card">
      <p>Buyer</p>
      <h3>${order.buyerName}</h3>
      <span>${order.buyerPhone}</span>
    </div>
    <div class="receipt-card">
      <p>Payment Method</p>
      <h3>${paymentLabelMap[order.paymentMethod] || order.paymentMethod}</h3>
      <span>${order.paymentReference || order.cardLast4 || "Recorded"}</span>
    </div>
  `;

  receiptPanel.classList.remove("hidden");
  receiptPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateStats(listings) {
  totalCountEl.textContent = String(listings.length);
  availableCountEl.textContent = String(listings.filter((item) => !item.isSold).length);
  categoryCountEl.textContent = String(new Set(listings.map((item) => item.category)).size);
}

function renderListings(listings) {
  listingsGrid.innerHTML = "";

  if (!listings.length) {
    showEmptyState("No listings found for the selected filters.");
    updateStats([]);
    return;
  }

  const fragment = document.createDocumentFragment();

  listings.forEach((item) => {
    const card = listingCardTemplate.content.cloneNode(true);

    const image = card.querySelector(".listing-image");
    image.src = item.imageUrl || PLACEHOLDER_IMG;
    image.alt = item.title;

    card.querySelector(".category-pill").textContent = item.category;
    card.querySelector(".listing-title").textContent = item.title;

    const statusPill = card.querySelector(".status-pill");
    statusPill.textContent = item.isSold ? "Sold" : "Available";
    statusPill.classList.add(item.isSold ? "sold" : "available");

    card.querySelector(
      ".listing-meta"
    ).textContent = `${item.brand || "Brand N/A"} • ${item.year || "Year N/A"} • ${
      item.location
    }`;

    card.querySelector(".listing-description").textContent =
      item.description || "No description available.";

    card.querySelector(".listing-price").textContent = formatPrice(item.price);
    card.querySelector(
      ".seller-line"
    ).textContent = `Seller: ${item.sellerName} | Phone: ${item.sellerPhone}`;

    const buyButton = card.querySelector(".buy-now-btn");
    buyButton.textContent = item.isSold ? "Sold" : "Buy Now";
    buyButton.disabled = item.isSold;
    buyButton.addEventListener("click", () => openBuyModal(item));

    const toggleButton = card.querySelector(".toggle-status-btn");
    toggleButton.textContent = item.isSold ? "Mark Available" : "Mark Sold";
    toggleButton.addEventListener("click", () => toggleSoldStatus(item._id));

    fragment.appendChild(card);
  });

  listingsGrid.appendChild(fragment);
  updateStats(listings);
}

async function fetchListings() {
  try {
    resultsLabel.textContent = "Loading...";
    const query = buildQueryFromForm(filtersForm);
    const response = await fetch(`${API_BASE}?${query}`);
    const payload = await response.json();

    if (!response.ok || !payload.success) {
      throw new Error(payload.message || "Failed to load listings");
    }

    renderListings(payload.data);
    resultsLabel.textContent = `${payload.count} listing(s) found`;
  } catch (error) {
    showEmptyState(error.message);
    resultsLabel.textContent = "Could not load listings";
  }
}

async function createListing(event) {
  event.preventDefault();

  if (!ensureAuthenticated("post listing")) {
    return;
  }

  formMessage.textContent = "Posting listing...";

  const formData = new FormData(listingForm);
  const payload = Object.fromEntries(formData.entries());

  if (payload.year) payload.year = Number(payload.year);
  payload.price = Number(payload.price);

  try {
    const response = await fetch(API_BASE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Failed to create listing");
    }

    formMessage.textContent = "Listing posted successfully.";
    listingForm.reset();
    listingForm.category.value = "car";
    await fetchListings();
  } catch (error) {
    formMessage.textContent = error.message;
  }
}

async function toggleSoldStatus(id) {
  try {
    const response = await fetch(`${API_BASE}/${id}/sold`, { method: "PATCH" });
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Failed to update status");
    }

    await fetchListings();
  } catch (error) {
    alert(error.message);
  }
}

async function submitBuyForm(event) {
  event.preventDefault();

  if (!activePurchaseListing) {
    return;
  }

  if (!ensureAuthenticated("complete checkout")) {
    return;
  }

  buyFormMessage.textContent = "Processing purchase...";

  const payload = Object.fromEntries(new FormData(buyForm).entries());

  if (payload.paymentMethod !== "card") {
    delete payload.cardHolderName;
    delete payload.cardLast4;
  }

  if (payload.paymentMethod === "cash") {
    delete payload.paymentReference;
  }

  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Purchase failed");
    }

    buyFormMessage.textContent = "Purchase confirmed. Payment details have been saved.";
    renderReceipt(result.data.order, result.data.listing);
    await loadProfileData();
    await fetchListings();
    setTimeout(closeBuyDialog, 900);
  } catch (error) {
    buyFormMessage.textContent = error.message;
  }
}

function returnToMarketplace() {
  receiptPanel.classList.add("hidden");
  document.getElementById("market").scrollIntoView({ behavior: "smooth", block: "start" });
}

function openProfilePanel() {
  if (!ensureAuthenticated("view profile")) {
    return;
  }
  profilePanel.classList.remove("hidden");
  profilePanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function logout() {
  clearAuth();
  updateAuthUi();
  profilePanel.classList.add("hidden");
}

let filterDebounceTimer;
filtersForm.addEventListener("input", () => {
  clearTimeout(filterDebounceTimer);
  filterDebounceTimer = setTimeout(fetchListings, 280);
});

filtersForm.addEventListener("change", fetchListings);
listingForm.addEventListener("submit", createListing);
buyForm.addEventListener("submit", submitBuyForm);
closeBuyModal.addEventListener("click", closeBuyDialog);
paymentMethod.addEventListener("change", setPaymentVisibility);
backToMarketplace.addEventListener("click", returnToMarketplace);
profileMenuBtn.addEventListener("click", openProfilePanel);
logoutBtn.addEventListener("click", logout);
buyModal.addEventListener("click", (event) => {
  if (event.target.classList.contains("modal-backdrop")) {
    closeBuyDialog();
  }
});

setPaymentVisibility();
updateAuthUi();
loadProfileData();

fetchListings();

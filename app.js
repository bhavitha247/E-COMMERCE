// ===== Product Data =====
const products = [
    { id: 1, name: "Wireless Bluetooth Headphones Pro", category: "electronics", price: 299, originalPrice: 399, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", rating: 4.8, reviews: 234, badge: "hot", isNew: false },
    { id: 2, name: "Premium Leather Jacket", category: "fashion", price: 189, originalPrice: 249, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400", rating: 4.6, reviews: 156, badge: "sale", isNew: false },
    { id: 3, name: "Smart Watch Series X", category: "electronics", price: 449, originalPrice: 549, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", rating: 4.9, reviews: 312, badge: "new", isNew: true },
    { id: 4, name: "Designer Sunglasses", category: "accessories", price: 159, originalPrice: 199, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400", rating: 4.5, reviews: 89, badge: "", isNew: false },
    { id: 5, name: "Nike Air Jordan Limited", category: "footwear", price: 259, originalPrice: 320, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", rating: 4.9, reviews: 445, badge: "hot", isNew: false },
    { id: 6, name: "Minimalist Backpack", category: "accessories", price: 89, originalPrice: 120, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", rating: 4.4, reviews: 167, badge: "", isNew: true },
    { id: 7, name: "Wireless Earbuds Pro", category: "electronics", price: 179, originalPrice: 229, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400", rating: 4.7, reviews: 278, badge: "sale", isNew: false },
    { id: 8, name: "Cotton Casual T-Shirt", category: "fashion", price: 49, originalPrice: 69, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", rating: 4.3, reviews: 123, badge: "", isNew: true },
    { id: 9, name: "Premium Ceramic Vase", category: "home", price: 79, originalPrice: 99, image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400", rating: 4.6, reviews: 56, badge: "new", isNew: true },
    { id: 10, name: "Gaming Mouse RGB", category: "electronics", price: 69, originalPrice: 89, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400", rating: 4.5, reviews: 198, badge: "", isNew: false },
    { id: 11, name: "Vintage Denim Jeans", category: "fashion", price: 129, originalPrice: 169, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400", rating: 4.4, reviews: 87, badge: "sale", isNew: false },
    { id: 12, name: "Leather Wallet Premium", category: "accessories", price: 59, originalPrice: 79, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400", rating: 4.7, reviews: 145, badge: "", isNew: false }
];

// ===== Cart State =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// ===== DOM Elements =====
const preloader = document.getElementById('preloader');
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => { if (preloader) preloader.classList.add('hidden'); }, 1000);
    initNavbar();
    initMobileMenu();
    updateCartCount();
    updateWishlistCount();
    initBackToTop();
    initCountdown();
    loadFeaturedProducts();
    loadNewArrivals();
    loadProductsPage();
    loadProductDetail();
    loadCart();
    loadSuggestedProducts();
    initFilters();
    initTabs();
    initSearch();
    initNewsletter();
});

// ===== Navbar Scroll Effect =====
function initNavbar() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) navbar?.classList.add('scrolled');
        else navbar?.classList.remove('scrolled');
    });
}

// ===== Mobile Menu =====
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    mobileMenuBtn?.addEventListener('click', () => {
        navLinks?.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });
}

// ===== Back to Top =====
function initBackToTop() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) backToTop?.classList.add('visible');
        else backToTop?.classList.remove('visible');
    });
    backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ===== Toast Notification =====
function showToast(message) {
    if (toastMessage) toastMessage.textContent = message;
    toast?.classList.add('show');
    setTimeout(() => toast?.classList.remove('show'), 3000);
}

// ===== Cart Functions =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) existingItem.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    saveCart();
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    loadCart();
    showToast('Item removed from cart');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) { removeFromCart(productId); return; }
    saveCart();
    loadCart();
}

function saveCart() { localStorage.setItem('cart', JSON.stringify(cart)); }
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
}

// ===== Wishlist Functions =====
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    if (index > -1) { wishlist.splice(index, 1); showToast('Removed from wishlist'); }
    else { wishlist.push(productId); showToast('Added to wishlist!'); }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

function updateWishlistCount() {
    document.querySelectorAll('.wishlist-count').forEach(el => el.textContent = wishlist.length);
}

// ===== Countdown Timer =====
function initCountdown() {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endDate.getTime() - now;
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ===== Product Card Template =====
function createProductCard(product) {
    const discount = Math.round((1 - product.price / product.originalPrice) * 100);
    const isWishlisted = wishlist.includes(product.id);
    return `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <a href="product-detail.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </a>
                <div class="product-badges">
                    ${product.badge === 'sale' ? '<span class="product-badge sale">Sale</span>' : ''}
                    ${product.badge === 'new' ? '<span class="product-badge new">New</span>' : ''}
                    ${product.badge === 'hot' ? '<span class="product-badge hot">Hot</span>' : ''}
                </div>
                <div class="product-actions">
                    <button class="product-action-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">
                        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button class="product-action-btn" onclick="window.location.href='product-detail.html?id=${product.id}'" title="Quick View">
                        <i class="far fa-eye"></i>
                    </button>
                </div>
                <button class="quick-add" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-bag"></i> Add to Cart
                </button>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <a href="product-detail.html?id=${product.id}" class="product-name">${product.name}</a>
                <div class="product-rating">
                    <span class="rating-stars">${generateStars(product.rating)}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    <span class="original-price">$${product.originalPrice}</span>
                    <span class="discount">-${discount}%</span>
                </div>
            </div>
        </div>`;
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) stars += '<i class="fas fa-star"></i>';
        else if (i - 0.5 <= rating) stars += '<i class="fas fa-star-half-alt"></i>';
        else stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

// ===== Load Featured Products =====
function loadFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    container.innerHTML = products.slice(0, 8).map(createProductCard).join('');
}

// ===== Load New Arrivals =====
function loadNewArrivals() {
    const container = document.getElementById('newArrivals');
    if (!container) return;
    const newProducts = products.filter(p => p.isNew || p.badge === 'new').slice(0, 4);
    container.innerHTML = newProducts.map(createProductCard).join('');
}

// ===== Products Page =====
function loadProductsPage() {
    const container = document.getElementById('productsGrid');
    if (!container) return;
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    let filteredProducts = products;
    if (category) {
        filteredProducts = products.filter(p => p.category === category);
        const categoryEl = document.getElementById('currentCategory');
        if (categoryEl) categoryEl.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    }
    container.innerHTML = filteredProducts.map(createProductCard).join('');
    const countEl = document.getElementById('productCount');
    if (countEl) countEl.textContent = filteredProducts.length;
}

// ===== Filters =====
function initFilters() {
    const filterToggle = document.getElementById('filterToggle');
    const filtersSidebar = document.getElementById('filtersSidebar');
    const closeFilters = document.getElementById('closeFilters');
    const applyFilters = document.getElementById('applyFilters');
    const clearFilters = document.getElementById('clearFilters');
    const priceRange = document.getElementById('priceRange');
    const maxPrice = document.getElementById('maxPrice');

    filterToggle?.addEventListener('click', () => filtersSidebar?.classList.add('active'));
    closeFilters?.addEventListener('click', () => filtersSidebar?.classList.remove('active'));

    priceRange?.addEventListener('input', () => { if (maxPrice) maxPrice.textContent = `$${priceRange.value}`; });

    applyFilters?.addEventListener('click', () => {
        filtersSidebar?.classList.remove('active');
        applyProductFilters();
    });

    clearFilters?.addEventListener('click', () => {
        document.querySelectorAll('#categoryFilters input').forEach(input => input.checked = input.value === 'all');
        if (priceRange) priceRange.value = 1000;
        if (maxPrice) maxPrice.textContent = '$1000';
        loadProductsPage();
    });

    // Sort
    const sortSelect = document.getElementById('sortSelect');
    sortSelect?.addEventListener('change', () => applyProductFilters());

    // View toggle
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function applyProductFilters() {
    const container = document.getElementById('productsGrid');
    if (!container) return;

    const checkedCategories = [...document.querySelectorAll('#categoryFilters input:checked')].map(i => i.value);
    const maxPriceVal = parseInt(document.getElementById('priceRange')?.value || 1000);
    const sortBy = document.getElementById('sortSelect')?.value || 'featured';

    let filtered = products.filter(p => {
        const categoryMatch = checkedCategories.includes('all') || checkedCategories.includes(p.category);
        const priceMatch = p.price <= maxPriceVal;
        return categoryMatch && priceMatch;
    });

    // Sort
    switch (sortBy) {
        case 'price-low': filtered.sort((a, b) => a.price - b.price); break;
        case 'price-high': filtered.sort((a, b) => b.price - a.price); break;
        case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
        case 'newest': filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    }

    container.innerHTML = filtered.map(createProductCard).join('');
    const countEl = document.getElementById('productCount');
    if (countEl) countEl.textContent = filtered.length;
}

// ===== Tabs =====
function initTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const tab = btn.dataset.tab;
            const container = document.getElementById('featuredProducts');
            if (!container) return;
            const filtered = tab === 'all' ? products.slice(0, 8) : products.filter(p => p.category === tab).slice(0, 8);
            container.innerHTML = filtered.map(createProductCard).join('');
        });
    });
}

// ===== Product Detail =====
function loadProductDetail() {
    const container = document.getElementById('productDetail');
    if (!container) return;
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);
    if (!product) { container.innerHTML = '<p>Product not found</p>'; return; }

    const discount = Math.round((1 - product.price / product.originalPrice) * 100);
    const categoryEl = document.getElementById('productCategory');
    if (categoryEl) categoryEl.textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1);

    container.innerHTML = `
        <div class="product-gallery">
            <div class="main-image"><img src="${product.image}" alt="${product.name}" id="mainImage"></div>
            <div class="gallery-thumbs">
                <div class="gallery-thumb active"><img src="${product.image}" alt="Thumb 1"></div>
            </div>
        </div>
        <div class="product-details">
            <h1>${product.name}</h1>
            <div class="product-meta">
                <div class="rating">
                    <span class="rating-stars">${generateStars(product.rating)}</span>
                    <span>${product.rating} (${product.reviews} reviews)</span>
                </div>
                <span class="sku">SKU: LX-${product.id.toString().padStart(4, '0')}</span>
            </div>
            <div class="product-price detail-price">
                <span class="current-price">$${product.price}</span>
                <span class="original-price">$${product.originalPrice}</span>
                <span class="discount">Save ${discount}%</span>
            </div>
            <p class="product-description">Experience premium quality with our ${product.name}. Crafted with attention to detail and designed for modern lifestyle. This product combines style, comfort, and durability for an exceptional experience.</p>
            <div class="product-options">
                <div class="option-group">
                    <label>Size</label>
                    <div class="size-options">
                        <button class="size-btn">S</button>
                        <button class="size-btn active">M</button>
                        <button class="size-btn">L</button>
                        <button class="size-btn">XL</button>
                    </div>
                </div>
                <div class="option-group">
                    <label>Color</label>
                    <div class="color-options">
                        <button class="color-btn active" style="background: #1a1a2e"></button>
                        <button class="color-btn" style="background: #eee"></button>
                        <button class="color-btn" style="background: #6366f1"></button>
                    </div>
                </div>
            </div>
            <div class="quantity-selector">
                <label>Quantity</label>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateDetailQty(-1)">-</button>
                    <input type="number" value="1" min="1" id="detailQty" readonly>
                    <button class="qty-btn" onclick="updateDetailQty(1)">+</button>
                </div>
            </div>
            <div class="add-to-cart-section">
                <button class="btn btn-primary" onclick="addToCartFromDetail(${product.id})">
                    <i class="fas fa-shopping-bag"></i> Add to Cart
                </button>
                <button class="wishlist-btn" onclick="toggleWishlist(${product.id})">
                    <i class="${wishlist.includes(product.id) ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
            <div class="product-features">
                <div class="feature-item"><i class="fas fa-truck"></i><span>Free Shipping</span></div>
                <div class="feature-item"><i class="fas fa-undo"></i><span>30-Day Returns</span></div>
                <div class="feature-item"><i class="fas fa-shield-alt"></i><span>2-Year Warranty</span></div>
            </div>
        </div>`;

    // Size & Color buttons
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Load related products
    const relatedContainer = document.getElementById('relatedProducts');
    if (relatedContainer) {
        const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
        relatedContainer.innerHTML = related.map(createProductCard).join('');
    }
}

function updateDetailQty(change) {
    const input = document.getElementById('detailQty');
    if (!input) return;
    let val = parseInt(input.value) + change;
    if (val < 1) val = 1;
    input.value = val;
}

function addToCartFromDetail(productId) {
    const qty = parseInt(document.getElementById('detailQty')?.value || 1);
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) existingItem.quantity += qty;
    else cart.push({ ...product, quantity: qty });
    saveCart();
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

// ===== Cart Page =====
function loadCart() {
    const container = document.getElementById('cartContent');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag"></i>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added any items to your cart yet.</p>
                <a href="products.html" class="btn btn-primary">Start Shopping</a>
            </div>`;
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal > 50 ? 0 : 9.99;
    const total = subtotal + shipping;

    container.innerHTML = `
        <div class="cart-items">
            <div class="cart-header">
                <span>Product</span><span>Price</span><span>Quantity</span><span>Total</span><span></span>
            </div>
            ${cart.map(item => `
                <div class="cart-item">
                    <div class="cart-product">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-product-info">
                            <h4>${item.name}</h4>
                            <p>${item.category}</p>
                        </div>
                    </div>
                    <div class="cart-price">$${item.price}</div>
                    <div class="cart-quantity">
                        <button onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <div class="cart-total">$${(item.price * item.quantity).toFixed(2)}</div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})"><i class="fas fa-times"></i></button>
                </div>`).join('')}
        </div>
        <div class="cart-summary">
            <h3>Order Summary</h3>
            <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
            <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span></div>
            <div class="promo-code">
                <input type="text" placeholder="Promo code">
                <button class="btn btn-secondary">Apply</button>
            </div>
            <div class="summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
            <button class="btn btn-primary checkout-btn" onclick="showToast('Checkout functionality coming soon!')">
                <i class="fas fa-lock"></i> Proceed to Checkout
            </button>
        </div>`;
}

function loadSuggestedProducts() {
    const container = document.getElementById('suggestedProducts');
    if (!container) return;
    container.innerHTML = products.slice(0, 4).map(createProductCard).join('');
}

// ===== Search =====
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput?.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
            const query = searchInput.value.trim().toLowerCase();
            if (query) window.location.href = `products.html?search=${encodeURIComponent(query)}`;
        }
    });
}

// ===== Newsletter =====
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    form?.addEventListener('submit', e => {
        e.preventDefault();
        showToast('Thank you for subscribing!');
        form.reset();
    });
}

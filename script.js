// ========== Product Data ==========
const products = [
    { id: 1, name: "Wildflower Study No. 1", category: "floral", price: 48, emoji: "🌼", featured: true },
    { id: 2, name: "Golden Hour Abstract", category: "abstract", price: 62, emoji: "🌅", featured: true },
    { id: 3, name: "Olive Branch Miniature", category: "botanical", price: 35, emoji: "🌿", featured: true },
    { id: 4, name: "Midnight Bloom", category: "floral", price: 55, emoji: "🌙", featured: false },
    { id: 5, name: "Terra Line Study", category: "abstract", price: 44, emoji: "〰️", featured: false },
    { id: 6, name: "Fern & Thread", category: "botanical", price: 38, emoji: "🌱", featured: false },
    { id: 7, name: "Poppy Field Fragment", category: "floral", price: 52, emoji: "🌺", featured: false },
    { id: 8, name: "Clay & Cotton Abstract", category: "abstract", price: 58, emoji: "🧵", featured: false },
];

// ========== Cart State ==========
let cart = JSON.parse(localStorage.getItem('stitchCart')) || [];

function saveCart() {
    localStorage.setItem('stitchCart', JSON.stringify(cart));
}

function updateCartCount() {
    const countEl = document.getElementById('cartCount');
    if (countEl) countEl.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

// ========== Render Products ==========
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">${product.emoji}</div>
        <div class="product-info">
            <p class="product-category">${product.category}</p>
            <h3>${product.name}</h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <button class="add-to-cart" data-id="${product.id}">Add to Selection</button>
        </div>
    `;
    card.querySelector('.add-to-cart').addEventListener('click', () => addToCart(product.id));
    return card;
}

function renderFeatured() {
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;
    products.filter(p => p.featured).forEach(p => grid.appendChild(createProductCard(p)));
}

function renderShop(filter = 'all') {
    const grid = document.getElementById('shopGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    filtered.forEach(p => grid.appendChild(createProductCard(p)));
}

// ========== Add to Cart ==========
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveCart();
    updateCartCount();
    renderCartItems();
    openCart();
}

// ========== Render Cart Items ==========
function renderCartItems() {
    const container = document.getElementById('cartItems');
    if (!container) return;
    if (cart.length === 0) {
        container.innerHTML = '<p class="cart-empty">Your cart is empty. Add a piece you love.</p>';
        document.getElementById('cartTotal').textContent = '$0.00';
        return;
    }
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>Qty: ${item.qty}</p>
                <button class="cart-item-remove" data-id="${item.id}">Remove</button>
            </div>
            <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
        </div>
    `).join('');
    container.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id)));
    });
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCartItems();
}

// ========== Cart Drawer Controls ==========
const drawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('cartOverlay');

function openCart() {
    drawer.classList.add('open');
    overlay.classList.add('active');
}
function closeCart() {
    drawer.classList.remove('open');
    overlay.classList.remove('active');
}

document.getElementById('cartToggle')?.addEventListener('click', openCart);
document.getElementById('cartClose')?.addEventListener('click', closeCart);
overlay?.addEventListener('click', closeCart);

// ========== Checkout ==========
document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty.');
        return;
    }
    // এখানে আপনি Gumroad/Etsy-এর চেকআউট লিঙ্কে রিডাইরেক্ট করতে পারেন
    alert('You will be redirected to our secure checkout partner.\n\n(Integrate Gumroad/Etsy link here.)');
    // উদাহরণ: window.location.href = 'https://gumroad.com/your-product';
});

// ========== Filter Buttons (Shop Page) ==========
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderShop(btn.dataset.filter);
    });
});

// ========== Init ==========
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderFeatured();
    renderShop();
    renderCartItems();
});
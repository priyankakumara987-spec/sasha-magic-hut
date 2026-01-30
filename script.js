// Product Data
const products = [
    // Cool Drinks
    { id: 1, name: "Mojito Magic", category: "cool-drinks", price: 650, image: "images/chilled_header.png", icon: "fa-cocktail" },
    { id: 2, name: "Blueberry Blast", category: "cool-drinks", price: 750, image: "images/chilled_header.png", icon: "fa-glass-martini-alt" },
    { id: 3, name: "Iced Latte", category: "cool-drinks", price: 600, image: "images/cappuccino.png", icon: "fa-coffee" },

    // Ice Creams
    { id: 4, name: "Vanilla Bean Supreme", category: "ice-cream", price: 450, image: "images/espresso_header.png", icon: "fa-ice-cream" },
    { id: 5, name: "Chocolate Fudge Scoop", category: "ice-cream", price: 500, image: "images/espresso_header.png", icon: "fa-ice-cream" },
    { id: 6, name: "Fruit Sundae", category: "ice-cream", price: 850, image: "images/espresso_header.png", icon: "fa-ice-cream" },

    // Cakes
    { id: 7, name: "Dark Forest Cake", category: "cake", price: 900, image: "images/croissant.png", icon: "fa-birthday-cake" },
    { id: 8, name: "Cheesecake Slice", category: "cake", price: 1100, image: "images/croissant.png", icon: "fa-cheese" },
    { id: 9, name: "Lava Cake", category: "cake", price: 950, image: "images/croissant.png", icon: "fa-burn" },

    // Chocolates
    { id: 10, name: "Hazelnut Truffles", category: "chocolate", price: 1200, image: null, icon: "fa-cookie-bite" },
    { id: 11, name: "Dark Chocolate Bar", category: "chocolate", price: 800, image: null, icon: "fa-chocolate" },
    { id: 12, name: "White Choc Bites", category: "chocolate", price: 700, image: null, icon: "fa-cookie" }
];

// Dummy Reviews Data
let reviews = [
    { name: "Priya S.", rating: 5, comment: "The best Ice Coffee I've ever had in Kanthale! Truly supiri!" },
    { name: "Kasun D.", rating: 4, comment: "Great place for a quick snack. The Lava Cake is a must-try." },
    { name: "Amila K.", rating: 5, comment: "Sasha Magic Hut lives up to its name. Magical vibes and tasty food!" }
];

// State
let cart = [];
let currentCategory = 'all';

// DOM Elements
const menuContainer = document.getElementById('menu-container');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartCountEl = document.getElementById('cart-count');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const reviewsContainer = document.getElementById('reviews-container');
const reviewForm = document.getElementById('review-form');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (menuContainer) renderMenu();
    if (filterBtns.length > 0) setupFilters();
    if (reviewsContainer) renderReviews();
    if (searchInput) setupSearch();
    if (reviewForm) setupReviewForm();
    initScrollReveal();
});

// Render Menu Items
function renderMenu(items = null) {
    if (!menuContainer) return;

    menuContainer.innerHTML = '';

    let itemsToShow = items || (currentCategory === 'all'
        ? products
        : products.filter(p => p.category === currentCategory));

    if (itemsToShow.length === 0) {
        menuContainer.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:40px; color:#aaa;">No items found matching your search.</div>';
        return;
    }

    itemsToShow.forEach(product => {
        const itemEl = document.createElement('div');
        itemEl.className = 'menu-item scroll-reveal active';

        let imgHtml = '';
        if (product.image) {
            imgHtml = `<img src="${product.image}" alt="${product.name}">`;
        } else {
            imgHtml = `<div class="placeholder-img" style="height:220px; display:flex; align-items:center; justify-content:center; background:#222; font-size:4rem; color:#444;"><i class="fas ${product.icon}"></i></div>`;
        }

        itemEl.innerHTML = `
            ${imgHtml}
            <div class="menu-info">
                <h3>${product.name}</h3>
                <p>Delicious ${product.category.replace('-', ' ')} item.</p>
                <div class="price-row">
                    <span class="item-price">LKR ${product.price.toLocaleString()}</span>
                    <button class="add-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        menuContainer.appendChild(itemEl);
    });
}

// Filter Logic
function setupFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Clear Search
            if (searchInput) searchInput.value = '';

            currentCategory = btn.dataset.category;
            renderMenu();
        });
    });
}

// Search Logic
function setupSearch() {
    function performSearch() {
        const query = searchInput.value.toLowerCase();
        const filtered = products.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
        renderMenu(filtered);
        // Reset category buttons visual state if searching
        filterBtns.forEach(b => b.classList.remove('active'));
    }

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') performSearch();
        if (searchInput.value === '') {
            currentCategory = 'all'; // Default back to all on clear
            document.querySelector('.filter-btn[data-category="all"]').classList.add('active');
            renderMenu();
        }
    });
}

// Reviews Logic
function renderReviews() {
    reviewsContainer.innerHTML = '';
    reviews.forEach(review => {
        const stars = '⭐'.repeat(review.rating);
        const card = document.createElement('div');
        card.className = 'review-card scroll-reveal active';
        card.innerHTML = `
            <div class="name">${review.name}</div>
            <div class="rating">${stars}</div>
            <div class="comment">"${review.comment}"</div>
        `;
        reviewsContainer.appendChild(card);
    });
}

function setupReviewForm() {
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reviewer-name').value;
        const rating = parseInt(document.getElementById('reviewer-rating').value);
        const comment = document.getElementById('reviewer-comment').value;

        // Add to local dummy array
        const newReview = { name, rating, comment };
        reviews.unshift(newReview); // Add to top

        // Re-render
        renderReviews();

        // Clear form and Alert
        reviewForm.reset();
        alert('Thank you for your review! It has been posted.');
    });
}


// Cart Logic
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    if (!document.getElementById('cart-sidebar').classList.contains('open')) {
        toggleCart();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateQty(id, delta) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
    if (cartCountEl) cartCountEl.textContent = totalCount;

    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = '';
        let totalAmount = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-msg" style="color:#888; text-align:center;">Your cart is empty.</div>';
        } else {
            cart.forEach(item => {
                totalAmount += item.price * item.qty;
                const icon = item.icon || 'fa-utensils';

                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div style="width:50px; height:50px; background:#222; display:flex; align-items:center; justify-content:center; border-radius:4px; color:#ff9f1c;">
                        <i class="fas ${icon}"></i>
                    </div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">LKR ${item.price}</div>
                        <div class="cart-controls">
                            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                            <span style="color:#fff">${item.qty}</span>
                            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <i class="fas fa-trash-alt cart-item-remove" onclick="removeFromCart(${item.id})"></i>
                `;
                cartItemsContainer.appendChild(cartItem);
            });
        }
        if (cartTotalEl) cartTotalEl.textContent = 'LKR ' + totalAmount.toLocaleString();
    }
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.querySelector('.cart-overlay');
    if (sidebar) sidebar.classList.toggle('open');
    if (overlay) overlay.classList.toggle('open');
}

// Mobile Nav
const mobileMenuBtn = document.getElementById('mobile-menu');
const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
const closeMobileNavBtn = document.getElementById('close-mobile-nav');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        if (mobileNavOverlay) mobileNavOverlay.classList.add('active');
    });
}
if (closeMobileNavBtn) {
    closeMobileNavBtn.addEventListener('click', closeMobileNav);
}

function closeMobileNav() {
    if (mobileNavOverlay) mobileNavOverlay.classList.remove('active');
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    alert(`Thank you for ordering at Sasha Magic Hut!\nYour Bill: LKR ${total.toLocaleString()}\nPlease proceed to the counter.`);
    cart = [];
    updateCartUI();
    toggleCart();
}

// Scroll Animation
function initScrollReveal() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    checkReveal();
    window.addEventListener('scroll', checkReveal);

    function checkReveal() {
        const triggerBottom = window.innerHeight * 0.8;
        reveals.forEach(reveal => {
            const boxTop = reveal.getBoundingClientRect().top;
            if (boxTop < triggerBottom) {
                reveal.classList.add('active');
            }
        });
    }
}

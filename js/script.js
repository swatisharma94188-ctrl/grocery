// ===== Product Data =====
const products = [
    // Fruits
    {
        id: 1,
        name: "Fresh Red Apples",
        category: "fruits",
        price: 4.99,
        oldPrice: 6.99,
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=300&fit=crop",
        rating: 4.5,
        reviews: 120,
        badge: "Sale"
    },
    {
        id: 2,
        name: "Organic Bananas Bunch",
        category: "fruits",
        price: 2.99,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop",
        rating: 4.7,
        reviews: 89,
        badge: null
    },
    {
        id: 3,
        name: "Fresh Oranges - 1kg",
        category: "fruits",
        price: 5.49,
        oldPrice: 7.49,
        image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=300&h=300&fit=crop",
        rating: 4.3,
        reviews: 56,
        badge: "Sale"
    },
    {
        id: 4,
        name: "Ripe Strawberries - 500g",
        category: "fruits",
        price: 6.99,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1543528176-61b239494933?w=300&h=300&fit=crop",
        rating: 4.8,
        reviews: 210,
        badge: "Organic"
    },
    // Vegetables
    {
        id: 5,
        name: "Fresh Broccoli",
        category: "vegetables",
        price: 3.49,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1584270354949-c26b8d7b8c8e?w=300&h=300&fit=crop",
        rating: 4.4,
        reviews: 67,
        badge: null
    },
    {
        id: 6,
        name: "Organic Carrots - 1kg",
        category: "vegetables",
        price: 4.29,
        oldPrice: 5.99,
        image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&h=300&fit=crop",
        rating: 4.6,
        reviews: 143,
        badge: "Sale"
    },
    {
        id: 7,
        name: "Fresh Spinach - 250g",
        category: "vegetables",
        price: 2.99,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop",
        rating: 4.2,
        reviews: 78,
        badge: "Organic"
    },
    {
        id: 8,
        name: "Tomatoes - 1kg",
        category: "vegetables",
        price: 4.99,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=300&fit=crop",
        rating: 4.5,
        reviews: 95,
        badge: null
    },
    // Dairy
    {
        id: 9,
        name: "Fresh Whole Milk - 1L",
        category: "dairy",
        price: 3.99,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop",
        rating: 4.7,
        reviews: 312,
        badge: null
    },
    {
        id: 10,
        name: "Greek Yogurt - 500g",
        category: "dairy",
        price: 5.99,
        oldPrice: 7.99,
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=300&fit=crop",
        rating: 4.4,
        reviews: 89,
        badge: "Sale"
    },
    {
        id: 11,
        name: "Cheddar Cheese Block - 200g",
        category: "dairy",
        price: 6.49,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1552767059-ce183ead6c07?w=300&h=300&fit=crop",
        rating: 4.6,
        reviews: 134,
        badge: null
    },
    {
        id: 12,
        name: "Free-Range Eggs - 12pk",
        category: "dairy",
        price: 5.49,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=300&fit=crop",
        rating: 4.8,
        reviews: 256,
        badge: "Organic"
    },
    // Bakery
    {
        id: 13,
        name: "Artisan Sourdough Bread",
        category: "bakery",
        price: 5.99,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1585478259715-4dd0d4f3d5b6?w=300&h=300&fit=crop",
        rating: 4.9,
        reviews: 198,
        badge: "Fresh"
    },
    {
        id: 14,
        name: "Chocolate Croissant - 4pk",
        category: "bakery",
        price: 7.99,
        oldPrice: 9.99,
        image: "https://images.unsplash.com/photo-1549903072-7e6e0bedb7fb?w=300&h=300&fit=crop",
        rating: 4.5,
        reviews: 56,
        badge: "Sale"
    },
    {
        id: 15,
        name: "Whole Wheat Bread",
        category: "bakery",
        price: 4.49,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop",
        rating: 4.3,
        reviews: 112,
        badge: null
    },
    {
        id: 16,
        name: "Blueberry Muffins - 4pk",
        category: "bakery",
        price: 6.99,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=300&h=300&fit=crop",
        rating: 4.6,
        reviews: 87,
        badge: "Fresh"
    },
    // Meat
    {
        id: 17,
        name: "Chicken Breast - 500g",
        category: "meat",
        price: 8.99,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=300&fit=crop",
        rating: 4.5,
        reviews: 234,
        badge: null
    },
    {
        id: 18,
        name: "Beef Steak - 250g",
        category: "meat",
        price: 12.99,
        oldPrice: 15.99,
        image: "https://images.unsplash.com/photo-1603048297172-c92544798a8b?w=300&h=300&fit=crop",
        rating: 4.7,
        reviews: 167,
        badge: "Sale"
    },
    {
        id: 19,
        name: "Salmon Fillet - 300g",
        category: "meat",
        price: 14.99,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=300&h=300&fit=crop",
        rating: 4.8,
        reviews: 198,
        badge: "Premium"
    },
    {
        id: 20,
        name: "Ground Turkey - 500g",
        category: "meat",
        price: 7.99,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc92f?w=300&h=300&fit=crop",
        rating: 4.3,
        reviews: 65,
        badge: null
    },
    // Beverages
    {
        id: 21,
        name: "Orange Juice - 1L",
        category: "beverages",
        price: 4.99,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300&h=300&fit=crop",
        rating: 4.5,
        reviews: 143,
        badge: null
    },
    {
        id: 22,
        name: "Green Tea - 20 Bags",
        category: "beverages",
        price: 3.99,
        oldPrice: 5.49,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=300&fit=crop",
        rating: 4.6,
        reviews: 234,
        badge: "Sale"
    },
    {
        id: 23,
        name: "Almond Milk - 1L",
        category: "beverages",
        price: 5.49,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1600785738740-805e9b4c6b4a?w=300&h=300&fit=crop",
        rating: 4.4,
        reviews: 89,
        badge: "Organic"
    },
    {
        id: 24,
        name: "Sparkling Water - 6pk",
        category: "beverages",
        price: 6.99,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=300&h=300&fit=crop",
        rating: 4.2,
        reviews: 56,
        badge: null
    }
];

// ===== Categories Data =====
const categories = [
    { name: "Fruits", icon: "🍎", items: "48+", color: "#ff6b6b" },
    { name: "Vegetables", icon: "🥦", items: "56+", color: "#2ecc71" },
    { name: "Dairy", icon: "🥛", items: "32+", color: "#74b9ff" },
    { name: "Bakery", icon: "🥐", items: "28+", color: "#f39c12" },
    { name: "Meat", icon: "🥩", items: "24+", color: "#e74c3c" },
    { name: "Beverages", icon: "🧃", items: "40+", color: "#9b59b6" }
];

// ===== Cart State =====
let cart = [];
let cartCount = 0;

// ===== DOM Elements =====
const productsGrid = document.getElementById('productsGrid');
const categoriesGrid = document.getElementById('categoriesGrid');
const cartItems = document.getElementById('cartItems');
const cartBadge = document.getElementById('cartBadge');
const cartSubtotal = document.getElementById('cartSubtotal');
const deliveryFee = document.getElementById('deliveryFee');
const cartTotal = document.getElementById('cartTotal');
const checkoutTotal = document.getElementById('checkoutTotal');
const checkoutItems = document.getElementById('checkoutItems');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartIcon = document.getElementById('cartIcon');
const cartClose = document.getElementById('cartClose');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutClose = document.getElementById('checkoutClose');
const checkoutBtn = document.getElementById('checkoutBtn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const searchInput = document.getElementById('searchInput');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const filterBtns = document.querySelectorAll('.filter-btn');

// ===== Render Categories =====
function renderCategories() {
    categoriesGrid.innerHTML = categories.map(cat => `
        <div class="category-card" onclick="filterProducts('${cat.name.toLowerCase()}')">
            <i style="font-size: 40px;">${cat.icon}</i>
            <h4>${cat.name}</h4>
            <p>${cat.items} items</p>
        </div>
    `).join('');
}

// ===== Render Products =====
function renderProducts(filter = 'all', search = '') {
    let filtered = products;

    if (filter !== 'all') {
        filtered = filtered.filter(p => p.category === filter);
    }

    if (search) {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchLower) || 
            p.category.toLowerCase().includes(searchLower)
        );
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 0;">
                <i class="fas fa-search" style="font-size: 48px; color: #ddd; margin-bottom: 15px;"></i>
                <p style="font-size: 18px; color: var(--text);">No products found</p>
                <p style="font-size: 14px; color: var(--text-light);">Try adjusting your search or filter</p>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filtered.map(product => `
        <div class="product-card" data-category="${product.category}">
            ${product.badge ? `<span class="product-badge ${product.badge === 'Sale' ? 'sale' : ''}">${product.badge}</span>` : ''}
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    ${getStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-bottom">
                    <div class="product-price">
                        <span class="current-price">$${product.price.toFixed(2)}</span>
                        ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})" title="Add to Cart">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== Generate Stars =====
function getStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '⭐'.repeat(full) + (half ? '⭐' : '') + '☆'.repeat(empty);
}

// ===== Cart Functions =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    cartCount++;
    updateCartUI();
    showToast(`${product.name} added to cart!`);
    
    // Cart icon animation
    cartBadge.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartBadge.style.transform = 'scale(1)';
    }, 200);
}

function removeFromCart(productId) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        cartCount -= item.quantity;
        cart = cart.filter(i => i.id !== productId);
        updateCartUI();
        showToast('Item removed from cart!');
    }
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) {
            removeFromCart(productId);
            return;
        }
        cartCount += delta;
        item.quantity = newQty;
        updateCartUI();
    }
}

function updateCartUI() {
    // Update badge
    cartBadge.textContent = cartCount;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-basket"></i>
                <p>Your cart is empty</p>
                <span>Add some products to get started!</span>
            </div>
        `;
        checkoutBtn.disabled = true;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</p>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }

    // Update totals
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = subtotal > 50 || subtotal === 0 ? 0 : 5.99;
    const total = subtotal + delivery;

    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    deliveryFee.textContent = delivery === 0 ? 'Free' : `$${delivery.toFixed(2)}`;
    cartTotal.textContent = `$${total.toFixed(2)}`;

    // Update checkout modal totals
    updateCheckoutSummary(subtotal, delivery, total);
}

function updateCheckoutSummary(subtotal, delivery, total) {
    if (checkoutItems) {
        checkoutItems.innerHTML = cart.map(item => `
            <div class="checkout-item">
                <span>${item.name} × ${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');
        
        checkoutItems.innerHTML += `
            <div class="checkout-item">
                <span>Delivery Fee</span>
                <span>${delivery === 0 ? 'Free' : '$' + delivery.toFixed(2)}</span>
            </div>
        `;
        
        checkoutTotal.textContent = `$${total.toFixed(2)}`;
    }
}

// ===== Cart Sidebar =====
function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartIcon.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ===== Checkout Modal =====
checkoutBtn.addEventListener('click', () => {
    if (cart.length > 0) {
        closeCart();
        setTimeout(() => {
            checkoutModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            updateCartUI(); // Refresh checkout summary
        }, 400);
    }
});

checkoutClose.addEventListener('click', () => {
    checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Close on overlay click
checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) {
        checkoutModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Checkout form submit
document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show success message
    const orderNum = 'FM' + Date.now().toString().slice(-8);
    showToast(`Order #${orderNum} placed successfully! 🎉`);
    
    // Clear cart
    cart = [];
    cartCount = 0;
    updateCartUI();
    
    // Close modal
    checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Reset form
    e.target.reset();
});

// ===== Filter Products =====
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.dataset.category;
        renderProducts(category, searchInput.value.trim());
        
        // Scroll to products
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
});

function filterProducts(category) {
    const categoryMap = {
        'fruits': 'fruits',
        'vegetables': 'vegetables',
        'dairy': 'dairy',
        'bakery': 'bakery',
        'meat': 'meat',
        'beverages': 'beverages'
    };
    
    const mapped = categoryMap[category] || 'all';
    
    filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === mapped);
    });
    
    renderProducts(mapped, searchInput.value.trim());
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// ===== Search =====
let searchTimeout;
searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        const activeFilter = document.querySelector('.filter-btn.active');
        const category = activeFilter ? activeFilter.dataset.category : 'all';
        renderProducts(category, searchInput.value.trim());
    }, 300);
});

// ===== Toast Notification =====
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== Mobile Menu =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
});

// Close menu on link click
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
    });
});

// ===== Header Scroll Effect =====
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Active Nav Link =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
        
        if (navLink && scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-menu a').forEach(a => a.classList.remove('active'));
            navLink.classList.add('active');
        }
    });
});

// ===== Newsletter Form =====
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input').value;
    showToast(`✓ Subscribed with ${email}! Welcome to FreshMart!`);
    e.target.reset();
});

// ===== Contact Form =====
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✓ Message sent successfully! We\'ll get back to you soon.');
    e.target.reset();
});

// ===== Keyboard Shortcut =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (checkoutModal.classList.contains('active')) {
            checkoutModal.classList.remove('active');
            document.body.style.overflow = '';
        } else if (cartSidebar.classList.contains('open')) {
            closeCart();
        }
    }
});

// ===== Initialize =====
renderCategories();
renderProducts();
updateCartUI();

// ===== Smooth reveal animation on scroll =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe section headers and grids
document.querySelectorAll('.section-header, .products-grid, .categories-grid, .testimonials-grid, .about-content, .contact-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== Animate statistics numbers on scroll =====
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const numbers = entry.target.querySelectorAll('.stat-number');
            numbers.forEach(num => {
                const text = num.textContent;
                if (text.includes('K')) {
                    animateNumber(num, parseInt(text) * 1000, 'K');
                } else if (text.includes('+')) {
                    animateNumber(num, parseInt(text), '+');
                } else if (text.includes('hr')) {
                    animateNumber(num, parseInt(text), 'hr');
                }
            });
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statObserver.observe(heroStats);
}

function animateNumber(element, target, suffix) {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    let current = 0;
    const increment = target / steps;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        // Format based on suffix
        if (suffix === 'K') {
            element.textContent = Math.floor(current / 1000) + 'K+';
        } else if (suffix === 'hr') {
            element.textContent = Math.floor(current) + suffix;
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, stepDuration);
}


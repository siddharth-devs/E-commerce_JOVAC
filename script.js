// Product Data
const products = [
    {
        id: 1,
        title: "Wireless Bluetooth Headphones",
        category: "electronics",
        price: 89.99,
        description: "Premium quality wireless headphones with noise cancellation and 30-hour battery life.",
        image: "🎧"
    },
    {
        id: 2,
        title: "Smartphone - Latest Model",
        category: "electronics",
        price: 699.99,
        description: "Cutting-edge smartphone with advanced camera system and all-day battery.",
        image: "📱"
    },
    {
        id: 3,
        title: "Classic Cotton T-Shirt",
        category: "clothing",
        price: 24.99,
        description: "Comfortable 100% organic cotton t-shirt available in multiple colors.",
        image: "👕"
    },
    {
        id: 4,
        title: "Designer Jeans",
        category: "clothing",
        price: 79.99,
        description: "Premium denim jeans with modern fit and sustainable materials.",
        image: "👖"
    },
    {
        id: 5,
        title: "LED Smart Bulb Set",
        category: "home",
        price: 34.99,
        description: "Smart LED bulbs with app control, dimming, and color changing features.",
        image: "💡"
    },
    {
        id: 6,
        title: "Indoor Plant Collection",
        category: "home",
        price: 49.99,
        description: "Beautiful collection of air-purifying plants perfect for home decoration.",
        image: "🪴"
    },
    {
        id: 7,
        title: "Programming Fundamentals",
        category: "books",
        price: 39.99,
        description: "Comprehensive guide to programming concepts and best practices.",
        image: "📚"
    },
    {
        id: 8,
        title: "Cooking Masterclass Book",
        category: "books",
        price: 29.99,
        description: "Learn professional cooking techniques from world-renowned chefs.",
        image: "📖"
    },
    {
        id: 9,
        title: "Laptop Stand - Adjustable",
        category: "electronics",
        price: 45.99,
        description: "Ergonomic aluminum laptop stand with adjustable height and angle.",
        image: "💻"
    },
    {
        id: 10,
        title: "Winter Jacket",
        category: "clothing",
        price: 129.99,
        description: "Warm and stylish winter jacket with water-resistant coating.",
        image: "🧥"
    },
    {
        id: 11,
        title: "Coffee Maker - Premium",
        category: "home",
        price: 199.99,
        description: "Professional-grade coffee maker with programmable features and thermal carafe.",
        image: "☕"
    },
    {
        id: 12,
        title: "Self-Help Guide",
        category: "books",
        price: 19.99,
        description: "Transform your life with proven strategies for personal growth and success.",
        image: "📗"
    }
];

// Shopping Cart
let cart = [];
let currentFilter = 'all';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    updateCartDisplay();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Cart toggle
    document.getElementById('cartToggle').addEventListener('click', toggleCart);
    document.getElementById('closeCart').addEventListener('click', closeCart);
    document.getElementById('cartOverlay').addEventListener('click', closeCart);
    
    // Category filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all buttons
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            e.target.classList.add('active');
            
            currentFilter = e.target.dataset.category;
            filterProducts();
        });
    });
    
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    
    // Checkout button
    document.querySelector('.checkout-btn').addEventListener('click', handleCheckout);
}

// Display Products
function displayProducts(productsToShow) {
    productsGrid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; color: #ddd;"></i>
                <p style="font-size: 1.2rem;">No products found matching your criteria.</p>
            </div>
        `;
        return;
    }
    
    productsToShow.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.style.animationDelay = `${index * 0.1}s`;
        
        productCard.innerHTML = `
            <div class="product-image">
                <span style="font-size: 4rem;">${product.image}</span>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Filter Products
function filterProducts() {
    let filteredProducts = products;
    
    // Apply category filter
    if (currentFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => 
            product.category === currentFilter
        );
    }
    
    // Apply search filter
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product =>
            product.title.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }
    
    displayProducts(filteredProducts);
}

// Search Functionality
function handleSearch() {
    filterProducts();
}

// Cart Functionality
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
    
    updateCartDisplay();
    showSuccessMessage(`${product.title} added to cart!`);
    
    // Add a small animation to the cart icon
    const cartIcon = document.getElementById('cartToggle');
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 200);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartDisplay();
        }
    }
}

function updateCartDisplay() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    
    // Update cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <p style="font-size: 0.9rem; margin-top: 0.5rem;">Add some products to get started!</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <span style="font-size: 1.5rem;">${item.image}</span>
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function toggleCart() {
    cartSidebar.classList.toggle('open');
    cartOverlay.classList.toggle('active');
    document.body.style.overflow = cartSidebar.classList.contains('open') ? 'hidden' : 'auto';
}

function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function handleCheckout() {
    if (cart.length === 0) {
        showSuccessMessage('Your cart is empty!', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Simulate checkout process
    showSuccessMessage('Processing your order...', 'info');
    
    setTimeout(() => {
        alert(`Order Summary:\n\nItems: ${itemCount}\nTotal: $${total.toFixed(2)}\n\nThank you for your purchase!\n\nThis is a demo - no actual payment was processed.`);
        
        // Clear cart
        cart = [];
        updateCartDisplay();
        closeCart();
        
        showSuccessMessage('Order placed successfully!', 'success');
    }, 1500);
}

function showSuccessMessage(message, type = 'success') {
    // Remove existing message if any
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageEl = document.createElement('div');
    messageEl.className = 'success-message';
    messageEl.textContent = message;
    
    // Set background color based on type
    switch(type) {
        case 'error':
            messageEl.style.background = '#e74c3c';
            break;
        case 'info':
            messageEl.style.background = '#3498db';
            break;
        default:
            messageEl.style.background = '#27ae60';
    }
    
    document.body.appendChild(messageEl);
    
    // Show message
    setTimeout(() => {
        messageEl.classList.add('show');
    }, 100);
    
    // Hide message after 3 seconds
    setTimeout(() => {
        messageEl.classList.remove('show');
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.remove();
            }
        }, 300);
    }, 3000);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add some interactive features
document.addEventListener('keydown', function(e) {
    // Close cart with Escape key
    if (e.key === 'Escape' && cartSidebar.classList.contains('open')) {
        closeCart();
    }
    
    // Focus search with Ctrl+K or Cmd+K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
});

// Add loading states for better UX
function showLoading() {
    productsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
            <div class="loading"></div>
            <p style="margin-top: 1rem; color: #666;">Loading products...</p>
        </div>
    `;
}

// Simulate loading when filtering (for demo purposes)
let filterTimeout;
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        showLoading();
        clearTimeout(filterTimeout);
        filterTimeout = setTimeout(() => {
            filterProducts();
        }, 500);
    });
});

// Add some fun interactions
let clickCount = 0;
document.querySelector('.logo').addEventListener('click', function() {
    clickCount++;
    if (clickCount === 5) {
        showSuccessMessage('🎉 You found the easter egg! Thanks for exploring JOVAC Store!');
        clickCount = 0;
    }
});

// Add a welcome message when the page loads
window.addEventListener('load', function() {
    setTimeout(() => {
        showSuccessMessage('Welcome to JOVAC Store! Start shopping now! 🛍️');
    }, 1000);
});

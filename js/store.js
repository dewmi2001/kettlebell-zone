// Shopping Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartUI();
    loadWishlist();
    initializeFilters();
    initializeSearch();
    initializeSort();
    animateProducts();
});

// Cart Functions
function addToCart(id, name, price, image) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    showNotification(`${name} added to cart!`);
    animateCartIcon();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = 'Rs.0';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">Rs.${item.price * 100}</div>
                    <div class="cart-item-controls">
                        <button onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="cart-item-quantity">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">×</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity * 100), 0);
        cartTotal.textContent = `Rs.${total}`;
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Proceeding to checkout... This feature will be implemented soon!');
    // Implement checkout logic here
}

function animateCartIcon() {
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 300);
}

// Wishlist Functions
function toggleWishlist(button) {
    button.classList.toggle('active');
    const productCard = button.closest('.product-card');
    const productId = productCard.dataset.productId || Date.now();
    
    if (button.classList.contains('active')) {
        wishlist.push(productId);
        showNotification('Added to wishlist!');
    } else {
        wishlist = wishlist.filter(id => id !== productId);
        showNotification('Removed from wishlist');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function loadWishlist() {
    document.querySelectorAll('.wishlist-btn').forEach((btn, index) => {
        if (wishlist.includes(index)) {
            btn.classList.add('active');
        }
    });
}

// Filter Functions
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.dataset.category;
            filterProducts(category);
        });
    });
}

function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        if (category === 'all' || product.dataset.category === category) {
            product.style.display = 'block';
            setTimeout(() => {
                product.style.opacity = '1';
                product.style.transform = 'translateY(0)';
            }, 10);
        } else {
            product.style.opacity = '0';
            product.style.transform = 'translateY(20px)';
            setTimeout(() => {
                product.style.display = 'none';
            }, 300);
        }
    });
}

// Search Function
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const products = document.querySelectorAll('.product-card');
        
        products.forEach(product => {
            const productName = product.querySelector('h3').textContent.toLowerCase();
            const productDescription = product.querySelector('.product-description').textContent.toLowerCase();
            
            if (productName.includes(searchTerm) || productDescription.includes(searchTerm)) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
    });
}

// Sort Function
function initializeSort() {
    const sortSelect = document.getElementById('sortSelect');
    
    sortSelect.addEventListener('change', function() {
        const sortValue = this.value;
        const productsGrid = document.getElementById('productsGrid');
        const products = Array.from(document.querySelectorAll('.product-card'));
        
        products.sort((a, b) => {
            switch(sortValue) {
                case 'price-low':
                    return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
                case 'price-high':
                    return parseFloat(b.dataset.price) - parseFloat(a.dataset.price);
                case 'rating':
                    return parseFloat(b.dataset.rating) - parseFloat(a.dataset.rating);
                case 'newest':
                    return 0; // Keep original order for newest
                default:
                    return 0;
            }
        });
        
        // Re-append sorted products
        products.forEach(product => productsGrid.appendChild(product));
    });
}

// Quick View Modal
let currentModalProduct = null;

function quickView(productId) {
    const modal = document.getElementById('quickViewModal');
    const products = {
        1: { name: 'TOTE BAG', price: 'Rs.7500', image: 'images/bags2.webp', description: 'Premium tote bag perfect for gym and daily use with durable materials.' },
        2: { name: 'PEACH CREW NECK', price: 'Rs.4500', image: 'images/tshirt.webp', description: 'Comfortable crew neck t-shirt made from soft cotton blend.' },
        3: { name: 'TOTE BAG', price: 'Rs.7500', image: 'images/bags2.webp', description: 'Spacious tote bag with multiple compartments for organization.' },
        4: { name: 'PEACH CREW NECK', price: 'Rs.4500', image: 'images/tshirt.webp', description: 'Stylish peach colored crew neck perfect for workouts.' },
        5: { name: 'PREMIUM HOODIE', price: 'Rs.8500', image: 'images/hoodies.webp', description: 'Comfortable and stylish hoodie perfect for your workout sessions.' },
        6: { name: 'STEEL WATER BOTTLE', price: 'Rs.2500', image: 'images/32.jpg', description: 'Premium stainless steel water bottle keeps drinks cold for 24 hours.' },
        7: { name: 'TRAINING SHOES', price: 'Rs.12000', image: 'images/shoess.jpg', description: 'High-performance training shoes with superior grip and comfort.' },
        8: { name: 'TRAINING GLOVES', price: 'Rs.3500', image: 'images/g9.webp', description: 'Professional gym gloves with wrist support for better grip.' }
    };
    
    const product = products[productId];
    if (product) {
        currentModalProduct = { id: productId, ...product };
        document.getElementById('modalProductName').textContent = product.name;
        document.getElementById('modalProductPrice').textContent = product.price;
        document.getElementById('modalProductImage').src = product.image;
        document.getElementById('modalProductDescription').textContent = product.description;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    currentModalProduct = null;
}

// Size selector in modal
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('size-btn')) {
        document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
    }
});

// Quantity controls in modal
function increaseQuantity() {
    const input = document.getElementById('quantityInput');
    input.value = parseInt(input.value) + 1;
}

function decreaseQuantity() {
    const input = document.getElementById('quantityInput');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

// Add to cart from modal
document.getElementById('addToCartModalBtn')?.addEventListener('click', function() {
    if (currentModalProduct) {
        const quantity = parseInt(document.getElementById('quantityInput').value);
        const price = parseFloat(currentModalProduct.price.replace('Rs.', '')) / 100;
        
        for (let i = 0; i < quantity; i++) {
            addToCart(
                currentModalProduct.id,
                currentModalProduct.name,
                price,
                currentModalProduct.image
            );
        }
        
        closeQuickView();
    }
});

// Close modal when clicking outside
document.getElementById('quickViewModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeQuickView();
    }
});

// Notification System
function showNotification(message) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background-color: #f4c430;
        color: #000;
        padding: 15px 25px;
        border-radius: 10px;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Load More Products
let productsVisible = 8;
document.getElementById('loadMoreBtn')?.addEventListener('click', function() {
    productsVisible += 4;
    // In a real application, you would load more products from an API
    showNotification('Loading more products...');
    setTimeout(() => {
        showNotification('All products loaded!');
    }, 1000);
});

// Animate products on scroll
function animateProducts() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Scroll to top button
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// Export cart data
function exportCart() {
    return cart;
}

// Import cart data
function importCart(data) {
    cart = data;
    saveCart();
    updateCartUI();
}

// Clear cart
function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        updateCartUI();
        showNotification('Cart cleared!');
    }
}

// Get cart total
function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity * 100), 0);
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Press 'C' to toggle cart
    if (e.key === 'c' && !e.ctrlKey && !e.metaKey) {
        const activeElement = document.activeElement;
        if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
            toggleCart();
        }
    }
    
    // Press 'Escape' to close modal or cart
    if (e.key === 'Escape') {
        closeQuickView();
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar.classList.contains('active')) {
            toggleCart();
        }
    }
});

// Log page load
console.log('Store page loaded successfully!');
console.log('Cart items:', cart.length);
console.log('Press "C" to toggle cart, "Escape" to close modals');
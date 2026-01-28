// Shipping page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Load saved data from checkout page
    loadCheckoutData();
    
    // Initialize shipping method selection
    initializeShippingSelection();
    
    // Handle form submission
    handleFormSubmission();
    
    // Initialize promo code
    initializePromoCode();
});

// Load data from localStorage or sessionStorage
function loadCheckoutData() {
    const email = localStorage.getItem('checkoutEmail') || 'sandunidewminikularathna@gmail.com';
    const firstName = localStorage.getItem('checkoutFirstName') || 'sanduni';
    const lastName = localStorage.getItem('checkoutLastName') || 'kularathna';
    const address = localStorage.getItem('checkoutAddress') || '123 Main Street';
    const city = localStorage.getItem('checkoutCity') || 'New York';
    const state = localStorage.getItem('checkoutState') || 'NY';
    const zipCode = localStorage.getItem('checkoutZipCode') || '10001';
    const country = localStorage.getItem('checkoutCountry') || 'United States';
    
    // Update display elements
    const displayEmail = document.getElementById('displayEmail');
    if (displayEmail) {
        displayEmail.textContent = email;
    }
    
    const displayAddress = document.getElementById('displayAddress');
    if (displayAddress) {
        displayAddress.textContent = `${firstName} ${lastName}, ${address}, ${city} ${state} ${zipCode}, ${country}`;
    }
}

// Initialize shipping method selection
function initializeShippingSelection() {
    const shippingCards = document.querySelectorAll('.shipping-method-card');
    
    shippingCards.forEach(card => {
        card.addEventListener('click', function() {
            const radio = this.querySelector('input[type="radio"]');
            radio.checked = true;
            
            // Update price
            updateShippingPrice(this.dataset.price);
            
            // Visual feedback
            shippingCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
    
    // Initialize with the first selected option
    const selectedCard = document.querySelector('.shipping-method-card input:checked');
    if (selectedCard) {
        const price = selectedCard.closest('.shipping-method-card').dataset.price;
        updateShippingPrice(price);
    }
}

// Update shipping price and total
function updateShippingPrice(shippingPrice) {
    const price = parseInt(shippingPrice);
    const subtotal = 6400;
    const discount = 640;
    const taxRate = 0.08;
    
    // Calculate new totals
    const afterDiscount = subtotal - discount;
    const tax = Math.round((afterDiscount + price) * taxRate);
    const total = afterDiscount + price + tax;
    
    // Update display with animation
    const shippingCostEl = document.getElementById('shippingCost');
    const taxAmountEl = document.getElementById('taxAmount');
    const totalPriceEl = document.getElementById('totalPrice');
    
    if (shippingCostEl) {
        animateValue(shippingCostEl, shippingCostEl.textContent, `Rs.${price}`, 300);
    }
    
    if (taxAmountEl) {
        animateValue(taxAmountEl, taxAmountEl.textContent, `Rs.${tax}`, 300);
    }
    
    if (totalPriceEl) {
        animateValue(totalPriceEl, totalPriceEl.textContent, `Rs.${total}`, 300);
        
        // Add pulse animation
        totalPriceEl.style.animation = 'none';
        setTimeout(() => {
            totalPriceEl.style.animation = 'pulse 0.4s ease';
        }, 10);
    }
    
    // Save to localStorage
    localStorage.setItem('shippingPrice', price);
    localStorage.setItem('totalPrice', total);
    localStorage.setItem('taxAmount', tax);
}

// Animate value changes
function animateValue(element, oldValue, newValue, duration) {
    if (!element) return;
    
    element.style.opacity = '0.5';
    setTimeout(() => {
        element.textContent = newValue;
        element.style.opacity = '1';
    }, duration / 2);
}

// Handle form submission
function handleFormSubmission() {
    const form = document.getElementById('shippingForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get selected shipping method
            const selectedShipping = document.querySelector('input[name="shippingMethod"]:checked');
            const instructions = document.getElementById('instructions').value;
            
            if (selectedShipping) {
                // Save shipping data
                localStorage.setItem('shippingMethod', selectedShipping.value);
                localStorage.setItem('deliveryInstructions', instructions);
                
                // Add loading state
                const submitBtn = form.querySelector('.btn-continue');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = `
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
                        <circle cx="12" cy="12" r="10"></circle>
                    </svg>
                    Processing...
                `;
                submitBtn.disabled = true;
                
                // Simulate processing
                setTimeout(() => {
                    // Navigate to payment page
                    window.location.href = 'payment.html';
                }, 800);
            }
        });
    }
}

// Initialize promo code functionality
function initializePromoCode() {
    const promoInput = document.getElementById('promoCode');
    const applyBtn = document.querySelector('.btn-apply');
    
    if (applyBtn && promoInput) {
        applyBtn.addEventListener('click', function() {
            const code = promoInput.value.trim().toUpperCase();
            
            if (code === 'SAVE10' || code === 'DISCOUNT10') {
                // Already applied
                if (this.classList.contains('applied')) {
                    showNotification('Promo code already applied!', 'info');
                    return;
                }
                
                this.classList.add('applied');
                this.textContent = 'Applied ✓';
                showNotification('Promo code applied successfully!', 'success');
            } else if (code) {
                showNotification('Invalid promo code', 'error');
            } else {
                showNotification('Please enter a promo code', 'info');
            }
        });
    }
}

// Show notification
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#ef5350' : '#2196f3'};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-family: 'Outfit', sans-serif;
        font-weight: 500;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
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
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
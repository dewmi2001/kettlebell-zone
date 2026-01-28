// Checkout page functionality
let shippingCost = 500;
let subtotal = 6400;
let discount = 640;
let tax = 420;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    initializeShippingOptions();
    initializePromoCode();
    calculateTotal();
    loadSavedInfo();
    addFormAnimations();
});

// Form Initialization
function initializeForm() {
    const form = document.getElementById('checkoutForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            processCheckout();
        }
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
    
    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', formatPhoneNumber);
    
    // ZIP code validation
    const zipInput = document.getElementById('zipCode');
    zipInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^\d-]/g, '');
    });
}

// Field Validation
function validateField(field) {
    const value = field.value.trim();
    const fieldGroup = field.closest('.form-group');
    let isValid = true;
    let errorMessage = '';
    
    // Remove existing error
    removeError(fieldGroup);
    
    // Required field check
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    if (field.id === 'phone' && value) {
        const phoneRegex = /^\+?\d{10,15}$/;
        const cleanPhone = value.replace(/[\s()-]/g, '');
        if (!phoneRegex.test(cleanPhone)) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
        if (cleanPhone.length > 11) {
            isValid = false;
            errorMessage = 'Phone number should be up to 11 characters';
        }
    }
    
    // ZIP code validation
    if (field.id === 'zipCode' && value) {
        const zipRegex = /^\d{5}(-\d{4})?$/;
        if (!zipRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid ZIP code';
        }
    }
    
    if (!isValid) {
        showError(fieldGroup, errorMessage);
        field.classList.add('error');
    } else {
        field.classList.remove('error');
    }
    
    return isValid;
}

// Full Form Validation
function validateForm() {
    const form = document.getElementById('checkoutForm');
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification('Please fill in all required fields correctly', 'error');
        // Scroll to first error
        const firstError = form.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
    
    return isValid;
}

// Show/Remove Error
function showError(fieldGroup, message) {
    const existingError = fieldGroup.querySelector('.field-hint.error');
    if (existingError) {
        existingError.textContent = message;
    } else {
        const errorElement = document.createElement('small');
        errorElement.className = 'field-hint error';
        errorElement.textContent = message;
        fieldGroup.appendChild(errorElement);
    }
    
    const input = fieldGroup.querySelector('input, select');
    if (input) {
        input.style.borderColor = '#ff4444';
    }
}

function removeError(fieldGroup) {
    const errorElement = fieldGroup.querySelector('.field-hint.error');
    if (errorElement) {
        errorElement.remove();
    }
    
    const input = fieldGroup.querySelector('input, select');
    if (input) {
        input.style.borderColor = '#e0e0e0';
    }
}

// Phone Number Formatting
function formatPhoneNumber(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (value.length <= 3) {
            value = `+${value}`;
        } else if (value.length <= 6) {
            value = `+${value.slice(0, 1)} (${value.slice(1, 4)}) ${value.slice(4)}`;
        } else if (value.length <= 10) {
            value = `+${value.slice(0, 1)} (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7)}`;
        } else {
            value = `+${value.slice(0, 1)} (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7, 11)}`;
        }
    }
    
    e.target.value = value;
}

// Shipping Options
function initializeShippingOptions() {
    const shippingOptions = document.querySelectorAll('input[name="shipping"]');
    
    shippingOptions.forEach(option => {
        option.addEventListener('change', function() {
            const prices = {
                'standard': 500,
                'express': 1000,
                'overnight': 2000
            };
            
            shippingCost = prices[this.value];
            updateShippingCost();
            calculateTotal();
            
            // Animate the change
            const shippingCostElement = document.getElementById('shippingCost');
            shippingCostElement.style.transform = 'scale(1.2)';
            shippingCostElement.style.color = '#f4c430';
            setTimeout(() => {
                shippingCostElement.style.transform = 'scale(1)';
                shippingCostElement.style.color = '#fff';
            }, 300);
        });
    });
}

function updateShippingCost() {
    document.getElementById('shippingCost').textContent = `Rs.${shippingCost}`;
}

// Promo Code
function initializePromoCode() {
    const applyButton = document.querySelector('.btn-apply');
    const promoInput = document.getElementById('promoCode');
    
    applyButton.addEventListener('click', function() {
        const code = promoInput.value.trim().toUpperCase();
        
        if (!code) {
            showNotification('Please enter a promo code', 'error');
            return;
        }
        
        // Simulate promo code validation
        const validCodes = {
            'SAVE10': 0.10,
            'SAVE20': 0.20,
            'FIRST': 0.15,
            'WELCOME': 0.10
        };
        
        if (validCodes[code]) {
            discount = Math.round(subtotal * validCodes[code]);
            calculateTotal();
            showNotification(`Promo code applied! You saved Rs.${discount}`, 'success');
            promoInput.disabled = true;
            applyButton.textContent = 'Applied ✓';
            applyButton.style.backgroundColor = '#4CAF50';
        } else {
            showNotification('Invalid promo code', 'error');
            promoInput.style.borderColor = '#ff4444';
            setTimeout(() => {
                promoInput.style.borderColor = '';
            }, 2000);
        }
    });
}

// Calculate Total
function calculateTotal() {
    const total = subtotal + shippingCost - discount + tax;
    document.getElementById('totalPrice').textContent = `Rs.${total}`;
    
    // Update discount display
    const discountRow = document.querySelector('.price-row.discount span:last-child');
    if (discountRow) {
        discountRow.textContent = `-Rs.${discount}`;
    }
}

// Process Checkout
function processCheckout() {
    const button = document.querySelector('.btn-continue');
    
    // Show loading state
    button.classList.add('loading');
    button.innerHTML = 'Processing...';
    
    // Collect form data
    const formData = new FormData(document.getElementById('checkoutForm'));
    const data = Object.fromEntries(formData.entries());
    
    // Save info if checkbox is checked
    if (document.getElementById('saveInfo').checked) {
        saveCheckoutInfo(data);
    }
    
    // Simulate API call
    setTimeout(() => {
        button.classList.remove('loading');
        button.innerHTML = `Continue to Payment <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
        
        showNotification('Information saved! Redirecting to payment...', 'success');
        
        // Log data (in production, this would be sent to server)
        console.log('Checkout Data:', data);
        
        // Redirect to payment page after 2 seconds
        setTimeout(() => {
            window.location.href = 'payment.html';
        }, 2000);
    }, 2000);
}

// Save Checkout Info
function saveCheckoutInfo(data) {
    localStorage.setItem('checkoutInfo', JSON.stringify(data));
    showNotification('Your information has been saved for next time', 'info');
}

// Load Saved Info
function loadSavedInfo() {
    const savedInfo = localStorage.getItem('checkoutInfo');
    
    if (savedInfo) {
        const data = JSON.parse(savedInfo);
        
        // Fill in saved data
        Object.keys(data).forEach(key => {
            const field = document.querySelector(`[name="${key}"]`);
            if (field && key !== 'saveInfo' && key !== 'emailUpdates') {
                field.value = data[key];
            }
        });
        
        // Show notification
        const banner = document.createElement('div');
        banner.className = 'saved-info-banner';
        banner.innerHTML = `
            <span>We've filled in your saved information</span>
            <button onclick="this.parentElement.remove()">×</button>
        `;
        banner.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #4CAF50, #45a049);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 20px;
            animation: slideDown 0.4s ease;
        `;
        
        document.body.appendChild(banner);
        
        setTimeout(() => {
            banner.remove();
        }, 5000);
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.checkout-notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'checkout-notification';
    
    const colors = {
        'success': '#4CAF50',
        'error': '#ff4444',
        'info': '#2196F3',
        'warning': '#ff9800'
    };
    
    const icons = {
        'success': '✓',
        'error': '✕',
        'info': 'ℹ',
        'warning': '⚠'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${colors[type]};
        color: white;
        padding: 16px 24px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.4s ease;
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: 400px;
    `;
    
    notification.innerHTML = `
        <span style="font-size: 20px;">${icons[type]}</span>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// Add animations
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    @keyframes slideDown {
        from {
            transform: translate(-50%, -100px);
            opacity: 0;
        }
        to {
            transform: translate(-50%, 0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(styleSheet);

// Form Animations
function addFormAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            group.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// Auto-save form data
let autoSaveTimeout;
document.getElementById('checkoutForm').addEventListener('input', function() {
    clearTimeout(autoSaveTimeout);
    autoSaveTimeout = setTimeout(() => {
        if (document.getElementById('saveInfo').checked) {
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            localStorage.setItem('checkoutDraft', JSON.stringify(data));
        }
    }, 1000);
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter to submit
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('checkoutForm').dispatchEvent(new Event('submit'));
    }
});

// Smooth scroll to errors
function scrollToError() {
    const firstError = document.querySelector('.error');
    if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Log page load
console.log('Checkout page loaded successfully!');
console.log('Subtotal:', subtotal);
console.log('Shipping:', shippingCost);
console.log('Total:', subtotal + shippingCost - discount + tax);
console.log('Keyboard shortcut: Ctrl+Enter to submit form');
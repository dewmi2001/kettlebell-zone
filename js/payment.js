// Payment page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Load saved data from previous steps
    loadCheckoutData();
    
    // Initialize payment method tabs
    initializePaymentTabs();
    
    // Initialize card number formatting
    initializeCardFormatting();
    
    // Handle form submission
    handlePaymentSubmission();
});

// Load data from localStorage
function loadCheckoutData() {
    // Load email
    const email = localStorage.getItem('checkoutEmail') || 'sandunidewminikularathna@gmail.com';
    const displayEmail = document.getElementById('displayEmail');
    const confirmEmail = document.getElementById('confirmEmail');
    if (displayEmail) displayEmail.textContent = email;
    if (confirmEmail) confirmEmail.textContent = email;
    
    // Load address
    const firstName = localStorage.getItem('checkoutFirstName') || 'sanduni';
    const lastName = localStorage.getItem('checkoutLastName') || 'kularathna';
    const address = localStorage.getItem('checkoutAddress') || '123 Main Street';
    const city = localStorage.getItem('checkoutCity') || 'New York';
    const state = localStorage.getItem('checkoutState') || 'NY';
    const zipCode = localStorage.getItem('checkoutZipCode') || '10001';
    const country = localStorage.getItem('checkoutCountry') || 'United States';
    
    const displayAddress = document.getElementById('displayAddress');
    if (displayAddress) {
        displayAddress.textContent = `${firstName} ${lastName}, ${address}, ${city} ${state} ${zipCode}, ${country}`;
    }
    
    // Load shipping method
    const shippingMethod = localStorage.getItem('shippingMethod') || 'standard';
    const shippingPrice = localStorage.getItem('shippingPrice') || '500';
    
    const shippingNames = {
        standard: 'Standard Shipping (5-7 Business Days)',
        express: 'Express Shipping (2-3 Business Days)',
        overnight: 'Overnight Shipping (Next Business Day)',
        pickup: 'Store Pickup (Ready in 2-4 Hours)'
    };
    
    const displayShipping = document.getElementById('displayShipping');
    if (displayShipping) {
        const price = shippingPrice === '0' ? 'FREE' : `Rs.${shippingPrice}`;
        displayShipping.textContent = `${shippingNames[shippingMethod]} - ${price}`;
    }
    
    // Update prices
    updatePrices();
    
    // Generate order reference
    const orderRef = 'ORDER-#' + Math.floor(Math.random() * 90000000 + 10000000);
    const orderRefEl = document.getElementById('orderReference');
    if (orderRefEl) {
        orderRefEl.textContent = orderRef;
    }
}

// Update all prices
function updatePrices() {
    const shippingPrice = parseInt(localStorage.getItem('shippingPrice') || '500');
    const totalPrice = parseInt(localStorage.getItem('totalPrice') || '6680');
    const taxAmount = parseInt(localStorage.getItem('taxAmount') || '420');
    
    const shippingCostEl = document.getElementById('shippingCost');
    const taxAmountEl = document.getElementById('taxAmount');
    const totalPriceEl = document.getElementById('totalPrice');
    const finalTotalEl = document.getElementById('finalTotal');
    
    if (shippingCostEl) shippingCostEl.textContent = `Rs.${shippingPrice}`;
    if (taxAmountEl) taxAmountEl.textContent = `Rs.${taxAmount}`;
    if (totalPriceEl) totalPriceEl.textContent = `Rs.${totalPrice}`;
    if (finalTotalEl) finalTotalEl.textContent = `Rs.${totalPrice}`;
}

// Initialize payment method tabs
function initializePaymentTabs() {
    const tabs = document.querySelectorAll('.payment-tab');
    const contents = document.querySelectorAll('.payment-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const method = this.dataset.method;
            
            // Update tabs
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Update content
            contents.forEach(c => c.classList.remove('active'));
            const targetContent = document.getElementById(`${method}Payment`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
            
            // Save selected method
            localStorage.setItem('paymentMethod', method);
        });
    });
}

// Initialize card number formatting
function initializeCardFormatting() {
    const cardNumber = document.getElementById('cardNumber');
    const expiryDate = document.getElementById('expiryDate');
    const cvv = document.getElementById('cvv');
    
    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
            
            // Validate and show card type
            validateCardNumber(value);
        });
    }
    
    if (expiryDate) {
        expiryDate.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + ' / ' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }
    
    if (cvv) {
        cvv.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }
}

// Validate card number
function validateCardNumber(number) {
    const cardIcons = document.querySelectorAll('.card-brand');
    
    // Reset all icons
    cardIcons.forEach(icon => icon.style.opacity = '0.3');
    
    // Detect card type
    if (/^4/.test(number)) {
        // Visa
        cardIcons[0].style.opacity = '1';
    } else if (/^5[1-5]/.test(number)) {
        // Mastercard
        cardIcons[1].style.opacity = '1';
    } else if (/^3[47]/.test(number)) {
        // Amex
        cardIcons[2].style.opacity = '1';
    }
}

// Handle payment form submission
function handlePaymentSubmission() {
    const form = document.getElementById('paymentForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Check terms agreement
            const agreeTerms = document.getElementById('agreeTerms');
            if (!agreeTerms.checked) {
                showNotification('Please agree to the Terms & Conditions', 'error');
                return;
            }
            
            // Get payment method
            const paymentMethod = localStorage.getItem('paymentMethod') || 'card';
            
            // Validate based on payment method
            if (paymentMethod === 'card') {
                if (!validateCardPayment()) {
                    return;
                }
            }
            
            // Process payment
            processPayment(paymentMethod);
        });
    }
}

// Validate card payment
function validateCardPayment() {
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const cardName = document.getElementById('cardName').value.trim();
    const expiryDate = document.getElementById('expiryDate').value.replace(/\s/g, '');
    const cvv = document.getElementById('cvv').value;
    
    if (cardNumber.length < 13) {
        showNotification('Please enter a valid card number', 'error');
        return false;
    }
    
    if (cardName.length < 3) {
        showNotification('Please enter the cardholder name', 'error');
        return false;
    }
    
    if (expiryDate.length < 4) {
        showNotification('Please enter a valid expiry date', 'error');
        return false;
    }
    
    if (cvv.length < 3) {
        showNotification('Please enter a valid CVV', 'error');
        return false;
    }
    
    return true;
}

// Process payment
function processPayment(method) {
    const submitBtn = document.querySelector('.btn-pay');
    const originalHTML = submitBtn.innerHTML;
    
    // Show processing state
    submitBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
            <circle cx="12" cy="12" r="10"></circle>
        </svg>
        Processing Payment...
    `;
    submitBtn.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        // Save order data
        const orderNumber = '#' + Math.floor(Math.random() * 90000000 + 10000000);
        localStorage.setItem('orderNumber', orderNumber);
        localStorage.setItem('orderDate', new Date().toISOString());
        
        // Show success modal
        showSuccessModal();
        
        // Reset button
        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;
    }, 2500);
}

// Show success modal
function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('show');
        
        // Add confetti effect (optional)
        createConfetti();
        
        // Clear localStorage after successful order
        setTimeout(() => {
            // Keep order details but clear checkout data
            const orderNumber = localStorage.getItem('orderNumber');
            const orderDate = localStorage.getItem('orderDate');
            
            // Clear all checkout data
            const keysToRemove = [
                'checkoutEmail', 'checkoutFirstName', 'checkoutLastName',
                'checkoutAddress', 'checkoutCity', 'checkoutState',
                'checkoutZipCode', 'checkoutCountry', 'shippingMethod',
                'shippingPrice', 'totalPrice', 'taxAmount', 'paymentMethod'
            ];
            
            keysToRemove.forEach(key => localStorage.removeItem(key));
            
            // Restore order details
            localStorage.setItem('lastOrderNumber', orderNumber);
            localStorage.setItem('lastOrderDate', orderDate);
        }, 1000);
    }
}

// Create confetti effect
function createConfetti() {
    const colors = ['#f9c648', '#4caf50', '#2196f3', '#e91e63', '#9c27b0'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                top: -10px;
                left: ${Math.random() * 100}%;
                opacity: 1;
                transform: rotate(${Math.random() * 360}deg);
                z-index: 10001;
                pointer-events: none;
                animation: confettiFall ${2 + Math.random() * 2}s linear forwards;
            `;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
}

// Show notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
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
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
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
    
    @keyframes confettiFall {
        to {
            top: 100vh;
            opacity: 0;
            transform: translateY(100vh) rotate(720deg);
        }
    }
`;
document.head.appendChild(style);
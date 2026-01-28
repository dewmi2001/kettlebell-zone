// Form Validation and Submission
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const username = document.querySelector('input[name="username"]').value.trim();
    const email = document.querySelector('input[name="email"]').value.trim();
    const password = document.querySelector('input[name="password"]').value;
    const remember = document.querySelector('input[name="remember"]').checked;
    
    // Validation
    if (username === '') {
        showError('Please enter your username');
        return;
    }
    
    if (!isValidEmail(email)) {
        showError('Please enter a valid email address');
        return;
    }
    
    if (password === '') {
        showError('Please enter your password');
        return;
    }
    
    if (password.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }
    
    // Store remember me preference
    if (remember) {
        localStorage.setItem('rememberMe', 'true');
        localStorage.setItem('userEmail', email);
    } else {
        localStorage.removeItem('rememberMe');
        localStorage.removeItem('userEmail');
    }
    
    // If all validations pass, submit the form
    this.submit();
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show error message
function showError(message) {
    alert(message);
}

// Google Login Handler
document.querySelector('.btn-google').addEventListener('click', function() {
    // Implement Google OAuth login here
    console.log('Google login initiated');
    // You'll need to integrate Google OAuth API
    alert('Google login will be implemented with OAuth integration');
});

// Check if user has "Remember Me" enabled
window.addEventListener('load', function() {
    const rememberMe = localStorage.getItem('rememberMe');
    const userEmail = localStorage.getItem('userEmail');
    
    if (rememberMe === 'true' && userEmail) {
        document.querySelector('input[name="email"]').value = userEmail;
        document.querySelector('input[name="remember"]').checked = true;
    }
});

// Password visibility toggle (optional enhancement)
function addPasswordToggle() {
    const passwordInput = document.querySelector('input[name="password"]');
    const toggleButton = document.createElement('button');
    toggleButton.type = 'button';
    toggleButton.innerHTML = '👁️';
    toggleButton.style.cssText = 'position: absolute; right: 20px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; font-size: 18px;';
    
    const formGroup = passwordInput.parentElement;
    formGroup.style.position = 'relative';
    
    toggleButton.addEventListener('click', function() {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            toggleButton.innerHTML = '👁️‍🗨️';
        } else {
            passwordInput.type = 'password';
            toggleButton.innerHTML = '👁️';
        }
    });
    
    formGroup.appendChild(toggleButton);
}

// Uncomment to enable password visibility toggle
// addPasswordToggle();
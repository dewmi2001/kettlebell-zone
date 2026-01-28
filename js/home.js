// Smooth Scroll for Navigation Links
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

// Contact Form Submission
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.querySelector('input[name="name"]').value.trim();
    const email = document.querySelector('input[name="email"]').value.trim();
    const message = document.querySelector('textarea[name="message"]').value.trim();
    
    // Validation
    if (name === '') {
        alert('Please enter your name');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    if (message === '') {
        alert('Please enter your message');
        return;
    }
    
    // If all validations pass, submit the form
    this.submit();
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Program Card Click Handler
document.querySelectorAll('.program-card').forEach(card => {
    card.addEventListener('click', function() {
        const programName = this.querySelector('h3').textContent;
        console.log('Starting program:', programName);
        // Add your program start logic here
    });
});

// Gallery Image Click (Lightbox Effect - Optional)
document.querySelectorAll('.gallery-grid img').forEach(img => {
    img.addEventListener('click', function() {
        // You can implement a lightbox/modal here
        console.log('Gallery image clicked:', this.src);
    });
});

// Merch Item Click Handler
document.querySelectorAll('.merch-item').forEach(item => {
    item.addEventListener('click', function() {
        const productName = this.querySelector('p').textContent;
        console.log('Product clicked:', productName);
        // Add your product view logic here
    });
});

// Recipe Item Click Handler
document.querySelectorAll('.recipe-item').forEach(item => {
    item.addEventListener('click', function() {
        const recipeName = this.querySelector('span').textContent;
        console.log('Recipe clicked:', recipeName);
        // Add your recipe view logic here
    });
});

// Sticky Header on Scroll
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        header.style.boxShadow = 'none';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
    }
    
    lastScroll = currentScroll;
});

// Animation on Scroll (Fade In Effect)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply fade-in animation to sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Get Started Button Handler
document.querySelector('.hero .btn-primary')?.addEventListener('click', function() {
    // Scroll to programs section or redirect to signup
    const programsSection = document.querySelector('.programs');
    if (programsSection) {
        programsSection.scrollIntoView({ behavior: 'smooth' });
    } else {
        window.location.href = 'signup.html';
    }
});

// View All Products Button
document.querySelector('.merch .btn-view-all')?.addEventListener('click', function() {
    window.location.href = 'store.html';
});

// View More Recipes Button
document.querySelector('.recipes .btn-view-all')?.addEventListener('click', function() {
    window.location.href = 'recipes.html';
});

// Loading Animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
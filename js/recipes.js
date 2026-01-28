// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scroll functionality for internal links
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Recipe card click handlers
    const recipeCards = document.querySelectorAll('.recipe-card');
    recipeCards.forEach(card => {
        const viewBtn = card.querySelector('.btn-recipe');
        if (viewBtn) {
            viewBtn.addEventListener('click', function() {
                // You can add functionality here to navigate to recipe details
                console.log('View recipe clicked');
                alert('Recipe details coming soon!');
            });
        }
    });

    // Featured recipe button
    const featuredBtn = document.querySelector('.featured-content .btn-view');
    if (featuredBtn) {
        featuredBtn.addEventListener('click', function() {
            console.log('Featured recipe clicked');
            alert('Full recipe details coming soon!');
        });
    }

    // Sidebar items click handlers
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            const category = this.querySelector('span').textContent;
            console.log('Category clicked:', category);
            
            // Scroll to corresponding section
            const categoryMap = {
                'High Protein Recipes': 'high-protein',
                'Low Carb Recipes': 'low-carb',
                'Dairy Free Recipes': 'dairy-free',
                'Vegetarian Recipes': 'vegetarian'
            };
            
            const sections = document.querySelectorAll('.recipe-category');
            sections.forEach(section => {
                const heading = section.querySelector('h2').textContent;
                if (heading === category) {
                    section.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    });

    // Add hover effect animations
    const cards = document.querySelectorAll('.recipe-card, .sidebar-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease';
        });
    });

    // Navigation active state on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('.recipe-category');
        const navLinks = document.querySelectorAll('.nav a');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
    });

    // Recipe filter functionality (optional - for future enhancement)
    function filterRecipes(category) {
        const allCategories = document.querySelectorAll('.recipe-category');
        allCategories.forEach(cat => {
            if (category === 'all' || cat.dataset.category === category) {
                cat.style.display = 'block';
            } else {
                cat.style.display = 'none';
            }
        });
    }

    // Lazy loading for images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // Mobile menu toggle (if needed)
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.style.boxShadow = 'none';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
        }
        
        lastScroll = currentScroll;
    });

    // Add animation on scroll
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

    // Observe all recipe cards for animation
    document.querySelectorAll('.recipe-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Search functionality (optional - for future enhancement)
    function searchRecipes(searchTerm) {
        const recipeCards = document.querySelectorAll('.recipe-card');
        const lowerCaseSearch = searchTerm.toLowerCase();
        
        recipeCards.forEach(card => {
            const recipeName = card.querySelector('img').alt.toLowerCase();
            if (recipeName.includes(lowerCaseSearch)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    console.log('Recipe page loaded successfully!');
});

// Helper function to format time
function formatTime(minutes) {
    if (minutes < 60) {
        return `${minutes} Mins`;
    } else {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
}

// Export functions for potential use
window.recipePageFunctions = {
    filterRecipes: function(category) {
        console.log('Filtering recipes by:', category);
    },
    searchRecipes: function(term) {
        console.log('Searching recipes:', term);
    }
};
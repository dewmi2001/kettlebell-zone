// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Time badge interactions
    const timeBadges = document.querySelectorAll('.time-badge');
    timeBadges.forEach(badge => {
        badge.addEventListener('click', function() {
            // Remove active class from all badges
            timeBadges.forEach(b => b.classList.remove('active'));
            // Add active class to clicked badge
            this.classList.add('active');
        });
    });

    // Smooth scroll for internal links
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

    // Print recipe functionality
    function printRecipe() {
        window.print();
    }

    // Share recipe functionality
    function shareRecipe() {
        if (navigator.share) {
            navigator.share({
                title: document.title,
                text: 'Check out this amazing recipe!',
                url: window.location.href
            }).catch(err => console.log('Error sharing:', err));
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            alert('Recipe link copied to clipboard!');
        }
    }

    // Save recipe to favorites (localStorage)
    function saveRecipe() {
        const recipeTitle = document.querySelector('.recipe-main h1').textContent;
        let favorites = JSON.parse(localStorage.getItem('favoriteRecipes') || '[]');
        
        if (!favorites.includes(recipeTitle)) {
            favorites.push(recipeTitle);
            localStorage.setItem('favoriteRecipes', JSON.stringify(favorites));
            alert('Recipe saved to favorites!');
        } else {
            alert('Recipe already in favorites!');
        }
    }

    // Ingredient checkbox functionality
    const ingredientItems = document.querySelectorAll('.ingredients-list li');
    ingredientItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.opacity = this.style.opacity === '0.5' ? '1' : '0.5';
            this.style.textDecoration = this.style.textDecoration === 'line-through' ? 'none' : 'line-through';
        });
    });

    // Scroll animations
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

    // Observe recipe cards
    document.querySelectorAll('.recipe-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Related recipe click handlers
    const relatedRecipeButtons = document.querySelectorAll('.related-recipes .btn-recipe');
    relatedRecipeButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('Related recipe clicked');
            alert('Recipe details coming soon!');
        });
    });

    // Add sticky header on scroll
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.position = 'sticky';
            header.style.top = '0';
            header.style.zIndex = '1000';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
        } else {
            header.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // Scale recipe servings
    function scaleRecipe(multiplier) {
        const amounts = document.querySelectorAll('.ingredient-amount');
        amounts.forEach(amount => {
            const originalValue = parseFloat(amount.dataset.original || amount.textContent);
            if (!amount.dataset.original) {
                amount.dataset.original = originalValue;
            }
            const newValue = (originalValue * multiplier).toFixed(0);
            amount.textContent = newValue + (amount.textContent.includes('g') ? 'g' : 
                                  amount.textContent.includes('ml') ? 'ml' :
                                  amount.textContent.includes('cup') ? ' cup' :
                                  amount.textContent.includes('tbsp') ? ' tbsp' :
                                  amount.textContent.includes('block') ? ' block' : '');
        });
    }

    // Tooltip for nutrition info
    const nutritionItems = document.querySelectorAll('.nutrition-item');
    nutritionItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#1a1a1a';
            this.style.borderRadius = '5px';
            this.style.padding = '12px 10px';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'transparent';
            this.style.padding = '12px 0';
        });
    });

    // Back to recipes button functionality
    function backToRecipes() {
        window.history.back();
    }

    // Log page view
    console.log('Recipe detail page loaded successfully!');
    console.log('Recipe:', document.querySelector('.recipe-main h1').textContent);

    // Export functions for potential use
    window.recipeDetailFunctions = {
        printRecipe,
        shareRecipe,
        saveRecipe,
        scaleRecipe,
        backToRecipes
    };
});

// Helper function to format cooking time
function formatCookTime(minutes) {
    if (minutes < 60) {
        return `${minutes} minutes`;
    } else {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return mins > 0 ? `${hours}h ${mins}m` : `${hours} hour${hours > 1 ? 's' : ''}`;
    }
}

// Helper function to calculate total time
function calculateTotalTime() {
    const badges = document.querySelectorAll('.time-badge .time');
    let total = 0;
    badges.forEach(badge => {
        const time = parseInt(badge.textContent);
        if (!isNaN(time)) {
            total += time;
        }
    });
    return total;
}
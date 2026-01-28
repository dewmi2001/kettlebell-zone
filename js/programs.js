// Carousel functionality
const carousels = {
    beginner: { currentIndex: 0 },
    moderate: { currentIndex: 0 },
    'weight-loss': { currentIndex: 0 },
    strength: { currentIndex: 0 },
    'no-equipment': { currentIndex: 0 }
};

// Initialize carousel buttons
document.addEventListener('DOMContentLoaded', function() {
    // Carousel navigation
    const carouselButtons = document.querySelectorAll('.carousel-btn');
    
    carouselButtons.forEach(button => {
        button.addEventListener('click', function() {
            const carouselName = this.getAttribute('data-carousel');
            const direction = this.classList.contains('next') ? 1 : -1;
            
            navigateCarousel(carouselName, direction);
        });
    });

    // Hero program buttons
    const heroBtns = document.querySelectorAll('.btn-hero');
    
    heroBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const program = this.getAttribute('data-program');
            scrollToProgram(program);
            
            heroBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Hero program cards
    const heroCards = document.querySelectorAll('.program-hero-card');
    
    heroCards.forEach(card => {
        card.addEventListener('click', function() {
            const btn = this.querySelector('.btn-hero');
            const program = btn.getAttribute('data-program');
            scrollToProgram(program);
            
            heroBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    window.addEventListener('resize', updateCarouselLayout);
    updateCarouselLayout();
});

function navigateCarousel(carouselName, direction) {
    const carousel = carousels[carouselName];
    const carouselElement = document.getElementById(`${carouselName}-carousel`);
    const cards = carouselElement.querySelectorAll('.program-workout-card');
    const totalCards = cards.length;
    
    if (totalCards === 0) return;
    
    // Get visible cards count based on screen size
    const visibleCards = getVisibleCardsCount();
    
    // Calculate max scroll index (total cards minus visible cards)
    const maxIndex = Math.max(0, totalCards - visibleCards);
    
    // Update index
    carousel.currentIndex += direction;
    
    // Keep within bounds
    if (carousel.currentIndex < 0) {
        carousel.currentIndex = 0;
    } else if (carousel.currentIndex > maxIndex) {
        carousel.currentIndex = maxIndex;
    }
    
    // Calculate offset
    const cardWidth = cards[0].offsetWidth;
    const gap = 30;
    const offset = carousel.currentIndex * (cardWidth + gap);
    
    // Apply transform
    carouselElement.style.transform = `translateX(-${offset}px)`;
}

function getVisibleCardsCount() {
    const width = window.innerWidth;
    if (width <= 768) return 1;
    if (width <= 1200) return 2;
    return 3;
}

function updateCarouselLayout() {
    Object.keys(carousels).forEach(carouselName => {
        const carousel = carousels[carouselName];
        carousel.currentIndex = 0;
        const carouselElement = document.getElementById(`${carouselName}-carousel`);
        if (carouselElement) {
            carouselElement.style.transform = 'translateX(0)';
        }
    });
}

function scrollToProgram(programId) {
    const section = document.getElementById(programId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add active state on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('.program-detail');
    const scrollPosition = window.scrollY + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            const correspondingBtn = document.querySelector(`[data-program="${sectionId}"]`);
            if (correspondingBtn) {
                document.querySelectorAll('.btn-hero').forEach(btn => btn.classList.remove('active'));
                correspondingBtn.classList.add('active');
            }
        }
    });
});
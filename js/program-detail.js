// Program state
let currentDay = 1;
let completedExercises = JSON.parse(localStorage.getItem('completedExercises')) || {};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeDaySelector();
    initializeFAQ();
    initializeExerciseTracking();
    loadProgress();
    animateOnScroll();
});

// Day Selector Functionality
function initializeDaySelector() {
    const dayButtons = document.querySelectorAll('.day-btn');
    
    dayButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            dayButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get day number
            const day = parseInt(this.dataset.day);
            currentDay = day;
            
            // Load day content
            loadDayContent(day);
        });
    });
    
    // Scroll arrow functionality
    const scrollArrow = document.querySelector('.scroll-arrow');
    if (scrollArrow) {
        scrollArrow.addEventListener('click', function() {
            const daySelector = document.querySelector('.day-selector');
            daySelector.scrollBy({
                left: 200,
                behavior: 'smooth'
            });
        });
    }
}

// Load Day Content
function loadDayContent(day) {
    const dayContent = document.getElementById('dayContent');
    
    // Exercise data for different days
    const exerciseData = {
        1: [
            {
                title: 'Easy Indoor Workout',
                duration: '5 min warm up',
                description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis...',
                image: 'images/12.avif',
                difficulty: 'beginner'
            },
            {
                title: 'Total Core Workout',
                duration: '15 min intense',
                description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis...',
                image: 'images/23.jpeg',
                difficulty: 'intermediate'
            },
            {
                title: '20 mins easy leg workout',
                duration: '20 min cardio',
                description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis...',
                image: 'images/4.jpg',
                difficulty: 'easy'
            },
            {
                title: 'Cool Down Stretches',
                duration: '5 min stretching',
                description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis...',
                image: 'images/30.webp',
                difficulty: 'beginner'
            }
        ],
        2: [
            {
                title: 'Morning Cardio Burst',
                duration: '10 min cardio',
                description: 'Start your day with an energizing cardio session to boost metabolism...',
                image: 'images/12.avif',
                difficulty: 'intermediate'
            },
            {
                title: 'Advanced Core Training',
                duration: '20 min intense',
                description: 'Challenge your core with advanced exercises targeting all abdominal muscles...',
                image: 'images/23.jpeg',
                difficulty: 'intermediate'
            },
            {
                title: 'Lower Body Strength',
                duration: '15 min strength',
                description: 'Build strong legs and glutes with this targeted lower body workout...',
                image: 'images/4.jpg',
                difficulty: 'intermediate'
            }
        ],
        3: [
            {
                title: 'Dynamic Warm-Up',
                duration: '7 min warm up',
                description: 'Prepare your body with dynamic movements and joint mobility...',
                image: 'images/12.avif',
                difficulty: 'beginner'
            },
            {
                title: 'HIIT Core Blast',
                duration: '18 min HIIT',
                description: 'High-intensity intervals to maximize fat burn and core activation...',
                image: 'images/23.jpeg',
                difficulty: 'intermediate'
            },
            {
                title: 'Recovery Stretching',
                duration: '8 min stretching',
                description: 'Gentle stretches to improve flexibility and aid recovery...',
                image: 'images/30.webp',
                difficulty: 'beginner'
            }
        ]
    };
    
    // Get exercises for selected day (or default to day 1)
    const exercises = exerciseData[day] || exerciseData[1];
    
    // Generate HTML
    let html = `<h2>Day ${day}'s Workout</h2><div class="exercise-list">`;
    
    exercises.forEach((exercise, index) => {
        const exerciseId = `day${day}-ex${index}`;
        const isCompleted = completedExercises[exerciseId] || false;
        
        html += `
            <div class="exercise-item" data-exercise-id="${exerciseId}">
                <div class="exercise-marker"></div>
                <div class="exercise-info">
                    <div class="exercise-image">
                        <img src="${exercise.image}" alt="${exercise.title}">
                        <span class="difficulty-badge ${exercise.difficulty}">${exercise.difficulty.toUpperCase()}</span>
                    </div>
                    <div class="exercise-details">
                        <h3>${exercise.title}</h3>
                        <p class="exercise-duration">${exercise.duration}</p>
                        <p class="exercise-description">${exercise.description}</p>
                    </div>
                </div>
                <button class="btn-complete ${isCompleted ? 'completed' : ''}" onclick="toggleExerciseComplete('${exerciseId}')">
                    ${isCompleted ? 'Completed ✓' : 'Complete!'}
                </button>
            </div>
        `;
    });
    
    html += '</div>';
    dayContent.innerHTML = html;
    
    // Animate new content
    animateExercises();
}

// Exercise Tracking
function initializeExerciseTracking() {
    loadProgress();
}

function toggleExerciseComplete(exerciseId) {
    const button = event.target;
    const isCompleted = completedExercises[exerciseId] || false;
    
    if (isCompleted) {
        // Mark as incomplete
        completedExercises[exerciseId] = false;
        button.classList.remove('completed');
        button.textContent = 'Complete!';
        showNotification('Exercise marked as incomplete');
    } else {
        // Mark as complete
        completedExercises[exerciseId] = true;
        button.classList.add('completed');
        button.textContent = 'Completed ✓';
        showNotification('Great job! Exercise completed! 🎉');
        celebrateCompletion(button);
    }
    
    saveProgress();
}

function saveProgress() {
    localStorage.setItem('completedExercises', JSON.stringify(completedExercises));
}

function loadProgress() {
    const exerciseItems = document.querySelectorAll('.exercise-item');
    exerciseItems.forEach(item => {
        const exerciseId = item.dataset.exerciseId;
        const button = item.querySelector('.btn-complete');
        
        if (completedExercises[exerciseId]) {
            button.classList.add('completed');
            button.textContent = 'Completed ✓';
        }
    });
}

function celebrateCompletion(button) {
    // Add celebration animation
    button.style.transform = 'scale(1.2)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 300);
    
    // Create confetti effect
    createConfetti(button);
}

function createConfetti(element) {
    const colors = ['#f4c430', '#4CAF50', '#FF9800', '#fff'];
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 15; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background-color: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            animation: confetti-fall 1s ease-out forwards;
        `;
        
        const angle = (Math.random() * 360) * Math.PI / 180;
        const velocity = 50 + Math.random() * 50;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        confetti.style.setProperty('--tx', `${tx}px`);
        confetti.style.setProperty('--ty', `${ty}px`);
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 1000);
    }
}

// Add confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translate(var(--tx), var(--ty)) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// FAQ Functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close other FAQs
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current FAQ
            item.classList.toggle('active');
        });
    });
}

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
        animation: slideInNotification 0.3s ease;
        box-shadow: 0 5px 20px rgba(244, 196, 48, 0.4);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInNotification {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutNotification {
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
document.head.appendChild(notificationStyle);

// CTA Buttons
document.querySelector('.btn-primary-cta')?.addEventListener('click', function() {
    showNotification('Starting your challenge! Let\'s do this! 💪');
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelector('.btn-secondary-cta')?.addEventListener('click', function() {
    showNotification('Downloading program PDF...');
    // Implement PDF download logic here
});

// Scroll Animations
function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe cards
    document.querySelectorAll('.overview-card, .benefit-item, .testimonial-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

function animateExercises() {
    const exercises = document.querySelectorAll('.exercise-item');
    exercises.forEach((exercise, index) => {
        exercise.style.opacity = '0';
        exercise.style.transform = 'translateX(-30px)';
        
        setTimeout(() => {
            exercise.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            exercise.style.opacity = '1';
            exercise.style.transform = 'translateX(0)';
        }, index * 100);
    });
}

// Progress Statistics
function getProgressStats() {
    const totalExercises = Object.keys(completedExercises).length;
    const completed = Object.values(completedExercises).filter(v => v === true).length;
    const percentage = totalExercises > 0 ? Math.round((completed / totalExercises) * 100) : 0;
    
    return {
        total: totalExercises,
        completed: completed,
        percentage: percentage
    };
}

// Reset Progress
function resetProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        completedExercises = {};
        saveProgress();
        loadDayContent(currentDay);
        showNotification('Progress reset successfully');
    }
}

// Keyboard Shortcuts
document.addEventListener('keydown', function(e) {
    // Press 'R' to reset progress
    if (e.key === 'r' && e.ctrlKey) {
        e.preventDefault();
        resetProgress();
    }
    
    // Arrow keys to navigate days
    if (e.key === 'ArrowRight') {
        if (currentDay < 7) {
            document.querySelector(`.day-btn[data-day="${currentDay + 1}"]`)?.click();
        }
    }
    
    if (e.key === 'ArrowLeft') {
        if (currentDay > 1) {
            document.querySelector(`.day-btn[data-day="${currentDay - 1}"]`)?.click();
        }
    }
});

// Sticky Header Effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// Print Program
function printProgram() {
    window.print();
}

// Share Program
function shareProgram() {
    if (navigator.share) {
        navigator.share({
            title: '2023 Get Abs Challenge',
            text: 'Check out this amazing 7-day abs challenge!',
            url: window.location.href
        }).catch(err => console.log('Error sharing:', err));
    } else {
        navigator.clipboard.writeText(window.location.href);
        showNotification('Link copied to clipboard!');
    }
}

// Log page load
console.log('Program detail page loaded successfully!');
console.log('Current day:', currentDay);
console.log('Progress:', getProgressStats());
console.log('Keyboard shortcuts: Arrow keys to navigate days, Ctrl+R to reset progress');
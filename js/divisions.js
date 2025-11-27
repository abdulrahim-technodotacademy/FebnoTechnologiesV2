// Divisions Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize smooth scroll for anchor links
    initializeSmoothScroll();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Initialize division card animations
    initializeDivisionCardAnimations();
});

// Smooth scroll for anchor links
function initializeSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') {
                return;
            }
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                const offsetTop = targetElement.offsetTop - 100; // Account for fixed header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll animations for elements
function initializeScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe division cards
    const divisionCards = document.querySelectorAll('.division-card-large');
    divisionCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(card);
    });
    
    // Observe collaboration cards
    const collaborationCards = document.querySelectorAll('.collaboration-card');
    collaborationCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
        observer.observe(card);
    });
}

// Add animation class
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// Division card hover effects
function initializeDivisionCardAnimations() {
    const divisionCards = document.querySelectorAll('.division-card-large');
    
    divisionCards.forEach(card => {
        const icon = card.querySelector('.division-icon-large');
        const features = card.querySelectorAll('.division-card-features li');
        
        // Stagger animation for features on hover
        card.addEventListener('mouseenter', function() {
            features.forEach((feature, index) => {
                setTimeout(() => {
                    feature.style.transform = 'translateX(5px)';
                    feature.style.transition = 'transform 0.3s ease';
                }, index * 50);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            features.forEach(feature => {
                feature.style.transform = 'translateX(0)';
            });
        });
    });
}

// Track which division is in viewport for navigation highlighting
function trackDivisionInView() {
    const divisions = document.querySelectorAll('.division-card-large');
    const navLinks = document.querySelectorAll('.nav-dropdown-link');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Update navigation
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.style.color = '#2ba1eb';
                        link.style.fontWeight = '600';
                    } else {
                        link.style.color = '';
                        link.style.fontWeight = '';
                    }
                });
            }
        });
    }, {
        threshold: 0.5
    });
    
    divisions.forEach(division => {
        observer.observe(division);
    });
}

// Initialize tracking
trackDivisionInView();

// Add parallax effect to division images
function addParallaxEffect() {
    const divisionImages = document.querySelectorAll('.division-card-image img');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        
        divisionImages.forEach(image => {
            const card = image.closest('.division-card-large');
            const cardTop = card.offsetTop;
            const cardHeight = card.offsetHeight;
            const windowHeight = window.innerHeight;
            
            // Check if card is in viewport
            if (scrolled + windowHeight > cardTop && scrolled < cardTop + cardHeight) {
                const parallaxValue = (scrolled - cardTop) * 0.1;
                image.style.transform = `translateY(${parallaxValue}px) scale(1.1)`;
            }
        });
    });
}

// Initialize parallax effect
addParallaxEffect();
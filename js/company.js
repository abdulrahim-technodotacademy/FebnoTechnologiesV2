// Company Page JavaScript

// FAQ Toggle Functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// Contact Form Submission
function initializeContactForm() {
    const form = document.querySelector('.contact-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = form.querySelector('input[type="text"]');
            const emailInput = form.querySelector('input[type="email"]');
            const phoneInput = form.querySelector('input[type="tel"]');
            
            // Simple validation
            if (!nameInput.value.trim()) {
                alert('Please enter your name');
                nameInput.focus();
                return;
            }
            
            if (!emailInput.value.trim()) {
                alert('Please enter your email');
                emailInput.focus();
                return;
            }
            
            if (!phoneInput.value.trim()) {
                alert('Please enter your phone number');
                phoneInput.focus();
                return;
            }
            
            // Success message
            alert('Thank you for contacting us! We will get back to you soon.');
            
            // Reset form
            form.reset();
        });
    }
}

// Smooth Scroll for Anchor Links
function initializeSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId) || document.querySelector(`.${targetId}`);
            
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Animate Statistics on Scroll
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                
                if (!isNaN(number)) {
                    animateNumber(target, 0, number, 2000, text);
                }
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateNumber(element, start, end, duration, originalText) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        
        // Replace number in original text
        const newText = originalText.replace(/\d+/, Math.floor(current).toString());
        element.textContent = newText;
    }, 16);
}

// Principles Expandable Items with Background Images
function initializePrinciplesTabs() {
    const principleItems = document.querySelectorAll('.principle-item');
    const principleButtons = document.querySelectorAll('.principle-button');
    const principlesSection = document.getElementById('principles-section');
    
    // Background images for each principle
    const bgImages = {
        'promise': 'images/principles-bg-promise.jpg',
        'values': 'images/principles-bg-values.jpg',
        'mission': 'images/principles-bg-mission.jpg',
        'vision': 'images/principles-bg-vision.jpg'
    };
    
    principleButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            const parentItem = this.closest('.principle-item');
            const principle = parentItem.getAttribute('data-principle');
            const isExpanded = parentItem.classList.contains('expanded');
            
            if (isExpanded) {
                // If clicking on already expanded item, collapse all
                principleItems.forEach(item => {
                    item.classList.remove('expanded');
                    item.classList.remove('collapsed');
                });
            } else {
                // Expand clicked item, collapse others
                principleItems.forEach(item => {
                    if (item === parentItem) {
                        item.classList.add('expanded');
                        item.classList.remove('collapsed');
                    } else {
                        item.classList.add('collapsed');
                        item.classList.remove('expanded');
                    }
                });
                
                // Change background image
                if (principlesSection && bgImages[principle]) {
                    principlesSection.style.backgroundImage = `url('${bgImages[principle]}')`;
                }
            }
        });
    });
}

// Initialize all functions when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeFAQ();
    initializeContactForm();
    initializeSmoothScroll();
    animateStats();
    initializePrinciplesTabs();
    
    console.log('Company page loaded successfully!');
});

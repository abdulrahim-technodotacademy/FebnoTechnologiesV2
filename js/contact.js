/* ================================
   Contact Page JavaScript
   Form Validation & FAQ Functionality
   ================================ */

// Initialize all functionality when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeContactForm();
    initializeFAQ();
    initializeSmoothScroll();
});

/* ================================
   Contact Form Validation
   ================================ */
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous error messages
        clearErrors();
        
        // Validate all fields
        const isValid = validateForm();
        
        if (isValid) {
            // Disable submit button
            const submitBtn = form.querySelector('.form-submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                showMessage('success', 'Thank you! Your message has been sent successfully. We\'ll get back to you shortly.');
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                
                // Scroll to message
                window.scrollTo({
                    top: form.offsetTop - 100,
                    behavior: 'smooth'
                });
            }, 1500);
        } else {
            showMessage('error', 'Please fix the errors below and try again.');
        }
    });
    
    // Real-time validation on blur
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        // Clear error on focus
        input.addEventListener('focus', function() {
            this.classList.remove('error');
            const errorMsg = this.parentElement.querySelector('.field-error');
            if (errorMsg) {
                errorMsg.classList.remove('show');
            }
        });
    });
}

// Validate entire form
function validateForm() {
    const form = document.getElementById('contactForm');
    let isValid = true;
    
    // Validate First Name
    const firstName = form.querySelector('#firstName');
    if (!validateField(firstName)) isValid = false;
    
    // Validate Last Name
    const lastName = form.querySelector('#lastName');
    if (!validateField(lastName)) isValid = false;
    
    // Validate Email
    const email = form.querySelector('#email');
    if (!validateField(email)) isValid = false;
    
    // Validate Phone (optional but format check if filled)
    const phone = form.querySelector('#phone');
    if (phone.value.trim() !== '') {
        if (!validateField(phone)) isValid = false;
    }
    
    // Validate Subject
    const subject = form.querySelector('#subject');
    if (!validateField(subject)) isValid = false;
    
    // Validate Message
    const message = form.querySelector('#message');
    if (!validateField(message)) isValid = false;
    
    return isValid;
}

// Validate individual field
function validateField(field) {
    const fieldType = field.type;
    const fieldValue = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';
    
    // Check if required field is empty
    if (field.hasAttribute('required') && fieldValue === '') {
        isValid = false;
        errorMessage = 'This field is required';
    }
    // Email validation
    else if (fieldType === 'email' && fieldValue !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(fieldValue)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    // Phone validation (basic international format)
    else if (fieldType === 'tel' && fieldValue !== '') {
        const phoneRegex = /^[\d\s\+\-\(\)]+$/;
        if (!phoneRegex.test(fieldValue) || fieldValue.length < 8) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    // Select validation
    else if (fieldType === 'select-one' && fieldValue === '') {
        isValid = false;
        errorMessage = 'Please select an option';
    }
    // Textarea minimum length
    else if (field.tagName === 'TEXTAREA' && fieldValue !== '' && fieldValue.length < 10) {
        isValid = false;
        errorMessage = 'Message must be at least 10 characters long';
    }
    
    // Show/hide error
    if (!isValid) {
        field.classList.add('error');
        showFieldError(field, errorMessage);
    } else {
        field.classList.remove('error');
        hideFieldError(field);
    }
    
    return isValid;
}

// Show field error message
function showFieldError(field, message) {
    let errorElement = field.parentElement.querySelector('.field-error');
    
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        field.parentElement.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

// Hide field error message
function hideFieldError(field) {
    const errorElement = field.parentElement.querySelector('.field-error');
    if (errorElement) {
        errorElement.classList.remove('show');
    }
}

// Clear all errors
function clearErrors() {
    const form = document.getElementById('contactForm');
    const errorFields = form.querySelectorAll('.error');
    const errorMessages = form.querySelectorAll('.field-error.show');
    
    errorFields.forEach(field => field.classList.remove('error'));
    errorMessages.forEach(msg => msg.classList.remove('show'));
    
    // Hide form message
    const formMessage = document.querySelector('.form-message');
    if (formMessage) {
        formMessage.classList.remove('show');
    }
}

// Show success/error message
function showMessage(type, message) {
    let messageElement = document.querySelector('.form-message');
    
    if (!messageElement) {
        messageElement = document.createElement('div');
        messageElement.className = 'form-message';
        const form = document.getElementById('contactForm');
        form.insertBefore(messageElement, form.firstChild);
    }
    
    messageElement.className = 'form-message ' + type;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    messageElement.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    messageElement.classList.add('show');
    
    // Auto-hide after 8 seconds
    setTimeout(() => {
        messageElement.classList.remove('show');
    }, 8000);
}

/* ================================
   FAQ Accordion Functionality
   ================================ */
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Toggle active class on clicked item
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

/* ================================
   Smooth Scroll Functionality
   ================================ */
function initializeSmoothScroll() {
    // Smooth scroll for hero button (already has onclick, but this is backup)
    const heroButton = document.querySelector('.contact-hero-button');
    if (heroButton) {
        heroButton.addEventListener('click', function() {
            const formSection = document.getElementById('contact-form-section');
            if (formSection) {
                const offsetTop = formSection.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                const offsetTop = targetElement.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ================================
   Scroll Animation for Cards
   ================================ */
// Intersection Observer for scroll animations (optional enhancement)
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

// Observe elements when they exist
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.contact-method-card, .office-card, .faq-item');
    
    animatedElements.forEach(element => {
        // Set initial state for animation
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        observer.observe(element);
    });
});

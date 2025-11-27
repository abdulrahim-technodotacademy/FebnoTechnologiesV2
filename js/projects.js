/**
 * Projects Page JavaScript
 * Handles tab switching, load more functionality, and smooth scrolling
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }

    // Tab Switching Functionality
    initializeTabs();

    // Load More Functionality
    initializeLoadMore();

    // Hero Button Smooth Scroll
    initializeHeroButton();
});

/**
 * Initialize Tab Switching
 */
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Hide all tab panes
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Show target tab pane
            const targetPane = document.getElementById(targetTab);
            if (targetPane) {
                targetPane.classList.add('active');

                // Refresh AOS animations for newly visible elements
                if (typeof AOS !== 'undefined') {
                    setTimeout(() => {
                        AOS.refresh();
                    }, 100);
                }
            }
        });
    });
}

/**
 * Initialize Load More Functionality
 */
function initializeLoadMore() {
    const loadMoreButtons = document.querySelectorAll('.load-more-btn');

    loadMoreButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            const tabPane = this.closest('.tab-pane');
            
            if (!tabPane) return;

            // Get all hidden project cards in this tab
            const hiddenProjects = tabPane.querySelectorAll('.project-card.hidden');
            
            // Number of projects to show at once (3 per row)
            const projectsToShow = 6;
            
            // Show next batch of projects
            let shown = 0;
            hiddenProjects.forEach((project, index) => {
                if (shown < projectsToShow) {
                    project.classList.remove('hidden');
                    
                    // Add AOS animation to newly shown projects
                    if (typeof AOS !== 'undefined') {
                        project.setAttribute('data-aos', 'fade-up');
                        project.setAttribute('data-aos-delay', (index * 100).toString());
                    }
                    
                    shown++;
                }
            });

            // Refresh AOS for newly visible elements
            if (typeof AOS !== 'undefined') {
                setTimeout(() => {
                    AOS.refresh();
                }, 100);
            }

            // Check if there are more hidden projects
            const remainingHidden = tabPane.querySelectorAll('.project-card.hidden');
            
            // Hide Load More button if no more projects to show
            if (remainingHidden.length === 0) {
                this.classList.add('hidden');
            }

            // Smooth scroll to the first newly revealed project
            if (shown > 0) {
                const firstNewProject = Array.from(tabPane.querySelectorAll('.project-card:not(.hidden)'))
                    .slice(-shown)[0];
                
                if (firstNewProject) {
                    setTimeout(() => {
                        const offset = 100; // Offset for fixed header
                        const elementPosition = firstNewProject.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - offset;

                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                    }, 150);
                }
            }
        });
    });
}

/**
 * Initialize Hero Button Smooth Scroll
 */
function initializeHeroButton() {
    const heroButton = document.querySelector('.projects-hero-button, .projects-hero-btn');
    
    if (heroButton) {
        heroButton.addEventListener('click', function() {
            const tabsSection = document.querySelector('.projects-tabs-section, .tabs-section');
            
            if (tabsSection) {
                const offset = 80; // Offset for fixed header
                const elementPosition = tabsSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
}

/**
 * Filter Projects (Optional - for future search/filter functionality)
 */
function filterProjects(searchTerm) {
    const allProjects = document.querySelectorAll('.project-card');
    const searchLower = searchTerm.toLowerCase();

    allProjects.forEach(project => {
        const title = project.querySelector('.project-title')?.textContent.toLowerCase() || '';
        const category = project.querySelector('.project-category')?.textContent.toLowerCase() || '';

        if (title.includes(searchLower) || category.includes(searchLower)) {
            project.style.display = 'block';
        } else {
            project.style.display = 'none';
        }
    });

    // Refresh AOS after filtering
    if (typeof AOS !== 'undefined') {
        setTimeout(() => {
            AOS.refresh();
        }, 100);
    }
}

/**
 * Initialize initial hidden state for Load More functionality
 * This function can be called to hide projects beyond the initial display count
 */
function initializeHiddenProjects() {
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabPanes.forEach(pane => {
        const projects = pane.querySelectorAll('.project-card');
        const initialDisplay = 6; // Show 6 projects initially (2 rows of 3)
        
        projects.forEach((project, index) => {
            if (index >= initialDisplay) {
                project.classList.add('hidden');
            }
        });
    });
}

// Call this if you want to hide projects on page load
// Uncomment the line below if needed
// initializeHiddenProjects();

/**
 * Keyboard Navigation for Tabs
 */
document.addEventListener('keydown', function(e) {
    const activeTab = document.querySelector('.tab-btn.active');
    
    if (!activeTab) return;
    
    const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
    const currentIndex = tabButtons.indexOf(activeTab);
    
    let nextIndex = -1;
    
    // Left Arrow - Previous Tab
    if (e.key === 'ArrowLeft') {
        e.preventDefault();
        nextIndex = currentIndex > 0 ? currentIndex - 1 : tabButtons.length - 1;
    }
    
    // Right Arrow - Next Tab
    if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextIndex = currentIndex < tabButtons.length - 1 ? currentIndex + 1 : 0;
    }
    
    if (nextIndex !== -1) {
        tabButtons[nextIndex].click();
        tabButtons[nextIndex].focus();
    }
});

/**
 * Handle External Links
 * Ensure all project links open in new tabs
 */
function initializeExternalLinks() {
    const projectLinks = document.querySelectorAll('.view-site-btn');
    
    projectLinks.forEach(link => {
        // Ensure target="_blank" and add rel="noopener noreferrer" for security
        if (!link.hasAttribute('target')) {
            link.setAttribute('target', '_blank');
        }
        if (!link.hasAttribute('rel')) {
            link.setAttribute('rel', 'noopener noreferrer');
        }
    });
}

// Initialize external links on page load
document.addEventListener('DOMContentLoaded', initializeExternalLinks);

/**
 * Analytics Tracking (Optional)
 * Track tab switches and project clicks
 */
function trackEvent(category, action, label) {
    // If Google Analytics is available
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
    
    // Console log for debugging
    console.log(`Event: ${category} - ${action} - ${label}`);
}

// Track tab switches
document.querySelectorAll('.tab-btn').forEach(button => {
    button.addEventListener('click', function() {
        const tabName = this.getAttribute('data-tab');
        trackEvent('Projects', 'Tab Switch', tabName);
    });
});

// Track project clicks
document.querySelectorAll('.view-site-btn').forEach(link => {
    link.addEventListener('click', function() {
        const projectTitle = this.closest('.project-card')?.querySelector('.project-title')?.textContent || 'Unknown';
        trackEvent('Projects', 'View Site Click', projectTitle);
    });
});

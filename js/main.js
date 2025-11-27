// Febno Technologies - Main JavaScript

// Division Data
const divisionsData = [
    {
        id: 0,
        title: 'Cloud and Security',
        subtitle: 'Secure & Scalable Solutions',
        slogan: 'Where Innovation Meets Protection',
        description: 'Comprehensive cloud infrastructure and security solutions that protect your digital assets while enabling seamless scalability and business growth.',
        imageSrc: 'images/divisions/cloud-security.png',
        bgImage: 'images/divisions/bg-cloud-security.jpg'
    },
    {
        id: 1,
        title: 'AI and Data Intelligence',
        subtitle: 'Intelligent Data Solutions',
        slogan: 'Turning Data into Intelligent Decisions',
        description: 'Harness the power of artificial intelligence and data analytics to transform your business with actionable insights and automated decision-making.',
        imageSrc: 'images/divisions/ai-data.png',
        bgImage: 'images/divisions/bg-ai-data.jpg'
    },
    {
        id: 2,
        title: 'Infrastructure & Managed Services',
        subtitle: 'Reliable IT Infrastructure',
        slogan: 'Building Resilient IT Ecosystems',
        description: 'End-to-end infrastructure management and support services ensuring optimal performance, reliability, and efficiency of your IT systems.',
        imageSrc: 'images/divisions/infrastructure.png',
        bgImage: 'images/divisions/bg-infrastructure.jpg'
    },
    {
        id: 3,
        title: 'ERP & Business Applications',
        subtitle: 'Enterprise Solutions',
        slogan: 'Integrate. Innovate. Accelerate.',
        description: 'Comprehensive ERP and business application solutions that streamline operations, improve productivity, and drive business transformation.',
        imageSrc: 'images/divisions/erp.png',
        bgImage: 'images/divisions/bg-erp.jpg'
    },
    {
        id: 4,
        title: 'Distribution & Product Ecosystem',
        subtitle: 'Strategic Distribution Network',
        slogan: 'Your Trusted Link in the Tech Ecosystem',
        description: 'Build and manage robust distribution channels and product ecosystems that connect your business with markets and customers worldwide.',
        imageSrc: 'images/divisions/distribution.png',
        bgImage: 'images/divisions/bg-distribution.jpg'
    },
    {
        id: 5,
        title: 'Global Sourcing Hub',
        subtitle: 'Worldwide Procurement Excellence',
        slogan: 'Smart Sourcing. Global Reach.',
        description: 'Strategic global sourcing solutions providing access to best-in-class products, technologies, and services from around the world.',
        imageSrc: 'images/divisions/global-sourcing.png',
        bgImage: 'images/divisions/bg-global-sourcing.jpg'
    }
];

// Partnership Data
const partnershipsData = [
    {
        id: 0,
        name: 'Microsoft Gold Partner',
        heading: 'Empowering Digital Transformation',
        subheading: 'Leading Enterprise Cloud Solutions with Microsoft Technologies',
        description: 'Partner with industry leaders to deliver cutting-edge Microsoft technology solutions. Our expertise spans cloud infrastructure, enterprise software development, and comprehensive digital transformation initiatives. We provide scalable, secure, and innovative solutions that help businesses maximize their Microsoft investment and achieve their strategic goals through proven methodologies and best practices.',
        logoSrc: 'images/partnerships/microsoft.png'
    },
    {
        id: 1,
        name: 'Google Cloud Partner',
        heading: 'Innovate with Cloud Excellence',
        subheading: 'Transforming Business with Google Cloud Platform',
        description: 'Harness the power of Google Cloud Platform to drive innovation and modernize your business operations. Our certified experts deliver comprehensive cloud solutions leveraging Google\'s advanced infrastructure, AI capabilities, and data analytics tools. From migration to optimization, we help organizations achieve enhanced scalability, improved performance, and reduced operational costs through intelligent cloud adoption strategies.',
        logoSrc: 'images/partnerships/google-cloud.png'
    },
    {
        id: 2,
        name: 'AWS Partner Network',
        heading: 'Building the Future on AWS',
        subheading: 'Comprehensive Cloud Infrastructure and Solutions',
        description: 'Navigate your cloud journey with confidence through our AWS expertise. We design, deploy, and manage robust cloud infrastructures that scale with your business. Our services encompass infrastructure optimization, security implementation, application modernization, and managed services. Leverage the world\'s most comprehensive cloud platform to innovate faster, reduce costs, and improve business agility.',
        logoSrc: 'images/partnerships/aws-partner.png'
    },
    {
        id: 3,
        name: 'Zoho Authorise Partner',
        heading: 'Streamline Business Operations',
        subheading: 'Comprehensive Business Applications Suite',
        description: 'Transform your business processes with Zoho\'s powerful suite of integrated applications. Our expertise in implementation, customization, and integration helps organizations streamline operations, boost productivity, and enhance customer relationships. From CRM to finance, HR to project management, we deliver tailored solutions that grow with your business and provide seamless collaboration across departments.',
        logoSrc: 'images/partnerships/zoho.png'
    },
    {
        id: 4,
        name: 'Odoo Partner',
        heading: 'Complete Business Management',
        subheading: 'Integrated ERP Solutions for Modern Enterprises',
        description: 'Optimize your entire business with Odoo\'s comprehensive ERP platform. Our certified consultants provide end-to-end services including implementation, customization, training, and support. Manage everything from sales and inventory to accounting and manufacturing in one unified system. Experience improved efficiency, better visibility, and data-driven decision making with flexible, scalable ERP solutions tailored to your industry needs.',
        logoSrc: 'images/partnerships/odoo.png'
    },
    {
        id: 5,
        name: 'TechnoStore360',
        heading: 'Your Technology Marketplace',
        subheading: 'Empowering Diversity in Tech',
        description: 'Connect with the latest technology products and solutions through our comprehensive distribution platform. We bridge the gap between global technology vendors and businesses, offering a curated selection of cutting-edge hardware, software, and services. Our platform simplifies procurement, ensures competitive pricing, and provides expert guidance to help you find the perfect technology solutions for your unique business requirements.',
        logoSrc: 'images/partnerships/technostore-partner.png'
    },
    {
        id: 6,
        name: 'SaaSOrder',
        heading: 'Unlock the full potential of B2B Commerce',
        subheading: 'A platform for Transforming Transactions, and Empowering Trade',
        description: 'Deliver an intuitive shopping experience that saves your customers time and money by making it easier to find and purchase the perfect solutions. Effortlessly customize your marketplace\'s branding and layout with a range of configurable options and developer tools. Whether coding a theme or using drag-and-drop features for quick adjustments, you can create a storefront that is uniquely yours.',
        logoSrc: 'images/partnerships/saasorder.png'
    },
    {
        id: 7,
        name: 'Febno Cloud',
        heading: 'Cloud Excellence Delivered',
        subheading: 'Enterprise-Grade Infrastructure for Digital Success',
        description: 'Experience next-generation cloud infrastructure designed specifically for enterprise needs. Our cloud platform combines cutting-edge technology with robust security, ensuring your applications run smoothly at any scale. From compute and storage to networking and databases, we provide comprehensive cloud services with 99.9% uptime guarantee, advanced monitoring, automated backups, and 24/7 expert support to power your digital transformation journey.',
        logoSrc: 'images/partnerships/febno-cloud.png'
    }
];

// Initialize Division Interactions
function initializeDivisions() {
    const divisionCards = document.querySelectorAll('.division-card');
    const detailsContent = document.querySelector('.division-details-content');
    const detailsImage = document.querySelector('.division-image-inner');

    divisionCards.forEach((card) => {
        card.addEventListener('click', function() {
            // Remove active class from all cards
            divisionCards.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked card
            this.classList.add('active');
            
            // Get division index from data attribute
            const divisionIndex = parseInt(this.getAttribute('data-division'));
            const division = divisionsData[divisionIndex];
            
            if (division && detailsContent) {
                // Update content with fade effect
                detailsContent.style.opacity = '0';
                
                setTimeout(() => {
                    detailsContent.innerHTML = `
                        <h2 class="division-details-title">${division.title}</h2>
                        <h3 class="division-details-subtitle">${division.subtitle}</h3>
                        <p class="division-details-description">${division.description}</p>
                    `;
                    detailsContent.style.opacity = '1';
                }, 200);
                
                // Update background image with fade effect
                if (detailsImage && division.bgImage) {
                    detailsImage.style.opacity = '0';
                    
                    setTimeout(() => {
                        detailsImage.style.backgroundImage = `url('${division.bgImage}')`;
                        detailsImage.style.opacity = '1';
                    }, 200);
                }
            }
        });
    });

    // Don't activate any division by default - let them all start in normal state
}

// Initialize Partnership Interactions
function initializePartnerships() {
    const partnershipCards = document.querySelectorAll('.partnership-card');
    const partnershipDetails = document.querySelector('.partnership-details');

    partnershipCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            const partnership = partnershipsData[index];
            
            if (partnership && partnershipDetails) {
                // Update content immediately without fade
                partnershipDetails.innerHTML = `
                    <img src="${partnership.logoSrc}" class="partnership-details-logo" alt="${partnership.name}">
                    <div class="partnership-details-content">
                        <h2 class="partnership-details-title">${partnership.heading}</h2>
                        <p class="partnership-details-subtitle">${partnership.subheading}</p>
                    </div>
                    <div class="partnership-divider"></div>
                    <div class="partnership-details-description-wrapper">
                        <p class="partnership-details-description">${partnership.description}</p>
                    </div>
                `;
            }
        });
    });

    // Show first partnership by default
    if (partnershipCards.length > 0) {
        partnershipCards[0].click();
    }
}

// Smooth Scroll for Navigation
function initializeSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Form Submission Handler
function initializeContactForm() {
    const form = document.querySelector('.contact-form-wrapper');
    const submitButton = document.querySelector('.contact-submit');
    
    if (submitButton) {
        submitButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get form values
            const nameInput = document.querySelector('input[placeholder="Name"]');
            const phoneInput = document.querySelector('input[placeholder="Phone"]');
            const emailInput = document.querySelector('input[placeholder="Email"]');
            const messageInput = document.querySelector('textarea[placeholder="Write a Message"]');
            
            // Simple validation
            if (nameInput && nameInput.value.trim() === '') {
                alert('Please enter your name');
                nameInput.focus();
                return;
            }
            
            if (phoneInput && phoneInput.value.trim() === '') {
                alert('Please enter your phone number');
                phoneInput.focus();
                return;
            }
            
            if (emailInput && emailInput.value.trim() === '') {
                alert('Please enter your email');
                emailInput.focus();
                return;
            }
            
            if (messageInput && messageInput.value.trim() === '') {
                alert('Please enter your message');
                messageInput.focus();
                return;
            }
            
            // Success message
            alert('Thank you for your message! We will contact you soon.');
            
            // Reset form
            if (nameInput) nameInput.value = '';
            if (phoneInput) phoneInput.value = '';
            if (emailInput) emailInput.value = '';
            if (messageInput) messageInput.value = '';
        });
    }
}

// Mobile Menu Toggle
function initializeMobileMenu() {
    const menuButton = document.querySelector('.nav-menu-button');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const closeButton = document.querySelector('.mobile-menu-close');
    const mobileMenuItems = document.querySelectorAll('.mobile-menu-item');
    const mobileMenuSubLinks = document.querySelectorAll('.mobile-menu-sub-link');
    const singleLinks = document.querySelectorAll('.mobile-menu-single-link');
    
    // Open mobile menu
    if (menuButton && mobileMenuOverlay) {
        menuButton.addEventListener('click', function() {
            mobileMenuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    }
    
    // Close mobile menu
    if (closeButton && mobileMenuOverlay) {
        closeButton.addEventListener('click', function() {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
            // Close all dropdowns
            mobileMenuItems.forEach(item => item.classList.remove('active'));
        });
    }
    
    // Close menu when clicking on overlay background
    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', function(e) {
            if (e.target === mobileMenuOverlay) {
                mobileMenuOverlay.classList.remove('active');
                document.body.style.overflow = '';
                // Close all dropdowns
                mobileMenuItems.forEach(item => item.classList.remove('active'));
            }
        });
    }
    
    // Toggle accordion dropdowns
    mobileMenuItems.forEach(item => {
        const mainLink = item.querySelector('.mobile-menu-main-link');
        
        if (mainLink && !mainLink.classList.contains('mobile-menu-single-link')) {
            mainLink.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Toggle current item
                item.classList.toggle('active');
                
                // Optional: Close other items (accordion behavior)
                // mobileMenuItems.forEach(otherItem => {
                //     if (otherItem !== item) {
                //         otherItem.classList.remove('active');
                //     }
                // });
            });
        }
    });
    
    // Close menu when clicking on a sub-link
    mobileMenuSubLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
            mobileMenuItems.forEach(item => item.classList.remove('active'));
        });
    });
    
    // Close menu when clicking on single link (Contact Us)
    singleLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Initialize all features when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeDivisions();
    initializePartnerships();
    initializeSmoothScroll();
    initializeContactForm();
    initializeMobileMenu();
    
    console.log('Febno Technologies website loaded successfully!');
});

// Handle image loading errors
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Hide broken images or show placeholder
            if (!this.classList.contains('service-icon') && 
                !this.classList.contains('division-icon') && 
                !this.classList.contains('partnership-card')) {
                this.style.display = 'none';
            }
        });
    });
});

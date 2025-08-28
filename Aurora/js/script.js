/**
 * Aurora Portfolio Template - Main JavaScript File
 * Features: Portfolio filtering, smooth scrolling, dark mode toggle, 
 * mobile navigation, scroll animations, and Aurora effects
 */

(function() {
    'use strict';

    // ===== DOM ELEMENTS =====
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav__link');
    const themeToggle = document.getElementById('theme-toggle');
    const scrollTopBtn = document.getElementById('scroll-top');
    const portfolioFilters = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio__item');
    const contactForm = document.getElementById('contact-form');
    const header = document.getElementById('header');

    // ===== MOBILE NAVIGATION =====
    /**
     * Show mobile navigation menu
     */
    function showMenu() {
        if (navMenu) {
            navMenu.classList.add('show-menu');
            document.body.style.overflow = 'hidden';
        }
    }

    /**
     * Hide mobile navigation menu
     */
    function hideMenu() {
        if (navMenu) {
            navMenu.classList.remove('show-menu');
            document.body.style.overflow = 'unset';
        }
    }

    // Mobile menu toggle event listeners
    if (navToggle) {
        navToggle.addEventListener('click', showMenu);
    }

    if (navClose) {
        navClose.addEventListener('click', hideMenu);
    }

    // Close menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', hideMenu);
    });

    // ===== SMOOTH SCROLLING =====
    /**
     * Smooth scroll to target section
     * @param {string} targetId - The ID of the target section
     */
    function smoothScrollTo(targetId) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    // Add smooth scrolling to all navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                smoothScrollTo(href);
            }
        });
    });

    // Smooth scroll for hero scroll button
    const heroScrollLink = document.querySelector('.hero__scroll-link');
    if (heroScrollLink) {
        heroScrollLink.addEventListener('click', (e) => {
            e.preventDefault();
            smoothScrollTo('#portfolio');
        });
    }

    // Smooth scroll for CTA buttons
    const ctaButtons = document.querySelectorAll('a[href^="#"]');
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const href = btn.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                smoothScrollTo(href);
            }
        });
    });

    // ===== ACTIVE NAVIGATION LINK =====
    /**
     * Update active navigation link based on scroll position
     */
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY + 100;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active-link'));
                if (navLink) {
                    navLink.classList.add('active-link');
                }
            }
        });
    }

    // ===== DARK MODE TOGGLE =====
    /**
     * Initialize theme based on user preference or system preference
     */
    function initializeTheme() {
        const savedTheme = localStorage.getItem('aurora-theme');
        const systemTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        const currentTheme = savedTheme || systemTheme;
        
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateThemeIcon(currentTheme);
    }

    /**
     * Toggle between dark and light themes
     */
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('aurora-theme', newTheme);
        updateThemeIcon(newTheme);
    }

    /**
     * Update theme toggle icon
     * @param {string} theme - Current theme ('light' or 'dark')
     */
    function updateThemeIcon(theme) {
        const icon = themeToggle?.querySelector('i');
        if (icon) {
            icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        }
    }

    // Theme toggle event listener
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // ===== PORTFOLIO FILTERING =====
    /**
     * Filter portfolio items by category
     * @param {string} category - The category to filter by
     */
    function filterPortfolio(category) {
        portfolioItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            
            if (category === 'all' || itemCategory === category) {
                item.classList.remove('hide');
                item.classList.add('show');
            } else {
                item.classList.remove('show');
                item.classList.add('hide');
            }
        });
    }

    // Portfolio filter event listeners
    portfolioFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            // Remove active class from all filters
            portfolioFilters.forEach(f => f.classList.remove('active'));
            
            // Add active class to clicked filter
            filter.classList.add('active');
            
            // Filter portfolio items
            const category = filter.getAttribute('data-filter');
            filterPortfolio(category);
        });
    });

    // ===== SCROLL ANIMATIONS =====
    /**
     * Animate elements when they come into view
     */
    function animateOnScroll() {
        const animatedElements = document.querySelectorAll('.scroll-animation');
        
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('animate');
            }
        });
    }

    // ===== HEADER SCROLL EFFECT =====
    /**
     * Add scroll effect to header
     */
    function handleHeaderScroll() {
        if (!header) return;
        
        if (window.scrollY > 100) {
            header.style.background = 'rgba(16, 20, 41, 0.98)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.background = 'rgba(16, 20, 41, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        }
    }

    // ===== SCROLL TO TOP BUTTON =====
    /**
     * Show/hide scroll to top button
     */
    function handleScrollTopButton() {
        if (!scrollTopBtn) return;
        
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    }

    // Scroll to top functionality
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ===== CONTACT FORM HANDLING =====
    /**
     * Handle contact form submission
     * @param {Event} e - Form submit event
     */
    function handleContactForm(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        contactForm.reset();
    }

    /**
     * Validate email address
     * @param {string} email - Email to validate
     * @returns {boolean} - Whether email is valid
     */
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Show notification message
     * @param {string} message - Notification message
     * @param {string} type - Notification type ('success' or 'error')
     */
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification__content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification__close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Add styles for notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'var(--secondary-color)' : 'var(--accent-color)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            min-width: 300px;
            animation: slideInRight 0.3s ease;
        `;
        
        // Add notification to DOM
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification__close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                notification.remove();
            });
        }
    }

    // Contact form event listener
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // ===== SCROLL EVENT HANDLER =====
    function handleScroll() {
        updateActiveNavLink();
        handleHeaderScroll();
        handleScrollTopButton();
        animateOnScroll();
    }

    // ===== INITIALIZE SKILLS ANIMATION =====
    /**
     * Animate skill bars when they come into view
     */
    function initializeSkillsAnimation() {
        const skillBars = document.querySelectorAll('.skill__progress');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skillBar = entry.target;
                    const width = skillBar.style.width;
                    skillBar.style.width = '0';
                    setTimeout(() => {
                        skillBar.style.width = width;
                    }, 200);
                }
            });
        });
        
        skillBars.forEach(bar => observer.observe(bar));
    }

    // ===== LAZY LOADING FOR IMAGES =====
    /**
     * Initialize lazy loading for images
     */
    function initializeLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }

    // ===== PARALLAX EFFECT =====
    /**
     * Add subtle parallax effect to hero section
     */
    function handleParallax() {
        const heroSection = document.querySelector('.hero');
        if (!heroSection) return;
        
        const scrolled = window.scrollY;
        const parallaxSpeed = 0.5;
        
        heroSection.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }

    // ===== EVENT LISTENERS =====
    
    // Scroll events
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', handleParallax);
    
    // Resize event
    window.addEventListener('resize', () => {
        // Close mobile menu on resize
        if (window.innerWidth > 768) {
            hideMenu();
        }
    });

    // ===== INITIALIZATION =====
    /**
     * Initialize all components when DOM is loaded
     */
    function init() {
        // Initialize theme
        initializeTheme();
        
        // Initialize scroll animations
        animateOnScroll();
        
        // Initialize skills animation
        initializeSkillsAnimation();
        
        // Initialize lazy loading
        initializeLazyLoading();
        
        // Initialize portfolio filter (show all items by default)
        filterPortfolio('all');
        
        // Add scroll animation class to elements
        const elementsToAnimate = document.querySelectorAll('.portfolio__item, .about__container, .blog__post, .contact__container');
        elementsToAnimate.forEach(element => {
            element.classList.add('scroll-animation');
        });
        
        console.log('Aurora Portfolio Template initialized successfully! 🌟');
    }

    // Initialize when DOM is loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Add CSS animation for notifications
    const notificationStyles = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .notification__content {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .notification__close {
            background: none;
            border: none;
            color: inherit;
            cursor: pointer;
            font-size: 1.2rem;
            opacity: 0.8;
            transition: opacity 0.2s ease;
        }
        
        .notification__close:hover {
            opacity: 1;
        }
    `;
    
    // Inject notification styles
    const styleSheet = document.createElement('style');
    styleSheet.textContent = notificationStyles;
    document.head.appendChild(styleSheet);

})();
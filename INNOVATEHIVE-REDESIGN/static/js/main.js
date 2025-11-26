/**
 * InnovateHive Website - Main JavaScript
 * Modern, accessible, and performant interactions
 */

// Utility functions
const utils = {
    // Throttle function for performance optimization
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    },

    // Debounce function for input events
    debounce(func, delay) {
        let debounceTimer;
        return function() {
            const context = this;
            const args = arguments;
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => func.apply(context, args), delay);
        }
    },

    // Check if element is in viewport
    isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    // Animate number counting
    animateNumber(element, start, end, duration) {
        if (start === end) return;
        const range = end - start;
        const minTimer = 50;
        let stepTime = Math.abs(Math.floor(duration / range));
        stepTime = Math.max(stepTime, minTimer);
        const startTime = new Date().getTime();
        const endTime = startTime + duration;
        let timer;

        function run() {
            const now = new Date().getTime();
            const remaining = Math.max((endTime - now) / duration, 0);
            const value = Math.round(end - (remaining * range));
            element.textContent = value + (end === 99 ? '%' : end === 24 ? '/7' : '+');
            if (value === end) {
                clearInterval(timer);
            }
        }

        timer = setInterval(run, stepTime);
        run();
    },

    // Generate unique ID
    generateId() {
        return 'id-' + Math.random().toString(36).substr(2, 9);
    }
};

// Navigation functionality
const navigation = {
    init() {
        this.setupStickyNav();
        this.setupMobileNav();
        this.setupSmoothScroll();
        this.setupActiveNavigation();
    },

    setupStickyNav() {
        const navbar = document.getElementById('mainNavbar');
        if (!navbar) return;

        const handleScroll = utils.throttle(() => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }, 100);

        window.addEventListener('scroll', handleScroll);
    },

    setupMobileNav() {
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        
        if (!navbarToggler || !navbarCollapse) return;

        // Close mobile nav when clicking on a link
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            });
        });

        // Close mobile nav when clicking outside
        document.addEventListener('click', (e) => {
            if (!navbarCollapse.contains(e.target) && !navbarToggler.contains(e.target)) {
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            }
        });
    },

    setupSmoothScroll() {
        const scrollLinks = document.querySelectorAll('a[href^="#"]');
        
        scrollLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offsetTop = target.offsetTop - 80; // Account for fixed nav
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });

                    // Update URL without scrolling
                    history.pushState(null, null, href);
                }
            });
        });
    },

    setupActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

        const handleScroll = utils.throttle(() => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                if (window.scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').includes(current)) {
                    link.classList.add('active');
                }
            });
        }, 100);

        window.addEventListener('scroll', handleScroll);
    }
};

// Back to top functionality
const backToTop = {
    init() {
        this.createButton();
        this.setupScroll();
    },

    createButton() {
        const button = document.getElementById('backToTop');
        if (!button) return;

        button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    },

    setupScroll() {
        const button = document.getElementById('backToTop');
        if (!button) return;

        const handleScroll = utils.throttle(() => {
            if (window.scrollY > 300) {
                button.classList.add('show');
            } else {
                button.classList.remove('show');
            }
        }, 100);

        window.addEventListener('scroll', handleScroll);
    }
};

// Form handling
const forms = {
    init() {
        this.setupContactForm();
        this.setupNewsletterForm();
        this.setupFormValidation();
    },

    setupContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            if (!this.validateForm(form)) {
                e.preventDefault();
                return;
            }

            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Sending...';
            submitButton.disabled = true;

            // Form will submit naturally, but we provide visual feedback
            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            }, 3000);
        });
    },

    setupNewsletterForm() {
        const form = document.getElementById('newsletterForm');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = document.getElementById('newsletterEmail').value;
            const button = form.querySelector('button[type="submit"]');
            const originalText = button.innerHTML;
            
            if (!this.isValidEmail(email)) {
                this.showFormMessage(form, 'Please enter a valid email address.', 'error');
                return;
            }

            button.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Subscribing...';
            button.disabled = true;

            try {
                const response = await fetch('/api/newsletter', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email })
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    this.showFormMessage(form, data.message, 'success');
                    form.reset();
                } else {
                    throw new Error(data.message || 'Subscription failed');
                }
            } catch (error) {
                this.showFormMessage(form, error.message, 'error');
            } finally {
                button.innerHTML = originalText;
                button.disabled = false;
            }
        });
    },

    setupFormValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });

                input.addEventListener('input', utils.debounce(() => {
                    this.validateField(input);
                }, 500));
            });
        });
    },

    validateForm(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    },

    validateField(field) {
        const value = field.value.trim();
        const type = field.type;
        let isValid = true;
        let message = '';

        // Remove existing validation classes
        field.classList.remove('is-valid', 'is-invalid');

        // Required validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            message = 'This field is required.';
        }

        // Email validation
        if (type === 'email' && value && !this.isValidEmail(value)) {
            isValid = false;
            message = 'Please enter a valid email address.';
        }

        // Apply validation classes
        field.classList.add(isValid ? 'is-valid' : 'is-invalid');

        // Show/hide validation message
        this.showFieldMessage(field, message, isValid ? 'success' : 'error');

        return isValid;
    },

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    showFormMessage(form, message, type) {
        // Remove existing messages
        const existingMessage = form.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message alert alert-${type === 'error' ? 'danger' : 'success'} mt-3`;
        messageDiv.innerHTML = `
            <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : 'check-circle'}" aria-hidden="true"></i>
            ${message}
        `;

        form.appendChild(messageDiv);

        // Auto remove after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    },

    showFieldMessage(field, message, type) {
        const feedbackElement = field.parentNode.querySelector('.invalid-feedback, .valid-feedback');
        
        if (feedbackElement) {
            feedbackElement.remove();
        }

        if (message) {
            const feedback = document.createElement('div');
            feedback.className = type === 'error' ? 'invalid-feedback' : 'valid-feedback';
            feedback.textContent = message;
            feedback.style.display = 'block';
            field.parentNode.appendChild(feedback);
        }
    }
};

// Animation and scroll effects
const animations = {
    init() {
        this.setupCounterAnimation();
        this.setupParallaxEffect();
        this.setupLoadingAnimations();
    },

    setupCounterAnimation() {
        const statNumbers = document.querySelectorAll('.stat-number[data-count]');
        if (statNumbers.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const targetValue = parseInt(element.dataset.count);
                    utils.animateNumber(element, 0, targetValue, 2000);
                    observer.unobserve(element);
                }
            });
        }, {
            threshold: 0.5,
            rootMargin: '0px'
        });

        statNumbers.forEach(stat => observer.observe(stat));
    },

    setupParallaxEffect() {
        const parallaxElements = document.querySelectorAll('.hero-background');
        if (parallaxElements.length === 0) return;

        const handleScroll = utils.throttle(() => {
            const scrolled = window.pageYOffset;
            parallaxElements.forEach(element => {
                const rate = scrolled * -0.5;
                element.style.transform = `translate3d(0, ${rate}px, 0)`;
            });
        }, 16); // ~60fps

        window.addEventListener('scroll', handleScroll);
    },

    setupLoadingAnimations() {
        // Add loading animations to images
        const images = document.querySelectorAll('img[data-aos]');
        
        images.forEach(img => {
            img.addEventListener('load', () => {
                img.classList.add('loaded');
            });

            if (img.complete) {
                img.classList.add('loaded');
            }
        });
    }
};

// Performance optimizations
const performance = {
    init() {
        this.lazyLoadImages();
        this.preloadCriticalResources();
        this.setupServiceWorker();
    },

    lazyLoadImages() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src || img.src;
            });
        }
    },

    preloadCriticalResources() {
        // Preload critical fonts
        const fontPreloads = [
            'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap',
            'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap'
        ];

        fontPreloads.forEach(href => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'style';
            link.href = href;
            document.head.appendChild(link);
        });
    },

    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => {
                        console.log('SW registered: ', registration);
                    })
                    .catch(registrationError => {
                        console.log('SW registration failed: ', registrationError);
                    });
            });
        }
    }
};

// Accessibility enhancements
const accessibility = {
    init() {
        this.setupKeyboardNavigation();
        this.setupFocusManagement();
        this.setupAriaLabels();
        this.setupScreenReaderSupport();
    },

    setupKeyboardNavigation() {
        // Enhanced tab navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('using-keyboard');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('using-keyboard');
        });

        // Escape key handlers
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                // Close mobile menu
                const navbarCollapse = document.querySelector('.navbar-collapse.show');
                if (navbarCollapse) {
                    const navbarToggler = document.querySelector('.navbar-toggler');
                    navbarToggler?.click();
                }

                // Close any open modals or overlays
                const activeModals = document.querySelectorAll('.modal.show');
                activeModals.forEach(modal => {
                    const closeButton = modal.querySelector('[data-bs-dismiss="modal"]');
                    closeButton?.click();
                });
            }
        });
    },

    setupFocusManagement() {
        // Skip to main content
        const skipLink = document.querySelector('.sr-only-focusable');
        if (skipLink) {
            skipLink.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(skipLink.getAttribute('href'));
                if (target) {
                    target.focus();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }

        // Focus management for carousel
        const carousel = document.querySelector('#testimonialsCarousel');
        if (carousel) {
            carousel.addEventListener('slide.bs.carousel', () => {
                const activeSlide = carousel.querySelector('.carousel-item.active');
                if (activeSlide) {
                    activeSlide.focus();
                }
            });
        }
    },

    setupAriaLabels() {
        // Dynamic aria-labels for interactive elements
        const interactiveElements = document.querySelectorAll('[data-dynamic-aria]');
        
        interactiveElements.forEach(element => {
            const updateAria = () => {
                const label = element.dataset.dynamicAria;
                element.setAttribute('aria-label', label);
            };
            
            updateAria();
            element.addEventListener('change', updateAria);
        });
    },

    setupScreenReaderSupport() {
        // Announce page changes to screen readers
        const announceToScreenReader = (message) => {
            const announcement = document.createElement('div');
            announcement.setAttribute('aria-live', 'polite');
            announcement.setAttribute('aria-atomic', 'true');
            announcement.style.position = 'absolute';
            announcement.style.left = '-10000px';
            announcement.style.width = '1px';
            announcement.style.height = '1px';
            announcement.style.overflow = 'hidden';
            announcement.textContent = message;
            
            document.body.appendChild(announcement);
            
            setTimeout(() => {
                document.body.removeChild(announcement);
            }, 1000);
        };

        // Announce successful form submissions
        document.addEventListener('form-success', (e) => {
            announceToScreenReader(e.detail.message || 'Form submitted successfully');
        });

        // Announce navigation changes
        window.addEventListener('popstate', () => {
            const currentPage = document.title;
            announceToScreenReader(`Navigated to ${currentPage}`);
        });
    }
};

// Theme and user preferences
const preferences = {
    init() {
        this.setupReducedMotion();
        this.setupHighContrast();
        this.setupDarkMode();
    },

    setupReducedMotion() {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        const handleReducedMotion = (mediaQuery) => {
            if (mediaQuery.matches) {
                document.body.classList.add('reduce-motion');
                // Disable AOS animations
                if (window.AOS) {
                    AOS.init({ disable: true });
                }
            } else {
                document.body.classList.remove('reduce-motion');
                // Re-enable AOS animations
                if (window.AOS) {
                    AOS.init({ disable: false });
                }
            }
        };

        mediaQuery.addListener(handleReducedMotion);
        handleReducedMotion(mediaQuery);
    },

    setupHighContrast() {
        const mediaQuery = window.matchMedia('(prefers-contrast: high)');
        
        const handleHighContrast = (mediaQuery) => {
            document.body.classList.toggle('high-contrast', mediaQuery.matches);
        };

        mediaQuery.addListener(handleHighContrast);
        handleHighContrast(mediaQuery);
    },

    setupDarkMode() {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        
        const handleDarkMode = (mediaQuery) => {
            document.body.classList.toggle('dark-mode', mediaQuery.matches);
        };

        mediaQuery.addListener(handleDarkMode);
        handleDarkMode(mediaQuery);
    }
};

// Error handling and monitoring
const errorHandler = {
    init() {
        this.setupGlobalErrorHandler();
        this.setupFormErrorHandling();
    },

    setupGlobalErrorHandler() {
        window.addEventListener('error', (event) => {
            console.error('Global error:', event.error);
            // Log to analytics or error reporting service
            this.logError(event.error, 'javascript_error');
        });

        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            this.logError(event.reason, 'promise_rejection');
        });
    },

    setupFormErrorHandling() {
        document.addEventListener('submit', (e) => {
            const form = e.target;
            if (form.tagName !== 'FORM') return;

            form.addEventListener('error', (errorEvent) => {
                this.logError(errorEvent.detail, 'form_error');
            });
        });
    },

    logError(error, type) {
        // In production, send to error reporting service
        const errorData = {
            message: error.message || error,
            type: type,
            url: window.location.href,
            userAgent: navigator.userAgent,
            timestamp: new Date().toISOString()
        };

        // Console log for development
        console.error('Error logged:', errorData);

        // Send to analytics or error reporting service
        // Example: sendToErrorService(errorData);
    }
};

// Main initialization
const app = {
    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeModules());
        } else {
            this.initializeModules();
        }
    },

    initializeModules() {
        try {
            // Initialize core modules
            navigation.init();
            backToTop.init();
            forms.init();
            accessibility.init();
            preferences.init();
            errorHandler.init();

            // Initialize performance optimizations
            performance.init();

            // Initialize animations after AOS is loaded
            if (window.AOS) {
                AOS.init({
                    duration: 800,
                    easing: 'ease-in-out',
                    once: true,
                    offset: 100,
                    disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                });
            }

            animations.init();

            // Mark app as initialized
            document.body.classList.add('app-initialized');
            
            // Dispatch custom event for other scripts
            document.dispatchEvent(new CustomEvent('app:initialized'));

            console.log('InnovateHive app initialized successfully');
        } catch (error) {
            console.error('Error initializing app:', error);
            errorHandler.logError(error, 'initialization_error');
        }
    }
};

// Theme Management System
const themeManager = {
    init() {
        this.setupThemeToggle();
        this.loadSavedTheme();
    },

    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
    },

    loadSavedTheme() {
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme) {
            this.setTheme(savedTheme);
        } else {
            // Default to user's system preference, or light if no preference
            this.setTheme(prefersDark ? 'dark' : 'light');
        }
    },

    toggleTheme() {
        const currentTheme = this.getCurrentTheme();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    },

    setTheme(theme) {
        // Remove existing theme classes
        document.body.classList.remove('dark-theme', 'light-theme');
        
        // Add new theme class (only add dark-theme, light is default)
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
        }
        
        localStorage.setItem('theme', theme);
        this.updateThemeIcons(theme);
        
        // Announce theme change for screen readers
        this.announceThemeChange(theme);
    },

    getCurrentTheme() {
        return document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    },

    updateThemeIcons(theme) {
        const lightIcon = document.getElementById('lightIcon');
        const darkIcon = document.getElementById('darkIcon');
        
        // The CSS handles the icon visibility based on body class
        // Just update aria-label for accessibility
        const toggle = document.getElementById('themeToggle');
        if (toggle) {
            toggle.setAttribute('aria-label', 
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            );
        }
    },

    announceThemeChange(theme) {
        // Create a temporary element for screen reader announcement
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = `Theme changed to ${theme} mode`;
        
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
};

// Initialize the app
app.init();

// Initialize theme manager
themeManager.init();

// Export for external use
window.InnovateHive = {
    utils,
    navigation,
    forms,
    animations,
    accessibility,
    preferences,
    themeManager
};
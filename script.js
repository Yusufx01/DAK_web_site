// Optimize DOM queries with caching
const DOM = {
    hamburger: document.getElementById('hamburger'),
    navMenu: document.getElementById('navMenu'),
    header: document.querySelector('.header'),
    navLinks: document.querySelectorAll('.nav-link'),
    sections: document.querySelectorAll('section[id]'),
    statNumbers: document.querySelectorAll('.stat-number'),
    fadeElements: document.querySelectorAll('.service-card, .project-card, .info-card'),
    contactForm: document.getElementById('contactForm'),
    hero: document.querySelector('.hero')
};

// Mobile Menu Toggle
DOM.hamburger?.addEventListener('click', () => {
    DOM.navMenu.classList.toggle('active');
    DOM.hamburger.classList.toggle('active');
}, { passive: true });

// Close mobile menu when clicking on a link
DOM.navLinks.forEach(link => {
    link.addEventListener('click', () => {
        DOM.navMenu.classList.remove('active');
        DOM.hamburger.classList.remove('active');
    }, { passive: true });
});

// Utility: Debounce function for performance
const debounce = (func, wait = 10) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Utility: Request Animation Frame throttle
const throttle = (func) => {
    let ticking = false;
    return function(...args) {
        if (!ticking) {
            requestAnimationFrame(() => {
                func.apply(this, args);
                ticking = false;
            });
            ticking = true;
        }
    };
};

// Active Navigation Link on Scroll (Optimized)
const activateNavLink = throttle(() => {
    const scrollY = window.pageYOffset;

    DOM.sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
});

window.addEventListener('scroll', activateNavLink, { passive: true });

// Header Background on Scroll (Optimized)
const handleHeaderScroll = throttle(() => {
    if (window.pageYOffset > 100) {
        DOM.header.style.background = 'rgba(255, 255, 255, 0.98)';
        DOM.header.style.backdropFilter = 'blur(10px)';
    } else {
        DOM.header.style.background = '#ffffff';
    }
});

window.addEventListener('scroll', handleHeaderScroll, { passive: true });

// Animated Counter for Stats (Optimized)
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    let lastTime = performance.now();
    
    const updateCounter = (currentTime) => {
        const deltaTime = currentTime - lastTime;
        
        if (deltaTime >= 16) { // ~60fps
            current += increment;
            if (current >= target) {
                element.textContent = Math.floor(target) + '+';
                return;
            }
            element.textContent = Math.floor(current) + '+';
            lastTime = currentTime;
        }
        
        requestAnimationFrame(updateCounter);
    };
    
    requestAnimationFrame(updateCounter);
}

// Intersection Observer for Counters (Optimized)
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
            counterObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
});

DOM.statNumbers.forEach(counter => {
    counterObserver.observe(counter);
});

// Fade-in Animation on Scroll (Optimized)
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Use RAF for smoother animations
            requestAnimationFrame(() => {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50); // Reduced delay for faster animation
            });
            fadeObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

DOM.fadeElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    fadeObserver.observe(element);
});

// Contact Form Handling (Optimized)
DOM.contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values efficiently
    const formData = new FormData(DOM.contactForm);
    const data = Object.fromEntries(formData);

    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.style.cssText = `
        background: linear-gradient(135deg, #0066cc 0%, #00a8e8 100%);
        color: white;
        padding: 20px;
        border-radius: 10px;
        margin-top: 20px;
        text-align: center;
        font-weight: 500;
        animation: fadeInUp 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    successMessage.textContent = '✓ Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.';

    // Show success message
    DOM.contactForm.appendChild(successMessage);

    // Reset form
    DOM.contactForm.reset();

    // Remove success message after 5 seconds
    setTimeout(() => {
        successMessage.style.transition = 'opacity 0.5s ease';
        successMessage.style.opacity = '0';
        setTimeout(() => successMessage.remove(), 500);
    }, 5000);

    // Log form data (In production, this would be sent to a server)
    console.log('Form submitted:', data);
});

// Smooth Scroll Enhancement
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Parallax Effect for Hero Section (Optimized)
const handleParallax = throttle(() => {
    const scrolled = window.pageYOffset;
    if (DOM.hero && scrolled < window.innerHeight) {
        requestAnimationFrame(() => {
            DOM.hero.style.transform = `translate3d(0, ${scrolled * 0.5}px, 0)`;
        });
    }
});

window.addEventListener('scroll', handleParallax, { passive: true });

// Lazy Loading for Images (Optimized)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.01
    });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add hover effect sound (optional - commented out by default)
/*
const hoverSound = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBzeL0fPTgjMGHm7A7+OZSA0PVKzn77BdGAg+ltrzxnUsCC2Cyvbeiz0HGWe87uqZTQ0NVK7o8LJgHQU5l9fzxXcrByl9yPLajkIJGGe97+qXTw0OVK3o8LBfHAU5l9jzxngrByl9yPLajUEJGWe97+qXUQ0PVK7o8LBfGwU5l9fzxngrByl9yPLajkIJGGe97+qXUA0OVK3o8LBfGwU5l9fzxngrByl9yPLajkEJGWe97+qXUA0OVK3o8LBfGwU5l9fzxngrByl9yPLajkEJGWe97+qXUA0OVK3o8LBfGwU5l9fzxncrByl9yPLajkIJGGe97+qXUQ0PVK7o8LBfHAU5l9jzxncrByl9yPLajkEJGWe97+qXUQ0PVK7o8LBfHAU5l9jzxncrByl9yPLajkEJGWe97+qXUQ0PVK7o8LBfHAU5l9jzxncrByl9yPLajkEJGWe97+qXUQ0PVK7o8LBfHAU5l9jzxncrByl9yPLajkEJGWe97+qXUQ0PVK7o8LBfHAU5l9jzxncrByl9yPLajkEJGWe97+qXUQ0PVK7o8LBfHAU5l9jzxncrByl9yPLajkEJGWe97+qXUQ0PVK7o8LBfHAU5l9jzxncrByl9yPLajkEJGWe97+qXUQ0PVK7o8LBfHAU5l9jzxncrByl9yPLajkEJGWe97+qX');
document.querySelectorAll('.btn, .service-card, .project-card').forEach(element => {
    element.addEventListener('mouseenter', () => {
        hoverSound.currentTime = 0;
        hoverSound.play().catch(() => {});
    });
});
*/

// Performance monitoring and preloader
if ('performance' in window) {
    window.addEventListener('load', () => {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('%c⚡ Performance Metrics', 'font-size: 14px; color: #00a8e8; font-weight: bold;');
        console.log(`DOM Content Loaded: ${(perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart).toFixed(2)}ms`);
        console.log(`Page Load Time: ${(perfData.loadEventEnd - perfData.loadEventStart).toFixed(2)}ms`);
        document.body.classList.add('loaded');
    });
}

// Add ripple effect to buttons (Optimized)
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: ripple 0.6s cubic-bezier(0.4, 0, 0.2, 1);
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        // Use RAF for cleanup
        requestAnimationFrame(() => {
            setTimeout(() => ripple.remove(), 600);
        });
    }, { passive: false });
});

// Add ripple animation to CSS dynamically (Optimized)
if (!document.getElementById('ripple-animation')) {
    const style = document.createElement('style');
    style.id = 'ripple-animation';
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        .loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
}

// Console welcome message
const consoleStyles = {
    title: 'font-size: 24px; font-weight: bold; color: #0066cc; text-shadow: 2px 2px 4px rgba(0,0,0,0.1);',
    subtitle: 'font-size: 14px; color: #00a8e8; font-weight: 600;',
    info: 'font-size: 12px; color: #666;'
};

console.log('%cDAK Haberleşme', consoleStyles.title);
console.log('%c🚀 Geleceğin İletişim Altyapısını Bugünden İnşa Ediyoruz', consoleStyles.subtitle);
console.log('%c✨ Optimized Website - Smooth Performance', consoleStyles.info);

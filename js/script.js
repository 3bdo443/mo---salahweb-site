// Enhanced Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Enhanced hamburger animation
        const bars = hamburger.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            if (hamburger.classList.contains('active')) {
                bar.style.transform = index === 0 ? 'rotate(45deg) translate(6px, 6px)' :
                                    index === 1 ? 'opacity(0)' :
                                    'rotate(-45deg) translate(6px, -6px)';
            } else {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            }
        });
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        const bars = hamburger.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    }));
}

// Enhanced smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Enhanced navbar background change on scroll with parallax effect
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (navbar) {
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(15, 12, 41, 0.98)';
            navbar.style.boxShadow = '0 10px 40px rgba(120, 119, 198, 0.2)';
            navbar.style.backdropFilter = 'blur(25px)';
        } else {
            navbar.style.background = 'rgba(15, 12, 41, 0.95)';
            navbar.style.boxShadow = 'none';
            navbar.style.backdropFilter = 'blur(20px)';
        }
        
        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop;
    }
});

// Enhanced loading animation with stagger effect
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Stagger animation for elements
    const elementsToAnimate = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-description, .hero-buttons, .image-container');
    elementsToAnimate.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200 + 500);
    });
});

// Enhanced Intersection Observer for animations with different effects
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            
            // Different animation types based on element class
            if (element.classList.contains('feature-card')) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0) scale(1)';
            } else if (element.classList.contains('model-card')) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0) rotate(0deg) scale(1)';
            } else {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
            
            // Add a subtle bounce effect
            setTimeout(() => {
                element.style.transform += ' scale(1.02)';
                setTimeout(() => {
                    element.style.transform = element.style.transform.replace(' scale(1.02)', '');
                }, 200);
            }, 300);
        }
    });
}, observerOptions);

// Enhanced element observation with stagger effect
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .model-card, .about-text, .platform-info, .experience-chart');
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        
        if (el.classList.contains('feature-card')) {
            el.style.transform = 'translateY(60px) scale(0.9)';
        } else if (el.classList.contains('model-card')) {
            el.style.transform = 'translateY(40px) rotate(-10deg) scale(0.8)';
        } else {
            el.style.transform = 'translateY(40px)';
        }
        
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        el.style.transitionDelay = `${index * 0.1}s`;
        
        observer.observe(el);
    });
});

// Enhanced particle effect with multiple layers
function createAdvancedParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    // Create multiple particle layers
    for (let layer = 0; layer < 3; layer++) {
        const particleCount = layer === 0 ? 30 : layer === 1 ? 20 : 15;
        const particleSize = layer === 0 ? 2 : layer === 1 ? 3 : 4;
        const animationDuration = layer === 0 ? 8 : layer === 1 ? 12 : 16;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = `particle layer-${layer}`;
            particle.style.cssText = `
                position: absolute;
                width: ${particleSize}px;
                height: ${particleSize}px;
                background: ${layer === 0 ? 'rgba(120, 119, 198, 0.6)' : 
                           layer === 1 ? 'rgba(255, 119, 198, 0.4)' : 
                           'rgba(120, 219, 255, 0.3)'};
                border-radius: 50%;
                pointer-events: none;
                animation: particleFloat${layer} ${animationDuration}s ease-in-out infinite;
                animation-delay: ${Math.random() * 4}s;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                filter: blur(${layer * 0.5}px);
                box-shadow: 0 0 ${particleSize * 2}px ${layer === 0 ? 'rgba(120, 119, 198, 0.3)' : 
                                                       layer === 1 ? 'rgba(255, 119, 198, 0.2)' : 
                                                       'rgba(120, 219, 255, 0.2)'};
            `;
            hero.appendChild(particle);
        }
    }
    
    // Add particle animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat0 {
            0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
            25% { transform: translateY(-20px) translateX(10px) rotate(90deg); }
            50% { transform: translateY(-10px) translateX(-15px) rotate(180deg); }
            75% { transform: translateY(-30px) translateX(5px) rotate(270deg); }
        }
        @keyframes particleFloat1 {
            0%, 100% { transform: translateY(0px) translateX(0px) scale(1); }
            33% { transform: translateY(-25px) translateX(-10px) scale(1.2); }
            66% { transform: translateY(-15px) translateX(20px) scale(0.8); }
        }
        @keyframes particleFloat2 {
            0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg) scale(1); }
            50% { transform: translateY(-35px) translateX(-25px) rotate(180deg) scale(1.5); }
        }
    `;
    document.head.appendChild(style);
}

// Enhanced typing effect with cursor
function enhancedTypeWriter(element, text, speed = 100) {
    if (!element) return;
    
    element.innerHTML = '';
    let i = 0;
    
    // Add cursor
    const cursor = document.createElement('span');
    cursor.textContent = '|';
    cursor.style.cssText = `
        animation: blink 1s infinite;
        color: #7877c6;
        font-weight: normal;
    `;
    
    // Add cursor animation
    const cursorStyle = document.createElement('style');
    cursorStyle.textContent = `
        @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
        }
    `;
    document.head.appendChild(cursorStyle);
    
    function type() {
        if (i < text.length) {
            element.innerHTML = text.substring(0, i + 1);
            element.appendChild(cursor);
            i++;
            setTimeout(type, speed);
        } else {
            // Remove cursor after typing is complete
            setTimeout(() => {
                if (cursor.parentNode) {
                    cursor.remove();
                }
            }, 2000);
        }
    }
    
    type();
}

// Enhanced hover effects for social links with ripple effect
document.addEventListener('DOMContentLoaded', () => {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', (e) => {
            link.style.transform = 'translateY(-8px) scale(1.15) rotate(5deg)';
            
            // Create ripple effect
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                transform: scale(0);
                animation: ripple 0.6s linear;
                left: 50%;
                top: 50%;
                width: 20px;
                height: 20px;
                margin-left: -10px;
                margin-top: -10px;
                pointer-events: none;
            `;
            
            link.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
    });
    
    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
});

// Enhanced progress circle animation for experience page
function animateEnhancedProgress() {
    const progressCircle = document.querySelector('.progress-circle');
    const progressText = document.querySelector('.progress-text');
    
    if (!progressCircle || !progressText) return;
    
    let progress = 0;
    const target = 100;
    const increment = 1;
    const duration = 3000;
    const stepTime = duration / target;
    
    // Add pulsing effect during animation
    progressCircle.style.animation = 'progressPulse 1s ease-in-out infinite alternate';
    
    const timer = setInterval(() => {
        progress += increment;
        progressText.textContent = progress + '%';
        
        // Enhanced gradient calculation
        const degrees = (progress / 100) * 360;
        const gradient = `conic-gradient(
            #7877c6 0deg ${degrees * 0.33}deg,
            #ff77c6 ${degrees * 0.33}deg ${degrees * 0.66}deg,
            #78dbff ${degrees * 0.66}deg ${degrees}deg,
            rgba(255, 255, 255, 0.1) ${degrees}deg 360deg
        )`;
        
        progressCircle.style.background = gradient;
        
        // Add glow effect as progress increases
        const glowIntensity = progress / 100;
        progressCircle.style.boxShadow = `
            0 0 ${20 + glowIntensity * 30}px rgba(120, 119, 198, ${0.3 + glowIntensity * 0.4}),
            0 0 ${40 + glowIntensity * 60}px rgba(255, 119, 198, ${0.2 + glowIntensity * 0.3}),
            0 0 ${60 + glowIntensity * 90}px rgba(120, 219, 255, ${0.1 + glowIntensity * 0.2})
        `;
        
        if (progress >= target) {
            clearInterval(timer);
            // Remove pulsing effect when complete
            progressCircle.style.animation = 'progressRotate 3s ease-in-out infinite';
            
            // Add completion celebration effect
            setTimeout(() => {
                progressCircle.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    progressCircle.style.transform = 'scale(1)';
                }, 300);
            }, 200);
        }
    }, stepTime);
    
    // Add progress pulse animation
    const progressStyle = document.createElement('style');
    progressStyle.textContent = `
        @keyframes progressPulse {
            0% { transform: scale(1); }
            100% { transform: scale(1.05); }
        }
    `;
    document.head.appendChild(progressStyle);
}

// Enhanced button interactions
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = button.classList.contains('btn-primary') ? 
                'translateY(-5px) scale(1.05)' : 'translateY(-5px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('mousedown', () => {
            button.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseup', () => {
            button.style.transform = button.classList.contains('btn-primary') ? 
                'translateY(-5px) scale(1.05)' : 'translateY(-5px) scale(1.05)';
        });
    });
});

// Enhanced feature cards interaction
document.addEventListener('DOMContentLoaded', () => {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            // Add magnetic effect to nearby cards
            featureCards.forEach((otherCard, otherIndex) => {
                if (otherIndex !== index) {
                    const distance = Math.abs(otherIndex - index);
                    if (distance === 1) {
                        otherCard.style.transform = 'translateY(-5px) scale(0.98)';
                    }
                }
            });
        });
        
        card.addEventListener('mouseleave', () => {
            // Reset all cards
            featureCards.forEach(otherCard => {
                otherCard.style.transform = 'translateY(0) scale(1)';
            });
        });
    });
});

// Initialize all enhanced effects
document.addEventListener('DOMContentLoaded', () => {
    createAdvancedParticles();
    
    // Enhanced typing effect
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            enhancedTypeWriter(heroTitle, originalText, 120);
        }, 1500);
    }
    
    // Initialize progress animation for experience page
    if (window.location.pathname.includes('experience.html')) {
        setTimeout(animateEnhancedProgress, 800);
    }
});

// Enhanced scroll-triggered animations
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-background, .chemistry-animation');
    
    parallaxElements.forEach(element => {
        const speed = element.classList.contains('chemistry-animation') ? 0.5 : 0.3;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Enhanced model cards interaction with 3D effect
document.addEventListener('DOMContentLoaded', () => {
    const modelCards = document.querySelectorAll('.model-card');
    
    modelCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `
                scale(1.15) 
                translateY(-15px) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg)
                perspective(1000px)
            `;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'scale(1) translateY(0) rotateX(0deg) rotateY(0deg)';
        });
    });
});


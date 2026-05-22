// ==========================================
// Smooth Scrolling for Navigation Links
// ==========================================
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

// ==========================================
// Parallax Effect for Hero Section
// ==========================================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.scrollY;
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        }
    }
});

// ==========================================
// FormSubmit Contact Form Handler
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            
            // Get form data
            const name = this.querySelector('[name="name"]').value;
            const email = this.querySelector('[name="email"]').value;
            const phone = this.querySelector('[name="phone"]').value;
            const message = this.querySelector('[name="message"]').value;
            const submitBtn = this.querySelector('button');
            const formStatus = document.getElementById('formStatus');
            
            // Validation
            if (!name || !email || !message) {
                formStatus.style.color = '#ef4444';
                formStatus.textContent = '❌ Please fill in all required fields';
                formStatus.style.animation = 'slideUp 0.3s ease';
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                formStatus.style.color = '#ef4444';
                formStatus.textContent = '❌ Please enter a valid email address';
                formStatus.style.animation = 'slideUp 0.3s ease';
                return;
            }
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            submitBtn.textContent = '✉️ Sending...';
            formStatus.textContent = '';
            
            // Prepare form data for submission
            const formData = new FormData(this);
            
            // Submit to FormSubmit.co
            fetch('https://formsubmit.co/ajax/arungera28@gmail.com', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    return response.json();
                }
                throw new Error('Form submission failed');
            })
            .then(data => {
                // Success
                formStatus.style.color = '#10b981';
                formStatus.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
                console.log('✓ Email sent successfully!');
                
                // Reset form
                this.reset();
                
                // Reset button after 4 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.textContent = 'Send Message';
                    formStatus.textContent = '';
                }, 4000);
            })
            .catch(error => {
                // Error
                console.error('❌ Form submission error:', error);
                formStatus.style.color = '#ef4444';
                formStatus.textContent = '❌ Failed to send message. Please try again or use WhatsApp.';
                formStatus.style.animation = 'slideUp 0.3s ease';
                
                // Reset button
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.textContent = 'Send Message';
                
                // Clear status after 5 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                }, 5000);
            });
        });
        
        // Add focus animations to form inputs
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', function () {
                this.style.transform = 'scale(1.01)';
            });
            
            input.addEventListener('blur', function () {
                this.style.transform = 'scale(1)';
            });
        });
    }
});


// ==========================================
// Active Navigation Link Highlighting
// ==========================================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==========================================
// Scroll Animation for Elements with Stagger Effect
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                entry.target.style.opacity = '1';
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and elements
document.querySelectorAll('.experience-card, .project-card, .skill-category, .contact-item, .stat').forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
});

// ==========================================
// Mobile Menu (for future expansion)
// ==========================================

// ==========================================
// Interactive Hover Effects
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    // Skill tags interactive effects
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function () {
            this.style.position = 'relative';
        });
        
        tag.addEventListener('click', function(e) {
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.background = 'rgba(255, 255, 255, 0.5)';
            ripple.style.borderRadius = '50%';
            ripple.style.pointerEvents = 'none';
            ripple.style.animation = 'ripple 0.6s ease-out';
            
            const rect = this.getBoundingClientRect();
            ripple.style.left = (e.clientX - rect.left - 10) + 'px';
            ripple.style.top = (e.clientY - rect.top - 10) + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Project cards enhanced interaction
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.position = 'relative';
        });
    });
});
// Add active class styles for nav links
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// ==========================================
// Utility Functions
// ==========================================

// Function to open resume PDF
function openResume() {
    window.open('Resume/RenderCV_EngineeringResumes_Theme (4).pdf', '_blank');
}

// Function to copy email to clipboard
function copyEmail(email) {
    navigator.clipboard.writeText(email).then(() => {
        alert('Email copied to clipboard!');
    });
}

// Throttle function for performance
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==========================================
// Page Load Animation
// ==========================================
window.addEventListener('load', () => {
    document.body.style.animation = 'fadeIn 0.5s ease';
});

const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(fadeInStyle);

// ==========================================
// Console Message
// ==========================================
console.log('%c Welcome to Arun Gera\'s Portfolio! ', 'background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; font-size: 16px; padding: 10px;');
console.log('%c Feel free to explore and get in touch! ', 'color: #6366f1; font-size: 14px;');

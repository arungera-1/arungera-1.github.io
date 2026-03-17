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
                return;
            }
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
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
                document.querySelector('[name="name"]').focus();
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send Message';
                    formStatus.textContent = '';
                }, 3000);
            })
            .catch(error => {
                // Error
                console.error('❌ Form submission error:', error);
                formStatus.style.color = '#ef4444';
                formStatus.textContent = '❌ Failed to send message. Please try again or use WhatsApp.';
                
                // Reset button
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
                
                // Clear status after 5 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                }, 5000);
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
// Scroll Animation for Elements
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.experience-card, .project-card, .skill-category').forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
});

// ==========================================
// Mobile Menu (for future expansion)
// ==========================================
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

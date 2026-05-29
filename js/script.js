// ----- DOM Elements -----
const navbar = document.getElementById('mainNav');
const darkModeToggle = document.querySelector('.dark-mode-toggle');
const backToTopBtn = document.getElementById('backToTop');

// ----- Dark Mode Functionality -----
// Check for saved dark mode preference
let darkMode = localStorage.getItem('darkMode') === 'enabled';

// Function to enable dark mode
const enableDarkMode = () => {
    document.body.classList.add('dark-mode');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem('darkMode', 'enabled');
    darkMode = true;
};

// Function to disable dark mode
const disableDarkMode = () => {
    document.body.classList.remove('dark-mode');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem('darkMode', null);
    darkMode = false;
};

// Apply saved preference on load
if (darkMode) {
    enableDarkMode();
}

// Dark mode toggle event
darkModeToggle.addEventListener('click', () => {
    darkMode ? disableDarkMode() : enableDarkMode();
});

// ----- Navbar Scroll Effect -----
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
    
    // Back to top button visibility
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('active');
    } else {
        backToTopBtn.classList.remove('active');
    }
});

// ----- Back to Top Button -----
backToTopBtn.addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ----- Smooth Scrolling for Navigation Links -----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Close mobile navbar when clicking a link
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse.classList.contains('show')) {
            navbarCollapse.classList.remove('show');
        }
        
        // Smooth scroll to section
        const targetId = this.getAttribute('href');
        if (targetId !== '#') {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ----- Form Validation -----
const contactForm = document.querySelector('.contact-form');
const newsletterForm = document.querySelector('.newsletter-form');

// Contact form submission
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic form validation
        let valid = true;
        const requiredFields = contactForm.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('is-invalid');
                valid = false;
            } else {
                field.classList.remove('is-invalid');
            }
        });
        
        // Email validation
        const emailField = contactForm.querySelector('#email');
        if (emailField && emailField.value) {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailField.value)) {
                emailField.classList.add('is-invalid');
                valid = false;
            }
        }
        
        if (valid) {
            // Simulate form submission
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            
            // Simulate API call with setTimeout
            setTimeout(() => {
                // Reset form
                contactForm.reset();
                
                // Show success message
                const formGroup = document.createElement('div');
                formGroup.className = 'alert alert-success mt-3';
                formGroup.textContent = 'Thank you! Your message has been sent successfully.';
                contactForm.appendChild(formGroup);
                
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Remove success message after 5 seconds
                setTimeout(() => {
                    formGroup.remove();
                }, 5000);
            }, 1500);
        }
    });
}

// Newsletter form submission
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailInput.value.trim() || !emailPattern.test(emailInput.value)) {
            emailInput.classList.add('is-invalid');
            return;
        }
        
        emailInput.classList.remove('is-invalid');
        
        // Simulate form submission
        const submitBtn = newsletterForm.querySelector('.newsletter-btn');
        const originalText = submitBtn.textContent;
        
        submitBtn.disabled = true;
        submitBtn.textContent = 'Subscribing...';
        
        // Simulate API call with setTimeout
        setTimeout(() => {
            // Reset form
            newsletterForm.reset();
            
            // Replace form with success message
            const formParent = newsletterForm.parentElement;
            formParent.innerHTML = '<div class="alert alert-success">Thank you for subscribing to our newsletter!</div>';
            
            // Show form again after 5 seconds
            setTimeout(() => {
                formParent.innerHTML = `
                    <form class="newsletter-form">
                        <div class="input-group">
                            <input type="email" class="form-control" placeholder="Enter your email address" required>
                            <button type="submit" class="newsletter-btn">Subscribe</button>
                        </div>
                    </form>
                `;
                
                // Re-attach event listener to new form
                const newForm = formParent.querySelector('.newsletter-form');
                if (newForm) {
                    newForm.addEventListener('submit', arguments.callee);
                }
            }, 5000);
        }, 1500);
    });
}

// ----- Animation on Scroll -----
// Add animation classes when elements come into view
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.service-card, .case-study-card, .pricing-card');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (elementPosition < screenPosition) {
            element.classList.add('animate');
        }
    });
};

// Initial check for elements in view
document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
    
    // Add animation class for staggered entrance
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
});

// Check on scroll
window.addEventListener('scroll', animateOnScroll);

// ----- Testimonials Sliding Effect -----
const testimonials = document.querySelectorAll('.testimonial');

testimonials.forEach(testimonial => {
    // Add hover effects for testimonials
    testimonial.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    });
    
    testimonial.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    });
});

// ----- Services Hover Enhancement -----
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    const icon = card.querySelector('.service-icon i');
    const originalClass = icon.className;
    
    // Add pulse effect on hover
    card.addEventListener('mouseenter', function() {
        icon.classList.add('fa-pulse');
        card.classList.add('service-hover');
    });
    
    card.addEventListener('mouseleave', function() {
        icon.classList.remove('fa-pulse');
        card.classList.remove('service-hover');
    });
});

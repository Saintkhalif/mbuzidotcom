// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav ul');
    
    mobileMenuBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuBtn.classList.remove('active');
            nav.classList.remove('active');
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Page transition
    const pageTransition = document.createElement('div');
    pageTransition.className = 'page-transition';
    pageTransition.innerHTML = '<div class="loader"></div>';
    document.body.appendChild(pageTransition);
    
    document.querySelectorAll('a').forEach(link => {
        if (link.href && !link.href.startsWith('javascript:') && 
            !link.href.startsWith('mailto:') && 
            !link.href.startsWith('tel:') && 
            !link.href.startsWith('#')) {
            
            link.addEventListener('click', function(e) {
                if (this.target === '_blank') return;
                if (this.href.includes('wa.me')) return;
                
                e.preventDefault();
                pageTransition.classList.add('active');
                
                setTimeout(() => {
                    window.location.href = this.href;
                }, 300);
            });
        }
    });
    
    // Hide page transition when page loads
    window.addEventListener('load', function() {
        setTimeout(() => {
            pageTransition.classList.remove('active');
        }, 300);
    });
});

// Intersection Observer for animations
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .slide-in-up');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    animateElements.forEach(element => {
        observer.observe(element);
    });
});

// Floating WhatsApp and Scroll-to-top buttons
document.addEventListener('DOMContentLoaded', function() {
    // Scroll to top button
    const scrollTopBtn = document.querySelector('.scroll-top');
    
    // Show/hide scroll-to-top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top functionality
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // WhatsApp button pulse animation
    const whatsappBtn = document.querySelector('.whatsapp-float');
    
    function pulseAnimation() {
        whatsappBtn.style.transform = 'scale(1.1)';
        setTimeout(() => {
            whatsappBtn.style.transform = 'scale(1)';
        }, 1000);
    }
    
    // Pulse every 5 seconds
    setInterval(pulseAnimation, 2000);
});

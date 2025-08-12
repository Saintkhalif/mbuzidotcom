// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Select all links with hashes
    document.querySelectorAll('a[href*="#"]')
        .forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                // Prevent default anchor click behavior
                e.preventDefault();
                
                // Store hash
                const hash = this.hash;
                if (!hash) return;
                
                // Calculate target position
                const target = document.querySelector(hash);
                if (!target) return;
                
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition - 80; // Adjust for header height
                const duration = 800;
                let startTime = null;
                
                // Animation function
                function animation(currentTime) {
                    if (startTime === null) startTime = currentTime;
                    const timeElapsed = currentTime - startTime;
                    const run = ease(timeElapsed, startPosition, distance, duration);
                    window.scrollTo(0, run);
                    if (timeElapsed < duration) requestAnimationFrame(animation);
                }
                
                // Easing function
                function ease(t, b, c, d) {
                    t /= d / 2;
                    if (t < 1) return c / 2 * t * t + b;
                    t--;
                    return -c / 2 * (t * (t - 2) - 1) + b;
                }
                
                // Start animation
                requestAnimationFrame(animation);
                
                // Update URL
                if (history.pushState) {
                    history.pushState(null, null, hash);
                } else {
                    location.hash = hash;
                }
            });
        });
});
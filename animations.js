/* ============================================
   ANIMATIONS — Scroll reveal & observers
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- Scroll Reveal via IntersectionObserver ---
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback: show everything immediately
        revealElements.forEach(el => el.classList.add('visible'));
    }


    // --- Trust Strip Counter Animation ---
    const trustNumbers = document.querySelectorAll('.trust-number[data-count]');
    let countersAnimated = false;

    if (trustNumbers.length > 0 && 'IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    countersAnimated = true;
                    animateCounters();
                    counterObserver.disconnect();
                }
            });
        }, { threshold: 0.5 });

        counterObserver.observe(document.querySelector('.trust-strip'));
    }

    function animateCounters() {
        trustNumbers.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const suffix = counter.getAttribute('data-suffix') || '+';
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            function updateCount() {
                current += increment;
                if (current >= target) {
                    counter.textContent = target + suffix;
                    return;
                }
                counter.textContent = Math.floor(current) + suffix;
                requestAnimationFrame(updateCount);
            }

            requestAnimationFrame(updateCount);
        });
    }

});

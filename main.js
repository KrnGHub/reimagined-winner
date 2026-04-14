/* ============================================
   MAIN — Navigation, scroll, interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- DOM References ---
    const header = document.getElementById('site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = navMenu.querySelectorAll('a');

    // --- Sticky Nav Shadow on Scroll ---
    function updateNav() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', () => {
        requestAnimationFrame(updateNav);
    }, { passive: true });


    // --- Mobile Menu Toggle ---
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            menuToggle.classList.toggle('active');
        });
    }

    // Close menu on nav link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            menuToggle.classList.remove('active');
        });
    });


    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const navHeight = header.offsetHeight;
                const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - (navHeight - 10);

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // --- Intersection Observer for Scroll Reveals (Subtle) ---
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    document.querySelectorAll('section, .product-card, .bento-card').forEach(el => {
        revealObserver.observe(el);
    });


    // --- Creative 3D Book Lightbox ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxOverlay = lightbox?.querySelector('.lightbox-overlay');
    const book3d = document.getElementById('book-3d');
    const pageCover = document.getElementById('page-cover');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (lightbox && galleryItems.length > 0) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const imgSrc = item.querySelector('img').src;
                lightboxImg.src = imgSrc;

                // Creative GSAP 3D Book reveal
                lightbox.classList.add('active');
                
                // Reset states
                gsap.set(pageCover, { rotationY: 0 });
                gsap.set(book3d, { xPercent: 25, opacity: 0, scale: 0.8 });
                gsap.set(lightboxOverlay, { opacity: 0 });

                const tl = gsap.timeline();
                tl.to(lightboxOverlay, {
                    opacity: 1,
                    duration: 0.6,
                    ease: "power2.out"
                })
                .to(book3d, {
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    ease: "expo.out"
                }, "-=0.4")
                .to(pageCover, {
                    rotationY: -170,
                    duration: 1.2,
                    ease: "power3.inOut"
                })
                .to(book3d, {
                    xPercent: 0,
                    duration: 1.2,
                    ease: "power3.inOut"
                }, "-=1.2");
            });
        });

        const closeLightbox = () => {
            const tl = gsap.timeline({
                onComplete: () => {
                    lightbox.classList.remove('active');
                    gsap.set(pageCover, { rotationY: 0 });
                }
            });

            tl.to(pageCover, {
                rotationY: 0,
                duration: 0.6,
                ease: "power2.in"
            })
            .to(book3d, {
                scale: 0.8,
                opacity: 0,
                duration: 0.4,
                ease: "power2.in"
            }, "-=0.2")
            .to(lightboxOverlay, {
                opacity: 0,
                duration: 0.3
            }, "-=0.2");
        };

        lightboxClose?.addEventListener('click', closeLightbox);
        lightboxOverlay?.addEventListener('click', closeLightbox);

        // Escape to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }


    // --- High-End GSAP Stats Count-Up ---
    const statsItems = document.querySelectorAll('.trust-number');
    const statsObserverOptions = {
        threshold: 0.5,
        rootMargin: "0px 0px -50px 0px"
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetEl = entry.target;
                const targetValue = parseInt(targetEl.getAttribute('data-target'));
                const suffix = targetEl.getAttribute('data-suffix') || '';
                
                // Initial state
                gsap.set(targetEl, { scale: 0.9, opacity: 0 });

                // Count-up timeline
                const tl = gsap.timeline();
                tl.to(targetEl, {
                    opacity: 1,
                    scale: 1.05,
                    duration: 0.4,
                    ease: "back.out(2)"
                })
                .to({ val: 0 }, {
                    val: targetValue,
                    duration: 2,
                    ease: "power3.out",
                    onUpdate: function() {
                        targetEl.innerText = Math.floor(this.targets()[0].val) + suffix;
                    }
                }, "-=0.2")
                .to(targetEl, {
                    scale: 1,
                    duration: 0.3,
                    ease: "power2.out"
                });

                statsObserver.unobserve(targetEl);
            }
        });
    }, statsObserverOptions);

    statsItems.forEach(item => statsObserver.observe(item));


    // --- High-End SVG Path Drawing on Scroll ---
    const processSection = document.getElementById('process');
    const path = document.getElementById('process-path');
    const processSteps = document.querySelectorAll('.process-step-premium');

    if (processSection && path) {
        const pathLength = path.getTotalLength();
        
        // Initial path setup
        gsap.set(path, { 
            strokeDasharray: pathLength, 
            strokeDashoffset: pathLength 
        });

        const updatePath = () => {
            const sectionRect = processSection.getBoundingClientRect();
            const sectionHeight = processSection.offsetHeight;
            const windowHeight = window.innerHeight;

            // Calculate scroll-driven progress (normalized 0 to 1)
            let scrollPercent = (windowHeight - sectionRect.top) / (sectionHeight + windowHeight / 2);
            scrollPercent = Math.min(Math.max(scrollPercent, 0), 1);

            const drawLength = pathLength * (1 - scrollPercent);
            
            gsap.to(path, {
                strokeDashoffset: drawLength,
                duration: 0.5,
                ease: "power2.out",
                overwrite: "auto"
            });

            // Activate steps based on scroll threshold
            processSteps.forEach((step, index) => {
                const stepThreshold = (index + 0.5) / processSteps.length;
                if (scrollPercent > stepThreshold) {
                    step.classList.add('revealed', 'active');
                } else {
                    step.classList.remove('active');
                }
            });
        };

        window.addEventListener('scroll', updatePath, { passive: true });
        updatePath();
    }


    // --- Heritage Section Scroll Animation ---
    const legacyText = document.querySelector('.heritage-bg-text');
    const legacySection = document.getElementById('about');

    if (legacySection && legacyText) {
        window.addEventListener('scroll', () => {
            const rect = legacySection.getBoundingClientRect();
            const winH = window.innerHeight;
            
            if (rect.top < winH && rect.bottom > 0) {
                const progress = 1 - (rect.top + rect.height) / (winH + rect.height);
                gsap.to(legacyText, {
                    opacity: 0.05 * Math.max(0, 1 - Math.abs(0.5 - progress) * 2), // Peaks at center
                    y: (progress - 0.5) * 100, // Subtle parallax
                    duration: 0.5,
                    overwrite: "auto"
                });
            }
        });
    }


    // --- Form Handling & UI Logic ---
    const inquiryForm = document.getElementById('inquiry-form');
    const formSuccess = document.getElementById('form-success');
    const productType = document.getElementById('product_type');

    if (productType) {
        productType.addEventListener('change', (e) => {
            if (e.target.value) {
                productType.classList.add('has-value');
            } else {
                productType.classList.remove('has-value');
            }
        });
    }

    if (inquiryForm && formSuccess) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            formSuccess.classList.add('visible');
            
            // Success micro-interaction
            gsap.from('.checkmark-circle', {
                scale: 0.5,
                opacity: 0,
                duration: 0.5,
                ease: "back.out(2)"
            });

            // Optional: Reset form or redirect after delay
            setTimeout(() => {
                formSuccess.classList.remove('visible');
                inquiryForm.reset();
                productType?.classList.remove('has-value');
            }, 5000);
        });
    }


    // --- Global Parallax for Logistics & Logistics Cards ---
    const parallaxCards = document.querySelectorAll('.export-ticket, .logistics-card');
    
    if (parallaxCards.length > 0) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            parallaxCards.forEach(card => {
                const limit = card.offsetTop - window.innerHeight;
                if (scrolled > limit) {
                    const yPos = -(scrolled - limit) * 0.05;
                    gsap.to(card, {
                        y: yPos,
                        duration: 0.5,
                        ease: "power1.out",
                        overwrite: "auto"
                    });
                }
            });
        });
    }


    // --- High-End 3D Mouse Tilt for Hero ---
    const hero = document.getElementById('hero');
    const heroVisual = hero?.querySelector('.hero-visual-img');

    if (hero && heroVisual) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            // Calculate rotation values (-10 to 10 degrees)
            const xRotation = ((clientY / innerHeight) - 0.5) * 20;
            const yRotation = ((clientX / innerWidth) - 0.5) * -20;

            gsap.to(heroVisual, {
                rotationX: xRotation,
                rotationY: yRotation,
                duration: 1,
                ease: "power2.out",
                overwrite: "auto"
            });
        });

        hero.addEventListener('mouseleave', () => {
            gsap.to(heroVisual, {
                rotationX: 0,
                rotationY: 0,
                duration: 1.5,
                ease: "power2.out"
            });
        });
    }

});

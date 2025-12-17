// Moon Poker Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // FAQ Accordion functionality
    const faqItems = document.querySelectorAll('.faq-item');
    console.log('Found FAQ items:', faqItems.length);
    
    faqItems.forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        if (!question) {
            console.error('FAQ question not found for item', index);
            return;
        }
        
        question.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('FAQ item clicked:', index);
            
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                console.log('FAQ item closed:', index);
            } else {
                item.classList.add('active');
                console.log('FAQ item opened:', index);
            }
        });
    });

    // Parallax effect for floating elements
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const stars = document.querySelectorAll('.floating-star');
        
        // Enhanced parallax for floating stars
        stars.forEach((star, index) => {
            const scale = star.classList.contains('star-1') ? 1 : 
                         star.classList.contains('star-2') ? 0.8 :
                         star.classList.contains('star-3') ? 0.6 :
                         star.classList.contains('star-4') ? 0.9 : 0.7;
            
            const speed = (index + 1) * 0.02;
            const rotation = (index + 1) * 0.01;
            
            star.style.setProperty('--star-scale', scale);
            star.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * rotation}deg) scale(${scale + scrolled * 0.0001})`;
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .step, .stat, .faq-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Button hover effects
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-download');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Card hover effects
    const cards = document.querySelectorAll('.feature-card, .step');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Floating star hover effects
    const floatingStars = document.querySelectorAll('.floating-star');
    floatingStars.forEach(star => {
        star.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
            this.style.transform = 'scale(1.3) rotate(20deg)';
            this.style.filter = 'drop-shadow(0 0 30px rgba(139, 92, 246, 0.9)) drop-shadow(0 0 60px rgba(236, 72, 153, 0.7)) brightness(1.5) saturate(1.6)';
        });
        
        star.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
            this.style.transform = '';
            this.style.filter = '';
        });
    });

    // Hero star hover effects
    const heroStars = document.querySelectorAll('.hero-star');
    heroStars.forEach(star => {
        star.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
            this.style.transform = 'scale(1.4) rotate(25deg)';
            this.style.filter = 'drop-shadow(0 0 40px rgba(139, 92, 246, 0.9)) drop-shadow(0 0 80px rgba(236, 72, 153, 0.7)) brightness(1.6) saturate(1.7)';
        });
        
        star.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
            this.style.transform = '';
            this.style.filter = '';
        });
    });

    // Organic blob hover effects
    const blobs = document.querySelectorAll('.organic-blob');
    blobs.forEach(blob => {
        blob.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
            this.style.transform = 'scale(1.2) rotate(10deg)';
            this.style.filter = 'drop-shadow(0 0 40px rgba(139, 92, 246, 0.8)) drop-shadow(0 0 80px rgba(236, 72, 153, 0.6)) brightness(1.4) saturate(1.6)';
        });
        
        blob.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
            this.style.transform = '';
            this.style.filter = '';
        });
    });

    // Mouse movement effect for organic blobs
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 0.3;
            const x = (mouseX - 0.5) * speed * 15;
            const y = (mouseY - 0.5) * speed * 15;
            
            // Preserve existing transform and add mouse movement
            const currentTransform = blob.style.transform || '';
            const baseTransform = currentTransform.replace(/translate\([^)]*\)/g, '');
            blob.style.transform = baseTransform + ` translate(${x}px, ${y}px)`;
        });
    });

    // Glow effect on scroll
    let ticking = false;
    function updateGlow() {
        const scrolled = window.pageYOffset;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollPercent = scrolled / (documentHeight - windowHeight);
        
        // Update glow intensity based on scroll position
        const glowIntensity = Math.sin(scrollPercent * Math.PI) * 0.5 + 0.5;
        document.documentElement.style.setProperty('--glow-intensity', glowIntensity);
        
        ticking = false;
    }

    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateGlow);
            ticking = true;
        }
    });

    // Hero title is now static - no typing animation

    // Particle system for background
    function createParticles() {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'particle-container';
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;
        document.body.appendChild(particleContainer);

        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: rgba(139, 92, 246, 0.3);
                border-radius: 50%;
                animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
            `;
            particleContainer.appendChild(particle);
        }
    }

    // Initialize particles
    createParticles();

    // Mobile menu toggle
    const navContainer = document.querySelector('.nav-container');
    const navLinks = document.querySelector('.nav-links');
    
    if (navContainer && navLinks) {
        const mobileMenuButton = document.createElement('button');
        mobileMenuButton.className = 'mobile-menu-toggle';
        mobileMenuButton.innerHTML = '☰';
        mobileMenuButton.setAttribute('aria-label', 'Toggle navigation menu');
        mobileMenuButton.setAttribute('aria-expanded', 'false');
        
        navContainer.appendChild(mobileMenuButton);
        
        // Function to toggle menu
        function toggleMobileMenu() {
            const isOpen = navLinks.style.display === 'flex' || navLinks.classList.contains('show');
            if (isOpen) {
                navLinks.style.display = 'none';
                navLinks.classList.remove('show');
                mobileMenuButton.setAttribute('aria-expanded', 'false');
                mobileMenuButton.innerHTML = '☰';
            } else {
                navLinks.style.display = 'flex';
                navLinks.classList.add('show');
                mobileMenuButton.setAttribute('aria-expanded', 'true');
                mobileMenuButton.innerHTML = '✕';
            }
        }
        
        // Toggle menu on button click
        mobileMenuButton.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMobileMenu();
        });
        
        // Close menu when clicking on a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                    navLinks.classList.remove('show');
                    mobileMenuButton.setAttribute('aria-expanded', 'false');
                    mobileMenuButton.innerHTML = '☰';
                }
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 768 && 
                !navContainer.contains(e.target) && 
                navLinks.classList.contains('show')) {
                navLinks.style.display = 'none';
                navLinks.classList.remove('show');
                mobileMenuButton.setAttribute('aria-expanded', 'false');
                mobileMenuButton.innerHTML = '☰';
            }
        });
        
        // Handle window resize
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                if (window.innerWidth > 768) {
                    navLinks.style.display = '';
                    navLinks.classList.remove('show');
                    mobileMenuButton.setAttribute('aria-expanded', 'false');
                    mobileMenuButton.innerHTML = '☰';
                }
            }, 250);
        });
    }

    // Form validation for email input (if added)
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const email = this.value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && !emailRegex.test(email)) {
                this.style.borderColor = 'var(--accent-red)';
                this.style.boxShadow = '0 0 10px rgba(239, 68, 68, 0.3)';
            } else {
                this.style.borderColor = 'rgba(139, 92, 246, 0.2)';
                this.style.boxShadow = 'none';
            }
        });
    });

    // Performance optimization: Throttle scroll events
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(function() {
            // Scroll-based animations and effects
            const scrolled = window.pageYOffset;
            const windowHeight = window.innerHeight;
            
            // Update navbar background opacity
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                const opacity = Math.min(scrolled / 100, 0.95);
                navbar.style.background = `rgba(10, 10, 10, ${opacity})`;
            }
        }, 10);
    });

    // Lazy loading for images (when S3 links are added)
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    // Observe all images with data-src attribute
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Remove loading screen if exists
        const loadingScreen = document.querySelector('.loading-screen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.remove();
            }, 500);
        }
    });

    // Handle image loading for floating stars
    const floatingStarImages = document.querySelectorAll('.floating-star');
    floatingStarImages.forEach((img, index) => {
        // Set immediate visibility for stars
        img.style.opacity = '1';
        img.style.transform = 'scale(1)';
        
        img.addEventListener('load', function() {
            console.log(`✅ Star ${index + 1} loaded successfully:`, this.src);
            // Stars are already visible - no animation needed
        });
        
        img.addEventListener('error', function() {
            console.error(`❌ Failed to load star ${index + 1}:`, this.src);
            console.error('Error details:', this);
            this.style.display = 'none';
        });
    });

    // Handle image loading for hero stars
    const heroStarImages = document.querySelectorAll('.hero-star');
    heroStarImages.forEach(img => {
        img.addEventListener('load', function() {
            console.log('✅ Hero star loaded successfully:', this.src);
            this.style.opacity = '1';
            this.style.transform = 'scale(0)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
        
        img.addEventListener('error', function() {
            console.error('❌ Failed to load hero star image:', this.src);
            console.error('Error details:', this);
            this.style.display = 'none';
        });
    });

    // Handle image loading for organic blobs
    const blobImages = document.querySelectorAll('.organic-blob');
    blobImages.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
            this.style.transform = 'scale(0)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
        
        img.addEventListener('error', function() {
            console.warn('Failed to load organic blob image:', this.src);
            this.style.display = 'none';
        });
    });

    // Handle hero image loading
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        // Set immediate visibility for hero image
        heroImage.style.opacity = '1';
        heroImage.style.transform = 'scale(1)';
        
        heroImage.addEventListener('load', function() {
            console.log('✅ Hero image loaded successfully:', this.src);
            // Hero image is already visible - no animation needed
        });
        
        heroImage.addEventListener('error', function() {
            console.error('❌ Failed to load hero image:', this.src);
            console.error('Error details:', this);
            // Fallback to placeholder if hero image fails to load
            this.parentElement.innerHTML = `
                <div class="image-placeholder hero-image">
                    <p>Hero Image Placeholder</p>
                </div>
            `;
        });
    }

    // Handle logo loading with immediate display
    const logoImages = document.querySelectorAll('.logo-image, .footer-logo');
    logoImages.forEach(img => {
        // Set immediate visibility for logo
        if (img.classList.contains('logo-image')) {
            img.style.opacity = '1';
            img.style.transform = 'scale(1)';
        }
        
        img.addEventListener('load', function() {
            console.log('✅ Logo loaded successfully:', this.src);
            // No animation for nav logo - it should be visible immediately
            if (this.classList.contains('footer-logo')) {
                this.style.opacity = '1';
                this.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            }
        });
        
        img.addEventListener('error', function() {
            console.error('❌ Failed to load logo image:', this.src);
            console.error('Error details:', this);
            // Fallback to text if logo fails to load
            if (this.classList.contains('logo-image')) {
                this.parentElement.innerHTML = '<h2>MOON POKER</h2>';
            } else if (this.classList.contains('footer-logo')) {
                this.parentElement.innerHTML = '<h3>MOON POKER</h3><p>Owned by Moon Gaming Inc.</p>';
            }
        });
    });

    // Animated counting stat
    function animateCountUp(element, target, duration = 2000) {
        const startTime = performance.now();
        const start = 0;
        
        // Ensure element is visible and ready
        element.style.opacity = '1';
        element.style.visibility = 'visible';
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(start + (target - start) * easeOutQuart);
            
            // Format and update
            const formatted = current.toLocaleString('en-US');
            element.textContent = `$${formatted}`;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                // Ensure final value is exact
                const finalFormatted = target.toLocaleString('en-US');
                element.textContent = `$${finalFormatted}`;
            }
        };
        
        // Start animation
        requestAnimationFrame(updateCounter);
    }

    // Count-up Animation - Guaranteed to work
    function runCountUpAnimation() {
        const statEl = document.getElementById('count-up-stat');
        
        if (!statEl) {
            console.error('❌ count-up-stat not found');
            return false;
        }
        
        console.log('✅ Starting count-up animation');
        
        const target = 140000;
        const duration = 2500;
        let startTime = null;
        
        function update(time) {
            if (!startTime) startTime = time;
            const elapsed = time - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing
            const ease = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(ease * target);
            
            // Format and display
            statEl.textContent = '$' + value.toLocaleString('en-US');
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                statEl.textContent = '$140,000';
                console.log('✅ Count-up complete: $140,000');
            }
        }
        
        statEl.textContent = '$0';
        requestAnimationFrame(update);
        return true;
    }
    
    // Initialize count-up
    function setupCountUp() {
        const statEl = document.getElementById('count-up-stat');
        const section = document.querySelector('.how-it-works');
        
        if (!statEl) {
            console.error('❌ count-up-stat element missing');
            return;
        }
        
        let animated = false;
        
        function trigger() {
            if (animated) return;
            animated = true;
            runCountUpAnimation();
        }
        
        // Check visibility
        function isVisible() {
            if (!section) return true;
            const rect = section.getBoundingClientRect();
            return rect.top < window.innerHeight && rect.bottom > 0;
        }
        
        // Start if visible
        if (isVisible()) {
            setTimeout(trigger, 400);
        }
        
        // Intersection Observer
        if (section) {
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && !animated) {
                    trigger();
                    observer.disconnect();
                }
            }, { threshold: 0.1 });
            observer.observe(section);
        }
        
        // Multiple fallbacks
        setTimeout(() => { if (!animated && isVisible()) trigger(); }, 1500);
        setTimeout(() => { if (!animated) trigger(); }, 4000);
    }
    
    setupCountUp();
    
    // Global test function
    window.testCountUp = runCountUpAnimation;

    // Tournament Video - Simple playback
    const tournamentVideo = document.getElementById('tournament-video');
    
    if (tournamentVideo) {
        // Force load immediately
        tournamentVideo.load();
        
        // Try to play when ready
        function attemptPlay() {
            tournamentVideo.play().catch(err => {
                console.log('Autoplay prevented:', err.message);
            });
        }
        
        // Play when video is ready
        tournamentVideo.addEventListener('canplay', attemptPlay);
        tournamentVideo.addEventListener('canplaythrough', attemptPlay);
        
        // Check if already ready
        if (tournamentVideo.readyState >= 2) {
            attemptPlay();
        }
    }

    // Handle user video playback for all videos
    const userVideos = document.querySelectorAll('.user-video');
    
    userVideos.forEach(userVideo => {
        const videoContainer = userVideo.closest('.video-container');
        const videoPlayButton = videoContainer ? videoContainer.querySelector('.play-button') : null;
        
        if (videoPlayButton) {
            // Show play button initially
            videoPlayButton.style.display = 'flex';
            
            // Click play button to play video
            videoPlayButton.addEventListener('click', function(e) {
                e.stopPropagation();
                userVideo.play().then(() => {
                    videoPlayButton.style.display = 'none';
                    userVideo.controls = true;
                }).catch(err => {
                    console.warn('Video autoplay prevented:', err);
                });
            });
            
            // Show play button when video is paused
            userVideo.addEventListener('pause', function() {
                videoPlayButton.style.display = 'flex';
            });
            
            // Hide play button when video is playing
            userVideo.addEventListener('play', function() {
                videoPlayButton.style.display = 'none';
            });
            
            // Click on video to toggle play/pause
            userVideo.addEventListener('click', function() {
                if (userVideo.paused) {
                    userVideo.play();
                } else {
                    userVideo.pause();
                }
            });
        }
    });

    // Handle count-up animation for "Moon Poker Everywhere" stats
    const everywhereStatAmount = document.querySelector('.everywhere-stat-amount');
    if (everywhereStatAmount) {
        const target = parseInt(everywhereStatAmount.getAttribute('data-target'));
        
        // Create a modified count-up function that includes "+" at the end
        function animateEverywhereCountUp(element, targetValue, duration = 2000) {
            const start = 0;
            const increment = targetValue / (duration / 16); // 60fps
            let current = start;
            
            const updateCounter = () => {
                current += increment;
                if (current < targetValue) {
                    const formatted = Math.floor(current).toLocaleString('en-US');
                    element.textContent = `$${formatted}+`;
                    element.style.animation = 'none';
                    requestAnimationFrame(() => {
                        element.style.animation = 'count-up 0.1s ease-out';
                    });
                    requestAnimationFrame(updateCounter);
                } else {
                    const formatted = targetValue.toLocaleString('en-US');
                    element.textContent = `$${formatted}+`;
                }
            };
            
            updateCounter();
        }
        
        // Use Intersection Observer to trigger animation when section is visible
        const everywhereObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !everywhereStatAmount.classList.contains('animated')) {
                    everywhereStatAmount.classList.add('animated');
                    animateEverywhereCountUp(everywhereStatAmount, target, 2000);
                    everywhereObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3
        });

        const everywhereSection = document.querySelector('.everywhere-section');
        if (everywhereSection) {
            everywhereObserver.observe(everywhereSection);
        }
    }

    // Console welcome message
    console.log(`
    🌙 Welcome to Moon Poker! 🌙
    
    The gamified gateway to Web3 poker
    Built with modern web technologies
    `);
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: slideInUp 0.6s ease-out forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .loaded {
        opacity: 1;
    }
    
    body {
        opacity: 0;
        transition: opacity 0.5s ease-in-out;
    }
    
    .lazy {
        opacity: 0;
        transition: opacity 0.3s ease-in-out;
    }
    
    .lazy.loaded {
        opacity: 1;
    }
    
    @media (max-width: 768px) {
        .mobile-menu-toggle {
            display: block !important;
        }
        
        .nav-links {
            display: none;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--primary-bg);
            border-top: 1px solid rgba(139, 92, 246, 0.2);
            padding: 1rem;
        }
        
        .nav-links.show {
            display: flex;
        }
    }
`;
document.head.appendChild(style);

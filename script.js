document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Premium Preloader
    const preloader = document.getElementById('premium-preloader');
    const percentageEl = document.getElementById('loader-percentage');
    const circle = document.querySelector('.progress-ring__circle');
    
    // Lock scroll
    document.body.style.overflow = 'hidden';

    if (preloader && percentageEl && circle) {
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = circumference;

        let progress = 0;
        const duration = 2500; // 2.5s simulated loading
        const intervalTime = 25;
        const steps = duration / intervalTime;
        const increment = 100 / steps;

        const loadingInterval = setInterval(() => {
            progress += increment;
            if (progress >= 100) progress = 100;
            
            // Update percentage text
            percentageEl.innerText = Math.floor(progress) + '%';
            
            // Update SVG Ring
            const offset = circumference - (progress / 100) * circumference;
            circle.style.strokeDashoffset = offset;

            if (progress >= 100) {
                clearInterval(loadingInterval);
                finishLoading();
            }
        }, intervalTime);

        function finishLoading() {
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                    // Unlock scroll
                    document.body.style.overflow = 'auto';
                    
                    // Trigger entrance animations
                    initAnimations();
                }, 800);
            }, 300); // slight pause at 100%
        }
    }

    // 2. Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenu.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenu.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenu.querySelector('i').classList.remove('fa-times');
            mobileMenu.querySelector('i').classList.add('fa-bars');
        });
    });

    // 3. Sticky Navbar & Floating Buttons & Active Link
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const bookBtn = document.querySelector('.book-btn');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }

        // Floating Buttons
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
            bookBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
            bookBtn.classList.remove('visible');
        }

        // Active Link Update
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // 4. Scroll Reveal Animations
    function initAnimations() {
        const reveals = document.querySelectorAll('.reveal');
        const revealOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealOnScroll = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, revealOptions);

        reveals.forEach(reveal => {
            revealOnScroll.observe(reveal);
        });
    }

    // Fallback if preloader is missing
    if (!preloader) {
        initAnimations();
    }

    // 5. Animated Counters
    const counters = document.querySelectorAll('.counter');
    let started = false;

    const counterOptions = {
        threshold: 0.5
    };

    const countObserver = new IntersectionObserver(function(entries) {
        if (entries[0].isIntersecting && !started) {
            started = true;
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // ms
                const increment = target / (duration / 16); // 60fps

                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target.toLocaleString();
                    }
                };
                updateCounter();
            });
        }
    }, counterOptions);

    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        countObserver.observe(statsSection);
    }

    // 6. Testimonial Slider
    const slider = document.getElementById('testimonialSlider');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const totalSlides = dots.length;
    let slideInterval;

    function goToSlide(index) {
        slider.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let next = (currentSlide + 1) % totalSlides;
        goToSlide(next);
    }

    // Manual navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetInterval();
        });
    });

    // Auto slide
    function startInterval() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }

    if (slider) {
        startInterval();
    }

    // 7. Appointment Form Validation
    const bookingForm = document.getElementById('bookingForm');
    const formSuccess = document.getElementById('formSuccess');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Name
            const nameInput = document.getElementById('name');
            const nameGroup = nameInput.parentElement;
            if (nameInput.value.trim() === '') {
                nameGroup.classList.add('error');
                isValid = false;
            } else {
                nameGroup.classList.remove('error');
            }

            // Phone (Basic validation: format checking e.g., 10+ digits or special chars)
            const phoneInput = document.getElementById('phone');
            const phoneGroup = phoneInput.parentElement;
            const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/im;
            if (!phoneRegex.test(phoneInput.value)) {
                phoneGroup.classList.add('error');
                isValid = false;
            } else {
                phoneGroup.classList.remove('error');
            }

            // Date
            const dateInput = document.getElementById('date');
            const dateGroup = dateInput.parentElement;
            if (dateInput.value === '') {
                dateGroup.classList.add('error');
                isValid = false;
            } else {
                dateGroup.classList.remove('error');
            }

            // Service
            const serviceInput = document.getElementById('service');
            const serviceGroup = serviceInput.parentElement;
            if (serviceInput.value === '') {
                serviceGroup.classList.add('error');
                isValid = false;
            } else {
                serviceGroup.classList.remove('error');
            }

            if (isValid) {
                // Show success
                formSuccess.classList.add('active');
                bookingForm.reset();
                
                // Hide after 5 seconds
                setTimeout(() => {
                    formSuccess.classList.remove('active');
                }, 5000);
            }
        });
    }

    // 8. Newsletter Form
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterSuccess = document.getElementById('newsletterSuccess');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletterEmail');
            if (emailInput.value.trim() !== '') {
                newsletterSuccess.style.display = 'block';
                newsletterForm.reset();
                setTimeout(() => {
                    newsletterSuccess.style.display = 'none';
                }, 4000);
            }
        });
    }

    // 9. Prevent Default for empty links
    const emptyLinks = document.querySelectorAll('a[href="#"]');
    emptyLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // STICKY HEADER & ACTIVE NAVBAR LINKS ON SCROLL
    // ==========================================================================
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function handleScrollEffects() {
        const scrollY = window.pageYOffset;

        // Sticky Header effect
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Highlight active section link in Navbar
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100; // Offset for sticky navbar
            const sectionId = section.getAttribute('id');
            const targetLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (targetLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    targetLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', handleScrollEffects);
    // Run once at load in case page is refreshed partway down
    handleScrollEffects();


    // ==========================================================================
    // MOBILE NAVIGATION TOGGLE (HAMBURGER MENU)
    // ==========================================================================
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when a nav link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }


    // ==========================================================================
    // SMOOTH SCROLLING FOR NAVIGATION LINKS & CTA BUTTON
    // ==========================================================================
    const smoothScrollLinks = document.querySelectorAll('.nav-link, .btn-hero-cta, .nav-logo');

    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            const href = link.getAttribute('href');

            // Ensure the link is pointing to an internal section
            if (href.startsWith('#')) {
                event.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    const headerHeight = header.offsetHeight;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - (headerHeight - 10); // slightly overshoot for padding

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });


    // ==========================================================================
    // PROJECT FILTERING SYSTEM
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove 'active' state from all buttons and apply to the clicked one
            filterButtons.forEach(button => button.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all' || cardCategory === filterValue) {
                    // Reset display and animate in
                    card.classList.remove('hide');
                    
                    // Trigger a tiny reflow to restart css transitions if needed
                    void card.offsetWidth; 
                    
                    // Simple animation effect
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });


    // ==========================================================================
    // CONTACT FORM VALIDATION & HANDLING
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', (event) => {
            // Prevent page refresh on submit
            event.preventDefault();

            // Retrieve input values
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            const nameValue = nameInput.value.trim();
            const emailValue = emailInput.value.trim();
            const messageValue = messageInput.value.trim();

            // Reset message container styles
            formMessage.className = 'form-message';
            formMessage.innerText = '';

            // Check if any of the fields are empty
            if (nameValue === '' || emailValue === '' || messageValue === '') {
                formMessage.innerText = 'Semua kolom wajib diisi.';
                formMessage.classList.add('error');
            } else {
                // Success Scenario
                formMessage.innerText = 'Pesan berhasil dikirim!';
                formMessage.classList.add('success');

                // Clear input values
                contactForm.reset();

                // Auto-hide success message after 5 seconds
                setTimeout(() => {
                    formMessage.style.opacity = '0';
                    setTimeout(() => {
                        formMessage.className = 'form-message';
                        formMessage.style.opacity = '1';
                        formMessage.innerText = '';
                    }, 400);
                }, 5000);
            }
        });
    }
});


document.addEventListener("DOMContentLoaded", () => {

    const header = document.querySelector(".header");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const navItems = document.querySelectorAll(".nav-links a");
    const backToTop = document.querySelector(".back-to-top");

    // MOBILE MENU

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            navLinks.classList.toggle("open");

            const isOpen = navLinks.classList.contains("open");

            menuToggle.textContent = isOpen ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", String(isOpen));

        });

    }

    // CLOSE MENU AFTER NAVIGATION

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            navLinks?.classList.remove("open");

            if (menuToggle) {
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            }

        });

    });

    // HEADER SCROLL EFFECT

    function updateHeader() {

        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 30);
        }

    }

    window.addEventListener("scroll", updateHeader, { passive: true });

    updateHeader();

    // SCROLL REVEAL

    const revealElements = document.querySelectorAll(
        ".hero-content, .hero-visual, .section-top, .product-card, .story-visual, .story-content, .statement, .contact-content"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ACTIVE NAVIGATION

    const sections = document.querySelectorAll("main section[id]");

    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navItems.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${entry.target.id}`
                    );

                });

            }

        });

    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // BACK TO TOP — SMOOTH SCROLL

    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                left: 0,
                behavior: "smooth"
            });

        });

    }

    // FOOTER YEAR

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // INITIAL MENU STATE

    if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
    }

});

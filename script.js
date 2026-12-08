
/* =========================================
   SK WEBWORKS — INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const navItems = document.querySelectorAll(".nav-links a");

    function closeMenu() {
        menuToggle.classList.remove("active");
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navItems.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
    backToTop.addEventListener("click", (event) => {
        event.preventDefault();

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
        });
    });
window.addEventListener("load", () => {
    document.documentElement.style.scrollBehavior = "auto";
    document.body.style.scrollBehavior = "auto";

    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
});}});


    /* =====================================
       SCROLL REVEAL ANIMATIONS
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, .service-card, .work-card, " +
        ".about-visual, .about-content, .process-card, .contact"
    );

    revealElements.forEach(element => {
        element.style.opacity = "0";
        element.style.transform = "translateY(30px)";
        element.style.transition =
            "opacity 0.8s ease, transform 0.8s ease";
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* =====================================
       STAGGERED CARD ANIMATIONS
    ===================================== */

    document.querySelectorAll(".services-grid, .process-grid")
        .forEach(grid => {

            const cards = grid.children;

            Array.from(cards).forEach((card, index) => {
                card.style.transitionDelay = `${index * 100}ms`;
            });

        });


    /* =====================================
       ACTIVE NAVIGATION ON SCROLL
    ===================================== */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const currentId = entry.target.id;

                    navItems.forEach(link => {

                        const isActive =
                            link.getAttribute("href") === `#${currentId}`;

                        link.classList.toggle("active", isActive);

                    });

                }

            });

        },
        {
            rootMargin: "-30% 0px -60% 0px"
        }
    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    /* =====================================
       NAVBAR SCROLL EFFECT
    ===================================== */

    const header = document.querySelector(".header");

    function updateHeader() {
        header.classList.toggle("scrolled", window.scrollY > 30);
    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });


    /* =====================================
       FOOTER YEAR
    ===================================== */

    const copyright = document.querySelector(".footer-bottom span");

    if (copyright) {
        copyright.textContent =
            `© ${new Date().getFullYear()} SK WEBWORKS. ALL RIGHTS RESERVED.`;
    }


    /* =====================================
       IMAGE HOVER INTERACTION
    ===================================== */

    document.querySelectorAll(".work-card").forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("is-hovered");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("is-hovered");
        });

    });


    /* =====================================
       PAGE LOADED
    ===================================== */

    document.body.classList.add("page-ready");

});

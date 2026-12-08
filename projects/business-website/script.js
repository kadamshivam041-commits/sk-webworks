
document.addEventListener("DOMContentLoaded", () => {

    const header = document.querySelector(".header");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const navItems = document.querySelectorAll(".nav-links a");

    // MOBILE NAVIGATION

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // CLOSE MENU AFTER CLICK

    navItems.forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // HEADER SCROLL EFFECT

    function updateHeader() {
        header.classList.toggle("scrolled", window.scrollY > 30);
    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();

    // SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(
        ".hero-content, .hero-visual, .intro, .section-heading, .property-card, .contact"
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

    // DYNAMIC FOOTER YEAR

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // INITIAL MENU STATE

    menuToggle.setAttribute("aria-expanded", "false");

// BACK TO TOP
const backToTop = document.querySelector(".footer .text-link");

if (backToTop) {
    backToTop.addEventListener("click", (event) => {
        event.preventDefault();

        document.documentElement.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
        });

        document.body.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
        });

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
        });
    });
}});

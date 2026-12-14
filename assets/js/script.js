
/* =====================================================
   GLENT TOILETS FOR HIRE
   WEBSITE FUNCTIONALITY
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ================================================
    // 1. MOBILE NAVIGATION
    // ================================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navigationLinks = document.querySelectorAll(".nav-links a");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Close menu after clicking a navigation link

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");

            });

        });

        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {

                navLinks.classList.remove("open");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    // ================================================
    // 2. ACTIVE NAVIGATION WHILE SCROLLING
    // ================================================

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {

                currentSection = section.getAttribute("id");

            }

        });

        navigationLinks.forEach(function (link) {

            link.classList.remove("active");

            const target = link.getAttribute("href");

            if (target === "#" + currentSection) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);

    updateActiveNavigation();


    // ================================================
    // 3. FOOTER YEAR
    // ================================================

    const yearElement = document.getElementById("year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // ================================================
    // 4. PREVIEW CONTACT BUTTONS
    // ================================================

    const previewButtons = document.querySelectorAll(
        ".header-cta, .hero-buttons a, .whatsapp-button, .floating-whatsapp"
    );

    previewButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            alert(
                "Thank you for your interest in GLENT Toilets For Hire.\n\n" +
                "This is a website preview. WhatsApp enquiries will be activated once the website is finalised."
            );

        });

    });


    // ================================================
    // 5. SMOOTH SCROLLING
    // ================================================

    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            // Preview contact buttons are handled above.

            if (
                link.matches(".header-cta, .hero-buttons a, .whatsapp-button, .floating-whatsapp")
            ) {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // ================================================
    // 6. GALLERY IMAGE FALLBACK
    // ================================================

    const galleryImages = document.querySelectorAll(
        ".gallery-grid img, .service-card img, .hero-image img"
    );

    galleryImages.forEach(function (image) {

        image.addEventListener("error", function () {

            image.classList.add("image-missing");

            image.alt = "GLENT Toilets For Hire photo coming soon";

        });

    });


    // ================================================
    // 7. PAGE READY
    // ================================================

    console.log("GLENT Toilets For Hire website loaded successfully.");

});

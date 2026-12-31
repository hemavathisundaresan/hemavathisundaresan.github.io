
document.addEventListener("DOMContentLoaded", () => {

    // FOOTER YEAR
    const year = document.getElementById("year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");
            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            document.body.classList.toggle("menu-open", isOpen);
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                document.body.classList.remove("menu-open");
            });
        });
    }

    // SCROLL PROGRESS + HEADER
    const progress = document.getElementById("scrollProgress");
    const header = document.querySelector(".site-header");

    function updateScroll() {
        const scrollTop = window.scrollY;
        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const percentage = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        if (progress) {
            progress.style.width = percentage + "%";
        }

        if (header) {
            header.classList.toggle("scrolled", scrollTop > 40);
        }
    }

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    // SCROLL REVEAL
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }

    // CURSOR GLOW
    const cursorGlow = document.getElementById("cursorGlow");

    if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener("mousemove", event => {
            cursorGlow.style.left = event.clientX + "px";
            cursorGlow.style.top = event.clientY + "px";
            cursorGlow.style.opacity = "1";
        });

        document.addEventListener("mouseleave", () => {
            cursorGlow.style.opacity = "0";
        });
    }

    // SUBTLE HERO PHOTO PARALLAX
    const heroVisual = document.querySelector(".hero-visual");
    const photoWrap = document.querySelector(".photo-wrap");

    if (
        heroVisual &&
        photoWrap &&
        window.matchMedia("(pointer: fine)").matches
    ) {
        heroVisual.addEventListener("mousemove", event => {
            const rect = heroVisual.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            photoWrap.style.transform =
                `rotate(${x * 5}deg) translate(${x * 9}px, ${y * 9}px)`;
        });

        heroVisual.addEventListener("mouseleave", () => {
            photoWrap.style.transform = "";
        });
    }

    // SKILL CARD TILT
    const skillTiles = document.querySelectorAll(".skill-tile");

    if (window.matchMedia("(pointer: fine)").matches) {
        skillTiles.forEach(tile => {
            tile.addEventListener("mousemove", event => {
                const rect = tile.getBoundingClientRect();

                const x = (event.clientX - rect.left) / rect.width;
                const y = (event.clientY - rect.top) / rect.height;

                const rotateY = (x - 0.5) * 8;
                const rotateX = (0.5 - y) * 8;

                tile.style.transform =
                    `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            });

            tile.addEventListener("mouseleave", () => {
                tile.style.transform = "";
            });
        });
    }

    // PROJECT CARD MOUSE EFFECT
    document.querySelectorAll(".work-card").forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.classList.add("project-active");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("project-active");
        });
    });

});

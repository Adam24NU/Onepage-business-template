const siteNav = document.getElementById("site-nav");
const navToggle = document.getElementById("nav-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const mobileLinks = mobileMenu.querySelectorAll("a");
const contactForm = document.querySelector(".contact-form");

// Keep the fixed navigation readable once the page scrolls past the hero.
const handleNavState = () => {
    siteNav.classList.toggle("is-scrolled", window.scrollY > 24);
};

// Mobile menu uses a single state toggle so the interaction stays simple to customize.
const setMenuState = (isOpen) => {
    navToggle.classList.toggle("is-open", isOpen);
    mobileMenu.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
};

window.addEventListener("scroll", handleNavState, { passive: true });
handleNavState();

navToggle.addEventListener("click", () => {
    const nextState = navToggle.getAttribute("aria-expanded") !== "true";
    setMenuState(nextState);
});

mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
});

window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setMenuState(false);
    }
});

// Reveal elements as they enter the viewport for a restrained staged entrance.
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        });
    },
    { threshold: 0.15 }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

// Contact form feedback stays generic because most users will replace or connect this form.
contactForm.addEventListener("submit", () => {
    const submitButton = contactForm.querySelector(".btn-submit");
    submitButton.textContent = "Sending...";
});

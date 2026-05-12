// Navigation, scroll state, image fallback, and active link behavior.
const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const sectionLinks = document.querySelectorAll(".nav-links a");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");

function updateHeaderState() {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
}

function closeMobileMenu() {
    document.body.classList.remove("menu-open");
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
}

navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
});

sectionLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
});

window.addEventListener("scroll", updateHeaderState);
updateHeaderState();

function showImagePlaceholder(image) {
    if (!image.isConnected) {
        return;
    }

    const placeholder = document.createElement("div");
    const isAvatar = image.classList.contains("testimonial-avatar");

    placeholder.className = isAvatar ? "testimonial-avatar testimonial-avatar-fallback" : "image-missing";
    placeholder.textContent = isAvatar ? "OC" : image.getAttribute("src");
    image.replaceWith(placeholder);
}

// Show a soft placeholder when images/work*.jpg files have not been added yet.
document.querySelectorAll(".work-card img, .hero-art img, .testimonial-card img").forEach((image) => {
    image.addEventListener("error", () => {
        showImagePlaceholder(image);
    });

    if (image.complete && image.naturalWidth === 0) {
        requestAnimationFrame(() => {
            showImagePlaceholder(image);
        });
    }
});

// Highlight the current section in the top navigation.
const observedSections = document.querySelectorAll("main section[id]");
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) {
            return;
        }

        sectionLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
    });
}, { rootMargin: "-45% 0px -45% 0px" });

observedSections.forEach((section) => observer.observe(section));

function openLightbox(image) {
    const card = image.closest(".work-card");
    const title = card?.querySelector(".work-overlay h3")?.textContent || image.alt || "";

    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = title;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
}

function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    lightboxImage.src = "";
    lightboxImage.alt = "";
    lightboxCaption.textContent = "";
}

document.querySelectorAll(".gallery-grid .work-card img").forEach((image) => {
    image.addEventListener("click", () => {
        openLightbox(image);
    });
});

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
    }
});

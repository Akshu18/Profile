const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector(".primary-nav");
const backToTop = document.querySelector(".back-to-top");
const currentYear = document.querySelector("#current-year");
const revealItems = document.querySelectorAll(".reveal");

if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNavigation.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  primaryNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNavigation.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    });
  });
}

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

if (backToTop) {
  const updateBackToTop = () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 500);
  };

  window.addEventListener("scroll", updateBackToTop, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  updateBackToTop();
}

document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  const mainImage = gallery.querySelector("[data-gallery-main]");
  const chip = gallery.querySelector("[data-gallery-chip]");
  const zoomButton = mainImage ? mainImage.closest(".shot-zoom") : null;
  if (!mainImage || !zoomButton) return;

  const thumbs = gallery.querySelectorAll(".shot-thumb[data-gallery-src]");
  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const nextSrc = thumb.dataset.gallerySrc;
      const nextAlt = thumb.dataset.galleryAlt || "";
      const nextLabel = thumb.dataset.galleryLabel || "";
      mainImage.src = nextSrc;
      mainImage.alt = nextAlt;
      if (chip) chip.textContent = nextLabel;
      zoomButton.dataset.src = nextSrc;
      zoomButton.dataset.caption = "Meta Ad Performance dashboard — " + nextLabel + " · dynamic measure set to Engagements";
      zoomButton.setAttribute("aria-label", "Enlarge " + nextLabel + " dashboard screenshot");
      thumbs.forEach((item) => {
        const isActive = item === thumb;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
    });
  });
});

const lightbox = document.getElementById("lightbox");
if (lightbox) {
  const lightboxImage = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeButton = lightbox.querySelector(".lightbox-close");

  const closeLightbox = () => {
    if (lightbox.open) lightbox.close();
  };

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const innerImage = trigger.querySelector("img");
      lightboxImage.src = trigger.dataset.src || (innerImage ? innerImage.src : "");
      lightboxImage.alt = innerImage ? innerImage.alt : "";
      lightboxCaption.textContent = trigger.dataset.caption || "";
      if (typeof lightbox.showModal === "function") {
        lightbox.showModal();
      } else {
        lightbox.setAttribute("open", "");
      }
    });
  });

  if (closeButton) {
    closeButton.addEventListener("click", closeLightbox);
  }

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  lightbox.addEventListener("close", () => {
    lightboxImage.removeAttribute("src");
  });
}

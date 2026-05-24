const header = document.querySelector("[data-header]");
const menu = document.querySelector("[data-mobile-menu]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const gallery = document.querySelector("[data-gallery-autoscroll]");
const revealItems = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const closeMenu = () => {
  if (!menu.classList.contains("open")) return;
  menu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
};

const setHeaderState = () => {
  header.classList.toggle("scrolled", window.scrollY > 18);
};

setHeaderState();
window.addEventListener(
  "scroll",
  () => {
    setHeaderState();
    closeMenu();
  },
  { passive: true }
);

menuToggle.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

document.addEventListener("click", (event) => {
  const clickedMenu = menu.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);
  if (!clickedMenu && !clickedToggle) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(item);
});

if (gallery && !reducedMotion) {
  let galleryTimer;

  const startGalleryAutoscroll = () => {
    window.clearInterval(galleryTimer);
    if (gallery.scrollWidth <= gallery.clientWidth + 8) return;

    galleryTimer = window.setInterval(() => {
      const maxScroll = gallery.scrollWidth - gallery.clientWidth;
      const nextScroll =
        gallery.scrollLeft >= maxScroll - 12 ? 0 : gallery.scrollLeft + gallery.clientWidth * 0.82;

      gallery.scrollTo({
        left: nextScroll,
        behavior: "smooth",
      });
    }, 2800);
  };

  ["pointerdown", "wheel", "touchstart"].forEach((eventName) => {
    gallery.addEventListener(eventName, () => window.clearInterval(galleryTimer), { passive: true });
  });

  window.addEventListener("resize", startGalleryAutoscroll, { passive: true });
  window.addEventListener("load", startGalleryAutoscroll, { once: true });
  startGalleryAutoscroll();
}

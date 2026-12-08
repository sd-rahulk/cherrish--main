"use strict";

function setupNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-navigation");

  function updateScrollState() {
    header.classList.toggle("is-scrolled", window.scrollY > 80);
  }

  function setMenuOpen(open) {
    header.classList.toggle("menu-is-open", open);
    mobileNav.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  }

  updateScrollState();
  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("pageshow", () => {
    updateScrollState();
    setMenuOpen(false);
  });

  toggle.addEventListener("click", () => setMenuOpen(mobileNav.hidden));
  window.matchMedia("(min-width: 48rem)").addEventListener("change", () => setMenuOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileNav.hidden) {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}

function setupScrollReveals() {
  const sections = document.querySelectorAll("[data-reveal]");

  if (
    !sections.length ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "-80px" },
  );

  document.documentElement.classList.add("reveal-ready");
  for (const section of sections) {
    if (section.dataset.delay) {
      section.style.setProperty("--reveal-delay", section.dataset.delay + "s");
    }
    observer.observe(section);
  }
}

function setupGallery() {
  const dialog = document.querySelector(".gallery-dialog");
  if (!dialog) return;

  const photos = Array.from(document.querySelectorAll("[data-gallery-photo]"));
  const largePhoto = dialog.querySelector(".gallery-full-photo");
  const counter = dialog.querySelector(".gallery-count");
  let index = 0;
  let opener;

  function showPhoto(nextIndex) {
    index = (nextIndex + photos.length) % photos.length;
    const thumbnail = photos[index].querySelector("img");
    largePhoto.src = thumbnail.currentSrc || thumbnail.src;
    largePhoto.alt = dialog.dataset.galleryName + " large view " + (index + 1);
    counter.textContent = index + 1 + " of " + photos.length;
  }

  photos.forEach((photo, photoIndex) => {
    const thumbnail = photo.querySelector("img");
    if (!thumbnail.complete) {
      photo.classList.add("gallery-photo-loading");
      const finishLoading = () => photo.classList.remove("gallery-photo-loading");
      thumbnail.addEventListener("load", finishLoading, { once: true });
      thumbnail.addEventListener("error", finishLoading, { once: true });
    }

    photo.addEventListener("click", () => {
      opener = photo;
      showPhoto(photoIndex);
      dialog.showModal();
    });
  });

  dialog.querySelector(".gallery-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".gallery-prev").addEventListener("click", () => showPhoto(index - 1));
  dialog.querySelector(".gallery-next").addEventListener("click", () => showPhoto(index + 1));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(index + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });

  dialog.addEventListener("close", () => opener?.focus());
}

function setupFaqKeyboard() {
  const faq = document.querySelector("[data-faq]");
  if (!faq) return;

  const questions = Array.from(faq.querySelectorAll("summary"));
  faq.addEventListener("keydown", (event) => {
    const current = questions.indexOf(event.target);
    if (current < 0) return;

    let next;
    switch (event.key) {
      case "ArrowDown":
        next = (current + 1) % questions.length;
        break;
      case "ArrowUp":
        next = (current + questions.length - 1) % questions.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = questions.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    questions[next].focus();
  });
}

function setupBooking() {
  const form = document.querySelector("[data-booking-form]");
  if (!form) return;

  const service = form.elements.namedItem("service");
  const requestedService = new URLSearchParams(location.search).get("service");
  if (requestedService && Array.from(service.options).some((option) => option.value === requestedService)) {
    service.value = requestedService;
  }

  const submit = form.querySelector('button[type="submit"]');
  const toast = document.querySelector(".booking-toast");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (submit.disabled) return;

    const fields = new FormData(form);
    const serviceName = service.value ? service.selectedOptions[0].textContent : "Not specified";
    const message = [
      "Hello Cherish Photography,",
      "",
      "I would like to make an enquiry:",
      "- Name: " + fields.get("name"),
      "- Email: " + fields.get("email"),
      "- Phone: " + fields.get("phone"),
      "- Service: " + serviceName,
      "- Guests: " + (fields.get("guests") || "Not specified"),
      "- Date: " + (fields.get("date") || "Not specified"),
      "- Time of Day: " + (fields.get("time") || "Not specified"),
      "- Notes: " + (fields.get("notes") || "None"),
    ].join("\n");

    window.open(
      "https://wa.me/919880482555?text=" + encodeURIComponent(message),
      "_blank",
      "noopener,noreferrer",
    );
    submit.disabled = true;
    submit.textContent = "Sent";
    toast.querySelector("span").textContent = "Opening WhatsApp to send your enquiry...";
    toast.classList.add("is-visible");
    window.setTimeout(() => toast.classList.remove("is-visible"), 4000);
  });
}

// Folder links keep their clean URLs on a static host. File previews need the filename.
if (location.protocol === "file:") {
  for (const link of document.querySelectorAll("a[href]")) {
    const target = new URL(link.href);
    if (target.protocol === "file:" && target.pathname.endsWith("/")) {
      target.pathname += "index.html";
      link.href = target.href;
    }
  }
}

const currentYear = document.querySelector("[data-current-year]");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

setupNavigation();
setupScrollReveals();
setupGallery();
setupFaqKeyboard();
setupBooking();

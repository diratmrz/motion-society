/* =========================================================
   MOTION SOCIETY — INTERACTIONS
   File: script.js
   Purpose: Mobile navigation and race photo gallery behavior.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* -------------------------------------------------------
     1. MOBILE NAVIGATION
     ------------------------------------------------------- */
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector("#mobile-nav");

  if (menuToggle && mobileNav) {
    /**
     * Close the mobile menu and reset its accessible state.
     */
    const closeMenu = () => {
      mobileNav.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    };

    /**
     * Toggle the mobile navigation when the menu button is used.
     */
    menuToggle.addEventListener("click", () => {
      const isOpening = mobileNav.hidden;

      mobileNav.hidden = !isOpening;
      menuToggle.setAttribute("aria-expanded", String(isOpening));
      menuToggle.setAttribute(
        "aria-label",
        isOpening ? "Close navigation" : "Open navigation"
      );
      menuToggle.textContent = isOpening ? "×" : "☰";
    });

    // Close the menu after a navigation link is selected.
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close the menu with the Escape key.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    // Close the mobile menu when the desktop layout is restored.
    window.addEventListener("resize", () => {
      if (window.innerWidth > 850) closeMenu();
    });
  }

  /* -------------------------------------------------------
     2. RACE EVENT GALLERY DATA
     Add or edit event information and photo paths here.
     ------------------------------------------------------- */
  const galleryData = {
    "jrf-2026": {
      title: "Jakarta Running Festival 2026",
      meta: "24–25 October 2026 · Jakarta",
      photos: ["images/race-events/jrf-2026-1.jpg", "images/race-events/jrf-2026-2.jpg", "images/race-events/jrf-2026-3.jpg", "images/race-events/jrf-2026-4.jpg", "images/race-events/jrf-2026-5.jpg", "images/race-events/jrf-2026-6.jpg", "images/race-events/jrf-2026-7.jpg", "images/race-events/jrf-2026-8.jpg", "images/race-events/jrf-2026-9.jpg", "images/race-events/jrf-2026-10.jpg", "images/race-events/jrf-2026-11.jpg", "images/race-events/jrf-2026-12.jpg"]
    },
    "btr-ultra": {
      title: "Bali Trail Running (BTR) Ultra",
      meta: "2026",
      photos: [
        "images/race-events/btr-ultra-1.jpg",
        "images/race-events/btr-ultra-2.jpg",
        "images/race-events/btr-ultra-3.jpg",
        "images/race-events/btr-ultra-4.jpg",
        "images/race-events/btr-ultra-5.jpg",
        "images/race-events/btr-ultra-6.jpg",
        "images/race-events/btr-ultra-7.jpg",
        "images/race-events/btr-ultra-8.jpg",
        "images/race-events/btr-ultra-9.jpg",
        "images/race-events/btr-ultra-10.jpg",
        "images/race-events/btr-ultra-11.jpg",
        "images/race-events/btr-ultra-12.jpg"
      ]
    },
    "womens-10k": {
      title: "Women's 10K",
      meta: "2026",
      photos: [
        "images/race-events/womens-10k-1.jpg",
        "images/race-events/womens-10k-2.jpg",
        "images/race-events/womens-10k-3.jpg",
        "images/race-events/womens-10k-4.jpg",
        "images/race-events/womens-10k-5.jpg",
        "images/race-events/womens-10k-6.jpg",
        "images/race-events/womens-10k-7.jpg",
        "images/race-events/womens-10k-8.jpg",
        "images/race-events/womens-10k-9.jpg",
        "images/race-events/womens-10k-10.jpg",
        "images/race-events/womens-10k-11.jpg",
        "images/race-events/womens-10k-12.jpg"
      ]
    },
    "ctc-trail": {
      title: "Coast to Coast (CTC) Night Trail Ultra X",
      meta: "2026",
      photos: [
        "images/race-events/ctc-trail-1.jpg",
        "images/race-events/ctc-trail-2.jpg",
        "images/race-events/ctc-trail-3.jpg",
        "images/race-events/ctc-trail-4.jpg",
        "images/race-events/ctc-trail-5.jpg",
        "images/race-events/ctc-trail-6.jpg",
        "images/race-events/ctc-trail-7.jpg",
        "images/race-events/ctc-trail-8.jpg",
        "images/race-events/ctc-trail-9.jpg",
        "images/race-events/ctc-trail-10.jpg",
        "images/race-events/ctc-trail-11.jpg",
        "images/race-events/ctc-trail-12.jpg"
      ]
    },
    "siksorogo": {
      title: "Siksorogo Lawu Ultra",
      meta: "2025",
      photos: [
        "images/race-events/siksorogo-1.jpg",
        "images/race-events/siksorogo-2.jpg",
        "images/race-events/siksorogo-3.jpg",
        "images/race-events/siksorogo-4.jpg",
        "images/race-events/siksorogo-5.jpg",
        "images/race-events/siksorogo-6.jpg",
        "images/race-events/siksorogo-7.jpg",
        "images/race-events/siksorogo-8.jpg",
        "images/race-events/siksorogo-9.jpg",
        "images/race-events/siksorogo-10.jpg",
        "images/race-events/siksorogo-11.jpg",
        "images/race-events/siksorogo-12.jpg"
      ]
    },
    "bts100": {
      title: "Bromo Tengger Semeru (BTS100) Ultra",
      meta: "2025",
      photos: [
        "images/race-events/bts100-1.jpg",
        "images/race-events/bts100-2.jpg",
        "images/race-events/bts100-3.jpg",
        "images/race-events/bts100-4.jpg",
        "images/race-events/bts100-5.jpg",
        "images/race-events/bts100-6.jpg",
        "images/race-events/bts100-7.jpg",
        "images/race-events/bts100-8.jpg",
        "images/race-events/bts100-9.jpg",
        "images/race-events/bts100-10.jpg",
        "images/race-events/bts100-11.jpg",
        "images/race-events/bts100-12.jpg"
      ]
    },
    "utmb-toba": {
      title: "Trail of the Kings – Lake Toba by UTMB",
      meta: "2025",
      photos: [
        "images/race-events/utmb-toba-1.jpg",
        "images/race-events/utmb-toba-2.jpg",
        "images/race-events/utmb-toba-3.jpg",
        "images/race-events/utmb-toba-4.jpg",
        "images/race-events/utmb-toba-5.jpg",
        "images/race-events/utmb-toba-6.jpg",
        "images/race-events/utmb-toba-7.jpg",
        "images/race-events/utmb-toba-8.jpg",
        "images/race-events/utmb-toba-9.jpg",
        "images/race-events/utmb-toba-10.jpg",
        "images/race-events/utmb-toba-11.jpg",
        "images/race-events/utmb-toba-12.jpg"
      ]
    }
  };

  /* -------------------------------------------------------
     3. RACE GALLERY ELEMENTS
     ------------------------------------------------------- */
  const galleryModal = document.getElementById("race-gallery");

  // The gallery is optional; stop if this page section is absent.
  if (!galleryModal) return;

  const mainImage = document.getElementById("race-gallery-main-image");
  const galleryTitle = document.getElementById("race-gallery-title");
  const galleryMeta = document.getElementById("race-gallery-meta");
  const thumbnails = document.getElementById("race-gallery-thumbnails");
  let lastGalleryTrigger = null;

  /* -------------------------------------------------------
     4. SELECT THE ACTIVE GALLERY PHOTO
     ------------------------------------------------------- */
  function selectPhoto(source, index) {
    mainImage.src = source;
    mainImage.alt = `${galleryTitle.textContent} — photo ${index + 1}`;

    thumbnails.querySelectorAll("button").forEach((button, buttonIndex) => {
      button.setAttribute("aria-pressed", String(buttonIndex === index));
    });
  }

  /* -------------------------------------------------------
     5. BUILD AND OPEN AN EVENT GALLERY
     ------------------------------------------------------- */
  function openGallery(eventKey, trigger) {
    const selectedEvent = galleryData[eventKey];

    if (!selectedEvent || !selectedEvent.photos.length) return;

    lastGalleryTrigger = trigger;
    galleryTitle.textContent = selectedEvent.title;
    galleryMeta.textContent = selectedEvent.meta;
    thumbnails.replaceChildren();

    // Create one thumbnail button for each event photo.
    selectedEvent.photos.forEach((source, index) => {
      const thumbnailButton = document.createElement("button");
      thumbnailButton.type = "button";
      thumbnailButton.className = "race-gallery-thumb";
      thumbnailButton.setAttribute("aria-label", `Show photo ${index + 1}`);
      thumbnailButton.setAttribute("aria-pressed", String(index === 0));

      const thumbnailImage = document.createElement("img");
      thumbnailImage.src = source;
      thumbnailImage.alt = "";
      thumbnailImage.loading = "lazy";

      thumbnailButton.appendChild(thumbnailImage);
      thumbnailButton.addEventListener("click", () => {
        selectPhoto(source, index);
      });

      thumbnails.appendChild(thumbnailButton);
    });

    // Display the first image and reveal the modal.
    selectPhoto(selectedEvent.photos[0], 0);
    galleryModal.classList.add("is-open");
    galleryModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("gallery-open");

    galleryModal.querySelector(".race-gallery-close")?.focus();
  }

  /* -------------------------------------------------------
     6. CLOSE THE GALLERY
     ------------------------------------------------------- */
  function closeGallery() {
    galleryModal.classList.remove("is-open");
    galleryModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("gallery-open");

    // Return keyboard focus to the event button that opened it.
    lastGalleryTrigger?.focus();
  }

  /* -------------------------------------------------------
     7. GALLERY EVENT LISTENERS
     ------------------------------------------------------- */

  // Open the relevant gallery when an event name is clicked.
  document.querySelectorAll(".race-event-link").forEach((button) => {
    button.addEventListener("click", () => {
      openGallery(button.dataset.event, button);
    });
  });

  // Close the gallery from the close button or backdrop.
  galleryModal.querySelectorAll("[data-close-gallery]").forEach((button) => {
    button.addEventListener("click", closeGallery);
  });

  // Allow the Escape key to close the active gallery.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && galleryModal.classList.contains("is-open")) {
      closeGallery();
    }
  });
});

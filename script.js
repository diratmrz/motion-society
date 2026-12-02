(() => {
  const toggle = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector("#mobile-nav");

  if (!toggle || !mobileNav) return;

  const closeMenu = () => {
    mobileNav.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    toggle.textContent = "☰";
  };

  toggle.addEventListener("click", () => {
    const isOpening = mobileNav.hidden;
    mobileNav.hidden = !isOpening;
    toggle.setAttribute("aria-expanded", String(isOpening));
    toggle.setAttribute("aria-label", isOpening ? "Close navigation" : "Open navigation");
    toggle.textContent = isOpening ? "×" : "☰";
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) closeMenu();
  });
})();

const siteHeader = document.querySelector(".site-header");
const desktopProjectsToggle = document.querySelector(".projects-toggle");
const desktopProjectsMenu = document.querySelector("#desktop-projects-menu");
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const mobileMenu = document.querySelector("#mobile-nav");
const mobileProjectsToggle = document.querySelector(".mobile-projects-toggle");
const mobileProjectsMenu = document.querySelector("#mobile-projects-menu");

function setExpanded(button, panel, expanded) {
  button.setAttribute("aria-expanded", String(expanded));
  panel.hidden = !expanded;
}

function closeMenus() {
  setExpanded(desktopProjectsToggle, desktopProjectsMenu, false);
  setExpanded(mobileMenuToggle, mobileMenu, false);
  setExpanded(mobileProjectsToggle, mobileProjectsMenu, false);
}

desktopProjectsToggle.addEventListener("click", () => {
  const expanded = desktopProjectsToggle.getAttribute("aria-expanded") === "true";
  closeMenus();
  if (!expanded) {
    setExpanded(desktopProjectsToggle, desktopProjectsMenu, true);
  }
});

mobileMenuToggle.addEventListener("click", () => {
  const expanded = mobileMenuToggle.getAttribute("aria-expanded") === "true";
  closeMenus();
  if (!expanded) {
    setExpanded(mobileMenuToggle, mobileMenu, true);
  }
});

mobileProjectsToggle.addEventListener("click", () => {
  const expanded = mobileProjectsToggle.getAttribute("aria-expanded") === "true";
  setExpanded(mobileProjectsToggle, mobileProjectsMenu, !expanded);
});

siteHeader.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a")) {
    closeMenus();
  }
});

document.addEventListener("click", (event) => {
  if (event.target instanceof Node && !siteHeader.contains(event.target)) {
    closeMenus();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  const desktopWasOpen = desktopProjectsToggle.getAttribute("aria-expanded") === "true";
  const mobileMenuWasOpen = mobileMenuToggle.getAttribute("aria-expanded") === "true";
  const mobileProjectsWereOpen = mobileProjectsToggle.getAttribute("aria-expanded") === "true";

  if (desktopWasOpen || mobileMenuWasOpen || mobileProjectsWereOpen) {
    closeMenus();
    if (mobileMenuWasOpen) {
      mobileMenuToggle.focus();
    } else if (mobileProjectsWereOpen) {
      mobileProjectsToggle.focus();
    } else {
      desktopProjectsToggle.focus();
    }
  }
});

window.matchMedia("(max-width: 699px)").addEventListener("change", closeMenus);

function updateHeaderOnScroll() {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}

updateHeaderOnScroll();
window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });

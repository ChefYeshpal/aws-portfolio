const siteHeader = document.querySelector(".site-header");
const desktopProjectsToggle = document.querySelector(".projects-toggle");
const desktopProjectsMenu = document.querySelector("#desktop-projects-menu");
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const mobileMenu = document.querySelector("#mobile-nav");
const mobileProjectsToggle = document.querySelector(".mobile-projects-toggle");
const mobileProjectsMenu = document.querySelector("#mobile-projects-menu");

function setExpanded(button, panel, expanded) {
  button.setAttribute("aria-expanded", String(expanded));

  if (panel !== mobileMenu) {
    panel.hidden = !expanded;
    return;
  }

  if (expanded) {
    panel.hidden = false;
    panel.inert = false;
    if (panel.classList.contains("is-open")) {
      return;
    }
    requestAnimationFrame(() => {
      if (button.getAttribute("aria-expanded") === "true") {
        panel.classList.add("is-open");
      }
    });
    return;
  }

  const wasOpen = panel.classList.contains("is-open");
  panel.classList.remove("is-open");
  panel.inert = true;
  if (panel.hidden || !wasOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    panel.hidden = true;
    return;
  }

  const hideAfterTransition = (event) => {
    if (event.target !== panel || event.propertyName !== "grid-template-rows") {
      return;
    }
    panel.removeEventListener("transitionend", hideAfterTransition);
    if (button.getAttribute("aria-expanded") === "false") {
      panel.hidden = true;
    }
  };
  panel.addEventListener("transitionend", hideAfterTransition);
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

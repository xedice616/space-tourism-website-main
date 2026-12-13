// Elements we need on every page
const menuButton = document.querySelector(".menu-button");
const menuIcon = document.querySelector(".menu-button img");
const mainNav = document.querySelector(".main-nav");

function openMenu() {
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "Close menu");
  menuIcon.src = "./assets/shared/icon-close.svg";
}

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  menuIcon.src = "./assets/shared/icon-hamburger.svg";
}

// Open or close the menu with the button
menuButton.addEventListener("click", function () {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";

  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
});

// Close the menu when a link inside it is clicked
mainNav.addEventListener("click", function (event) {
  if (event.target.closest("a")) {
    closeMenu();
  }
});

// Close the menu with the Escape key
document.addEventListener("keydown", function (event) {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";

  if (event.key === "Escape" && isOpen) {
    closeMenu();
    menuButton.focus(); // put keyboard users back on the button
  }
});

// Close the menu when the window becomes wide enough for the normal navigation.
// 40em is the same breakpoint as the tablet styles in style.css.
const wideScreen = window.matchMedia("(min-width: 40em)");

wideScreen.addEventListener("change", function (event) {
  if (event.matches) {
    closeMenu();
  }
});

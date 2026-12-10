// Small enhancements: mobile navigation, current year and editable contact links.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

/*
  BEFORE PUBLISHING:
  1. Replace YOUR_EMAIL@example.com in index.html with your professional email.
  2. Replace the LinkedIn and GitHub profile URLs with your actual profile URLs.
  3. Replace the illustrative project cards with approved photos and verified case-study details.
*/

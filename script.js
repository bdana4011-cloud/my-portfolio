// Wait until the HTML is loaded before selecting elements.
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a");
  const sections = document.querySelectorAll("main section[id]");
  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");

  // Toggle the mobile navigation menu when the menu button is clicked.
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  // Close the mobile menu after a navigation link is selected.
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });

  // Highlight the current section link as the visitor scrolls.
  const updateActiveLink = () => {
    let currentSectionId = "home";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 140;

      if (window.scrollY >= sectionTop) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute("href") === `#${currentSectionId}`;
      link.classList.toggle("active", isCurrent);
    });
  };

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  // Provide friendly feedback for the static contact form.
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent =
      "Thank you. This static form is ready to connect to an email or form service.";
    contactForm.reset();
  });
});

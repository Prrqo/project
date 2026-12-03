
// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// RESERVATION FORM

const form = document.querySelector("#reservation-form");
const message = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    message.textContent =
        "Thank you! Your reservation request is ready.";

    form.reset();
});

// AUTOMATIC FOOTER YEAR

document.querySelector("#year").textContent =
    new Date().getFullYear();

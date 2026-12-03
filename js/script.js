
// ===========================
// MOBILE NAVIGATION
// ===========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// ===========================
// AUTOMATIC FOOTER YEAR
// ===========================

const year = document.querySelector("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// ===========================
// MENU CATEGORY FILTER
// ===========================

const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        const category = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        menuItems.forEach(item => {

            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }

        });
    });
});

// ===========================
// RESERVATION DATE
// Prevent past dates
// ===========================

const dateInput = document.querySelector("#reservation-date");

if (dateInput) {
    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localToday;
}

// ===========================
// RESERVATION FORM
// Frontend demonstration
// ===========================

const reservationForm = document.querySelector("#reservation-form");
const reservationMessage = document.querySelector("#reservation-message");

if (reservationForm && reservationMessage) {

    reservationForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!reservationForm.reportValidity()) return;

        const formData = new FormData(reservationForm);
        const name = formData.get("name");

        reservationMessage.textContent =
            `Thank you, ${name}! Your request has been received in this demo.`;

        reservationForm.reset();
    });
}

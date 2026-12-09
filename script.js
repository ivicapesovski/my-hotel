const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const bookingForm = document.querySelector("#booking-form");
const roomSelect = document.querySelector("#room-type");
const checkinInput = document.querySelector("#checkin");
const checkoutInput = document.querySelector("#checkout");
const statusEl = document.querySelector("#form-status");
const yearEl = document.querySelector("#year");

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Mobile menu toggle
if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Set minimum check-in/check-out dates to today
const today = new Date().toISOString().split("T")[0];
if (checkinInput && checkoutInput) {
  checkinInput.min = today;
  checkoutInput.min = today;

  checkinInput.addEventListener("change", () => {
    if (checkinInput.value) {
      checkoutInput.min = checkinInput.value;
      if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
        checkoutInput.value = "";
      }
    }
  });
}

// Pre-select room from room cards
document.querySelectorAll(".select-room").forEach((button) => {
  button.addEventListener("click", () => {
    const roomName = button.getAttribute("data-room");
    if (roomSelect && roomName) {
      roomSelect.value = roomName;
    }
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
    if (checkinInput) {
      checkinInput.focus();
    }
  });
});

// Client-side reservation inquiry validation & confirmation
if (bookingForm && statusEl) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    statusEl.className = "form-status";

    if (!bookingForm.checkValidity()) {
      statusEl.textContent = "Please fill in all required fields with valid information.";
      statusEl.classList.add("is-error");
      bookingForm.reportValidity();
      return;
    }

    if (checkinInput.value && checkoutInput.value && checkoutInput.value <= checkinInput.value) {
      statusEl.textContent = "Check-out date must be after the check-in date.";
      statusEl.classList.add("is-error");
      checkoutInput.focus();
      return;
    }

    const name = bookingForm.elements.name.value.trim();
    const roomType = bookingForm.elements.roomType.value;

    statusEl.textContent = `Thank you, ${name}! Your inquiry for the ${roomType} (${checkinInput.value} to ${checkoutInput.value}) has been received.`;
    statusEl.classList.add("is-success");
    bookingForm.reset();
  });
}

/* Mobile menu */
const menuButton = document.querySelector(".btn__menu");

function openMenu() {
  document.body.classList.add("menu--open");
  menuButton.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  document.body.classList.remove("menu--open");
  menuButton.setAttribute("aria-expanded", "false");
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

/* Phones: start long checklists closed so the page stays short */
if (window.matchMedia("(max-width: 640px)").matches) {
  document.querySelectorAll(".checklist[open]").forEach((list) => {
    list.removeAttribute("open");
  });
}

/* Review mode: add ?review to any page URL to outline guessed (placeholder) content */
if (new URLSearchParams(window.location.search).has("review")) {
  document.body.classList.add("review--on");
}

/* Hours table: highlight today's row */
const hoursRows = document.querySelectorAll("[data-day]");
const today = new Date().getDay();
hoursRows.forEach((row) => {
  if (Number(row.dataset.day) === today) {
    row.classList.add("hours__row--today");
  }
});

/* Footer year */
document.querySelectorAll(".footer__year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

/* Consultation request form (Formspree) */
const consultForm = document.querySelector(".consult__form");

if (consultForm) {
  consultForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = consultForm.querySelector(".consult__status");
    const button = consultForm.querySelector("button[type='submit']");

    function showStatus(message, type) {
      status.textContent = message;
      status.className =
        "consult__status consult__status--show consult__status--" + type;
    }

    if (consultForm.action.includes("YOUR_FORM_ID")) {
      showStatus(
        "This form isn't connected yet. Please call (575) 805-9993 to book your consultation for now.",
        "error"
      );
      return;
    }

    button.disabled = true;
    button.textContent = "Sending...";

    try {
      const response = await fetch(consultForm.action, {
        method: "POST",
        body: new FormData(consultForm),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("Request failed");

      consultForm.reset();
      showStatus(
        "Thank you! We received your request and will reach out within one business day to set up your consultation.",
        "success"
      );
    } catch (error) {
      showStatus(
        "Something went wrong sending your request. Please call (575) 805-9993 instead.",
        "error"
      );
    } finally {
      button.disabled = false;
      button.textContent = "Request my consultation";
    }
  });
}

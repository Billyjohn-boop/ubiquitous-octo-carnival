"use strict";

const viewNames = {
  home: "Home",
  bmi: "BMI calculation",
  appointment: "Appointments",
  emergency: "Emergency help"
};

const views = document.querySelectorAll(".view");
const navigationButtons = document.querySelectorAll("[data-view]");
const pageLabel = document.getElementById("current-page");
const todayLabel = document.getElementById("today-label");

function showView(name, updateHash = true) {
  if (!Object.prototype.hasOwnProperty.call(viewNames, name)) {
    name = "home";
  }

  views.forEach((view) => {
    view.hidden = view.id !== `${name}-view`;
  });

  navigationButtons.forEach((button) => {
    const active = button.dataset.view === name;
    button.classList.toggle("active", active);
    if (active) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  pageLabel.textContent = viewNames[name];
  if (updateHash) {
    window.history.replaceState(null, "", `#${name}`);
  }
}

navigationButtons.forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.view));
});

document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.go));
});

window.addEventListener("hashchange", () => {
  showView(window.location.hash.slice(1), false);
});

todayLabel.textContent = new Intl.DateTimeFormat("en-PH", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric"
}).format(new Date());

showView(window.location.hash.slice(1) || "home", false);


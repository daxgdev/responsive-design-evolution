import { $, $all } from "./utils.js";

const navbar = $(".navbar");
const navbarButton = $(".navbar-button");
const lines = $all(".navbar-button > .line");
const tabs = $all(".tab");
const sections = $all("main > section");

// --- Navbar burger menu ---
navbarButton.onclick = () => {
  navbar.classList.toggle("active");
  lines.forEach((line) => {
    line.classList.toggle("active");
  });
};

// --- Tab navigation ---
function showSection(sectionId) {
  sections.forEach((section) => {
    if (section.dataset.id === sectionId) {
      section.classList.add("visible");
    } else {
      section.classList.remove("visible");
    }
  });

  tabs.forEach((tab) => {
    if (tab.dataset.section === sectionId) {
      tab.classList.add("active");
    } else {
      tab.classList.remove("active");
    }
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    showSection(tab.dataset.section);

    // Close mobile navbar on tab click
    navbar.classList.remove("active");
    lines.forEach((line) => line.classList.remove("active"));
  });
});

// Show the first section by default
const firstTab = tabs[0];
showSection(firstTab.dataset.section);

import { loadSettings, saveSettings } from "./settings.js";

const themeToggle = document.getElementById("themeToggle");
const languageSelect = document.getElementById("languageSelect");

// Load existing settings
let settings = loadSettings();

// Apply saved theme
if (settings.theme === "dark") {
    document.body.classList.add("dark");
    themeToggle.checked = true;
}

// Apply saved language
languageSelect.value = settings.language;

// Theme toggle listener
themeToggle.addEventListener("change", () => {
    if (themeToggle.checked) {
        document.body.classList.add("dark");
        settings.theme = "dark";
    } else {
        document.body.classList.remove("dark");
        settings.theme = "light";
    }

    saveSettings(settings);
});

// Language change listener
languageSelect.addEventListener("change", () => {
    settings.language = languageSelect.value;
    saveSettings(settings);
});

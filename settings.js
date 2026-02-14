const STORAGE_KEY = "userSettings";

// Load settings from localStorage
export function loadSettings() {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
        return {
            theme: "light",
            language: "en"
        };
    }

    return JSON.parse(saved);
}

// Save settings to localStorage
export function saveSettings(settings) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

// =============================
// Light / dark mode toggle
// =============================
const THEME_KEY = "theme";

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
}

// Initialise on load
applyTheme(localStorage.getItem(THEME_KEY));

// Toggle on button click (subsections don't have the button)
document.querySelector("#theme-toggle")?.addEventListener("click", () => {
    const theme = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(theme);
    localStorage.setItem(THEME_KEY, theme);
});

// Update when another document changes the theme
window.addEventListener("storage", (e) => {
    if (e.key === THEME_KEY) applyTheme(e.newValue);
});
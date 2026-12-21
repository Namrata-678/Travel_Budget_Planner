
// =================================
// TRAVEL BUDGET PLANNER
// THEME MANAGEMENT
// =================================

// Apply selected theme

function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    localStorage.setItem("travelPlannerTheme", theme);

    const themeButton = document.getElementById("themeToggle");

    if (themeButton) {

        themeButton.innerHTML =
            theme === "dark"
                ? '<i class="bi bi-sun-fill"></i>'
                : '<i class="bi bi-moon-stars-fill"></i>';

        themeButton.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );
    }
}


// Load saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem(
        "travelPlannerTheme"
    );

    applyTheme(savedTheme || "light");
}

// Toggle between light and dark mode
function toggleTheme() {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
}

// Load theme when page loads
document.addEventListener("DOMContentLoaded", loadTheme);

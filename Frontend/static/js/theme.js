
// =================================
// TRAVELMATE - THEME MANAGEMENT
// =================================

// Apply selected theme
function applyTheme(theme) {

    // Validate theme
    if (theme !== "light" && theme !== "dark") {
        theme = "dark";
    }

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    // Save user preference
    localStorage.setItem("travelPlannerTheme", theme);

    // Update theme toggle button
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

    // Default theme: Dark Ocean
    applyTheme(savedTheme || "dark");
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

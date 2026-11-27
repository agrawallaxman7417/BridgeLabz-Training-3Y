// Q4 – Theme switcher using setAttribute()
const themeButtons = document.querySelectorAll("[data-theme-choice]");
const themeStatus = document.getElementById("themeStatus");

function applyTheme(themeName) {
    // Store the selected theme in the required custom data attribute.
    document.body.setAttribute("data-theme", themeName);
    document.body.classList.remove("theme-light", "theme-dark", "theme-blue");
    document.body.classList.add(`theme-${themeName}`);
    themeStatus.textContent = `Current theme: ${themeName}`;
}

themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        applyTheme(button.getAttribute("data-theme-choice"));
    });
});

// Apply the default theme on page load.
applyTheme("light");

// theme.js
    // Hanterar växling mellan mörkt och ljust tema

const lightMode = document.querySelector(".light-mode");
const toggleIcon = lightMode.querySelector("img");

function applyTheme(isDarkMode) {
    document.body.classList.toggle("dark-mode", isDarkMode);

    toggleIcon.src = isDarkMode
        ? "svg/toggle_on_35dp_1F1F1F_FILL0_wght400_GRAD0_opsz40.svg"
        : "svg/toggle_off_35dp_1F1F1F_FILL0_wght400_GRAD0_opsz40.svg";

    lightMode.setAttribute("aria-pressed", String(isDarkMode));
}

applyTheme(localStorage.getItem("theme") === "dark");

lightMode.addEventListener("click", () => {
    const isDarkMode = !document.body.classList.contains("dark-mode");

    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    applyTheme(isDarkMode);
});
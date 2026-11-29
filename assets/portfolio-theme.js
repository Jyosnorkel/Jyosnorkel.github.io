(() => {
  const storageKey = "jy-theme";
  const button = document.querySelector(".theme-toggle");
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

  let savedTheme;
  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {
    // The system theme is still available when storage is blocked.
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    button.textContent = theme === "dark" ? "☀︎" : "☾";
    button.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }

  applyTheme(savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : systemTheme.matches ? "dark" : "light");
  button.hidden = false;

  button.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // The choice still applies on the current page.
    }
    applyTheme(theme);
  });
})();

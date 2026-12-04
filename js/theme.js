(() => {
  const storageKey = "theme";
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");

  if (!toggle) return;

  function applyTheme(theme) {
    const isDark = theme === "dark";

    if (isDark) {
      root.dataset.theme = "dark";
    } else {
      delete root.dataset.theme;
    }

    const label = isDark ? "Switch to light mode" : "Switch to dark mode";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("title", label);
  }

  let savedTheme = "light";
  try {
    if (localStorage.getItem(storageKey) === "dark") {
      savedTheme = "dark";
    }
  } catch {
    // Ignore storage access errors
  }

  applyTheme(savedTheme);

  toggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);

    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch {
      // Ignore storage access errors
    }
  });
})();

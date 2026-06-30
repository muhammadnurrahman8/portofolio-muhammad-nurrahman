(function () {
  const STORAGE_KEY = "admin-theme";
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = theme === "light" ? "☀️" : "🌙";
  }

  const saved = localStorage.getItem(STORAGE_KEY) || "dark";
  applyTheme(saved);

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(localStorage.getItem(STORAGE_KEY) || "dark");
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      const current = localStorage.getItem(STORAGE_KEY) || "dark";
      const next = current === "light" ? "dark" : "light";
      localStorage.setItem(STORAGE_KEY, next);
      applyTheme(next);
    });
  });
})();

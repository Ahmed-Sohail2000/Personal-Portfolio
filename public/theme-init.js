// Runs before first paint so the page never flashes the wrong palette.
// External, not inline, because the Content-Security-Policy blocks inline scripts.
(function () {
  var theme = null;
  try {
    theme = localStorage.getItem("theme");
  } catch {
    /* storage unavailable */
  }
  if (theme !== "light" && theme !== "dark") {
    theme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  document.documentElement.setAttribute("data-theme", theme);
})();

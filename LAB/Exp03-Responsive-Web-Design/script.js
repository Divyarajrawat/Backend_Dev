(function () {
  "use strict";
  const indicator = document.getElementById("bp-indicator");
  function updateViewport() {
    const w = window.innerWidth;
    const label = w <= 640 ? "Mobile" : w <= 1024 ? "Tablet" : "Desktop";
    indicator.textContent = `Viewport: ${w}px (${label})`;
  }
  updateViewport();
  window.addEventListener("resize", updateViewport);

  document.getElementById("rwd-toggle").addEventListener("click", () => {
    document.getElementById("rwd-links").classList.toggle("show");
  });
})();

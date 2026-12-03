(function () {
  "use strict";
  const saved = localStorage.getItem("bd_theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("sp-theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme");
        const next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("bd_theme", next);
      });
    }

    document.querySelectorAll("[data-sp-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.closest("[data-tab-group]") || document;
        group.querySelectorAll("[data-sp-tab]").forEach((b) => b.classList.remove("active"));
        group.querySelectorAll("[data-sp-panel]").forEach((p) => (p.hidden = true));
        btn.classList.add("active");
        const target = group.querySelector(`[data-sp-panel="${btn.dataset.spTab}"]`);
        if (target) target.hidden = false;
      });
    });
  });
})();

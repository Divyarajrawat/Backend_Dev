(function () {
  "use strict";

  const range = document.getElementById("lab-score");
  const out = document.getElementById("score-out");
  range.addEventListener("input", () => { out.textContent = range.value; });

  const form = document.getElementById("html5-form");
  const result = document.getElementById("form-result");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const payload = {
      email: document.getElementById("student-email").value,
      date: document.getElementById("lab-date").value,
      stack: document.getElementById("tech-choice").value || "Not selected",
      color: document.getElementById("accent-color").value,
      score: Number(range.value)
    };
    result.textContent = "Validated HTML5 Payload:\n" + JSON.stringify(payload, null, 2);
  });

  const dialog = document.getElementById("native-dialog");
  document.getElementById("open-dialog-btn").addEventListener("click", () => dialog.showModal());

  const canvas = document.getElementById("demo-canvas");
  const ctx = canvas.getContext("2d");

  function drawCanvas(accent) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const nodes = [
      { x: 55, label: "Browser", color: accent || "#6366f1" },
      { x: 185, label: "REST API", color: "#0ea5e9" },
      { x: 315, label: "Database", color: "#10b981" }
    ];

    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(125, 95);
    ctx.lineTo(185, 95);
    ctx.moveTo(275, 95);
    ctx.lineTo(315, 95);
    ctx.stroke();

    nodes.forEach((n) => {
      ctx.fillStyle = n.color;
      ctx.beginPath();
      ctx.roundRect(n.x, 65, 90, 60, 10);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 13px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(n.label, n.x + 45, 100);
    });

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "12px monospace";
    ctx.textAlign = "left";
    ctx.fillText("HTML5 <canvas> Pipeline Render (" + new Date().toLocaleTimeString() + ")", 16, 26);
  }

  drawCanvas("#4f46e5");
  document.getElementById("redraw-canvas").addEventListener("click", () => {
    drawCanvas(document.getElementById("accent-color").value);
  });
})();

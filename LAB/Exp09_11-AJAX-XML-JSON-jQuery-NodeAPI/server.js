const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3009;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "exp09-11-node-api", timestamp: new Date().toISOString() });
});

app.get("/api/courses", (req, res) => {
  const raw = fs.readFileSync(path.join(__dirname, "data", "courses.json"), "utf8");
  res.json(JSON.parse(raw));
});

app.post("/api/feedback", (req, res) => {
  const { name, message } = req.body || {};
  if (!name || !message) {
    return res.status(400).json({ error: "Both name and message are required." });
  }
  res.status(201).json({ received: true, name, message, serverTime: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Exp 09-11 AJAX & Node API running on http://localhost:${PORT}`);
});

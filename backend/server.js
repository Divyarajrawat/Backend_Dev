const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Request logger middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const ms = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`);
  });
  next();
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "upes-backend-gateway",
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

app.get("/api/course", (req, res) => {
  res.json({
    title: "Backend Development – UPES 2026",
    university: process.env.UNIVERSITY || "UPES",
    academicYear: process.env.ACADEMIC_YEAR || "2026",
    stats: { labs: 13, theoryUnits: 7, assignments: 2, pblProjects: 1 }
  });
});

app.post("/api/echo", (req, res) => {
  res.status(201).json({
    receivedAt: new Date().toISOString(),
    headers: { "content-type": req.headers["content-type"] || null },
    body: req.body
  });
});

// Serve static portal root when running locally
app.use(express.static(path.join(__dirname, "..")));

app.listen(PORT, () => {
  console.log(`Backend Gateway running at http://localhost:${PORT}`);
});

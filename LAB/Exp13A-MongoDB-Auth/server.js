const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 3013;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/upes_auth_lab";

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));
app.use("/api/auth", authRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    mongoState: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
  });
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB:", MONGO_URI);
    app.listen(PORT, () => console.log(`Exp 13A Auth API running at http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });

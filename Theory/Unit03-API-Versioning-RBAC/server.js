const express = require("express");
const app = express();
const PORT = process.env.PORT || 4003;

app.use(express.json());
app.use(express.static(__dirname));

const PERMISSIONS = {
  student: ["grades:read"],
  faculty: ["grades:read", "grades:write"],
  admin: ["grades:read", "grades:write", "users:manage"]
};

function authorize(requiredPermission) {
  return (req, res, next) => {
    const role = (req.headers["x-user-role"] || "student").toLowerCase();
    const allowed = PERMISSIONS[role] || [];
    if (!allowed.includes(requiredPermission)) {
      return res.status(403).json({
        error: "Forbidden",
        role,
        requiredPermission
      });
    }
    req.role = role;
    next();
  };
}

// API v1: Flat payload
app.get("/api/v1/grades", authorize("grades:read"), (req, res) => {
  res.set("Deprecation", "true");
  res.json({ version: "v1", student: "Aarav", grade: "A+" });
});

// API v2: Structured envelope with metadata
app.get("/api/v2/grades", authorize("grades:read"), (req, res) => {
  res.json({
    apiVersion: "2.0",
    role: req.role,
    data: [{ sapId: "5900101", course: "CSFS3008", grade: "A+", credits: 4 }]
  });
});

app.post("/api/v2/grades", authorize("grades:write"), (req, res) => {
  res.status(201).json({ apiVersion: "2.0", updatedBy: req.role, record: req.body });
});

app.delete("/api/v2/users/:id", authorize("users:manage"), (req, res) => {
  res.json({ apiVersion: "2.0", deletedUserId: req.params.id, by: req.role });
});

app.listen(PORT, () => console.log(`Unit 03 Versioning & RBAC running on http://localhost:${PORT}`));

const express = require("express");
const cookieParser = require("cookie-parser");
const session = require("express-session");

const app = express();
const PORT = process.env.PORT || 4001;

app.use(express.json());
app.use(cookieParser());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "upes_theory_unit1_secret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 1000 * 60 * 30 }
  })
);
app.use(express.static(__dirname));

const items = [{ id: 1, title: "HTTP Lifecycle", status: "active" }];

app.get("/api/cookie-demo", (req, res) => {
  const visits = Number(req.cookies.visits || 0) + 1;
  res.cookie("visits", String(visits), { httpOnly: true, sameSite: "lax" });
  res.json({ cookieVisits: visits, rawCookies: req.cookies });
});

app.post("/api/session/login", (req, res) => {
  const username = (req.body && req.body.username) || "student";
  req.session.user = { username, loggedInAt: new Date().toISOString() };
  req.session.views = (req.session.views || 0) + 1;
  res.json({ sessionId: req.sessionID, session: req.session });
});

app.get("/api/session/me", (req, res) => {
  if (!req.session.user) return res.status(401).json({ error: "No active session" });
  req.session.views += 1;
  res.json({ sessionId: req.sessionID, user: req.session.user, views: req.session.views });
});

app.get("/api/items", (req, res) => res.json(items));
app.post("/api/items", (req, res) => {
  const item = { id: items.length + 1, title: req.body.title || "Untitled", status: "active" };
  items.push(item);
  res.status(201).json(item);
});

app.listen(PORT, () => console.log(`Theory Unit 01 running at http://localhost:${PORT}`));

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3012;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const STUDENTS = [
  { id: 1, name: "Aarav Mehta", branch: "B.Tech Full Stack", semester: 5 },
  { id: 2, name: "Ishita Kapoor", branch: "B.Tech Cloud", semester: 5 },
  { id: 3, name: "Kabir Singh", branch: "B.Tech DevOps", semester: 6 }
];

app.get("/", (req, res) => {
  res.render("index", {
    title: "Express + EJS Portal",
    greeting: req.query.name ? `Hello, ${req.query.name}!` : "Welcome to Express + EJS SSR"
  });
});

app.get("/students", (req, res) => {
  const q = (req.query.q || "").toLowerCase();
  const filtered = q ? STUDENTS.filter((s) => s.name.toLowerCase().includes(q)) : STUDENTS;
  res.render("students", { students: filtered, query: req.query.q || "" });
});

app.get("/students/:id", (req, res) => {
  const student = STUDENTS.find((s) => s.id === Number(req.params.id));
  if (!student) return res.status(404).send("Student not found");
  res.json(student);
});

app.get("/calculator", (req, res) => {
  res.render("calculator", { result: null, error: null, inputs: { a: "", b: "", op: "add" } });
});

app.post("/calculator", (req, res) => {
  const a = parseFloat(req.body.a);
  const b = parseFloat(req.body.b);
  const op = req.body.op;
  let result = null;
  let error = null;

  if (Number.isNaN(a) || Number.isNaN(b)) {
    error = "Please enter valid numbers.";
  } else {
    const ops = {
      add: a + b,
      sub: a - b,
      mul: a * b,
      div: b === 0 ? (error = "Cannot divide by zero") : a / b,
      mod: b === 0 ? (error = "Cannot modulo by zero") : a % b,
      pow: Math.pow(a, b)
    };
    if (!error) result = ops[op];
  }
  res.render("calculator", { result, error, inputs: { a: req.body.a, b: req.body.b, op } });
});

app.listen(PORT, () => {
  console.log(`Exp 12 Express + EJS running at http://localhost:${PORT}`);
});

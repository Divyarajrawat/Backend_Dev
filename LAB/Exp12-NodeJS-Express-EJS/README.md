# Experiment 12: Node.js, Express and EJS

## Objective
Build a server-side rendered Express.js web application using EJS templates, partials, query strings, route parameters, and URL-encoded POST forms.

## Files
- `server.js` — Express application with EJS view engine
- `views/partials/header.ejs` — Shared navigation partial
- `views/index.ejs`, `views/students.ejs`, `views/calculator.ejs` — EJS templates
- `index.html` — Interactive web portal showcase & route simulator

## How to Run
```bash
cd LAB/Exp12-NodeJS-Express-EJS
npm install
npm start
# Open http://localhost:3012
```

## Expected Output
- `/` renders greeting dynamically from `?name=` query parameter.
- `/students` filters student list and `/students/1` returns JSON.
- `/calculator` computes all 6 arithmetic operations via POST form submission.

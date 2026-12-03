# Experiment 09–11: AJAX, XML, JSON, jQuery and Node API

## Objective
Integrate asynchronous client-server communication using `XMLHttpRequest` (XML), `fetch` (JSON), jQuery DOM/AJAX helpers, and a custom Node.js Express REST API.

## Files
- `index.html` & `app.js` — Interactive AJAX/XML/JSON/jQuery frontend
- `data/students.xml` — Sample XML dataset
- `data/courses.json` — Sample JSON dataset
- `server.js` & `package.json` — Express REST API on port `3009`

## How to Run
```bash
cd LAB/Exp09_11-AJAX-XML-JSON-jQuery-NodeAPI
npm install
npm start
# Open http://localhost:3009/index.html
```

## Expected Output
- XML students load into an HTML table via `DOMParser`.
- JSON courses load via both `fetch()` and `jQuery.getJSON()`.
- `POST /api/feedback` echoes JSON payload with `201 Created`.

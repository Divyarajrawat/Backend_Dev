# Experiment 07 & 08: ES6 Modules, DOM and Events

## Objective
Implement modular ES6 JavaScript (`import`/`export`, classes, `async`/`await`), dynamic DOM manipulation, Event Delegation, and Event Capturing vs Bubbling.

## Files
- `index.html` — Interactive DOM & Event Lab UI
- `main.js` — Entry ES6 module
- `modules/domUtils.js` — DOM helper & async Promise delay utility
- `modules/taskStore.js` — ES6 `TaskStore` class with `localStorage` persistence

## How to Run
> Because browsers enforce CORS on `<script type="module">`, serve over HTTP:
```bash
python -m http.server 8000
# Open http://localhost:8000/LAB/Exp07_08-ES6-DOM-Events/index.html
```

## Expected Output
- Add, toggle, and delete tasks via a single delegated `click` listener on `#task-list`.
- Clicking the inner button logs the exact Capture -> Target -> Bubble event propagation trace.

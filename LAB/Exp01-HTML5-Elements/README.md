# Experiment 01: HTML5 Elements

## Objective
Create a web page showcasing semantic HTML5 layout landmarks, rich input controls, native interactive widgets (`<dialog>`, `<details>`, `<progress>`, `<meter>`), and graphics (`<canvas>` and `<svg>`).

## Files
- `index.html` — Semantic HTML5 document
- `style.css` — Layout and visual styling
- `script.js` — Native dialog, range output, form inspection, and Canvas rendering

## Concepts Covered
1. **Document Structure**: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<figure>`, `<figcaption>`.
2. **Form Controls**: `email`, `date`, `color`, `range`, `<datalist>`, `<output>`, and constraint validation.
3. **Interactive & Media**: `<dialog>.showModal()`, `<details>/<summary>`, `<progress>`, `<meter>`, inline `<svg>`, and 2D `<canvas>`.

## How to Run
```bash
python -m http.server 8000
# Open http://localhost:8000/LAB/Exp01-HTML5-Elements/index.html
```

## Expected Output
- All semantic blocks render cleanly in light/dark themes.
- Submitting the form displays validated JSON output; clicking "Open Native `<dialog>`" opens a modal dialog; Canvas redraws dynamically using the selected color input.

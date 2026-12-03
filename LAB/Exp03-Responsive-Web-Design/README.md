# Experiment 03: Responsive Web Design

## Objective
Build a responsive layout using pure HTML5 and CSS3 (no CSS frameworks) with Flexbox navigation, CSS Grid, fluid `clamp()` typography, and media queries.

## Files
- `index.html` — Responsive showcase page
- `style.css` — Flexbox navbar, 4/2/1 responsive CSS Grid, and `@media` breakpoints
- `script.js` — Live viewport width & breakpoint indicator + mobile menu toggle

## How to Run
```bash
python -m http.server 8000
# Open http://localhost:8000/LAB/Exp03-Responsive-Web-Design/index.html
```

## Expected Output
- Top badge displays current pixel width and active breakpoint (`Mobile`, `Tablet`, or `Desktop`).
- Cards automatically reflow across 4, 2, or 1 columns as the window resizes.

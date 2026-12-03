# Experiment 02: CSS Types and Selectors

## Objective
Demonstrate the four ways of applying CSS (External, `@import`, Internal, Inline) and CSS selector specificity & cascade resolution.

## Files
- `index.html` — Internal & Inline CSS examples + Specificity Calculator
- `external.css` — External stylesheet importing `imported.css`
- `imported.css` — Modular imported stylesheet

## Concepts Covered
- **CSS Inclusion Methods**: Inline `style`, Internal `<style>`, External `<link>`, `@import`
- **Selectors**: Universal, Element, Class, ID, Attribute (`[data-role]`), Child Combinator (`>`), Pseudo-classes (`:hover`, `:nth-child`), Pseudo-elements (`::before`)
- **Specificity Weight**: Inline > ID > Class/Attr/Pseudo-class > Element/Pseudo-element

## How to Run
```bash
python -m http.server 8000
# Open http://localhost:8000/LAB/Exp02-CSS-Types-Selectors/index.html
```

## Expected Output
- Four distinct color-coded CSS boxes render simultaneously.
- Typing any CSS selector into the Specificity Calculator updates its `(ID, Class, Element)` tuple in real time.

# Assignment 1: Persistent Notes Application

## Objective
Build a persistent Notes application backed by a SQLite database via FastAPI (`backend_app.py`), paired with an interactive frontend (`index.html`) and automated Pytest integration tests (`test_notes.py`).

## Files
- `backend_app.py` — FastAPI + SQLite CRUD API (`/api/health`, `/api/notes`)
- `test_notes.py` — Automated Pytest suite covering health, CRUD persistence, search, validation (`422`), and `404`
- `index.html`, `style.css`, `app.js` — Responsive Notes UI (auto-connects to SQLite API on `:8010`, falls back to `localStorage`)
- `requirements.txt`

## How to Run
```bash
cd ASSIGNMENTS/Assignment1-Persistent-Notes
pip install -r requirements.txt
pytest test_notes.py -v
uvicorn backend_app:app --reload --port 8010
```

## Expected Output
- `pytest test_notes.py -v` passes all 3 test functions (`3 passed`).
- Notes persist in `notes.db` across server restarts.

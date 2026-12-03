# CMS: Content Management System

## Objective
Build a complete Content Management System supporting article creation, publishing/draft toggling, filtering, and deletion with Express + EJS + JSON storage and an interactive browser editorial studio.

## Files
- `server.js` — Express + EJS CMS server (`/`, `GET/POST/PUT/DELETE /api/posts`)
- `data/posts.json` — Persisted article store
- `views/index.ejs` — Server-rendered article feed
- `index.html` — Interactive CMS editorial studio (`localStorage` backed)

## How to Run
```bash
cd LAB/CMS-Content-Management-System
npm install
npm start
# Open http://localhost:3016
```

## Expected Output
- Create, publish/unpublish, filter, and delete articles via both the browser UI and REST endpoints.

# Deployment Guide (GitHub Pages & Backend Hosting)

## 1. Static Academic Portal on GitHub Pages
This repository is configured for **GitHub Pages** out of the box:
- `.nojekyll` at the repository root ensures all folders and assets load without Jekyll filtering.
- All portal navigation links use clean relative paths (`LAB/...`, `Theory/...`, `ASSIGNMENTS/...`, `PBL/...`).

### Steps to Publish
1. Push the repository to GitHub (`main` branch).
2. Open **Settings -> Pages** on GitHub.
3. Under **Build and deployment**, select **Deploy from a branch** -> `main` / `/ (root)`.
4. Save; GitHub Pages will build and serve `index.html`.

## 2. Backend Applications (Render / Docker)
`render.yaml` at the repository root defines two web services:
1. `upes-backend-gateway` (Node.js service in `backend/`)
2. `upes-student-management-pbl` (Dockerized FastAPI service in `PBL/` with `/health` check)

To deploy backends on Render, connect your GitHub repository as a **Render Blueprint** using `render.yaml`, or run locally with Docker:
```bash
cd PBL
docker compose up --build -d
```

> Note: Backend services are not automatically live on GitHub Pages (which is static hosting only). Every experiment page includes local run instructions and interactive browser modes when a backend server is not running.

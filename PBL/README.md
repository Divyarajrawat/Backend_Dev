# PBL Project: Student Management REST API

A production-structured **FastAPI** microservice for managing student records with SQLite persistence, Pydantic v2 validation, request timing/ID logging, health checks, Docker & Docker Compose, Pytest automation, and GitHub Actions CI.

## Architecture & Files
- `main.py` — FastAPI application, request logging middleware, and REST endpoints
- `models.py` — Pydantic v2 request/response schemas
- `database.py` — SQLite connection helper and schema initialization
- `automationTesting.py` — Automated Pytest suite (`TestClient`)
- `Dockerfile` & `docker-compose.yml` — Containerized deployment with persistent volume
- `requirements.txt` & `.env.example`

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Health check & database status |
| `POST` | `/api/v1/students` | Create a new student (`201 Created`, `409 Conflict` on duplicate) |
| `GET` | `/api/v1/students` | List students with `?q=` search & `?semester=` filter |
| `GET` | `/api/v1/students/{id}` | Retrieve a student by ID |
| `PUT` | `/api/v1/students/{id}` | Update student attributes |
| `DELETE` | `/api/v1/students/{id}` | Delete a student record |
| `GET` | `/api/v1/stats` | Total count & average CGPA |

Interactive Swagger documentation is available at `/docs` and ReDoc at `/redoc`.

## How to Run Locally
```bash
cd PBL
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## How to Run Automated Tests
```bash
pytest PBL/automationTesting.py -v
```

## How to Run with Docker
```bash
cd PBL
docker compose up --build -d
curl http://localhost:8000/health
```

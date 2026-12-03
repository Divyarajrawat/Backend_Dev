# Theory Unit 05: Docker, CI/CD Pipeline and Health Monitoring

## Overview
Provides a FastAPI service (`health_app.py`) exposing liveness (`/health`), readiness (`/ready`), and telemetry (`/metrics`), packaged in a slim Docker container with a native `HEALTHCHECK`.

## How to Run
```bash
cd Theory/Unit05-Docker-CICD-Health
docker compose up --build -d
curl http://localhost:8005/health
```

## Expected Output
- `GET /health` returns `{"status":"healthy","uptime_seconds":...}`.
- `docker ps` reports container status `(healthy)`.

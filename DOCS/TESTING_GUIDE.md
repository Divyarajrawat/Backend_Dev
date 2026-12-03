# Automated Testing & Verification Guide

## 1. PBL Student Management REST API (`PBL/automationTesting.py`)
Tests `/health`, logging headers (`X-Request-ID`, `X-Process-Time-Ms`), full student CRUD lifecycle, duplicate `409 Conflict` handling, search/semester filtering, `/api/v1/stats`, and Pydantic `422` validation.
```bash
pip install -r PBL/requirements.txt
pytest PBL/automationTesting.py -v
```

## 2. Assignment 1 Persistent Notes (`ASSIGNMENTS/Assignment1-Persistent-Notes/test_notes.py`)
Tests `/api/health`, SQLite CRUD persistence, search filtering, and `404`/`422` responses.
```bash
pip install -r ASSIGNMENTS/Assignment1-Persistent-Notes/requirements.txt
pytest ASSIGNMENTS/Assignment1-Persistent-Notes/test_notes.py -v
```

## 3. Django To-Do Tests (`LAB/Exp15-Django-Todo`)
```bash
cd LAB/Exp15-Django-Todo
python manage.py test
```

## 4. Python Unit Scripts
```bash
python Theory/Unit02-SQL-3NF-Indexing/demo_sqlite.py
python Theory/Unit04-ThirdParty-API-TTL-Caching/cache_demo.py
python Theory/Unit06-Microservices-Discovery-Events/services_demo.py
python Theory/Unit07-Serverless-FaaS-Profiling/handler.py
python Theory/Unit07-Serverless-FaaS-Profiling/profiler.py
python ASSIGNMENTS/Assignment2-Postgres-MongoDB-JSONB/benchmark_comparison.py
```

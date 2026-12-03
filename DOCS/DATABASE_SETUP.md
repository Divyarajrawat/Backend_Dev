# Database Setup Guide (MongoDB, PostgreSQL & SQLite)

## 1. SQLite (Zero-Setup)
Used by:
- `PBL/` (`students.db`)
- `ASSIGNMENTS/Assignment1-Persistent-Notes/` (`notes.db`)
- `LAB/Exp15-Django-Todo/` (`db.sqlite3`)
- `Theory/Unit02-SQL-3NF-Indexing/` (`:memory:` SQLite)

SQLite requires no separate daemon; databases are initialized automatically on startup.

## 2. MongoDB (Exp 13A & Assignment 2)
Run locally via Docker:
```bash
docker run -d --name upes-mongo -p 27017:27017 mongo:7
```
Or install MongoDB Community Server locally and verify it listens on `mongodb://127.0.0.1:27017`.
Copy `.env.example` to `.env` inside `LAB/Exp13A-MongoDB-Auth/`.

## 3. PostgreSQL (Exp 14 & Assignment 2)
Run via Docker Compose:
```bash
cd LAB/Exp14-PostgreSQL-Database
docker compose up -d
```
For Assignment 2 (runs PostgreSQL 17 on port `5433` and MongoDB 7 on port `27018`):
```bash
cd ASSIGNMENTS/Assignment2-Postgres-MongoDB-JSONB
docker compose up -d
```

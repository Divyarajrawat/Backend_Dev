# Experiment 14: PostgreSQL Relational Database

## Objective
Design normalized PostgreSQL tables with primary keys, foreign keys (`ON DELETE CASCADE`), `CHECK` and `UNIQUE` constraints, and execute transactional `JOIN` and aggregation queries via `psql` and Node.js `pg`.

## Files
- `schema.sql` — DDL for `students`, `courses`, and `enrollments`
- `seed.sql` — Sample academic records
- `queries.sql` — `INNER JOIN` and `GROUP BY` queries
- `db_demo.js` — Node.js `pg` transactional query runner
- `docker-compose.yml` — Postgres 17 container with automatic schema/seed initialization

## How to Run
```bash
cd LAB/Exp14-PostgreSQL-Database
docker compose up -d
cp .env.example .env
npm install
npm start
```

## Expected Output
- Docker initializes `upes_backend_db` with 3 students, 2 courses, and 3 enrollments.
- `node db_demo.js` prints formatted tables for student enrollments and course CGPA averages.

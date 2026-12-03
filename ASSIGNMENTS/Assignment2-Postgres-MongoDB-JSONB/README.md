# Assignment 2: PostgreSQL JSONB vs MongoDB Comparison

## Objective
Implement equivalent semi-structured document storage, indexing (PostgreSQL GIN vs MongoDB Multikey B-Tree), and analytical queries across PostgreSQL and MongoDB, accompanied by a detailed comparison report (`REPORT.md`).

## Files
- `postgres_jsonb.sql` — PostgreSQL JSONB table, GIN index, containment & path queries
- `mongo_queries.js` — MongoDB document inserts, multikey index, and `explain("executionStats")`
- `docker-compose.yml` — Runs PostgreSQL 17 and MongoDB 7 side by side
- `benchmark_comparison.py` — Python benchmark script
- `REPORT.md` — Detailed technical analysis
- `index.html` — Interactive comparison dashboard

## How to Run
```bash
cd ASSIGNMENTS/Assignment2-Postgres-MongoDB-JSONB
docker compose up -d
docker exec -i a2_postgres_jsonb psql -U analyst -d jsonb_lab < postgres_jsonb.sql
docker exec -i a2_mongodb mongosh < mongo_queries.js
python benchmark_comparison.py
```

## Expected Output
- PostgreSQL executes `Bitmap Index Scan on idx_profiles_gin` for `@>` containment queries.
- MongoDB executes `IXSCAN` on `{ skills: 1 }` multikey index.

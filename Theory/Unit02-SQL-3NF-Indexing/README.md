# Theory Unit 02: SQL Schema, 3NF Normalization and Indexing

## Overview
Demonstrates progression from unnormalized schema (`schema_unnormalized.sql`) to Third Normal Form (`schema_3nf.sql`), plus a Python SQLite benchmark (`demo_sqlite.py`) comparing full table scans against B-Tree index seeks on 50,000 rows.

## How to Run
```bash
cd Theory/Unit02-SQL-3NF-Indexing
python demo_sqlite.py
```

## Expected Output
- Prints execution time in milliseconds for unindexed `SCAN` vs indexed `SEARCH USING INDEX idx_sap`, along with `EXPLAIN QUERY PLAN`.

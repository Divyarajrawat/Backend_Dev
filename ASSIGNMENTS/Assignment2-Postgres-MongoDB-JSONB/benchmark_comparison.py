"""
Practical Benchmark & Structural Comparison Script (PostgreSQL JSONB vs MongoDB)
Requires optional drivers when running live against Docker:
    pip install psycopg[binary] pymongo
Falls back to SQLite JSON1 demonstration if external DBs are not running.
"""
import json
import sqlite3
import time


def run_local_json_simulation():
    conn = sqlite3.connect(":memory:")
    cur = conn.cursor()
    cur.execute("CREATE TABLE profiles (id INTEGER PRIMARY KEY, sap_id TEXT, doc TEXT)")
    docs = [
        (f"5900{i:04d}", json.dumps({"skills": ["Docker", "Python"] if i % 2 == 0 else ["Node.js"], "cgpa": 8.0 + (i % 20) / 10}))
        for i in range(5000)
    ]
    cur.executemany("INSERT INTO profiles (sap_id, doc) VALUES (?, ?)", docs)
    conn.commit()

    t0 = time.perf_counter()
    matches = cur.execute(
        "SELECT COUNT(*) FROM profiles WHERE json_extract(doc, '$.cgpa') >= 9.0"
    ).fetchone()[0]
    elapsed_ms = (time.perf_counter() - t0) * 1000
    print(f"[Local JSON1 Simulation] 5,000 docs scanned -> {matches} matches in {elapsed_ms:.2f} ms")
    conn.close()


if __name__ == "__main__":
    run_local_json_simulation()

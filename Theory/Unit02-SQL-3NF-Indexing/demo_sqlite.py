import sqlite3
import time

def run_demo():
    conn = sqlite3.connect(":memory:")
    cur = conn.cursor()

    cur.execute("CREATE TABLE logs_no_idx (id INTEGER PRIMARY KEY, sap_id TEXT, score REAL)")
    cur.execute("CREATE TABLE logs_with_idx (id INTEGER PRIMARY KEY, sap_id TEXT, score REAL)")
    cur.execute("CREATE INDEX idx_sap ON logs_with_idx(sap_id)")

    rows = [(f"5900{i:05d}", (i % 100) / 10.0) for i in range(50000)]
    cur.executemany("INSERT INTO logs_no_idx (sap_id, score) VALUES (?, ?)", rows)
    cur.executemany("INSERT INTO logs_with_idx (sap_id, score) VALUES (?, ?)", rows)
    conn.commit()

    target = ("590049999",)
    t0 = time.perf_counter()
    cur.execute("SELECT * FROM logs_no_idx WHERE sap_id = ?", target).fetchall()
    t_no_idx = (time.perf_counter() - t0) * 1000

    t1 = time.perf_counter()
    cur.execute("SELECT * FROM logs_with_idx WHERE sap_id = ?", target).fetchall()
    t_idx = (time.perf_counter() - t1) * 1000

    plan_no = cur.execute("EXPLAIN QUERY PLAN SELECT * FROM logs_no_idx WHERE sap_id = ?", target).fetchall()
    plan_yes = cur.execute("EXPLAIN QUERY PLAN SELECT * FROM logs_with_idx WHERE sap_id = ?", target).fetchall()

    print(f"Full Table Scan (no index): {t_no_idx:.3f} ms | Plan: {plan_no}")
    print(f"B-Tree Index Seek (idx_sap): {t_idx:.3f} ms | Plan: {plan_yes}")
    conn.close()

if __name__ == "__main__":
    run_demo()

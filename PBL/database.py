import os
import sqlite3
from pathlib import Path

DEFAULT_DB = str(Path(__file__).parent / "students.db")


def get_db_path() -> str:
    return os.environ.get("DATABASE_PATH", DEFAULT_DB)


def get_connection() -> sqlite3.Connection:
    db_path = get_db_path()
    Path(db_path).parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_connection() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS students (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                sap_id TEXT UNIQUE NOT NULL,
                roll_number TEXT UNIQUE NOT NULL,
                full_name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                program TEXT NOT NULL,
                semester INTEGER NOT NULL CHECK (semester BETWEEN 1 AND 8),
                cgpa REAL NOT NULL CHECK (cgpa >= 0.0 AND cgpa <= 10.0),
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            )
            """
        )
        conn.commit()

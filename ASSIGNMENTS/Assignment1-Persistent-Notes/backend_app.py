import os
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field

DB_PATH = os.environ.get("NOTES_DB_PATH", str(Path(__file__).parent / "notes.db"))

app = FastAPI(title="Assignment 1: Persistent Notes API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_conn():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with get_conn() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS notes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                content TEXT NOT NULL,
                category TEXT NOT NULL DEFAULT 'General',
                pinned INTEGER NOT NULL DEFAULT 0,
                updated_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


init_db()


class NoteIn(BaseModel):
    title: str = Field(..., min_length=1, max_length=120)
    content: str = Field(..., min_length=1, max_length=5000)
    category: str = Field(default="General", max_length=40)
    pinned: bool = False


class NoteUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=120)
    content: Optional[str] = Field(default=None, min_length=1, max_length=5000)
    category: Optional[str] = Field(default=None, max_length=40)
    pinned: Optional[bool] = None


def row_to_dict(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "title": row["title"],
        "content": row["content"],
        "category": row["category"],
        "pinned": bool(row["pinned"]),
        "updated_at": row["updated_at"],
    }


@app.get("/api/health")
def health():
    return {"status": "ok", "database": "sqlite", "db_path": DB_PATH}


@app.get("/api/notes")
def list_notes(
    q: Optional[str] = Query(default=None),
    category: Optional[str] = Query(default=None),
):
    init_db()
    sql = "SELECT * FROM notes WHERE 1=1"
    params = []
    if q:
        sql += " AND (LOWER(title) LIKE ? OR LOWER(content) LIKE ?)"
        like = f"%{q.lower()}%"
        params.extend([like, like])
    if category and category.lower() != "all":
        sql += " AND LOWER(category) = ?"
        params.append(category.lower())
    sql += " ORDER BY pinned DESC, id DESC"
    with get_conn() as conn:
        rows = conn.execute(sql, params).fetchall()
    return [row_to_dict(r) for r in rows]


@app.post("/api/notes", status_code=201)
def create_note(note: NoteIn):
    init_db()
    now = datetime.now(timezone.utc).isoformat()
    with get_conn() as conn:
        cur = conn.execute(
            "INSERT INTO notes (title, content, category, pinned, updated_at) VALUES (?, ?, ?, ?, ?)",
            (note.title.strip(), note.content.strip(), note.category.strip(), int(note.pinned), now),
        )
        conn.commit()
        row = conn.execute("SELECT * FROM notes WHERE id = ?", (cur.lastrowid,)).fetchone()
    return row_to_dict(row)


@app.put("/api/notes/{note_id}")
def update_note(note_id: int, patch: NoteUpdate):
    init_db()
    with get_conn() as conn:
        existing = conn.execute("SELECT * FROM notes WHERE id = ?", (note_id,)).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Note not found")
        title = patch.title.strip() if patch.title is not None else existing["title"]
        content = patch.content.strip() if patch.content is not None else existing["content"]
        category = patch.category.strip() if patch.category is not None else existing["category"]
        pinned = int(patch.pinned) if patch.pinned is not None else existing["pinned"]
        now = datetime.now(timezone.utc).isoformat()
        conn.execute(
            "UPDATE notes SET title=?, content=?, category=?, pinned=?, updated_at=? WHERE id=?",
            (title, content, category, pinned, now, note_id),
        )
        conn.commit()
        row = conn.execute("SELECT * FROM notes WHERE id = ?", (note_id,)).fetchone()
    return row_to_dict(row)


@app.delete("/api/notes/{note_id}")
def delete_note(note_id: int):
    init_db()
    with get_conn() as conn:
        cur = conn.execute("DELETE FROM notes WHERE id = ?", (note_id,))
        conn.commit()
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Note not found")
    return {"deleted": note_id}


@app.get("/")
def serve_ui():
    return FileResponse(Path(__file__).parent / "index.html")

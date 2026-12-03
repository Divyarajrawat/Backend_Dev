import logging
import sqlite3
import time
import uuid
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from typing import List, Optional

from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware

from database import get_connection, init_db
from models import HealthOut, StudentCreate, StudentOut, StudentUpdate

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
)
logger = logging.getLogger("student-management-api")


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    logger.info("Student Management API database initialized.")
    yield


app = FastAPI(
    title="Student Management REST API (UPES 2026 PBL)",
    description="FastAPI microservice with SQLite persistence, request logging, health monitoring, Docker, and automated Pytest verification.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def request_logging_middleware(request: Request, call_next):
    request_id = str(uuid.uuid4())[:8]
    start = time.perf_counter()
    response = await call_next(request)
    duration_ms = round((time.perf_counter() - start) * 1000, 2)
    response.headers["X-Request-ID"] = request_id
    response.headers["X-Process-Time-Ms"] = str(duration_ms)
    logger.info(
        "req_id=%s method=%s path=%s status=%s duration_ms=%s",
        request_id,
        request.method,
        request.url.path,
        response.status_code,
        duration_ms,
    )
    return response


def _row_to_student(row: sqlite3.Row) -> StudentOut:
    return StudentOut(**dict(row))


@app.get("/", tags=["Root"])
def root():
    return {
        "service": "Student Management REST API",
        "docs": "/docs",
        "redoc": "/redoc",
        "health": "/health",
    }


@app.get("/health", response_model=HealthOut, tags=["Monitoring"])
def health_check():
    init_db()
    with get_connection() as conn:
        count = conn.execute("SELECT COUNT(*) FROM students").fetchone()[0]
    return HealthOut(
        status="healthy",
        service="student-management-api",
        database="sqlite-ok",
        student_count=count,
        timestamp=datetime.now(timezone.utc).isoformat(),
    )


@app.post("/api/v1/students", response_model=StudentOut, status_code=201, tags=["Students"])
def create_student(payload: StudentCreate):
    init_db()
    now = datetime.now(timezone.utc).isoformat()
    try:
        with get_connection() as conn:
            cur = conn.execute(
                """
                INSERT INTO students (sap_id, roll_number, full_name, email, program, semester, cgpa, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    payload.sap_id.strip(),
                    payload.roll_number.strip(),
                    payload.full_name.strip(),
                    payload.email.strip().lower(),
                    payload.program.strip(),
                    payload.semester,
                    payload.cgpa,
                    now,
                    now,
                ),
            )
            conn.commit()
            row = conn.execute("SELECT * FROM students WHERE id = ?", (cur.lastrowid,)).fetchone()
            return _row_to_student(row)
    except sqlite3.IntegrityError as exc:
        raise HTTPException(
            status_code=409,
            detail="Student with the same SAP ID, roll number, or email already exists.",
        ) from exc


@app.get("/api/v1/students", response_model=List[StudentOut], tags=["Students"])
def list_students(
    q: Optional[str] = Query(default=None, description="Search by name, SAP ID, or roll number"),
    semester: Optional[int] = Query(default=None, ge=1, le=8),
):
    init_db()
    sql = "SELECT * FROM students WHERE 1=1"
    params = []
    if q:
        sql += " AND (LOWER(full_name) LIKE ? OR LOWER(sap_id) LIKE ? OR LOWER(roll_number) LIKE ?)"
        like = f"%{q.lower()}%"
        params.extend([like, like, like])
    if semester is not None:
        sql += " AND semester = ?"
        params.append(semester)
    sql += " ORDER BY id DESC"

    with get_connection() as conn:
        rows = conn.execute(sql, params).fetchall()
    return [_row_to_student(r) for r in rows]


@app.get("/api/v1/students/{student_id}", response_model=StudentOut, tags=["Students"])
def get_student(student_id: int):
    init_db()
    with get_connection() as conn:
        row = conn.execute("SELECT * FROM students WHERE id = ?", (student_id,)).fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Student not found")
    return _row_to_student(row)


@app.put("/api/v1/students/{student_id}", response_model=StudentOut, tags=["Students"])
def update_student(student_id: int, patch: StudentUpdate):
    init_db()
    with get_connection() as conn:
        existing = conn.execute("SELECT * FROM students WHERE id = ?", (student_id,)).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Student not found")
        updated = {
            "full_name": patch.full_name.strip() if patch.full_name is not None else existing["full_name"],
            "email": patch.email.strip().lower() if patch.email is not None else existing["email"],
            "program": patch.program.strip() if patch.program is not None else existing["program"],
            "semester": patch.semester if patch.semester is not None else existing["semester"],
            "cgpa": patch.cgpa if patch.cgpa is not None else existing["cgpa"],
            "updated_at": datetime.now(timezone.utc).isoformat(),
        }
        try:
            conn.execute(
                """
                UPDATE students
                SET full_name = ?, email = ?, program = ?, semester = ?, cgpa = ?, updated_at = ?
                WHERE id = ?
                """,
                (
                    updated["full_name"],
                    updated["email"],
                    updated["program"],
                    updated["semester"],
                    updated["cgpa"],
                    updated["updated_at"],
                    student_id,
                ),
            )
            conn.commit()
        except sqlite3.IntegrityError as exc:
            raise HTTPException(status_code=409, detail="Email conflicts with another student.") from exc
        row = conn.execute("SELECT * FROM students WHERE id = ?", (student_id,)).fetchone()
    return _row_to_student(row)


@app.delete("/api/v1/students/{student_id}", tags=["Students"])
def delete_student(student_id: int):
    init_db()
    with get_connection() as conn:
        cur = conn.execute("DELETE FROM students WHERE id = ?", (student_id,))
        conn.commit()
    if cur.rowcount == 0:
        raise HTTPException(status_code=404, detail="Student not found")
    return {"deleted_id": student_id, "status": "deleted"}


@app.get("/api/v1/stats", tags=["Analytics"])
def student_stats():
    init_db()
    with get_connection() as conn:
        agg = conn.execute(
            "SELECT COUNT(*) AS total, COALESCE(ROUND(AVG(cgpa), 2), 0.0) AS avg_cgpa FROM students"
        ).fetchone()
    return {"total_students": agg["total"], "average_cgpa": agg["avg_cgpa"]}

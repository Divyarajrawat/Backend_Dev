import sys
from pathlib import Path
import pytest
from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).parent))
import main as pbl_main  # noqa: E402
import database as pbl_db  # noqa: E402


@pytest.fixture()
def client(tmp_path, monkeypatch):
    test_db = tmp_path / "test_students.db"
    monkeypatch.setenv("DATABASE_PATH", str(test_db))
    monkeypatch.setattr(pbl_db, "DEFAULT_DB", str(test_db))
    pbl_db.init_db()
    with TestClient(pbl_main.app) as c:
        yield c


def sample_student(sap="590012345", roll="R214223001", email="aarav@stu.upes.ac.in"):
    return {
        "sap_id": sap,
        "roll_number": roll,
        "full_name": "Aarav Sharma",
        "email": email,
        "program": "B.Tech Full Stack",
        "semester": 5,
        "cgpa": 8.9,
    }


def test_health_and_logging_headers(client):
    res = client.get("/health")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "healthy"
    assert body["database"] == "sqlite-ok"
    assert "X-Request-ID" in res.headers
    assert "X-Process-Time-Ms" in res.headers


def test_student_crud_lifecycle(client):
    # Create
    create_res = client.post("/api/v1/students", json=sample_student())
    assert create_res.status_code == 201
    created = create_res.json()
    sid = created["id"]
    assert created["sap_id"] == "590012345"

    # Duplicate conflict -> 409
    dup_res = client.post("/api/v1/students", json=sample_student())
    assert dup_res.status_code == 409

    # List & filter
    list_res = client.get("/api/v1/students", params={"q": "Aarav", "semester": 5})
    assert list_res.status_code == 200
    assert len(list_res.json()) == 1

    # Get by ID
    get_res = client.get(f"/api/v1/students/{sid}")
    assert get_res.status_code == 200
    assert get_res.json()["email"] == "aarav@stu.upes.ac.in"

    # Update
    put_res = client.put(f"/api/v1/students/{sid}", json={"cgpa": 9.35, "semester": 6})
    assert put_res.status_code == 200
    assert put_res.json()["cgpa"] == 9.35
    assert put_res.json()["semester"] == 6

    # Stats
    stats_res = client.get("/api/v1/stats")
    assert stats_res.status_code == 200
    assert stats_res.json()["total_students"] == 1
    assert stats_res.json()["average_cgpa"] == 9.35

    # Delete
    del_res = client.delete(f"/api/v1/students/{sid}")
    assert del_res.status_code == 200
    assert client.get(f"/api/v1/students/{sid}").status_code == 404


def test_validation_errors(client):
    invalid = sample_student()
    invalid["cgpa"] = 12.5
    res = client.post("/api/v1/students", json=invalid)
    assert res.status_code == 422

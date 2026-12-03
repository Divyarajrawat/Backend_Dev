import os
import sys
from pathlib import Path
import pytest
from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).parent))
import backend_app  # noqa: E402


@pytest.fixture()
def client(tmp_path, monkeypatch):
    test_db = tmp_path / "test_notes.db"
    monkeypatch.setattr(backend_app, "DB_PATH", str(test_db))
    backend_app.init_db()
    return TestClient(backend_app.app)


def test_health_endpoint(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_crud_and_persistence(client):
    # Create
    create_res = client.post(
        "/api/notes",
        json={"title": "SQLite Note", "content": "ACID persistence check", "category": "Databases", "pinned": True},
    )
    assert create_res.status_code == 201
    note = create_res.json()
    note_id = note["id"]
    assert note["pinned"] is True

    # Read & search
    list_res = client.get("/api/notes", params={"q": "sqlite"})
    assert list_res.status_code == 200
    assert len(list_res.json()) == 1

    # Update
    upd_res = client.put(f"/api/notes/{note_id}", json={"title": "Updated SQLite Note", "pinned": False})
    assert upd_res.status_code == 200
    assert upd_res.json()["title"] == "Updated SQLite Note"
    assert upd_res.json()["pinned"] is False

    # Delete
    del_res = client.delete(f"/api/notes/{note_id}")
    assert del_res.status_code == 200
    assert client.get("/api/notes").json() == []


def test_validation_and_404(client):
    bad = client.post("/api/notes", json={"title": "", "content": "Missing title"})
    assert bad.status_code == 422
    missing = client.put("/api/notes/9999", json={"title": "Ghost"})
    assert missing.status_code == 404

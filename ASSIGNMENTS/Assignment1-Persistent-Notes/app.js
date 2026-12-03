(function () {
  "use strict";
  const API = "http://localhost:8010/api";
  const LOCAL_KEY = "upes_assignment1_notes";
  let useApi = false;

  const modeBadge = document.getElementById("storage-mode");
  const listEl = document.getElementById("notes-list");
  const searchEl = document.getElementById("note-search");
  const filterEl = document.getElementById("note-filter");

  function getLocal() {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || "null") || [
      { id: 1, title: "FastAPI + SQLite Persistence", content: "Run uvicorn backend_app:app --port 8010 for SQLite storage.", category: "Lab", pinned: true, updated_at: new Date().toISOString() }
    ];
  }
  function saveLocal(items) { localStorage.setItem(LOCAL_KEY, JSON.stringify(items)); }

  async function detectApi() {
    try {
      const r = await fetch(`${API}/health`);
      if (r.ok) {
        useApi = true;
        modeBadge.textContent = "Storage: SQLite Database (:8010)";
        return;
      }
    } catch {}
    useApi = false;
    modeBadge.textContent = "Storage: Browser localStorage";
  }

  async function loadNotes() {
    const q = searchEl.value.trim();
    const cat = filterEl.value;
    let notes = [];
    if (useApi) {
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (cat !== "all") params.set("category", cat);
      const r = await fetch(`${API}/notes?${params}`);
      notes = await r.json();
    } else {
      notes = getLocal()
        .filter((n) => (!q || n.title.toLowerCase().includes(q.toLowerCase()) || n.content.toLowerCase().includes(q.toLowerCase())))
        .filter((n) => cat === "all" || n.category === cat)
        .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.id - a.id);
    }

    listEl.innerHTML = notes.map((n) => `
      <article class="note-card ${n.pinned ? "pinned" : ""}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <span class="sp-badge" style="margin:0;">${n.category}${n.pinned ? " · Pinned" : ""}</span>
          <div style="display:flex;gap:0.35rem;">
            <button class="sp-btn" onclick="window.__togglePin(${n.id}, ${!n.pinned})">${n.pinned ? "Unpin" : "Pin"}</button>
            <button class="sp-btn" onclick="window.__delNote(${n.id})">Delete</button>
          </div>
        </div>
        <h3 style="margin:0.4rem 0 0.2rem;">${n.title}</h3>
        <p style="margin:0;font-size:0.86rem;color:var(--muted);">${n.content}</p>
      </article>`).join("") || "<p>No notes found.</p>";
  }

  window.__togglePin = async (id, pinned) => {
    if (useApi) await fetch(`${API}/notes/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pinned }) });
    else saveLocal(getLocal().map((n) => (n.id === id ? { ...n, pinned } : n)));
    loadNotes();
  };

  window.__delNote = async (id) => {
    if (useApi) await fetch(`${API}/notes/${id}`, { method: "DELETE" });
    else saveLocal(getLocal().filter((n) => n.id !== id));
    loadNotes();
  };

  document.getElementById("note-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      title: document.getElementById("note-title").value.trim(),
      content: document.getElementById("note-body").value.trim(),
      category: document.getElementById("note-cat").value,
      pinned: document.getElementById("note-pin").checked
    };
    if (useApi) {
      await fetch(`${API}/notes`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    } else {
      const items = getLocal();
      items.unshift({ id: Date.now(), ...payload, updated_at: new Date().toISOString() });
      saveLocal(items);
    }
    e.target.reset();
    loadNotes();
  });

  searchEl.addEventListener("input", loadNotes);
  filterEl.addEventListener("change", loadNotes);

  detectApi().then(loadNotes);
})();

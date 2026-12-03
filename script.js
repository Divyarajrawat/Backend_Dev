(function () {
  "use strict";

  const CFG = window.PROJECT_CONFIG;
  const CAT = window.PORTAL_CATALOG;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getByPath(obj, path) {
    return path.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : ""), obj);
  }

  // Hydrate all [data-cfg] fields from config.js
  function hydrateConfig() {
    $$("[data-cfg]").forEach((el) => {
      const val = getByPath(CFG, el.dataset.cfg);
      if (val) el.textContent = val;
    });
    document.title = `${CFG.projectTitle} | Academic Portfolio`;
    const ghUrl = CFG.github.repoUrl;
    const navGh = $("#nav-github-link");
    const footGh = $("#footer-github-repo");
    const footUser = $("#footer-github-user");
    if (navGh) navGh.href = ghUrl;
    if (footGh) footGh.href = ghUrl;
    if (footUser) {
      footUser.href = ghUrl;
      footUser.textContent = `@${CFG.github.username}/${CFG.github.repoName}`;
    }
  }

  // Theme management
  function initTheme() {
    const saved = localStorage.getItem("bd_theme") || "light";
    document.documentElement.setAttribute("data-theme", saved);
    $("#theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("bd_theme", next);
    });
  }

  // Mobile Menu
  function initMobileMenu() {
    const btn = $("#mobile-menu-btn");
    const nav = $("#main-nav");
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    $$("a", nav).forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Build Card HTML
  function renderCard(item) {
    const ghFolderUrl = `${CFG.github.repoUrl}/tree/${CFG.github.branch}/${item.folder}`;
    return `
      <article class="item-card" data-id="${esc(item.id)}">
        <div class="card-top">
          <span class="card-num">${esc(item.num)}</span>
          <span class="runtime-badge">${esc(item.runtime)}</span>
        </div>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.summary)}</p>
        <ul class="tag-row">
          ${item.tech.map((t) => `<li>${esc(t)}</li>`).join("")}
        </ul>
        <div class="card-actions">
          <a class="btn btn-primary btn-sm" href="${esc(item.href)}">Open Page</a>
          <button type="button" class="btn btn-outline btn-sm" data-readme="${esc(item.readme)}" data-title="${esc(item.num + ': ' + item.title)}" data-folder="${esc(item.folder)}">Read Docs</button>
          <a class="btn btn-ghost btn-sm" href="${esc(ghFolderUrl)}" target="_blank" rel="noopener">Source</a>
        </div>
      </article>
    `;
  }

  // Populate tech dropdown & tech grid
  function initTechUI() {
    const select = $("#tech-filter");
    const grid = $("#tech-grid");
    const uniqueTechs = Array.from(
      new Set([
        ...CAT.labs.flatMap((x) => x.tech),
        ...CAT.theory.flatMap((x) => x.tech),
        ...CAT.assignments.flatMap((x) => x.tech),
        ...CAT.pbl.tech
      ])
    ).sort();

    uniqueTechs.forEach((tech) => {
      const opt = document.createElement("option");
      opt.value = tech;
      opt.textContent = tech;
      select.appendChild(opt);
    });

    grid.innerHTML = CAT.technologies
      .map(
        (t) => `
      <button type="button" class="tech-card" data-pick-tech="${esc(t.name)}">
        <span>${esc(t.category)}</span>
        <strong>${esc(t.name)}</strong>
        <p>${esc(t.desc)}</p>
      </button>
    `
      )
      .join("");

    $$("[data-pick-tech]", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = btn.dataset.pickTech;
        if ([...select.options].some((o) => o.value === picked)) {
          select.value = picked;
        } else {
          $("#search-input").value = picked;
        }
        applyFilters();
        $("#labs").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  // State & Filtering
  let activeCategory = "all";

  function matchesFilter(item, catName, query, tech) {
    if (activeCategory !== "all" && activeCategory !== catName) return false;
    if (tech !== "all" && !item.tech.includes(tech)) return false;
    if (!query) return true;
    const hay = `${item.num} ${item.title} ${item.summary} ${item.tech.join(" ")} ${item.runtime}`.toLowerCase();
    return hay.includes(query);
  }

  function applyFilters() {
    const query = $("#search-input").value.trim().toLowerCase();
    const tech = $("#tech-filter").value;
    $("#clear-search").hidden = query.length === 0;

    const labs = CAT.labs.filter((x) => matchesFilter(x, "lab", query, tech));
    const theory = CAT.theory.filter((x) => matchesFilter(x, "theory", query, tech));
    const assignments = CAT.assignments.filter((x) => matchesFilter(x, "assignment", query, tech));
    const showPbl = matchesFilter(CAT.pbl, "pbl", query, tech);

    $("#labs-grid").innerHTML = labs.length ? labs.map(renderCard).join("") : `<div class="empty-state">No lab experiments match your filter.</div>`;
    $("#theory-grid").innerHTML = theory.length ? theory.map(renderCard).join("") : `<div class="empty-state">No theory units match your filter.</div>`;
    $("#assignments-grid").innerHTML = assignments.length ? assignments.map(renderCard).join("") : `<div class="empty-state">No assignments match your filter.</div>`;

    $("#labs").hidden = activeCategory !== "all" && activeCategory !== "lab";
    $("#theory").hidden = activeCategory !== "all" && activeCategory !== "theory";
    $("#assignments").hidden = activeCategory !== "all" && activeCategory !== "assignment";
    $("#pbl").hidden = activeCategory !== "all" && activeCategory !== "pbl";

    const pblBox = $("#pbl-showcase");
    if (showPbl) {
      const p = CAT.pbl;
      pblBox.innerHTML = `
        <div class="pbl-feature">
          <div>
            <div class="card-top" style="margin-bottom:0.75rem;">
              <span class="card-num">${esc(p.num)}</span>
              <span class="runtime-badge">${esc(p.runtime)}</span>
            </div>
            <h3 style="margin:0 0 0.6rem; font-size:1.35rem;">${esc(p.title)}</h3>
            <p style="color:var(--text-muted); margin:0 0 1rem;">${esc(p.summary)}</p>
            <ul class="tag-row" style="margin-bottom:1.25rem;">
              ${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}
            </ul>
            <div class="card-actions" style="border-top:none; padding-top:0;">
              <a class="btn btn-primary" href="${esc(p.href)}">Open PBL Project Page</a>
              <button type="button" class="btn btn-outline" data-readme="${esc(p.readme)}" data-title="${esc(p.title)}" data-folder="${esc(p.folder)}">Read PBL Docs</button>
              <a class="btn btn-ghost" href="${esc(CFG.github.repoUrl)}/tree/${esc(CFG.github.branch)}/${esc(p.folder)}" target="_blank" rel="noopener">View Source</a>
            </div>
          </div>
          <div class="pbl-endpoints">
            <h4>Implemented FastAPI Endpoints</h4>
            <div class="endpoint-line"><span class="method m-get">GET</span><span>/health &mdash; Liveness &amp; SQLite status</span></div>
            <div class="endpoint-line"><span class="method m-post">POST</span><span>/api/v1/students &mdash; Create student record</span></div>
            <div class="endpoint-line"><span class="method m-get">GET</span><span>/api/v1/students &mdash; List, search &amp; filter</span></div>
            <div class="endpoint-line"><span class="method m-get">GET</span><span>/api/v1/students/{id} &mdash; Fetch by ID</span></div>
            <div class="endpoint-line"><span class="method m-put">PUT</span><span>/api/v1/students/{id} &mdash; Update student</span></div>
            <div class="endpoint-line"><span class="method m-del">DELETE</span><span>/api/v1/students/{id} &mdash; Remove student</span></div>
            <div class="endpoint-line"><span class="method m-get">GET</span><span>/api/v1/stats &mdash; Enrollment metrics</span></div>
          </div>
        </div>
      `;
    } else {
      pblBox.innerHTML = `<div class="empty-state">PBL project does not match your current search filter.</div>`;
    }

    const total = labs.length + theory.length + assignments.length + (showPbl ? 1 : 0);
    $("#filter-status").textContent =
      query || tech !== "all" || activeCategory !== "all"
        ? `Showing ${total} matching item${total === 1 ? "" : "s"}.`
        : "Showing all 23 coursework modules (13 Labs, 7 Theory Units, 2 Assignments, 1 PBL Project).";
  }

  function initFilters() {
    $$(".pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        $$(".pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeCategory = pill.dataset.category;
        applyFilters();
      });
    });

    $("#search-input").addEventListener("input", applyFilters);
    $("#tech-filter").addEventListener("change", applyFilters);
    $("#clear-search").addEventListener("click", () => {
      $("#search-input").value = "";
      applyFilters();
      $("#search-input").focus();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        e.preventDefault();
        $("#search-input").focus();
      } else if (e.key === "Escape" && !$("#doc-modal").hidden) {
        closeModal();
      }
    });
  }

  // Execution Guides
  const GUIDES = {
    static: {
      title: "Static Pages & VS Code Setup",
      leftTitle: "Run Static Portal & Frontend Labs (Exp 01–08)",
      leftCmd: `# Option A: Python built-in HTTP server (from repo root)
python -m http.server 8000

# Option B: VS Code Live Server Extension
# Right-click index.html -> "Open with Live Server"`,
      rightTitle: "Open in Browser",
      rightCmd: `# Visit the main academic portal:
http://localhost:8000/index.html

# Note: Exp 07 & 08 uses ES6 Modules (import/export),
# which requires http://localhost (not file://)`
    },
    node: {
      title: "Node.js, Express, EJS & Socket.IO",
      leftTitle: "Run Unified Backend or Node Labs (Exp 09–12, 13A, 15+, CMS)",
      leftCmd: `cd LAB/Exp12-NodeJS-Express-EJS
npm install
npm start`,
      rightTitle: "Run Unified Course Gateway",
      rightCmd: `cd backend
cp .env.example .env
npm install
npm start
# Health check: http://localhost:3000/api/health`
    },
    python: {
      title: "Python, FastAPI & Django",
      leftTitle: "Run PBL Student Management API (FastAPI)",
      leftCmd: `cd PBL
python -m venv .venv
.venv\\Scripts\\activate   # Windows (source .venv/bin/activate on Linux/Mac)
pip install -r requirements.txt
uvicorn main:app --reload --port 8000`,
      rightTitle: "Run Experiment 15 (Django To-Do)",
      rightCmd: `cd LAB/Exp15-Django-Todo
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8001`
    },
    databases: {
      title: "MongoDB & PostgreSQL Setup",
      leftTitle: "MongoDB (Exp 13A) via Docker or Local",
      leftCmd: `docker run -d --name upes-mongo -p 27017:27017 mongo:7
cd LAB/Exp13A-MongoDB-Auth
cp .env.example .env
npm install && npm start`,
      rightTitle: "PostgreSQL (Exp 14 & Assignment 2)",
      rightCmd: `cd LAB/Exp14-PostgreSQL-Database
docker compose up -d
# Or run Assignment 2 JSONB vs MongoDB stack:
cd ../../ASSIGNMENTS/Assignment2-Postgres-MongoDB-JSONB
docker compose up -d`
    },
    docker: {
      title: "Docker Containers & Automated Testing",
      leftTitle: "Build & Run PBL API with Docker Compose",
      leftCmd: `cd PBL
docker compose up --build -d
curl http://localhost:8000/health`,
      rightTitle: "Run Automated Pytest Suites",
      rightCmd: `# PBL Automated API Tests
pytest PBL/automationTesting.py -v

# Assignment 1 Notes API Tests
pytest ASSIGNMENTS/Assignment1-Persistent-Notes/test_notes.py -v`
    }
  };

  function renderGuide(key) {
    const g = GUIDES[key];
    $("#guide-panel").innerHTML = `
      <h3 style="margin-top:0;">${esc(g.title)}</h3>
      <div class="guide-grid">
        <div>
          <h4 style="margin:0 0 0.5rem; font-size:0.9rem;">${esc(g.leftTitle)}</h4>
          <div class="code-block">
            <button type="button" class="copy-btn" data-copy>Copy</button>
            <pre style="margin:0;"><code>${esc(g.leftCmd)}</code></pre>
          </div>
        </div>
        <div>
          <h4 style="margin:0 0 0.5rem; font-size:0.9rem;">${esc(g.rightTitle)}</h4>
          <div class="code-block">
            <button type="button" class="copy-btn" data-copy>Copy</button>
            <pre style="margin:0;"><code>${esc(g.rightCmd)}</code></pre>
          </div>
        </div>
      </div>
    `;
    $$("[data-copy]", $("#guide-panel")).forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.parentElement.querySelector("code").textContent;
        navigator.clipboard.writeText(text).then(() => {
          btn.textContent = "Copied!";
          setTimeout(() => (btn.textContent = "Copy"), 1500);
        });
      });
    });
  }

  function initGuides() {
    renderGuide("static");
    $$(".guide-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$(".guide-tab").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderGuide(tab.dataset.guide);
      });
    });
  }

  // Lightweight Vanilla Markdown-to-HTML Renderer (zero CDN dependency)
  function mdToHtml(md) {
    const lines = md.replace(/\r\n/g, "\n").split("\n");
    let html = "";
    let inCode = false;
    let codeLang = "";
    let codeBuf = [];
    let inList = false;
    let inTable = false;

    const inlineFmt = (s) =>
      esc(s)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>")
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

    const closeList = () => {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
    };
    const closeTable = () => {
      if (inTable) {
        html += "</tbody></table>";
        inTable = false;
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith("```")) {
        closeList();
        closeTable();
        if (!inCode) {
          inCode = true;
          codeLang = line.slice(3).trim();
          codeBuf = [];
        } else {
          html += `<pre data-lang="${esc(codeLang)}"><code>${esc(codeBuf.join("\n"))}</code></pre>`;
          inCode = false;
        }
        continue;
      }
      if (inCode) {
        codeBuf.push(line);
        continue;
      }
      if (!line.trim()) {
        closeList();
        closeTable();
        continue;
      }
      if (/^#{1,4}\s/.test(line)) {
        closeList();
        closeTable();
        const level = line.match(/^#+/)[0].length;
        html += `<h${level}>${inlineFmt(line.slice(level + 1))}</h${level}>`;
        continue;
      }
      if (/^\|/.test(line)) {
        closeList();
        const cells = line.split("|").slice(1, -1).map((c) => c.trim());
        if (cells.every((c) => /^[-:]+$/.test(c))) continue;
        if (!inTable) {
          html += `<table><thead><tr>${cells.map((c) => `<th>${inlineFmt(c)}</th>`).join("")}</tr></thead><tbody>`;
          inTable = true;
        } else {
          html += `<tr>${cells.map((c) => `<td>${inlineFmt(c)}</td>`).join("")}</tr>`;
        }
        continue;
      }
      closeTable();
      if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html += `<li>${inlineFmt(line.replace(/^([-*]|\d+\.)\s+/, ""))}</li>`;
        continue;
      }
      closeList();
      if (line.startsWith("> ")) {
        html += `<blockquote>${inlineFmt(line.slice(2))}</blockquote>`;
        continue;
      }
      html += `<p>${inlineFmt(line)}</p>`;
    }
    closeList();
    closeTable();
    return html;
  }

  // Modal Reader
  async function openDocModal(path, title, folder) {
    const modal = $("#doc-modal");
    const body = $("#doc-modal-body");
    $("#doc-modal-path").textContent = path;
    $("#doc-modal-title").textContent = title || path;
    $("#doc-modal-gh").href = `${CFG.github.repoUrl}/blob/${CFG.github.branch}/${path}`;
    body.innerHTML = "<p>Loading documentation...</p>";
    modal.hidden = false;

    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const md = await res.text();
      body.innerHTML = mdToHtml(md);
    } catch (err) {
      const ghRaw = `${CFG.github.repoUrl}/blob/${CFG.github.branch}/${path}`;
      body.innerHTML = `
        <blockquote>
          <strong>Local file preview requires an HTTP server.</strong><br>
          Browser security blocks <code>fetch()</code> over <code>file://</code>. Run <code>python -m http.server 8000</code> from the repository root (or open with VS Code Live Server) to preview README files inline.
        </blockquote>
        <p>You can still open the experiment page directly or view the file on GitHub: <a href="${esc(ghRaw)}" target="_blank" rel="noopener">${esc(path)}</a>.</p>
      `;
    }
  }

  function closeModal() {
    $("#doc-modal").hidden = true;
  }

  function initModal() {
    $("#doc-modal-close").addEventListener("click", closeModal);
    $("#doc-modal").addEventListener("click", (e) => {
      if (e.target.id === "doc-modal") closeModal();
    });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-readme]");
      if (btn) {
        openDocModal(btn.dataset.readme, btn.dataset.title, btn.dataset.folder);
        return;
      }
      const docBtn = e.target.closest("[data-doc]");
      if (docBtn) {
        openDocModal(docBtn.dataset.doc, docBtn.dataset.doc);
        return;
      }
      const trigger = e.target.closest("[data-readme-trigger]");
      if (trigger) {
        e.preventDefault();
        openDocModal(trigger.dataset.readmeTrigger, trigger.textContent);
      }
    });

    $("#open-root-readme").addEventListener("click", () => {
      openDocModal("README.md", "Repository README");
    });
    $("#open-config-doc").addEventListener("click", () => {
      openDocModal("DOCS/STUDENT_CONFIG.md", "Student & Course Configuration Guide");
    });
  }

  // Boot
  hydrateConfig();
  initTheme();
  initMobileMenu();
  initTechUI();
  initFilters();
  applyFilters();
  initGuides();
  initModal();
})();

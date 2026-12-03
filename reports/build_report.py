"""
Generates the standalone printable Final Lab Report (reports/final-report.html)
and compiles reports/Backend_Development_UPES_2026_Final_Report.pdf via headless Chrome/Edge.
"""
import html
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPORTS_DIR = Path(__file__).resolve().parent


def parse_config():
    text = (ROOT / "config.js").read_text(encoding="utf-8")
    # Extract catalog entries cleanly using regex on folder/num/title/summary/readme
    sections = []
    for block_name, label in [
        ("labs", "Laboratory Experiments (13)"),
        ("theory", "Theory Implementations (7 Units)"),
        ("assignments", "Assignments (2)"),
    ]:
        m = re.search(rf"{block_name}:\s*\[(.*?)\n  \]", text, re.S)
        items = []
        if m:
            for obj_m in re.finditer(r"\{([^{}]+)\}", m.group(1), re.S):
                obj = obj_m.group(1)
                def get_field(k):
                    fm = re.search(rf'{k}:\s*"([^"]*)"', obj)
                    return fm.group(1) if fm else ""
                items.append({
                    "num": get_field("num"),
                    "title": get_field("title"),
                    "summary": get_field("summary"),
                    "readme": get_field("readme"),
                    "folder": get_field("folder"),
                })
        sections.append((label, items))

    pbl_m = re.search(r"pbl:\s*\{([^{}]+)\}", text, re.S)
    if pbl_m:
        obj = pbl_m.group(1)
        def get_pbl(k):
            fm = re.search(rf'{k}:\s*"([^"]*)"', obj)
            return fm.group(1) if fm else ""
        sections.append(("Capstone PBL Project (1)", [{
            "num": get_pbl("num"),
            "title": get_pbl("title"),
            "summary": get_pbl("summary"),
            "readme": get_pbl("readme"),
            "folder": get_pbl("folder"),
        }]))
    return sections


def md_to_html(md: str) -> str:
    lines = md.replace("\r\n", "\n").split("\n")
    out = []
    in_code = False
    code_buf = []
    in_list = False
    in_table = False

    def inline(s: str) -> str:
        s = html.escape(s)
        s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
        s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
        s = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", s)
        s = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', s)
        return s

    def close_list():
        nonlocal in_list
        if in_list:
            out.append("</ul>")
            in_list = False

    def close_table():
        nonlocal in_table
        if in_table:
            out.append("</tbody></table>")
            in_table = False

    for line in lines:
        if line.startswith("```"):
            close_list()
            close_table()
            if not in_code:
                in_code = True
                code_buf = []
            else:
                out.append("<pre><code>" + html.escape("\n".join(code_buf)) + "</code></pre>")
                in_code = False
            continue
        if in_code:
            code_buf.append(line)
            continue
        if not line.strip():
            close_list()
            close_table()
            continue
        if re.match(r"^#{1,4}\s", line):
            close_list()
            close_table()
            lvl = len(line.split(" ", 1)[0])
            # Shift h1 -> h3 inside sections so report hierarchy stays clean
            tag = min(lvl + 1, 5)
            out.append(f"<h{tag}>{inline(line[lvl+1:])}</h{tag}>")
            continue
        if line.startswith("|"):
            close_list()
            cells = [c.strip() for c in line.split("|")[1:-1]]
            if cells and all(re.match(r"^[-:]+$", c) for c in cells):
                continue
            if not in_table:
                out.append("<table><thead><tr>" + "".join(f"<th>{inline(c)}</th>" for c in cells) + "</tr></thead><tbody>")
                in_table = True
            else:
                out.append("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in cells) + "</tr>")
            continue
        close_table()
        if re.match(r"^([-*]|\d+\.)\s+", line):
            if not in_list:
                out.append("<ul>")
                in_list = True
            cleaned = re.sub(r"^([-*]|\d+\.)\s+", "", line)
            out.append(f"<li>{inline(cleaned)}</li>")
            continue
        close_list()
        if line.startswith("> "):
            out.append(f"<blockquote>{inline(line[2:])}</blockquote>")
            continue
        out.append(f"<p>{inline(line)}</p>")

    close_list()
    close_table()
    return "\n".join(out)


def build_html():
    sections = parse_config()
    toc_html = []
    body_html = []
    idx = 0

    for sec_title, items in sections:
        toc_items = []
        for it in items:
            idx += 1
            anchor = f"sec-{idx}"
            toc_items.append(
                f'<li><a href="#{anchor}"><strong>{html.escape(it["num"])}:</strong> {html.escape(it["title"])}</a> '
                f'<span class="toc-path">{html.escape(it["folder"])}</span></li>'
            )
            readme_path = ROOT / it["readme"]
            md_text = readme_path.read_text(encoding="utf-8") if readme_path.exists() else "_README not found._"
            body_html.append(
                f"""
                <section class="report-entry" id="{anchor}">
                  <div class="entry-kicker">{html.escape(sec_title)} &middot; {html.escape(it["num"])}</div>
                  <h2>{html.escape(it["num"])}: {html.escape(it["title"])}</h2>
                  <p class="entry-summary">{html.escape(it["summary"])}</p>
                  <div class="entry-meta">Folder: <code>{html.escape(it["folder"])}</code></div>
                  <div class="entry-content">
                    {md_to_html(md_text)}
                  </div>
                </section>
                """
            )
        toc_html.append(f'<div class="toc-group"><h3>{html.escape(sec_title)}</h3><ol>{"".join(toc_items)}</ol></div>')

    report_html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Final Lab &amp; Theory Report | Backend Development – UPES 2026</title>
  <style>
    :root {{
      --ink: #0f172a;
      --muted: #475569;
      --border: #cbd5e1;
      --accent: #4f46e5;
      --bg-soft: #f8fafc;
    }}
    * {{ box-sizing: border-box; }}
    body {{
      margin: 0;
      font-family: "Inter", "Segoe UI", system-ui, sans-serif;
      color: var(--ink);
      background: #f1f5f9;
      line-height: 1.55;
    }}
    .toolbar {{
      position: sticky;
      top: 0;
      z-index: 20;
      background: #0f172a;
      color: #fff;
      padding: 0.75rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      flex-wrap: wrap;
    }}
    .toolbar a, .toolbar button {{
      color: #fff;
      text-decoration: none;
      background: rgba(255,255,255,0.12);
      border: 1px solid rgba(255,255,255,0.22);
      padding: 0.45rem 0.9rem;
      border-radius: 8px;
      font-size: 0.86rem;
      font-weight: 600;
      cursor: pointer;
    }}
    .toolbar .primary {{ background: var(--accent); border-color: var(--accent); }}
    .page-wrap {{
      max-width: 920px;
      margin: 1.5rem auto;
      background: #fff;
      padding: 2.5rem 2.75rem;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
    }}
    .cover {{
      border: 2px solid var(--accent);
      border-radius: 12px;
      padding: 2rem;
      margin-bottom: 2rem;
      background: linear-gradient(135deg, #eef2ff, #f8fafc);
    }}
    .cover .kicker {{
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      font-weight: 700;
      color: var(--accent);
    }}
    .cover h1 {{ margin: 0.4rem 0 0.5rem; font-size: 2rem; }}
    .cover-grid {{
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.75rem 1.25rem;
      margin-top: 1.25rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border);
      font-size: 0.92rem;
    }}
    .cover-grid dt {{ font-size: 0.72rem; text-transform: uppercase; color: var(--muted); }}
    .cover-grid dd {{ margin: 0.1rem 0 0; font-weight: 700; }}
    .toc-box {{
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1.5rem;
      margin-bottom: 2rem;
      break-after: page;
    }}
    .toc-group h3 {{ margin: 1rem 0 0.4rem; color: var(--accent); font-size: 1rem; }}
    .toc-group ol {{ margin: 0; padding-left: 1.35rem; }}
    .toc-group li {{ margin: 0.25rem 0; font-size: 0.9rem; }}
    .toc-group a {{ color: var(--ink); text-decoration: none; }}
    .toc-group a:hover {{ text-decoration: underline; color: var(--accent); }}
    .toc-path {{ font-family: monospace; font-size: 0.78rem; color: var(--muted); margin-left: 0.4rem; }}
    .report-entry {{
      padding: 1.5rem 0;
      border-top: 2px solid #e2e8f0;
      break-inside: avoid-page;
    }}
    .entry-kicker {{ font-size: 0.76rem; font-weight: 700; text-transform: uppercase; color: var(--accent); }}
    .report-entry h2 {{ margin: 0.25rem 0 0.35rem; font-size: 1.35rem; }}
    .entry-summary {{ margin: 0 0 0.5rem; color: var(--muted); }}
    .entry-meta {{ font-size: 0.82rem; margin-bottom: 0.85rem; }}
    code {{ background: #f1f5f9; padding: 0.1rem 0.32rem; border-radius: 4px; font-family: Consolas, monospace; font-size: 0.88em; }}
    pre {{ background: #0f172a; color: #e2e8f0; padding: 0.85rem 1rem; border-radius: 8px; overflow-x: auto; font-size: 0.8rem; }}
    pre code {{ background: none; padding: 0; color: inherit; }}
    table {{ width: 100%; border-collapse: collapse; margin: 0.75rem 0; font-size: 0.86rem; }}
    th, td {{ border: 1px solid var(--border); padding: 0.45rem 0.65rem; text-align: left; }}
    th {{ background: var(--bg-soft); }}
    blockquote {{ border-left: 3px solid var(--accent); background: #eef2ff; margin: 0.65rem 0; padding: 0.45rem 0.85rem; }}
    @media print {{
      body {{ background: #fff; }}
      .toolbar {{ display: none !important; }}
      .page-wrap {{ box-shadow: none; margin: 0; padding: 0.5rem; max-width: 100%; }}
      .report-entry {{ break-before: page; border-top: none; padding-top: 0.25rem; }}
    }}
  </style>
</head>
<body>
  <div class="toolbar">
    <div><strong>Final Lab &amp; Theory Report</strong> &middot; Backend Development – UPES 2026</div>
    <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
      <a href="../index.html">&larr; Back to Portal</a>
      <a href="Backend_Development_UPES_2026_Final_Report.pdf" download>Download Pre-built PDF</a>
      <button class="primary" type="button" onclick="window.print()">Print / Save as PDF</button>
    </div>
  </div>

  <main class="page-wrap">
    <section class="cover">
      <div class="kicker">University of Petroleum and Energy Studies (UPES) &middot; 2026</div>
      <h1>Backend Development &mdash; Final Lab &amp; Theory Report</h1>
      <p style="margin:0;color:var(--muted);">Comprehensive academic record containing all 13 Laboratory Experiments, 7 Theory Units, 2 Assignments, and the FastAPI Student Management PBL Project.</p>
      <dl class="cover-grid">
        <div><dt>Student Name</dt><dd data-cfg="student.name">[Your Full Name]</dd></div>
        <div><dt>SAP ID</dt><dd data-cfg="student.sapId">[Your SAP ID]</dd></div>
        <div><dt>Roll Number</dt><dd data-cfg="student.rollNumber">[Your Roll Number]</dd></div>
        <div><dt>Batch / Program</dt><dd><span data-cfg="student.batch">[Your Batch]</span> &middot; <span data-cfg="program">[Program]</span></dd></div>
        <div><dt>Course Code</dt><dd data-cfg="courseCode">[Course Code]</dd></div>
        <div><dt>Instructor</dt><dd data-cfg="instructor">[Instructor Name]</dd></div>
        <div><dt>GitHub Repository</dt><dd data-cfg="github.repoUrl">https://github.com/Divyarajrawat/Backend_Dev</dd></div>
        <div><dt>Total Modules Documented</dt><dd>23 (13 Labs + 7 Theory + 2 Assignments + 1 PBL)</dd></div>
      </dl>
    </section>

    <section class="toc-box">
      <h2 style="margin-top:0;">Table of Contents</h2>
      {"".join(toc_html)}
    </section>

    {"".join(body_html)}
  </main>

  <script src="../config.js"></script>
  <script>
    (function () {{
      var cfg = window.PROJECT_CONFIG;
      if (!cfg) return;
      document.querySelectorAll("[data-cfg]").forEach(function (el) {{
        var val = el.dataset.cfg.split(".").reduce(function (a, k) {{ return a && a[k] !== undefined ? a[k] : ""; }}, cfg);
        if (val) el.textContent = val;
      }});
    }})();
  </script>
</body>
</html>
"""
    out_html = REPORTS_DIR / "final-report.html"
    out_html.write_text(report_html, encoding="utf-8")
    print(f"Generated {out_html} ({idx} sections)")
    return out_html


def build_pdf(html_path: Path):
    import tempfile
    pdf_path = REPORTS_DIR / "Backend_Development_UPES_2026_Final_Report.pdf"
    browser = None
    for candidate in [
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    ]:
        if Path(candidate).exists():
            browser = candidate
            break
    if not browser:
        print("No headless browser found for PDF compilation.")
        return

    uri = html_path.resolve().as_uri()
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile_dir:
        cmd = [
            browser,
            "--headless=new",
            "--disable-gpu",
            "--no-first-run",
            "--no-default-browser-check",
            f"--user-data-dir={profile_dir}",
            "--no-pdf-header-footer",
            f"--print-to-pdf={pdf_path}",
            uri,
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    if res.returncode == 0 and pdf_path.exists():
        print(f"Generated PDF: {pdf_path} ({pdf_path.stat().st_size} bytes)")
    else:
        print("PDF generation failed:", res.stderr)


if __name__ == "__main__":
    html_file = build_html()
    build_pdf(html_file)

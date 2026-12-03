# Backend Development – UPES 2026

**Student:** Divyaraj Rawat (`590015172`) · **Program:** BTech CSE Core · **Instructor:** Dr. Prateek Raj Gautam

- **Final Lab Report (PDF, Exp 01–15+ & CMS):** [`reports/Backend_Development_UPES_2026_Final_Report.pdf`](reports/Backend_Development_UPES_2026_Final_Report.pdf)
- **Final Lab Report (Web / Printable HTML):** [`reports/final-report.html`](reports/final-report.html)
- **Interactive Portal:** [`index.html`](index.html)

Complete academic project portfolio for **Backend Development (UPES 2026)**, featuring an interactive web portal (`index.html`), **13 Lab Experiments (Exp 01–15+ & CMS)**, **7 Theory Implementations**, **2 Assignments**, a containerized **FastAPI Student Management PBL Project**, a unified **Express.js Backend Gateway**, documentation, and GitHub Actions CI/CD workflows.

> **Configuration:** Student & course metadata is stored in [`config.js`](config.js). See [`DOCS/STUDENT_CONFIG.md`](DOCS/STUDENT_CONFIG.md).

---

## Project Statistics
- **13** Laboratory Experiments (`LAB/`)
- **7** Theory Unit Implementations (`Theory/`)
- **2** Assignments (`ASSIGNMENTS/`)
- **1** PBL Capstone Project (`PBL/`)

---

## Laboratory Experiments (`LAB/`)

| # | Experiment | Folder | Stack |
|---|---|---|---|
| 01 | HTML5 Elements | [`LAB/Exp01-HTML5-Elements/`](LAB/Exp01-HTML5-Elements/) | HTML5, CSS3, JS |
| 02 | CSS Types and Selectors | [`LAB/Exp02-CSS-Types-Selectors/`](LAB/Exp02-CSS-Types-Selectors/) | HTML5, CSS3 |
| 03 | Responsive Web Design | [`LAB/Exp03-Responsive-Web-Design/`](LAB/Exp03-Responsive-Web-Design/) | HTML5, CSS3, JS |
| 04 | Bootstrap vs Tailwind CSS | [`LAB/Exp04-Bootstrap-vs-Tailwind/`](LAB/Exp04-Bootstrap-vs-Tailwind/) | Bootstrap 5, Tailwind CSS |
| 05 | JavaScript Arrays, Objects and Functions | [`LAB/Exp05-JS-Arrays-Objects-Functions/`](LAB/Exp05-JS-Arrays-Objects-Functions/) | JavaScript |
| 07 & 08 | ES6 Modules, DOM and Events | [`LAB/Exp07_08-ES6-DOM-Events/`](LAB/Exp07_08-ES6-DOM-Events/) | ES6 Modules, DOM |
| 09–11 | AJAX, XML, JSON, jQuery and Node API | [`LAB/Exp09_11-AJAX-XML-JSON-jQuery-NodeAPI/`](LAB/Exp09_11-AJAX-XML-JSON-jQuery-NodeAPI/) | AJAX, XML, JSON, jQuery, Express |
| 12 | Node.js, Express and EJS | [`LAB/Exp12-NodeJS-Express-EJS/`](LAB/Exp12-NodeJS-Express-EJS/) | Node.js, Express, EJS |
| 13A | MongoDB Authentication | [`LAB/Exp13A-MongoDB-Auth/`](LAB/Exp13A-MongoDB-Auth/) | MongoDB, Mongoose, bcrypt, JWT |
| 14 | PostgreSQL Relational Database | [`LAB/Exp14-PostgreSQL-Database/`](LAB/Exp14-PostgreSQL-Database/) | PostgreSQL, Docker, Node `pg` |
| 15 | Django To-Do Application | [`LAB/Exp15-Django-Todo/`](LAB/Exp15-Django-Todo/) | Python, Django |
| 15+ | Real-time Chat using Socket.IO | [`LAB/Exp15Plus-SocketIO-Chat/`](LAB/Exp15Plus-SocketIO-Chat/) | Socket.IO, Express |
| CMS | Content Management System | [`LAB/CMS-Content-Management-System/`](LAB/CMS-Content-Management-System/) | Node.js, Express, EJS |

---

## Theory Implementations (`Theory/`)

| Unit | Topic | Folder |
|---|---|---|
| Unit 01 | HTTP, Cookies, Sessions and REST API | [`Theory/Unit01-HTTP-Cookies-Sessions-REST/`](Theory/Unit01-HTTP-Cookies-Sessions-REST/) |
| Unit 02 | SQL Schema, 3NF Normalization and Indexing | [`Theory/Unit02-SQL-3NF-Indexing/`](Theory/Unit02-SQL-3NF-Indexing/) |
| Unit 03 | REST API Versioning and Role-Based Access Control | [`Theory/Unit03-API-Versioning-RBAC/`](Theory/Unit03-API-Versioning-RBAC/) |
| Unit 04 | Third-Party API Integration and TTL Caching | [`Theory/Unit04-ThirdParty-API-TTL-Caching/`](Theory/Unit04-ThirdParty-API-TTL-Caching/) |
| Unit 05 | Docker, CI/CD Pipeline and Health Monitoring | [`Theory/Unit05-Docker-CICD-Health/`](Theory/Unit05-Docker-CICD-Health/) |
| Unit 06 | Microservices Service Discovery and Async Events | [`Theory/Unit06-Microservices-Discovery-Events/`](Theory/Unit06-Microservices-Discovery-Events/) |
| Unit 07 | Serverless Functions as a Service and Performance Profiling | [`Theory/Unit07-Serverless-FaaS-Profiling/`](Theory/Unit07-Serverless-FaaS-Profiling/) |

---

## Assignments (`ASSIGNMENTS/`)

1. **Assignment 1:** [`ASSIGNMENTS/Assignment1-Persistent-Notes/`](ASSIGNMENTS/Assignment1-Persistent-Notes/) — Persistent Notes App with FastAPI + SQLite + Pytest (`test_notes.py`) + browser UI.
2. **Assignment 2:** [`ASSIGNMENTS/Assignment2-Postgres-MongoDB-JSONB/`](ASSIGNMENTS/Assignment2-Postgres-MongoDB-JSONB/) — PostgreSQL JSONB vs MongoDB implementation, Docker Compose, benchmark, and analytical [`REPORT.md`](ASSIGNMENTS/Assignment2-Postgres-MongoDB-JSONB/REPORT.md).

---

## PBL Project (`PBL/`)

- [`PBL/`](PBL/) — **Student Management REST API** built with Python FastAPI, SQLite persistence, Pydantic v2 validation, request logging middleware, `/health` endpoint, `Dockerfile`, `docker-compose.yml`, automated Pytest suite (`automationTesting.py`), and GitHub Actions CI ([`.github/workflows/pbl-ci.yml`](.github/workflows/pbl-ci.yml)).

---

## Final Lab Report & Live Portal
- **Final Lab Report (Web / Print):** [`reports/final-report.html`](reports/final-report.html)
- **Final Lab Report (Downloadable PDF):** [`reports/Backend_Development_UPES_2026_Final_Report.pdf`](reports/Backend_Development_UPES_2026_Final_Report.pdf)
- **Regenerate PDF Report after editing `config.js`:** `python reports/build_report.py`
- **GitHub Pages Auto-Deploy Workflow:** [`.github/workflows/pages.yml`](.github/workflows/pages.yml) (enable **Settings -> Pages -> Source: GitHub Actions** on GitHub to publish live at `https://divyarajrawat.github.io/Backend_Dev/`)

---

## Documentation (`DOCS/`)
- [`DOCS/STUDENT_CONFIG.md`](DOCS/STUDENT_CONFIG.md)
- [`DOCS/EXECUTION_GUIDE.md`](DOCS/EXECUTION_GUIDE.md)
- [`DOCS/DATABASE_SETUP.md`](DOCS/DATABASE_SETUP.md)
- [`DOCS/DEPLOYMENT_GUIDE.md`](DOCS/DEPLOYMENT_GUIDE.md)
- [`DOCS/TESTING_GUIDE.md`](DOCS/TESTING_GUIDE.md)

---

## Quick Start

```bash
# 1. Serve the main academic portal locally
python -m http.server 8000
# Open http://localhost:8000/index.html

# 2. Run the PBL FastAPI API & Automated Tests
cd PBL
pip install -r requirements.txt
pytest automationTesting.py -v
uvicorn main:app --reload --port 8000
```

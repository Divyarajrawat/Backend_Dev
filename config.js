/**
 * ============================================================================
 * CENTRAL STUDENT, COURSE & PORTAL CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to update your personal details, course metadata,
 * or GitHub repository links across the entire academic portal.
 */
window.PROJECT_CONFIG = {
  projectTitle: "Backend Development – UPES 2026",
  courseName: "Backend Development",
  courseCode: "[Course Code, e.g., CSFS3008P]",
  university: "UPES",
  academicYear: "2026",
  program: "[Program, e.g., B.Tech CSE (Full Stack)]",
  semester: "[Semester, e.g., Semester V]",
  instructor: "[Faculty / Instructor Name]",
  student: {
    name: "[Your Full Name]",
    sapId: "[Your SAP ID]",
    rollNumber: "[Your Roll Number]",
    batch: "[Your Batch]"
  },
  github: {
    username: "Divyarajrawat",
    repoName: "Backend_Dev",
    branch: "main",
    repoUrl: "https://github.com/Divyarajrawat/Backend_Dev"
  }
};

/**
 * Complete Academic Portfolio Catalog
 * Every entry maps to an implemented folder with its own page and README.md.
 */
window.PORTAL_CATALOG = {
  labs: [
    {
      id: "exp01",
      num: "Exp 01",
      title: "HTML5 Elements",
      summary: "Semantic document structure, interactive forms, SVG/Canvas graphics, multimedia, dialog, meter/progress, and accessibility landmarks.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      runtime: "Static",
      href: "LAB/Exp01-HTML5-Elements/index.html",
      readme: "LAB/Exp01-HTML5-Elements/README.md",
      folder: "LAB/Exp01-HTML5-Elements"
    },
    {
      id: "exp02",
      num: "Exp 02",
      title: "CSS Types and Selectors",
      summary: "External, @import, internal, and inline stylesheets with an interactive CSS specificity calculator and selector playground.",
      tech: ["HTML5", "CSS3"],
      runtime: "Static",
      href: "LAB/Exp02-CSS-Types-Selectors/index.html",
      readme: "LAB/Exp02-CSS-Types-Selectors/README.md",
      folder: "LAB/Exp02-CSS-Types-Selectors"
    },
    {
      id: "exp03",
      num: "Exp 03",
      title: "Responsive Web Design",
      summary: "Pure HTML5 and CSS3 responsive design using Flexbox, CSS Grid, fluid clamp() typography, media queries, and mobile navigation.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      runtime: "Static",
      href: "LAB/Exp03-Responsive-Web-Design/index.html",
      readme: "LAB/Exp03-Responsive-Web-Design/README.md",
      folder: "LAB/Exp03-Responsive-Web-Design"
    },
    {
      id: "exp04",
      num: "Exp 04",
      title: "Bootstrap vs Tailwind CSS",
      summary: "Side-by-side comparison building the same responsive academic dashboard components using Bootstrap 5 and Tailwind CSS.",
      tech: ["Bootstrap 5", "Tailwind CSS", "HTML5"],
      runtime: "Static",
      href: "LAB/Exp04-Bootstrap-vs-Tailwind/index.html",
      readme: "LAB/Exp04-Bootstrap-vs-Tailwind/README.md",
      folder: "LAB/Exp04-Bootstrap-vs-Tailwind"
    },
    {
      id: "exp05",
      num: "Exp 05",
      title: "JavaScript Arrays, Objects and Functions",
      summary: "Interactive workbench demonstrating higher-order array pipelines (map/filter/reduce), object destructuring, closures, and callbacks.",
      tech: ["JavaScript", "HTML5", "CSS3"],
      runtime: "Static",
      href: "LAB/Exp05-JS-Arrays-Objects-Functions/index.html",
      readme: "LAB/Exp05-JS-Arrays-Objects-Functions/README.md",
      folder: "LAB/Exp05-JS-Arrays-Objects-Functions"
    },
    {
      id: "exp07-08",
      num: "Exp 07 & 08",
      title: "ES6 Modules, DOM and Events",
      summary: "Modular ES6 import/export architecture, async/await data flows, event delegation, bubbling/capturing visualizer, and DOM Task Manager.",
      tech: ["JavaScript", "HTML5", "CSS3"],
      runtime: "Static / HTTP",
      href: "LAB/Exp07_08-ES6-DOM-Events/index.html",
      readme: "LAB/Exp07_08-ES6-DOM-Events/README.md",
      folder: "LAB/Exp07_08-ES6-DOM-Events"
    },
    {
      id: "exp09-11",
      num: "Exp 09–11",
      title: "AJAX, XML, JSON, jQuery and Node API",
      summary: "Asynchronous XML & JSON parsing via Fetch/XHR, jQuery DOM/AJAX operations, and a companion Express.js REST endpoint.",
      tech: ["JavaScript", "Node.js", "Express.js"],
      runtime: "Static + Node.js",
      href: "LAB/Exp09_11-AJAX-XML-JSON-jQuery-NodeAPI/index.html",
      readme: "LAB/Exp09_11-AJAX-XML-JSON-jQuery-NodeAPI/README.md",
      folder: "LAB/Exp09_11-AJAX-XML-JSON-jQuery-NodeAPI"
    },
    {
      id: "exp12",
      num: "Exp 12",
      title: "Node.js, Express and EJS",
      summary: "Server-side rendering with Express.js and EJS templates, route/query parameters, POST form processing, and a 6-op calculator.",
      tech: ["Node.js", "Express.js", "EJS"],
      runtime: "Node.js",
      href: "LAB/Exp12-NodeJS-Express-EJS/index.html",
      readme: "LAB/Exp12-NodeJS-Express-EJS/README.md",
      folder: "LAB/Exp12-NodeJS-Express-EJS"
    },
    {
      id: "exp13a",
      num: "Exp 13A",
      title: "MongoDB Authentication",
      summary: "User registration, bcrypt password hashing, JWT token signing/verification, and protected routes with Mongoose & MongoDB.",
      tech: ["MongoDB", "Express.js", "Node.js"],
      runtime: "Node.js + MongoDB",
      href: "LAB/Exp13A-MongoDB-Auth/index.html",
      readme: "LAB/Exp13A-MongoDB-Auth/README.md",
      folder: "LAB/Exp13A-MongoDB-Auth"
    },
    {
      id: "exp14",
      num: "Exp 14",
      title: "PostgreSQL Relational Database",
      summary: "Normalized relational tables, foreign keys, CHECK constraints, JOIN aggregations, transactions, and Node pg driver integration.",
      tech: ["PostgreSQL", "Docker", "Node.js"],
      runtime: "Node.js + PostgreSQL",
      href: "LAB/Exp14-PostgreSQL-Database/index.html",
      readme: "LAB/Exp14-PostgreSQL-Database/README.md",
      folder: "LAB/Exp14-PostgreSQL-Database"
    },
    {
      id: "exp15",
      num: "Exp 15",
      title: "Django To-Do Application",
      summary: "Full Django MTV web application with SQLite ORM models, ModelForms, CRUD views, admin registration, and automated Django tests.",
      tech: ["Python", "Django"],
      runtime: "Python / Django",
      href: "LAB/Exp15-Django-Todo/index.html",
      readme: "LAB/Exp15-Django-Todo/README.md",
      folder: "LAB/Exp15-Django-Todo"
    },
    {
      id: "exp15-plus",
      num: "Exp 15+",
      title: "Real-time Chat using Socket.IO",
      summary: "Bi-directional WebSocket chat server with Express & Socket.IO supporting rooms, typing indicators, and an offline browser simulator.",
      tech: ["Socket.IO", "Node.js", "Express.js"],
      runtime: "Node.js",
      href: "LAB/Exp15Plus-SocketIO-Chat/index.html",
      readme: "LAB/Exp15Plus-SocketIO-Chat/README.md",
      folder: "LAB/Exp15Plus-SocketIO-Chat"
    },
    {
      id: "cms",
      num: "CMS",
      title: "Content Management System",
      summary: "Full-stack article & category publishing CMS with Express + EJS backend and an interactive browser-persisted editorial studio.",
      tech: ["Node.js", "Express.js", "EJS"],
      runtime: "Node.js / Browser",
      href: "LAB/CMS-Content-Management-System/index.html",
      readme: "LAB/CMS-Content-Management-System/README.md",
      folder: "LAB/CMS-Content-Management-System"
    }
  ],

  theory: [
    {
      id: "unit01",
      num: "Unit 01",
      title: "HTTP, Cookies, Sessions and REST API",
      summary: "Stateless HTTP lifecycle, Set-Cookie security attributes, server-side session stores, and RESTful resource design.",
      tech: ["Node.js", "Express.js", "JavaScript"],
      runtime: "Node.js + Demo",
      href: "Theory/Unit01-HTTP-Cookies-Sessions-REST/index.html",
      readme: "Theory/Unit01-HTTP-Cookies-Sessions-REST/README.md",
      folder: "Theory/Unit01-HTTP-Cookies-Sessions-REST"
    },
    {
      id: "unit02",
      num: "Unit 02",
      title: "SQL Schema, 3NF Normalization and Indexing",
      summary: "Step-by-step decomposition from 1NF to 3NF, B-Tree index design, EXPLAIN QUERY PLAN analysis, and Python SQLite benchmark.",
      tech: ["PostgreSQL", "Python"],
      runtime: "Python / SQL",
      href: "Theory/Unit02-SQL-3NF-Indexing/index.html",
      readme: "Theory/Unit02-SQL-3NF-Indexing/README.md",
      folder: "Theory/Unit02-SQL-3NF-Indexing"
    },
    {
      id: "unit03",
      num: "Unit 03",
      title: "REST API Versioning and Role-Based Access Control",
      summary: "URI/Header API versioning (v1 vs v2) paired with RBAC middleware enforcing admin, faculty, and student permission matrices.",
      tech: ["Node.js", "Express.js", "Python"],
      runtime: "Node.js + Demo",
      href: "Theory/Unit03-API-Versioning-RBAC/index.html",
      readme: "Theory/Unit03-API-Versioning-RBAC/README.md",
      folder: "Theory/Unit03-API-Versioning-RBAC"
    },
    {
      id: "unit04",
      num: "Unit 04",
      title: "Third-Party API Integration and TTL Caching",
      summary: "Resilient upstream API adapter with timeout guards, X-Cache HIT/MISS telemetry, and in-memory Time-To-Live eviction.",
      tech: ["Node.js", "Python", "Express.js"],
      runtime: "Node.js / Python",
      href: "Theory/Unit04-ThirdParty-API-TTL-Caching/index.html",
      readme: "Theory/Unit04-ThirdParty-API-TTL-Caching/README.md",
      folder: "Theory/Unit04-ThirdParty-API-TTL-Caching"
    },
    {
      id: "unit05",
      num: "Unit 05",
      title: "Docker, CI/CD Pipeline and Health Monitoring",
      summary: "Containerized FastAPI liveness/readiness probes (/health, /ready, /metrics), multi-stage Dockerfile, and GitHub Actions automation.",
      tech: ["Docker", "GitHub Actions", "FastAPI"],
      runtime: "Docker / Python",
      href: "Theory/Unit05-Docker-CICD-Health/index.html",
      readme: "Theory/Unit05-Docker-CICD-Health/README.md",
      folder: "Theory/Unit05-Docker-CICD-Health"
    },
    {
      id: "unit06",
      num: "Unit 06",
      title: "Microservices Service Discovery and Async Events",
      summary: "In-process service registry with heartbeats alongside an asynchronous pub/sub event bus decoupling Order and Notification services.",
      tech: ["Python", "Docker"],
      runtime: "Python + Demo",
      href: "Theory/Unit06-Microservices-Discovery-Events/index.html",
      readme: "Theory/Unit06-Microservices-Discovery-Events/README.md",
      folder: "Theory/Unit06-Microservices-Discovery-Events"
    },
    {
      id: "unit07",
      num: "Unit 07",
      title: "Serverless Functions as a Service and Performance Profiling",
      summary: "Event-driven FaaS handler architecture, cold-start vs warm execution analysis, and cProfile/perf_counter optimization benchmarks.",
      tech: ["Python", "JavaScript"],
      runtime: "Python + Demo",
      href: "Theory/Unit07-Serverless-FaaS-Profiling/index.html",
      readme: "Theory/Unit07-Serverless-FaaS-Profiling/README.md",
      folder: "Theory/Unit07-Serverless-FaaS-Profiling"
    }
  ],

  assignments: [
    {
      id: "assignment1",
      num: "Assignment 1",
      title: "Persistent Notes Application",
      summary: "Full-featured Notes app backed by FastAPI + SQLite database storage, localStorage browser mode, and automated Pytest verification.",
      tech: ["Python", "FastAPI", "JavaScript"],
      runtime: "Python + Browser",
      href: "ASSIGNMENTS/Assignment1-Persistent-Notes/index.html",
      readme: "ASSIGNMENTS/Assignment1-Persistent-Notes/README.md",
      folder: "ASSIGNMENTS/Assignment1-Persistent-Notes"
    },
    {
      id: "assignment2",
      num: "Assignment 2",
      title: "PostgreSQL JSONB vs MongoDB Comparison",
      summary: "Practical query, GIN vs B-Tree indexing, ACID vs schema flexibility implementation and benchmark report across PostgreSQL and MongoDB.",
      tech: ["PostgreSQL", "MongoDB", "Python", "Docker"],
      runtime: "Docker / DBs",
      href: "ASSIGNMENTS/Assignment2-Postgres-MongoDB-JSONB/index.html",
      readme: "ASSIGNMENTS/Assignment2-Postgres-MongoDB-JSONB/README.md",
      folder: "ASSIGNMENTS/Assignment2-Postgres-MongoDB-JSONB"
    }
  ],

  pbl: {
    id: "pbl",
    num: "PBL Project",
    title: "Student Management REST API",
    summary: "Production-grade FastAPI microservice with SQLite persistence, Pydantic v2 validation, structured request logging, /health endpoint, Docker & Compose, Pytest suite, and GitHub Actions CI.",
    tech: ["Python", "FastAPI", "Docker", "GitHub Actions"],
    runtime: "FastAPI + Docker",
    href: "PBL/index.html",
    readme: "PBL/README.md",
    folder: "PBL"
  },

  technologies: [
    { name: "HTML5", category: "Frontend", desc: "Semantic markup, forms, Canvas, SVG & accessibility" },
    { name: "CSS3", category: "Frontend", desc: "Flexbox, Grid, custom properties & responsive media queries" },
    { name: "JavaScript", category: "Language", desc: "ES6+ modules, async/await, DOM & Fetch API" },
    { name: "Bootstrap 5", category: "UI Framework", desc: "Component grid system & responsive utility classes" },
    { name: "Tailwind CSS", category: "UI Framework", desc: "Utility-first rapid layout & responsive design" },
    { name: "Node.js", category: "Runtime", desc: "Event-driven server runtime & npm ecosystem" },
    { name: "Express.js", category: "Backend", desc: "Routing, middleware pipelines, REST APIs & sessions" },
    { name: "EJS", category: "Templating", desc: "Server-side HTML rendering with partials & locals" },
    { name: "MongoDB", category: "NoSQL DB", desc: "Document store, Mongoose ODM & B-Tree indexes" },
    { name: "PostgreSQL", category: "SQL DB", desc: "3NF relational schemas, JOINs, ACID & JSONB + GIN" },
    { name: "Python", category: "Language", desc: "Backend services, profiling, scripting & Pytest" },
    { name: "FastAPI", category: "Backend", desc: "Typed Pydantic REST APIs with OpenAPI/Swagger" },
    { name: "Django", category: "Backend", desc: "Batteries-included MTV framework, ORM & admin" },
    { name: "Socket.IO", category: "Real-Time", desc: "Bi-directional WebSocket rooms & live events" },
    { name: "Docker", category: "DevOps", desc: "Reproducible containers & multi-service Compose" },
    { name: "GitHub Actions", category: "CI/CD", desc: "Automated Pytest runs, linting & image builds" }
  ]
};

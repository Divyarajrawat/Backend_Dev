# Theory Unit 03: REST API Versioning and Role-Based Access Control (RBAC)

## Overview
Demonstrates URI versioning (`/api/v1` with `Deprecation: true` header vs `/api/v2` structured responses) alongside RBAC authorization middleware.

## How to Run
```bash
cd Theory/Unit03-API-Versioning-RBAC
npm install
npm start
```

## Expected Output
- `student` role receives `200 OK` on `GET /api/v2/grades` and `403 Forbidden` on `POST /api/v2/grades` or `DELETE /api/v2/users/:id`.
- `admin` role succeeds on all endpoints.

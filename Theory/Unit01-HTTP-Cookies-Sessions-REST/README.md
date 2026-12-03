# Theory Unit 01: HTTP, Cookies, Sessions and REST API

## Overview
Demonstrates stateless HTTP semantics, `Set-Cookie` security attributes (`HttpOnly`, `SameSite`), server-side sessions (`express-session`), and RESTful CRUD endpoints.

## How to Run
```bash
cd Theory/Unit01-HTTP-Cookies-Sessions-REST
npm install
npm start
# Test cookies with curl:
curl -i -c cookies.txt http://localhost:4001/api/cookie-demo
curl -b cookies.txt http://localhost:4001/api/cookie-demo
```

## Expected Output
- First request sets `visits=1` via `Set-Cookie` header; subsequent requests increment `cookieVisits`.
- `POST /api/session/login` creates an opaque `connect.sid` session cookie.

# Unified Backend Gateway (`backend/`)

An Express.js gateway server that serves the academic portal statically and exposes diagnostic JSON endpoints (`/api/health`, `/api/course`, `/api/echo`).

## Concepts Covered
- Express middleware pipeline & request timing logs
- Environment configuration via `.env`
- CORS headers & JSON body parsing
- Serving static frontends alongside REST APIs

## How to Run
```bash
cd backend
cp .env.example .env
npm install
npm start
```

## Expected Output
- Server listens on `http://localhost:3000`
- `GET http://localhost:3000/api/health` returns `{"status":"ok","service":"upes-backend-gateway",...}`
- `GET http://localhost:3000/api/course` returns course metadata & statistics

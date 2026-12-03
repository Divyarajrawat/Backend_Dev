# Experiment 13A: MongoDB Authentication

## Objective
Implement secure user registration, password hashing (`bcryptjs`), JWT login tokens, and protected Express routes backed by MongoDB & Mongoose.

## Files
- `server.js` — Express entry point & MongoDB connection
- `models/User.js` — Mongoose User schema with `verifyPassword()` method
- `middleware/auth.js` — JWT Bearer verification middleware
- `routes/auth.js` — `/register`, `/login`, `/profile` routes
- `.env.example` — Environment template

## How to Run
```bash
docker run -d --name upes-mongo -p 27017:27017 mongo:7
cd LAB/Exp13A-MongoDB-Auth
cp .env.example .env
npm install
npm start
```

## Expected Output
- `POST /api/auth/register` hashes the password with salt rounds=10 and returns `201 Created`.
- `POST /api/auth/login` verifies credentials and issues a signed JWT.
- `GET /api/auth/profile` with `Authorization: Bearer <token>` returns the user profile without `passwordHash`.

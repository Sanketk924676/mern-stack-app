# MERN Notes App

This is a simple MERN stack notes application scaffold (backend: Express + MongoDB, frontend: React + Vite).

## Run locally

1. Backend

```bash
cd backend
cp .env.example .env
# edit .env -> set MONGO_URI and JWT_SECRET
npm install
npm run dev
```

2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend default is Vite (port 5173). Backend default is http://localhost:5000/api

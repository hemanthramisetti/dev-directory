# Developer Directory App

Simple full-stack Developer Directory (React + Node/Express). Data persisted in a JSON file.

## Run locally

### Backend
1. `cd backend`
2. `npm install`
3. Copy `.env.example` -> `.env` and edit if needed
4. `npm start` (server runs on PORT, default 4000)

### Frontend (Vite + React)
1. `cd frontend`
2. `npm install`
3. `npm run dev` (Vite dev server, default http://localhost:5173)
4. In `frontend/.env` set `VITE_API_BASE=http://localhost:4000` if needed

## Deploy
- Frontend: Vercel / Netlify (build command `npm run build`, publish `dist/`)
- Backend: Railway / Render / Heroku (make sure `developers.json` is writable or use a DB for persistence)

## API
- GET `/developers` — returns array of developers
- POST `/developers` — accepts `{ name, role, techStack, experience }`

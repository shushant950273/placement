# Campus Placement Management System (MERN + AI)

Full-stack placement platform for students, companies, and college admins with JWT auth, RBAC, real-time notifications, analytics, and LangChain-powered AI utilities.

## Tech Stack

- Frontend: React + Vite + Redux Toolkit + Tailwind CSS
- Backend: Node.js + Express + Mongoose (MVC)
- Database: MongoDB
- Real-time: Socket.io
- Jobs: BullMQ + Redis
- AI: LangChain (`@langchain/openai`)
- API Docs: Swagger (`/api-docs`)

## Project Structure

```txt
placement/
  backend/
  frontend/
  docker-compose.yml
```

Backend follows:

```txt
backend/
  config/
  controllers/
  models/
  routes/
  middleware/
  services/
  sockets/
  utils/
  app.js
  server.js
```

Frontend follows:

```txt
frontend/src/
  api/
  app/
  features/
  pages/Student
  pages/Company
  pages/Admin
  components/
  routes/
```

## Quick Start

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 2) Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on Vite default port (`5173`), backend on `5000`.

## Core API Endpoints

- Auth
  - `POST /api/auth/register`
  - `POST /api/auth/login`
- Student
  - `GET /api/student/profile`
  - `PUT /api/student/profile`
  - `GET /api/student/drives`
  - `POST /api/student/apply/:driveId`
- Company
  - `POST /api/company/drive`
  - `GET /api/company/applicants/:driveId`
  - `PUT /api/company/shortlist`
- Admin
  - `GET /api/admin/stats`
  - `PUT /api/admin/approve-company`
- Test
  - `GET /api/test/:id`
  - `POST /api/test/submit`

## AI Features Implemented

- Resume analysis endpoint
- Interview question generation endpoint
- LangChain integration with fallback mode when OpenAI key is not configured

## Deployment

- Docker: backend `Dockerfile`
- Process manager: PM2 config at `backend/ecosystem.config.js`
- CI/CD: GitHub Actions workflow at `.github/workflows/ci.yml`
- `docker-compose.yml` includes backend + MongoDB + Redis

## Notes

- Company users require admin approval before login.
- JWT auth uses access + refresh token flow.
- Swagger UI available at `http://localhost:5000/api-docs`.

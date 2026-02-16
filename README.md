# JIRA Clone (Production-Ready SaaS Starter)

Full-stack JIRA-like project management platform with React + Vite frontend and Node.js/Express/PostgreSQL backend.

## Stack
- Frontend: React, Vite, Redux Toolkit, Tailwind CSS, dnd-kit, Recharts
- Backend: Node.js, Express, PostgreSQL (`pg` driver), JWT auth (access + refresh)
- Security: Helmet, CORS, rate limiting, bcrypt, input validation (Zod)
- DevOps: Dockerfiles, docker-compose, env-driven configuration

## Monorepo Structure
```
client/   # React SPA
server/   # Express REST API + SQL scripts
scripts/  # DB init and seed scripts (under server/scripts)
```

## Quick Start
### 1) Configure env files
- Copy `server/.env.example` to `server/.env`
- Copy `client/.env.example` to `client/.env`

### 2) Run with Docker
```bash
docker compose up --build
```
- API: http://localhost:5000/api
- Client: http://localhost:5173

### 3) Run locally (without Docker)
```bash
cd server && npm install && npm run db:init && npm run seed && npm run dev
```
```bash
cd client && npm install && npm run dev
```

## Features Implemented
- JWT auth with refresh tokens and role-based authorization
- Organizations + projects + project memberships/roles
- Issues CRUD, filtering/search/sort, comments, activity logging
- Kanban board with drag-and-drop and optimistic updates
- Dashboard metrics and charts
- Secure middleware and centralized error handling

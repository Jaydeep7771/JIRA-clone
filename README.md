# JIRA Clone (Production-Ready SaaS Starter)

Full-stack JIRA-like project management platform with React + Vite frontend and Node.js/Express/PostgreSQL backend.

## Stack
- Frontend: React, Vite, Redux Toolkit, Tailwind CSS, dnd-kit, Recharts
- Backend: Node.js, Express, Prisma ORM, PostgreSQL, JWT auth (access + refresh)
- Security: Helmet, CORS, rate limiting, bcrypt, input validation (Zod)
- DevOps: Dockerfiles, docker-compose, env-driven configuration

## Monorepo Structure
```
client/   # React SPA
server/   # Express REST API + Prisma schema
docs/     # Architecture and API references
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

### 3) Run locally
```bash
cd server && npm install && npm run prisma:generate && npm run prisma:migrate && npm run seed && npm run dev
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

## Testing
- Backend: `npm test` (Jest + supertest sample API tests)
- Frontend: `npm run test` (Vitest sample component tests)

## Future Improvements
- WebSocket real-time updates (Socket.io)
- Cloudinary attachments
- Email invite flow
- Sprint planning and burndown reporting
- Full OpenAPI/Swagger generation

# Architecture

## Backend
- Express app uses layered MVC (routes/controllers/services/utils).
- PostgreSQL accessed via `pg` with parameterized SQL queries.
- JWT access + refresh token strategy.
- RBAC for ADMIN, PROJECT_MANAGER, DEVELOPER, VIEWER.
- Zod validation and centralized error middleware.

## Frontend
- React SPA with Redux Toolkit feature slices.
- Axios API layer with auth token interceptor.
- Route-level protection for authenticated sections.
- DnD-based Kanban board with optimistic updates.
- Dashboard metrics and chart widgets.

## Data Model
- Users, Organizations, Projects, ProjectMemberships
- Issues, Comments, ActivityLogs, RefreshTokens

## Security
- Helmet headers, CORS allow-list, rate limiting.
- Password hashing via bcrypt.
- Input validation and strict access middleware.

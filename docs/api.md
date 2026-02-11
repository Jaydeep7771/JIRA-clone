# API

## Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/auth/refresh`
- POST `/api/auth/logout`

## Organizations & Projects
- POST `/api/projects/organizations`
- GET `/api/projects`
- POST `/api/projects`
- GET `/api/projects/:id`
- PUT `/api/projects/:id`
- DELETE `/api/projects/:id`
- POST `/api/projects/:id/invite`

## Issues
- GET `/api/issues?projectId=&search=&status=&priority=&sortBy=&sortOrder=`
- POST `/api/issues`
- PUT `/api/issues/:id`
- DELETE `/api/issues/:id`
- GET `/api/issues/:id/activity`

## Comments
- POST `/api/comments`
- PUT `/api/comments/:id`
- DELETE `/api/comments/:id`

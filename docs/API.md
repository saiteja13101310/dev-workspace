# API Reference

Base URL: `/api/v1`  |  Auth: `Authorization: Bearer <token>`

## Authentication

### POST /auth/register
**Body:** `{ name: string, email: string, password: string (min 8) }`
**201:** `{ user, token, refreshToken }`

### POST /auth/login
**Body:** `{ email, password }`
**200:** `{ user, token, refreshToken }`

### POST /auth/logout *(auth)*
### POST /auth/refresh
**Body:** `{ refreshToken }`

## Users

### GET /users/me *(auth)*
### PUT /users/me *(auth)*  —  **Body:** `{ name? }`
### DELETE /users/me *(auth)*
### GET /users/ *(admin)*

## Posts

### GET /posts  —  `?page=1&limit=20`
### GET /posts/:id
### POST /posts *(auth)*  —  **Body:** `{ title, content }`
### PUT /posts/:id *(auth, owner)*
### DELETE /posts/:id *(auth, owner/admin)*

## Admin

### GET /admin/stats *(admin only)*
Returns platform statistics.

**200:**
```json
{ "users": 42, "posts": 128 }
```

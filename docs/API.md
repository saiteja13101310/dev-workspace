# API Reference

Base URL: `/api/v1`

## Auth

### POST /auth/register
**Body:** `{ name, email, password (min 8) }`
**Response 201:** `{ user, token }`

### POST /auth/login
**Body:** `{ email, password }`
**Response 200:** `{ user, token }`

## Users

### GET /users/me
Requires `Authorization: Bearer <token>`
**Response 200:** `{ id, name, email, role }`

### PUT /users/me
Update profile.

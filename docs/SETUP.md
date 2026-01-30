# Setup Guide

## Prerequisites
- Node.js >= 18
- PostgreSQL >= 14
- npm >= 9

## Installation
1. Clone the repo
2. `npm install`
3. `cp .env.example .env` and edit values
4. `npm run migrate`
5. `npm run seed` (optional)
6. `npm run dev`

## Environment Variables
| Variable | Description | Default |
|---|---|---|
| PORT | Server port | 3000 |
| DATABASE_URL | PostgreSQL DSN | — |
| JWT_SECRET | Signing secret | — |
| JWT_EXPIRES_IN | Token TTL | 7d |
| NODE_ENV | Environment | development |
| BCRYPT_ROUNDS | Hash rounds | 12 |

## Docker
```bash
docker-compose up -d
```

## Running Tests
```bash
npm test
npm run test:coverage
```

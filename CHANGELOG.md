# Changelog

## [Unreleased]

### Added
- Audit logging, admin stats, API versioning header, graceful shutdown
- Response compression, full-text search index

### Fixed
- Post pagination total count, authorize null check

## [0.3.0] - 2026-01-15
### Added
- Rate limiting, role-based access, refresh tokens
- Email notifications, Docker, GitHub Actions CI/CD
- Cache utility with TTL, migrate & seed scripts

### Changed
- Improved error handling and DB connection pooling

### Fixed
- Token expiration, CORS config for production

## [0.2.0] - 2025-12-20
### Added
- Post CRUD, input validation, pagination, unit tests

### Changed
- Auth middleware now supports roles, improved DB handling

## [0.1.0] - 2025-12-01
### Added
- Initial setup: user auth, JWT middleware, basic structure

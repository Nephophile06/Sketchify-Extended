# Sketchify Admin Auth Microservice

A standalone, zero-dependency Node.js microservice that gates access to the Sketchify Admin Portal.

## How Direct URL Protection Works

- Protected views (`views/portal.html`) live **outside** `public/` and outside `src/main/webapp/`, so they can never be opened directly as static files.
- Requesting `/portal`, `/admin`, `/dashboard`, `/studio`, or `/views/portal.html` without an active server-side session cookie (`HttpOnly; SameSite=Strict`) immediately returns a `302` redirect to `/login?reason=restricted` (`Cache-Control: no-store`).
- Passwords are verified with salted `scrypt` hashes and constant-time comparison (`crypto.timingSafeEqual`), with per-IP rate limiting (5 attempts / 60s).

## Running the Service

```bash
cd admin-service
node server.js
```

Or double-click `start-admin.bat`.

- **Login URL:** `http://127.0.0.1:4100/login`
- **Protected Portal URL:** `http://127.0.0.1:4100/portal` (redirects to `/login` unless authenticated)
- **Health Endpoint:** `http://127.0.0.1:4100/health`

## Default Admin Credentials (aligned with `draft.txt`)

- **Email:** `admin@sketchify.local`
- **Password:** `Sketchify#Admin26`

Override via environment variables: `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`, `ADMIN_PORT`, `ADMIN_SESSION_TTL_MIN`.

## Microservice Endpoints

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/health` | Service status check |
| `POST` | `/api/auth/login` | Verifies credentials, issues `HttpOnly` session cookie |
| `GET` | `/api/auth/verify` | Introspects active session cookie or `Bearer` token (`200` / `401`) |
| `GET` | `/api/admin/overview` | Protected studio overview payload (live 360-item catalogue + orders/KPIs) |
| `POST` | `/api/auth/logout` | Revokes server-side session and clears cookie |

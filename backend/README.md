# Backend (Node.js + Express)

**Purpose:** API server for QuMail.

## Important files/folders

- `package.json` → backend dependencies (Express, Socket.IO)
- `src/index.js` → entry point, starts backend server
- `src/routes/` → API route definitions
- `src/controllers/` → logic for API endpoints
- `src/utils/` → helper functions (e.g., calling crypto service)

## Docker info

- Exposes port `5000`
- Uses `CRYPTO_SERVICE_URL` environment variable to talk to crypto container


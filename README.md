# Vision Camera

Vision Camera System is an industrial web application for managing AI-powered
vision cameras, monitoring production lines, detecting defects, and
preventing mould damage through a centralized admin dashboard.

## Project structure

This is a monorepo containing two fully independent applications:

```
vision-camera/
├── frontend/   React + Vite + Tailwind SPA (Admin / Sub Admin dashboards)
├── backend/    Node.js + Express mock-data API (JWT auth, MVP architecture)
├── docs/       Project-level documentation
├── package.json  Convenience scripts only — not a workspace/monorepo tool
└── README.md
```

`frontend/` and `backend/` each have their own `package.json`,
`node_modules`, and `.gitignore`, and can be installed, run, built, and
deployed **completely independently** of one another. The frontend
currently runs on mock/local data and is not yet wired to call the backend
API (see `frontend/src/shared/services/apiClient.js` for the integration
point when that happens).

## Running the frontend

```bash
cd frontend
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to frontend/dist
```

## Running the backend

```bash
cd backend
npm install
cp .env.example .env
npm start         # http://localhost:4000
```

Mock login credentials (used by the frontend and accepted by the backend's
`/api/v1/auth/login`):

| Role      | Email                          | Password       |
|-----------|---------------------------------|----------------|
| Admin     | admin@visioncamera.com          | admin@123      |
| Sub Admin | subadmin@visioncamera.com       | subadmin@123   |

## Running both at once (from the repo root)

The root `package.json` only holds convenience scripts that shell out to
each app with `--prefix` — it does not hoist dependencies or link the two
projects together.

```bash
npm run install:all     # installs frontend/ and backend/ dependencies
npm run dev:frontend
npm run dev:backend
npm run build:frontend
npm run start:backend
```

## Deployment

Because the two apps are fully decoupled, they can be deployed to separate
targets (e.g. frontend to a static host/CDN, backend to a Node host) without
any shared build step. Point the frontend's `VITE_API_BASE_URL` env var at
the deployed backend URL once the two are wired together.

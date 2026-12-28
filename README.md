# Vision Camera

Vision Camera System is an industrial web application for managing AI-powered
vision cameras, monitoring production lines, detecting defects, and
preventing mould damage through a centralized admin dashboard.

## Project structure

This is a monorepo containing two fully independent applications:

```
vision-camera/
├── frontend/   React + Vite + Tailwind SPA (Admin / Sub Admin dashboards)
├── backend/    Node.js + Express API with MySQL storage (JWT auth, MVP architecture)
├── docs/       Project-level documentation
├── package.json  Convenience scripts only — not a workspace/monorepo tool
└── README.md
```

`frontend/` and `backend/` each have their own `package.json`,
`node_modules`, and `.gitignore`, and can be installed, run, built, and
deployed **completely independently** of one another. The frontend calls the
backend API through `frontend/src/shared/services/apiClient.js`.

## Running the frontend

```bash
cd frontend
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to frontend/dist
```

## Running the backend

The backend stores stock, sales, clients, employees, activities and
notifications in MySQL 8 or newer, so MySQL must be running first. On a Mac
with Homebrew: `brew install mysql && brew services start mysql`.

```bash
cd backend
npm install
npm run db:setup       # once: asks for the MySQL root password, creates the database and .env
npm run db:seed        # optional: demo stock, sales and client (empty database only)
npm start              # http://localhost:4000
```

The tables are created on the first start. With `NODE_ENV=production` the
server refuses to start unless `DB_USER`, `DB_PASSWORD` and `DB_NAME` are set.

`npm test` needs MySQL too, with an account that may create databases and users
(set `DB_USER` and `DB_PASSWORD`). It deletes and recreates its own database,
`mould_protector_test`, and never touches `mould_protector`.

Login accounts are still fixed in the code (`backend/src/mock/users.mock.js`):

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

## Import and export

In-stock and Sold each have **Import** (Excel, CSV or PDF) and **Export**
(Excel). For clients, Import is on Add Client and Export is on View Client.

- Columns the app does not know are saved as extra fields on the record.
- Stock import adds the quantity to a matching product. Sold import records
  past sales and does not change stock. Client import updates a client with
  the same client and company name.
- Export contains every record on that page, whatever filters are set, and
  the file can be imported again.

## Deployment

Because the two apps are fully decoupled, they can be deployed to separate
targets (e.g. frontend to a static host/CDN, backend to a Node host) without
any shared build step. Point the frontend's `VITE_API_BASE_URL` env var at
the deployed backend URL.

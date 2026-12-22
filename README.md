# BeaconHire — Curated Tech & Product Job Portal

Live Demo: https://job-portal-website-roan.vercel.app/
Repository: https://github.com/mahalakshmi44-tech/Job-portal-website

## Technologies

- **Frontend:** HTML5, CSS3, JavaScript (ES6+), Bootstrap 5, React 19, React Router 7, Vite 8, Lucide Icons
- **Backend:** Node.js, Express.js REST API (`server/app.js`, deployed on Vercel via `api/index.js`)
- **Database:** SQLite (`sql.js` WebAssembly SQLite with parameterized SQL queries)

> **Persistence Note:** Locally, SQLite persists to `data/beaconhire.sqlite`. On Vercel Serverless Functions, `/tmp/beaconhire.sqlite` is ephemeral across cold starts. The frontend keeps a graceful `localStorage` fallback if the API is unreachable.

## Features

- Browse, search, sort, and facet-filter curated tech & product roles
- View detailed job pages with requirements, responsibilities, and similar roles
- Save / bookmark jobs synced with `/api/saved`
- Apply with resume details and track hiring stages & interview notes via `/api/applications`
- Responsive layout powered by Bootstrap 5 utilities and custom CSS3 design tokens
- Live backend API & database status footer

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | API & SQLite status with record counts |
| `GET` | `/api/jobs` | List & filter jobs (`q`, `loc`, `remote`, `exp`, `type`, `dept`, `minSalary`, `sort`) |
| `GET` | `/api/jobs/:id` | Get a single job posting |
| `GET` | `/api/saved` | List saved job IDs |
| `POST` | `/api/saved/:jobId` | Save a job |
| `DELETE` | `/api/saved/:jobId` | Unsave a job |
| `GET` | `/api/applications` | List submitted applications |
| `POST` | `/api/applications` | Submit a new application |
| `PATCH` | `/api/applications/:id` | Advance stage (`{ "action": "advance" }`) or save notes (`{ "notes": "..." }`) |
| `DELETE` | `/api/applications/:id` | Withdraw an application |
| `POST` | `/api/applications/reset` | Restore demo applications |

## Local Development

```bash
npm install

# Terminal 1: Start Express + SQLite API server (http://localhost:3001)
npm run server

# Terminal 2: Start Vite dev server with /api proxy (http://localhost:5173)
npm run dev
```

## Build & Lint

```bash
npm run build
npm run lint
```

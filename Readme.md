# Quiz App Backend (Express + TypeScript + Sequelize + PostgreSQL)

API for a quiz application. Built with **Express 5**, **TypeScript**, **PostgreSQL**, **Sequelize v7**, **Umzug**, **JWT**, **Joi**, **Winston**, and **Morgan**.

---

## ⚡️ Quick Start

### 1) Requirements
- Node.js **v20 LTS** (recommended)  
  > Render defaulted you to Node **v22**; pin Node 20 LTS to avoid surprises.
- PostgreSQL 14+
- npm or yarn

### 2) Clone & Install
```bash
git clone https://github.com/abiolafasanya/quizapp-backend.git
cd quizapp-backend
npm install
```

### 3) Environment
Create a `.env` in the project root:

```env
# App
NODE_ENV=development
PORT=4000

# JWT
JWT_SECRET=super-secret-change-me
JWT_EXPIRES_IN=7d

# Database (Postgres)
DB_HOST=127.0.0.1
DB_PORT=5432
DB_NAME=quizme
DB_USER=postgres
DB_PASSWORD=postgres

# Optional logging
LOG_LEVEL=info
```

> For Render: set these same keys in the **Environment** section of your Render service.

### 4) Build & Run (local)

```bash
# Dev (watch ts)
npm run dev

# Build TypeScript to dist/
npm run build

# Start compiled JS
npm start
```

- Dev serves from `src/index.ts`.
- Production serves `dist/index.js`.

Your server must **listen on `process.env.PORT`** (Render injects this):

```ts
// src/index.ts (example)
import express from "express";
const app = express();
const port = process.env.PORT || 4000;
app.get("/health", (_, res) => res.json({ ok: true }));
app.listen(port, () => console.log("API listening on", port));
```

---

## 🗄️ Database & Migrations

This project uses **Sequelize v7** with **Umzug**.

### 1) Create DB
```bash
createdb quizme
```

### 2) Run migrations
```bash
npm run db:migrate
```

### 3) Seed data
```bash
npm run seed
```

> The commands call your TypeScript migration/seed entry-points in `src/common/database/...`.

---

## ✅ Scripts

| Script            | What it does                                 |
|-------------------|-----------------------------------------------|
| `dev`             | Run with ts-node-dev (watch mode)            |
| `build`           | Compile TypeScript to `dist/`                 |
| `start`           | Run `node dist/index.js`                      |
| `db:migrate`      | Run Umzug migrations                          |
| `seed`            | Seed development data                         |

---

## 🔐 Middlewares

- `helmet` for security headers
- `cors` (enable credentials if you use cookies)
- `morgan` for HTTP logs
- `winston` for structured app logs
- `joi` for request validation
- `jsonwebtoken` for auth

---

## 🚀 Deploying on Render

### Why your current deploy failed
Your Render logs show:
```
Running 'node index.js'
Error: Cannot find module '/opt/render/project/src/index.js'
```
But your production entry point is **`dist/index.js`** after `npm run build`. Render tried to run the wrong file.

### Fix

1. **Package.json** (ensure these are set)
```jsonc
{
  "main": "dist/index.js",
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js"
  },
  "engines": { "node": "20.x" } // pin Node 20 LTS on Render
}
```

2. **Render Service Settings**
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`  
     _(Do not use `node index.js`—that file doesn’t exist.)_
   - **Environment**: add your `.env` variables.
   - **Runtime**: Node 20 (via `engines` above).

3. **Ensure compiled output exists**
   - After `npm run build`, you should have `dist/index.js`.

4. **Expose the correct port**
   - Your app must listen on `process.env.PORT` (no hard-coded port).

### Health check (optional)
On Render, set **Health Check Path** to `/health` and keep a simple endpoint as shown above.

---

## 🧪 Minimal Project Layout (suggested)

```
.
├── src
│   ├── common
│   │   ├── middleware
|   |   |   ├── auth.ts
|   |   |   ├── errors.ts
|   |   |   ├── logger.ts
│   │   ├── utils
│   │   ├── database
│   │   │   ├── migrations
│   │   │   ├── connection.ts
│   │   │   ├── migrate.ts
│   │   │   ├── seed
│   │   │   │   └── seed.ts
│   ├── modules
│   │   ├── auth
│   │   └── quiz
│   ├── routes.ts
│   └── index.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## 🛡️ Security Notes
- Rotate `JWT_SECRET` for production.
- Use per-environment DB users & passwords.
- Turn on HTTPS and CORS origin restrictions for your frontend host(s).

---

## 🧰 Troubleshooting

- **`Cannot find module '/opt/render/project/src/index.js'`**  
  Render is running the wrong file. Set **Start Command** to `npm start`, ensure `main: "dist/index.js"`, and verify `dist/index.js` exists after build.

- **`listen EADDRINUSE` / wrong port on Render**  
  Ensure `app.listen(process.env.PORT)` in production.

- **Node 22 warnings or incompatibilities**  
  Pin Node via `engines: { "node": "20.x" }` in `package.json`.

- **Database connection errors (ECONNREFUSED/ENOTFOUND)**  
  Check DB env vars. On Render, if you’re using a Render PostgreSQL add-on, use its connection details and ensure public/private networking settings permit access.

- **Vulnerabilities on install**  
  Run `npm audit` locally and upgrade where safe. Some dev-only advisories can be ignored for now; prioritize high/critical in runtime deps.

---

## 📄 License
ISC © Abiola Fasanya

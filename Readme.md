# Quiz API (Express + TypeScript + PostgreSQL + Sequelize)

A simple quiz API that powers authentication, question management (CRUD + pagination), and quiz play/submit. Built for the ReadWrite DS assessment.

## Tech Stack

- **Runtime:** Node.js, TypeScript
- **Framework:** Express
- **DB:** PostgreSQL (Supabase/Neon/Render compatible)
- **ORM:** Sequelize (v7, `@sequelize/core` + `@sequelize/postgres`)
- **Auth:** JWT (Bearer)
- **Validation:** Joi
- **Logging:** Morgan (HTTP) + Winston (app logs)
- **Misc:** CORS, Axios (from frontend)

---

## Features

- Register / Login (JWT)
- Protected routes via `Authorization: Bearer <token>`
- Questions CRUD (with 4 options & correct answer)
- Paginated list with meta (`page`, `limit`, `order`, `activeOnly`)
- Quiz start & submit (returns score, correct count, time taken)
- Seeding with SQL script

---



## Project Structure

# from backend/
```bash 
npm install
```

# dev
```bash 
npm run dev
```

# build & start
```bash
npm run build
npm start
```

# migration
```bash
npm run db:migrate
```

# Database Seeding
```bash
npm run seed
```

```json
{
  "scripts": {
    "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
    "build": "tsc -p tsconfig.json",
    "start": "node dist/index.js",
    "seed": "ts-node --transpile-only src/common/database/seed/seed.ts"
  }
}
```




> Your `seed.ts` ensures `questions` and `question_options` exist and then executes `questions.sql`.

---

## Environment Variables

Create a `.env` in **backend/**:

```ini
# --- Database (prefer DATABASE_URL) ---
DATABASE_URL=postgresql://<user>:<pass>@<host>:5432/<dbname>

# If not using DATABASE_URL, you can provide the pieces:
DB_HOST=<host>
DB_PORT=5432
DB_NAME=<dbname>
DB_USER=<user>
DB_PASS=<pass>

# --- App ---
PORT=8080
NODE_ENV=development

# Enable verbose Sequelize logs (0/1)
SEQ_LOG=0

# JWT
JWT_SECRET=super-secret-jwt-key
```
## API Request

# Register
- /api/auth/register
```javascript
{ "name":"Jane", "email":"jane@example.com", "password":"secret123" }
```

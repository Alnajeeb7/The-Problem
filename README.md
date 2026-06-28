# The Problem Institute — Monorepo

Full-stack web application for global problem evaluation.

```
/
├── problem-institute/     Next.js 14 frontend
├── tpi-backend/           NestJS + Prisma backend
└── render.yaml            One-click Render deployment
```

---

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, TypeScript, Tailwind CSS, Recharts |
| Backend | NestJS 10, TypeScript |
| Database | PostgreSQL (self-hosted via Render) |
| ORM | Prisma 5 |
| Deployment | Render (web services + managed PostgreSQL) |

No third-party BaaS (no Supabase, no Firebase, no Auth0).

---

## Local Development

### Prerequisites
- Node.js 18+
- PostgreSQL running locally (`brew install postgresql` / Docker)

### 1. Clone & set up backend

```bash
cd tpi-backend
cp .env.example .env
# Edit .env — set your local DATABASE_URL

npm install
npx prisma migrate dev --name init
npx ts-node prisma/seed.ts
npm run start:dev
# → http://localhost:3001
# → Swagger docs: http://localhost:3001/api/docs
```

### 2. Set up frontend

```bash
cd problem-institute
cp .env.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1

npm install
npm run dev
# → http://localhost:3000
```

---

## Deploy to Render

### Option A — One-click (recommended)

1. Push this entire repo to GitHub
2. Go to [render.com](https://render.com) → New → Blueprint
3. Connect your GitHub repo
4. Render reads `render.yaml` and creates:
   - `tpi-db` — PostgreSQL database (free tier)
   - `tpi-backend` — NestJS web service
   - `tpi-frontend` — Next.js web service
5. All environment variables are auto-wired between services

### Option B — Manual (3 steps)

#### Step 1 — Create PostgreSQL database
- Render Dashboard → New → PostgreSQL
- Name: `tpi-db`
- Copy the **Internal Connection String**

#### Step 2 — Deploy backend
- New → Web Service → connect your GitHub repo
- Root Directory: `tpi-backend`
- Build Command: `npm install && npm run prisma:generate && npm run build && npm run prisma:migrate`
- Start Command: `npm run start:prod`
- Add env var: `DATABASE_URL` = Internal Connection String from Step 1
- Add env var: `FRONTEND_URL` = (your frontend URL, set after Step 3)
- Health Check Path: `/api/v1/health`

#### Step 3 — Deploy frontend
- New → Web Service → same repo
- Root Directory: `problem-institute`
- Build Command: `npm install && npm run build`
- Start Command: `npm run start`
- Add env var: `NEXT_PUBLIC_API_URL` = `https://<your-backend>.onrender.com/api/v1`

---

## API Reference

Auto-generated Swagger docs available at `/api/docs` on the backend.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/health` | Health check + DB ping |
| GET | `/api/v1/stats` | Hero display stats |
| GET | `/api/v1/stats/dashboard` | Aggregate dashboard data |
| GET | `/api/v1/stats/submissions-over-time` | Monthly submission chart data |
| POST | `/api/v1/problems` | Submit a problem |
| GET | `/api/v1/problems` | List published problems (paginated) |
| GET | `/api/v1/problems/:id` | Get full problem + evaluation |
| GET | `/api/v1/problems/track/:refId` | Track by reference ID |
| GET | `/api/v1/experts` | List expert board |
| GET | `/api/v1/partners` | List partners |

---

## Database

Managed entirely by Prisma. Schema at `tpi-backend/prisma/schema.prisma`.

```
Problem         — submissions
Evaluation      — 12-dimension scores + narrative
Expert          — review board
Stat            — display numbers
Partner         — logo strip
```

### Migrations

```bash
# Create a new migration
cd tpi-backend
npx prisma migrate dev --name <migration_name>

# Apply migrations in production (runs automatically on Render deploy)
npx prisma migrate deploy

# Open Prisma Studio (GUI)
npx prisma studio
```

### Re-seed

```bash
cd tpi-backend
npx ts-node prisma/seed.ts
```

---

## Adding AI Evaluation

Replace the heuristic scoring in `tpi-backend/src/problems/problems.service.ts` → `runEvaluation()`:

```typescript
// Call your LLM here
const response = await fetch('https://api.anthropic.com/v1/messages', {
  method: 'POST',
  headers: {
    'x-api-key': process.env.ANTHROPIC_API_KEY,
    'anthropic-version': '2023-06-01',
    'content-type': 'application/json',
  },
  body: JSON.stringify({
    model: 'claude-opus-4-6',
    max_tokens: 2000,
    messages: [{
      role: 'user',
      content: `Evaluate this problem: ${problem.title}\n\n${problem.description}\n\nReturn JSON with scores 0-100 for: socialImpact, economicImpact, environmentalImpact, technicalComplexity, urgency, scalability, ethicsRights, feasibility, innovationPotential, politicalComplexity, longTermSustainability, globalRelevance, executiveSummary, rootCauseAnalysis, recommendedActions`
    }]
  })
});
```

Add `ANTHROPIC_API_KEY` to your Render environment variables.

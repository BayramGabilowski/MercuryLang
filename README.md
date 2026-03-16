# MercuryLang

Multilingual vocabulary flashcard app — React + Vite + TypeScript frontend, Node + Express backend, PostgreSQL, Anthropic Claude API, fully containerised.

---

## Stack

| Layer      | Tech                          |
|------------|-------------------------------|
| Frontend   | React 18, Vite, TypeScript, Tailwind CSS |
| Backend    | Node.js, Express, TypeScript  |
| AI         | Anthropic Claude (claude-3-5-haiku) |
| Database   | PostgreSQL 16 + Prisma ORM    |
| Proxy      | Nginx                         |
| Containers | Docker + Docker Compose       |

---

## Folder structure

```
mercurylang/
├── docker-compose.yml          # Production stack
├── docker-compose.dev.yml      # Dev overrides (hot reload)
├── .env.example                # Copy to .env and fill in
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── cards/          # ResultCard, CardModal
│   │   │   └── layout/         # Sidebar
│   │   ├── hooks/              # useEnrich (React Query)
│   │   ├── lib/                # api.ts (typed axios client)
│   │   ├── pages/              # AddWord, MyCards, Practice
│   │   ├── store/              # Zustand (cards state)
│   │   └── types/              # Shared TS types
│   ├── Dockerfile              # Production (nginx)
│   ├── Dockerfile.dev          # Dev (Vite HMR)
│   └── vite.config.ts
│
├── backend/
│   ├── src/
│   │   ├── db/                 # Prisma client singleton
│   │   ├── middleware/         # Auth, error handling
│   │   ├── routes/             # enrich.ts, cards.ts, auth.ts
│   │   ├── services/           # claude.ts (Anthropic SDK)
│   │   └── index.ts            # Express entry point
│   ├── prisma/
│   │   └── schema.prisma       # User + Flashcard models
│   ├── Dockerfile              # Production
│   └── Dockerfile.dev          # Dev (nodemon)
│
└── nginx/
    └── nginx.conf              # Reverse proxy config
```

---

## Quick start

### 1. Clone and configure

```bash
git clone <your-repo>
cd mercurylang
cp .env.example .env
# Edit .env — set ANTHROPIC_API_KEY and secrets
```

### 2. Development (hot reload)

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- Postgres: localhost:5432

### 3. Production

```bash
docker compose up --build -d
```

App runs at http://localhost (port 80 via nginx).

---

## Making it "limitless"

| Approach | Saving | How |
|---|---|---|
| Use Haiku model | ~3x cheaper | Already set as default |
| Batch API | 50% off | Use `/v1/messages/batches` for bulk imports |
| Prompt caching | up to 90% off | Cache the system prompt (static across all calls) |
| Upgrade API tier | Higher rate limits | Spend $5–$40 at console.anthropic.com to unlock tiers 1–4 |

For personal use, $5 credit = ~2,000–5,000 word enrichments.

---

## Scaling further

- **Auth**: Better Auth is wired in — add OAuth (Google, GitHub) by extending `authRouter`
- **Caching**: Add Redis between backend and Claude for repeated word lookups
- **Rate limiting**: Per-user limits are in `routes/enrich.ts` via `express-rate-limit`
- **Deploy**: Push images to any container registry → deploy to Railway, Fly.io, or a VPS

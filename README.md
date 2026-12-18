# Veelagers

Shared living spaces for Nigeria & Africa. Managed units. Multi-city.

## Structure
- `client/` — Next.js 14 (App Router) web app (mobile-first PWA)
- `server/` — Express + Prisma + Socket.io API

## Quick start
1. `cd server && npm install && cp .env.example .env` (fill values)
2. `npx prisma migrate dev && npx prisma db seed`
3. `npm run dev` (server on :4000)
4. `cd ../client && npm install && cp .env.local.example .env.local`
5. `npm run dev` (client on :3000)
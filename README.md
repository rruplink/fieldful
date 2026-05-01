# Gratitude Garden

Local-first MVP for a gentle gratitude social app. Every text post plants one flower, with privacy controls, comments, reactions, daily prompts, streaks, and personal/friend fields.

## Current Build

- Next.js App Router + TypeScript project scaffold
- Browser-local mock auth and persistence using `localStorage`
- Seed users, follows, prompts, posts, reactions, and comments
- Create-post overlay with category, flower override, privacy, and location tag
- Deterministic moderation for public-facing posts and comments
- Reverse-chronological home feed with data-layer visibility rules
- Personal field and friend fields with scattered meadow rendering
- One reaction per user per post, no reaction counts
- Post-detail modal with comments and delete controls
- Daily prompt reset logic for 6:00 AM America/New_York
- Streak credit for one qualifying post per garden day
- Settings for profile and default privacy
- Prisma schema and seed script ready for real database integration

## Run Locally

```powershell
npm.cmd install
npm.cmd run dev
```

Then open `http://localhost:3000`.

Demo account:

```text
founder@garden.test
garden123
```

## Environment

Copy `.env.example` to `.env.local` when wiring Supabase/Postgres.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=
APP_TIMEZONE=America/New_York
```

## Deploy on Vercel

This project is configured for Vercel as a Next.js app. Vercel should use:

```text
Install Command: npm ci
Build Command: npm run build
Framework Preset: Next.js
```

Prisma Client is generated during `postinstall`, which keeps Vercel's cached dependencies aligned with `prisma/schema.prisma`.

For the current local-first MVP, no environment variables are required to render the app because data is stored in the browser with `localStorage`. When you wire Supabase/Postgres, add the values from `.env.example` in Vercel Project Settings before deploying backend-backed routes or server actions.

## Backend Integration Notes

The mock implementation is intentionally isolated in `lib/data/gardenStore.ts`. Replace those operations with server actions or route handlers backed by Supabase auth and Prisma/Postgres while keeping the UI contracts close to the current function shapes.

Important rules already implemented in the mock layer and should remain server-side:

- Private posts visible only to author
- Anonymous public posts hide author in public contexts
- Private and anonymous public posts excluded from author fields
- Followers-only posts require the viewer to follow the author
- Feed sorting is strictly reverse chronological
- One reaction per user per post
- Post and comment deletion by author only
- Moderation runs before public-facing persistence

# Full Stack Recommendations and Guided Setup

This document recommends the fastest practical stack for building the Gratitude Garden MVP as a solo founder with roughly 24 hours of implementation time.

## Recommended Direction

Use:

- `Next.js` with App Router
- `TypeScript`
- `Supabase`
  - Auth
  - Postgres database
  - optional storage later if media is added
- `Prisma` or Supabase-native SQL migrations
- `Tailwind CSS`
- `Vercel` for deployment

This is the best fit for the current constraints because it gives:

- fast setup
- platform-based auth
- a real relational database
- simple deployment
- good TypeScript support
- a path to scale without changing the entire stack

## Why This Stack

### Next.js

Advantages:

- Full-stack in one app
- Strong routing and server action options
- Good deployment story
- Easy to build authenticated pages and APIs together

Disadvantages:

- App Router can feel opinionated if you want full control
- Some complexity if you overuse server/client boundaries

Why it fits here:

- You want a single app and the fastest solo development path.

### Supabase

Advantages:

- Platform-based email/password auth
- Hosted Postgres
- Good local-to-hosted workflow
- Dashboard for quick inspection
- Row-level security is available later if needed

Disadvantages:

- Some platform conventions
- You need to be deliberate about auth/session wiring

Why it fits here:

- You explicitly want platform-based auth and solo speed.

### Prisma vs Supabase SQL

`Prisma` advantages:

- nicer application-side modeling
- type-safe database access
- good developer experience

`Prisma` disadvantages:

- adds an extra layer on top of Supabase
- sometimes duplicates what the platform already gives you

`Supabase SQL` advantages:

- fewer moving parts
- direct control of schema
- fast if you are comfortable with SQL

`Supabase SQL` disadvantages:

- less ergonomic in app code than Prisma
- more manual typing and mapping

Recommendation:

- If you want fastest coding comfort in app code, use `Prisma`.
- If you want fewest layers and are comfortable staying close to SQL, use Supabase tables directly.

My recommendation for this MVP:

- Use `Prisma` if Codex is doing most of the building overnight.

## Auth Recommendation

Use Supabase email/password auth.

Why:

- avoids hand-rolling password security
- avoids building session flows from scratch
- enough for MVP
- compatible with protected routes and server-side checks

Do not build:

- custom auth
- social login
- passwordless magic links unless they are already scaffolded and faster

## Single App Recommendation

Use a single full-stack app, not separated frontend/backend projects.

Advantages:

- fastest setup
- easiest local dev
- simplest deployment
- fewer integration points
- easier for overnight Codex execution

Disadvantages:

- less architectural separation
- can get messy if not kept tidy

Why it fits here:

- The MVP is time-constrained and solo-built.

## Suggested Architecture

### Frontend

- `app/` routes for pages
- shared UI components
- field/meadow components
- modal and overlay components

### Backend Inside App

- server actions or route handlers for:
  - create post
  - delete post
  - add reaction
  - remove/change reaction
  - create comment
  - delete comment
  - get feed
  - get field
  - get prompts
  - update settings

### Database

Tables:

- `users` or Supabase auth users plus app user profile table if needed
- `follows`
- `posts`
- `flower_types`
- `comments`
- `reactions`
- `prompts`
- `streaks`
- `user_settings`

## Recommended Data Rules

### Posts

Fields to include:

- `id`
- `author_id`
- `body`
- `category`
- `flower_type_id`
- `privacy`
- `location_tag`
- `is_first_field_anchor`
- `created_at`

### Privacy Enum

Use:

- `public`
- `private`
- `anonymous_public`
- `followers_only`

### Reactions

Use enum:

- `water`
- `sunshine`

Constraint:

- unique on `user_id + post_id`

### Comments

Keep simple:

- no edit
- allow delete by author
- timestamped

### User Settings

Include:

- `default_privacy`

Set initial default to `public`, but allow the user to switch future posts to default `private`.

### Streak Logic

Use:

- server-evaluated date in US Eastern Time
- one qualifying post per day
- `last_qualified_date` and `current_count`

## Moderation Recommendation

Because anonymous public posting is in MVP, include a deterministic moderation layer from day one.

Implementation recommendation:

- create a normalization utility
- lowercase text
- replace common leetspeak substitutions
- remove punctuation and separators
- compare normalized string and token windows against a banned set

Keep the banned terms in a dedicated file so the list can be updated without touching business logic.

Possible structure:

- `lib/moderation/normalize.ts`
- `lib/moderation/bannedTerms.ts`
- `lib/moderation/checkPost.ts`

## UI Stack Recommendation

Use:

- Tailwind CSS
- a lightweight component layer
- asset-based flower rendering

Avoid:

- heavy animation systems
- canvas-based field rendering
- complex drag/pan experiences in v1

## Field Rendering Recommendation

First version:

- CSS-based scattered layout
- signpost in center for first post
- flowers rendered from asset set
- paginated or incremental loading for scalability

Do not build yet:

- ring expansion system
- flower growth tiers
- decay while logged out
- fully animated field simulation

## Internal Admin Recommendation

You want seed scripts and admin functionality if possible.

Best compromise:

- required: seed scripts
- optional if time remains: a tiny protected admin page

Admin v1 should only manage:

- prompts
- demo content visibility
- maybe flagged moderation logs if implemented

Do not try to build a full CMS.

## Guided Setup

### 1. Create the app

Recommended command shape:

```powershell
npx create-next-app@latest gratitude-garden --typescript --tailwind --app
```

Or scaffold directly in the current repo if the repo is intentionally empty.

### 2. Install core dependencies

Suggested package groups:

- `@supabase/supabase-js`
- `@supabase/ssr`
- `prisma`
- `@prisma/client`
- `zod`
- `clsx`
- `tailwind-merge`
- modal/dialog utilities if needed

### 3. Create Supabase project

In Supabase:

- create a new project
- enable email/password auth
- copy project URL
- copy anon key
- copy service role key for server-side setup tasks only if needed

### 4. Configure environment variables

Suggested variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=
APP_TIMEZONE=America/New_York
```

### 5. Set up Prisma

Define the schema for:

- follows
- posts
- flower types
- comments
- reactions
- prompts
- streaks
- user settings

Then run migrations and generate the client.

### 6. Seed the database

Create scripts for:

- sample prompts
- founder user
- sample users
- founder follow defaults
- flower types
- sample posts

### 7. Build auth wiring

Implement:

- sign up page
- login page
- session handling
- protected routes
- current user retrieval on server

### 8. Build the core surfaces

In order:

1. Feed
2. Create-post overlay
3. Post modal
4. Personal field
5. Friend field
6. Settings

### 9. Add the moderation layer

Hook moderation into post creation before save.

### 10. Add prompt and streak logic

Implement:

- random prompt selection
- banner display
- 6 AM EST reset behavior
- streak update on first qualifying post of the day

### 11. Add admin if time remains

Build only a tiny internal route protected by founder email or explicit admin allowlist.

## Suggested Folder Shape

```text
app/
  (auth)/
  feed/
  field/
  user/[id]/
  settings/
  api/
components/
  feed/
  field/
  post/
  prompts/
  ui/
lib/
  auth/
  db/
  moderation/
  prompts/
  streaks/
  visibility/
prisma/
  schema.prisma
  seed.ts
public/
  flowers/
  ui/
```

## Best Next Choice If Time Gets Tight

If the 24-hour deadline starts slipping, cut in this order:

1. Admin UI
2. Fancy field polish
3. Advanced settings
4. Deep prompt management UX

Do not cut:

- auth
- post creation
- privacy enforcement
- feed
- personal field
- moderation
- comments
- reactions

## Final Recommendation

For this MVP, the best single direction is:

- `Next.js + TypeScript + Supabase Auth/Postgres + Prisma + Tailwind + Vercel`

It is the best balance of speed, simplicity, and real-world functionality for a solo overnight build.

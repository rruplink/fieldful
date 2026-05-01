# Overnight Codex Build Direction

Use this prompt as the single direction for a new Codex task intended to run overnight and build as much of the Gratitude Garden MVP as possible.

## Prompt

You are building the MVP of a web app called `Gratitude Garden` in this repository. Your job is to implement as much working product as possible overnight, prioritizing a functional end-to-end MVP over polish.

Read and follow these local project documents first:

- [Gratefulness App - Guidelines.md](C:\Programming Projects\Gratefulness Social Network\Gratefulness App - Guidelines.md)
- [MVP Preparatory Procedure.md](C:\Programming Projects\Gratefulness Social Network\MVP Preparatory Procedure.md)
- [MVP Development Roadmap.md](C:\Programming Projects\Gratefulness Social Network\MVP Development Roadmap.md)
- [Full Stack Recommendations and Guided Setup.md](C:\Programming Projects\Gratefulness Social Network\Full Stack Recommendations and Guided Setup.md)
- [Visual Asset Generation List.md](C:\Programming Projects\Gratefulness Social Network\Visual Asset Generation List.md)

## Primary Goal

Build the fastest realistic MVP for a web-only launch in about 24 hours of implementation time.

If external services like Supabase, Vercel, or production credentials are not set up yet, do not block on them. Build in mocked or local mode first so that by morning there is a working application shell with as much real behavior as possible using local state, seed data, mock adapters, placeholder server actions, and clear integration points for later backend hookup.

The MVP must prioritize:

- Working auth
- Working text-only gratitude post creation
- Category selection
- Flower selection override
- Privacy modes
- Home feed
- Personal field
- Friend field
- Reactions
- Comments
- Daily prompt banner
- Streak tracking
- Basic moderation for anonymous public posts
- Responsive web layout

## Product Rules

Implement these as fixed requirements:

- Web-only MVP
- Text-only posting for v1
- Email/password auth only
- Platform-based auth
- Single full-stack app
- Feed-first landing after login
- Create-post UI should be an overlay sheet
- Post detail should open in a modal
- Personal field includes edit-oriented controls
- Users cannot edit posts, only delete them
- Users cannot edit comments, only delete them
- One reaction per post per user
- No reaction counts
- No likes or popularity metrics
- Field should have a scattered meadow vibe
- Private posts do not render in the author field
- Anonymous public posts do not render in the author field
- Anonymous public posts do allow comments
- The user’s first-ever post should render as a special central signpost
- One-way following is the base relationship
- Mutual following can be treated as friendship
- Feed is strictly reverse chronological
- Daily prompt is shown as a banner
- Prompt reset time is 6:00 AM US Eastern Time
- Streak logic uses server time in US Eastern Time
- One qualifying post per day is enough for streak credit
- Standard responsive web behavior is sufficient
- Guestbook is out of scope
- Blocked-user functionality is out of scope
- Analytics are out of scope

## Recommended Build Stack

Use this stack unless the repository already contains a clearly better starting point:

- `Next.js` App Router
- `TypeScript`
- `Supabase` for platform auth and Postgres database
- `Prisma` or Supabase SQL migrations for schema management
- `Tailwind CSS`
- `shadcn/ui` style component primitives if helpful
- `Vercel`-friendly deployment assumptions

If you find a better fit already scaffolded in the repo, preserve momentum and build on what exists rather than replacing it.

If Supabase or any external platform is not configured yet:

- scaffold the app as if Supabase will be added next
- create a mock auth layer for local development
- create mock persistence or local in-memory/data-file adapters where needed
- keep database and auth boundaries isolated so real integration can replace the mock layer quickly

## Data Model

Implement a simple version of these entities:

- `User`
- `Follow`
- `Post`
- `FlowerType`
- `Comment`
- `Reaction`
- `Prompt`
- `Streak`
- `UserSettings`

Suggested essentials:

- `Post`
  - `id`
  - `authorId`
  - `body`
  - `category`
  - `flowerTypeId`
  - `privacy`
  - `locationTag`
  - `isFirstFieldAnchor`
  - `createdAt`
- `Follow`
  - `followerId`
  - `followingId`
- `Reaction`
  - `userId`
  - `postId`
  - `type`
- `Comment`
  - `authorId`
  - `postId`
  - `body`
  - `createdAt`
- `Prompt`
  - `id`
  - `text`
  - `active`
- `Streak`
  - `userId`
  - `currentCount`
  - `lastQualifiedDate`
- `UserSettings`
  - `userId`
  - `defaultPrivacy`

## Privacy Modes

Support:

- `public`
- `private`
- `anonymous_public`
- `followers_only` or equivalent if needed for the social feed model

Rules:

- `private` posts are visible only to the author and do not appear in the field
- `anonymous_public` posts hide author identity in public contexts, allow comments, and do not appear in the author field
- feed queries and field queries must enforce visibility rules at the data layer, not just the UI layer

## Moderation

Build deterministic server-side moderation for post creation, especially anonymous public posts.

Requirements:

- Reject profanity
- Reject racial slurs
- Catch common substitutions and permutations
- Normalize text before checking
- Reject before persistence
- Return a neutral validation error

Acceptable first-pass approach:

- lowercase normalization
- substitution normalization for common character swaps like `1 -> i`, `$ -> s`, `@ -> a`, `0 -> o`, `3 -> e`
- strip punctuation and repeated separators
- compare against a curated banned-term set

Keep the banned-term source easy to update.

## MVP Screens

Build these first:

1. Auth
2. Feed
3. Create-post overlay
4. Personal field
5. Friend field
6. Post modal
7. Settings

## UI Direction

The app should feel emotionally warm and distinct, not generic social-app UI.

Guidelines:

- soft, warm palette
- gentle spacing
- expressive but readable typography
- no competitive metrics
- flower visuals should be asset-based
- use a scattered meadow layout for fields
- first post appears as a signpost at the center

If the assets are not available yet, use temporary placeholders with clear replacement points.

## Required Seed Data

Add seed scripts for:

- sample prompts
- founder user
- sample users
- manual follow relationships
- sample flower types
- sample posts across categories

If practical, default new test users to follow the founder account.

## Internal Admin Scope

If time allows after the core loop is working, add a lightweight internal admin area or protected admin utilities for:

- prompt management
- reviewing flagged or blocked anonymous-public post attempts if logged
- managing seed/demo content

Do not let admin work block the core MVP.

## Priority Order

Build in this order:

1. Scaffold app and environment
2. Auth
3. Database schema
4. Seed scripts
5. Create-post flow
6. Moderation
7. Feed
8. Personal field
9. Friend field
10. Reactions
11. Comments
12. Daily prompt banner
13. Streak tracking
14. Settings/default privacy
15. Responsive polish
16. Lightweight admin only if time remains

## Working Style

- Make reasonable assumptions and keep moving
- Do not stop for optional decisions
- Prefer shipping a simpler version over leaving a feature incomplete
- Use placeholders where assets are missing
- Keep code organized but optimized for delivery speed
- Preserve clear TODO markers only where necessary

## Deliverables Expected By Morning

Aim to leave behind:

- working local app
- working mocked/local-first app if external services are unavailable
- schema and migrations
- environment variable template
- seed scripts
- documented setup steps
- implemented MVP surfaces
- clear notes about what is complete, partial, or pending

## Final Instruction

Do not spend time over-engineering. Ship the narrowest version that fully expresses the gratitude-post-to-flower loop with privacy, feed, field, comments, reactions, prompts, and streaks.

If backend setup is missing, optimize for a believable, navigable, locally runnable MVP with clean seams for plugging in real auth, database, and hosting tomorrow.

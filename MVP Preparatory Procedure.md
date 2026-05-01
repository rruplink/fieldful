# Gratitude Garden MVP Preparatory Procedure

This procedure translates the product guidance in [Gratefulness App - Guidelines.md](C:\Programming Projects\Gratefulness Social Network\Gratefulness App - Guidelines.md) into a practical preparation sequence before full MVP implementation begins.

## 1. Lock the MVP Scope

Define the MVP as a web-only release with these required capabilities:

- User accounts
- Create gratitude posts
- One flower generated per post
- Personal field/profile page
- Feed of friend posts
- Basic reactions
- Comments
- Privacy controls
- Streak or daily prompt system
- Responsive mobile-friendly web experience

Explicitly exclude from MVP:

- Native mobile apps
- Short video uploads
- Animated canvas garden
- Group fields
- Paid features
- Advanced memory analytics
- Complex flower growth simulations

## 2. Convert the Product Vision Into Non-Negotiable UX Rules

Before architecture work starts, write down the UX rules the MVP must preserve:

- The app should feel warm, calm, and emotionally safe.
- Posting should feel simple and slightly ceremonial, not transactional.
- Reactions should replace competitive social mechanics like likes.
- The field should represent appreciation history visually.
- The app should be positioned as lifestyle/social entertainment, not therapy or medical wellness.

Use these rules as acceptance criteria during design and implementation.

## 3. Define the Core MVP User Flow

Document the primary flow the first release must support:

1. User signs up or logs in.
2. User receives or sees a daily prompt.
3. User creates a gratitude post with text or photo.
4. User selects a category.
5. A flower is auto-assigned from the category, with optional manual override.
6. The post is saved with privacy settings.
7. The post appears in the user’s field as a flower card/icon.
8. Friends can react or comment.
9. User returns to view feed, field, and new prompt.

Anything that does not directly support this loop should be deprioritized.

## 4. Finalize the MVP Domain Model

Define the minimum data entities before choosing implementation details:

- `User`
- `Profile`
- `Friendship`
- `Prompt`
- `Post`
- `PostMedia`
- `Category`
- `FlowerType`
- `Reaction`
- `Comment`
- `PrivacySetting`
- `Streak`

Capture the minimum fields for each entity. At a minimum:

- `Post` needs text, optional image, category, flower type, author, privacy, created time.
- `Reaction` should support only MVP reaction types such as `water` and `sunshine`.
- `Category` should map to default flower color/type.
- `Friendship` should support feed filtering and field visibility.

## 5. Freeze the MVP Category and Flower Mapping

Create the initial category system exactly once before building UI and data logic:

- Friends -> Sunflower
- Partners -> Rose
- The Little Things -> Tulip
- Nature -> Wildflower
- Life -> Lavender
- Health -> Daisy
- Memory -> Bellflower
- Other -> No default

Also define the MVP visual simplification:

- One flower per post
- Color derived from category
- Display as cards/icons in a simple grid or scattered meadow
- Opening a flower reveals the full post

Do not implement size tiers, decay, or advanced growth rules in the first pass.

## 6. Define the Product Screens Before Coding

List the screens and the job of each:

- Auth: sign up, log in, log out
- Home feed: show friends’ gratitude posts
- Create post: compose gratitude entry
- My field: visual profile field for current user
- Friend field: view another user’s field
- Post detail: comments and reactions
- Settings/privacy: profile visibility and post privacy controls

For each screen, write:

- Required components
- Required API/data dependencies
- Empty states
- Mobile layout expectations

## 7. Set the MVP Posting Rules

Document the input constraints before building forms:

- Text or photo is required; both may be allowed together
- Text max length is about 500 characters
- Category is required
- Flower defaults from category but can be changed
- Privacy options:
  - Public
  - Friends only
  - Private
  - Anonymous public gratitude
- Optional person tag
- Optional location or memory tag

This prevents back-and-forth changes to validation after implementation starts.

## 8. Simplify the Social System

Define what social interaction means in MVP:

- Feed only includes friends’ posts plus the current user if desired
- Reactions limited to `water` and `sunshine`
- Comments enabled
- No likes, follower counts, resharing, or algorithmic ranking

Decide early whether friendships are:

- Mutual approval only, or
- One-way following for MVP simplicity

If speed matters most, choose the simpler relationship model and note it clearly.

## 9. Specify Privacy Behavior Up Front

Before implementation, document who can see what:

- Public posts: visible in public contexts
- Friends-only posts: visible to accepted friends
- Private posts: visible only to author
- Anonymous public posts: publicly visible without standard author display

Also define:

- Whether anonymous public posts still appear in the author’s own field
- Whether private posts appear in field counts
- Whether comments/reactions are allowed on anonymous posts

These rules should be decided before database and API work begins.

## 10. Decide the Daily Prompt and Streak Strategy

Choose the simplest possible first version:

- One prompt per day for all users
- Prompt shown on home or create screen
- Streak increments when the user posts once on a given day
- No complex reminder system required for MVP

Document timezone handling, missed-day behavior, and whether multiple posts in one day affect streaks.

## 11. Choose the Technical Stack

Select and record the implementation stack before project scaffolding:

- Frontend framework
- Backend/API approach
- Database
- Authentication provider or auth strategy
- File/image upload strategy
- Hosting/deployment target

Recommended principle:

- Favor a stack that supports rapid iteration, simple auth, and straightforward media upload over custom infrastructure.

## 12. Plan the System Architecture Around the MVP Loop

Break the system into initial areas of responsibility:

- Authentication
- User profiles and friendships
- Post creation and storage
- Flower representation rules
- Feed retrieval
- Reactions and comments
- Prompt/streak logic
- Privacy enforcement

Keep the flower engine lightweight in MVP. It should be presentation logic attached to posts, not a separate simulation system.

## 13. Prepare the Data and API Contracts

Before writing production UI, draft the main actions the app must support:

- Register/login/logout
- Get current user profile
- Create/edit/delete post
- Upload image
- Fetch feed
- Fetch my field
- Fetch friend field
- Add/remove reaction
- Add comment
- Get daily prompt
- Get/update privacy settings

Define response shapes early so frontend and backend work stay aligned.

## 14. Establish Design Tokens and Visual Language

Prepare a lightweight design foundation before building screens:

- Color palette for emotional warmth
- Category colors
- Flower icon treatment
- Typography choices
- Spacing scale
- Card styles
- Mobile breakpoints

Important constraint from the guidelines:

- The field should be meaningful but achievable, so the initial visual system must be simple, readable, and pleasant without depending on advanced animation.

## 15. Decide the MVP Field Rendering Strategy

Document the exact first implementation:

- Render flowers as a grid or gently scattered layout
- Use category color and flower icon/type
- Clicking/tapping a flower opens the related post
- More posts increase density

Do not begin with:

- Infinite canvas
- Physics
- Ring-expansion progression
- Growth timers
- Shrinkage while logged out

These can be added later after the core loop is proven.

## 16. Prepare Content and Seed Data

Create starter content needed for development and demos:

- 10-20 daily prompts
- Sample users
- Sample friendships
- Sample gratitude posts across all categories
- Sample flower styles/icons

This makes it much easier to validate feed, field, privacy, and mobile behavior early.

## 17. Define MVP Success Criteria

Set clear functional criteria before implementation:

- A user can create a gratitude post in under one minute
- Every post reliably appears as a flower in the user field
- Friends can view eligible posts, react, and comment
- Privacy settings are enforced correctly
- The app is usable on phone-sized screens through the web UI
- The daily prompt and streak system works consistently

Also define emotional criteria:

- The experience feels softer than a typical social app
- The garden metaphor is understandable without explanation

## 18. Break the Build Into Execution Phases

Use this implementation order:

1. Project scaffolding and stack setup
2. Auth and user profiles
3. Post creation with category/flower mapping
4. Feed
5. Personal field view
6. Friend field view
7. Reactions and comments
8. Privacy enforcement
9. Daily prompt and streaks
10. Responsive polish and QA

This order keeps the core loop functional as early as possible.

## 19. Prepare a Risk List Before Development Starts

Identify likely MVP risks:

- Overbuilding the garden visuals too early
- Privacy rules becoming inconsistent
- Anonymous posting introducing edge cases
- Image upload complexity delaying launch
- Friendship model complicating feed queries
- Streak logic breaking across timezones

For each risk, write the simplifying decision that reduces it.

## 20. Approve the Build Brief

Before implementation begins, compile a short build brief containing:

- MVP scope
- Excluded features
- User flow
- Data model
- Screen list
- Privacy rules
- Reaction system
- Prompt/streak rules
- Field rendering strategy
- Tech stack
- Execution phases

Treat that brief as the source of truth for the first build.

## Recommended Immediate Next Actions

If you want to move from preparation into execution, the next three artifacts to create are:

1. A one-page MVP build brief
2. A database schema/entity outline
3. A screen-by-screen wireframe checklist

Once those exist, development can start with much less ambiguity and rework.

# Gratitude Garden MVP Development Roadmap

This roadmap turns the preparation work into a task-by-task build sequence for the MVP. Unresolved decisions are marked as bold questions so they can be settled before or during implementation.

## Phase 1: Product Lock

### 1. Confirm the MVP feature set

Tasks:

- Approve the web-only MVP scope.
- Confirm the required features:
  - User accounts
  - Gratitude post creation
  - One flower per post
  - Personal field/profile page
  - Friend feed
  - Reactions
  - Comments
  - Privacy controls
  - Daily prompt or streak system
  - Responsive mobile web support
- Document excluded features for the first release.

Resolved decisions:

- Anonymous public gratitude is included in MVP for tester use.
- v1 launch will be text-only; photo upload is deferred.

### 1A. Add content moderation rules for anonymous public gratitude

Tasks:

- Create a banned-content moderation layer for post creation.
- Block profanity, racial slurs, and common text permutations.
- Normalize text before moderation checks so obvious substitutions are still caught.
- Reject disallowed posts before persistence.
- Return a clear, neutral validation message when a post is blocked.
- Apply the same moderation rules to anonymous public gratitude at minimum, and preferably to all public-facing post creation paths for consistency.

Notes:

- The moderation requirement should treat variations like `shit`, `sh1t`, `$hit`, and `$h1t` as equivalent.
- The first implementation can be a deterministic blocklist plus normalization pass rather than a full ML moderation system.

### 2. Approve the product behavior rules

Tasks:

- Record the tone goals for the app:
  - Warm
  - Gentle
  - Non-competitive
  - Social but intimate
- Record prohibited social mechanics:
  - No likes
  - No popularity metrics
  - No status-driven profile patterns
- Confirm that the product is lifestyle/social entertainment, not therapy or medical software.

Resolved decisions:

- No disclaimer is required as long as the product does not present itself as a mental health service.

## Phase 2: UX and Information Design

### 3. Finalize the primary user flow

Tasks:

- Document the sign-up to first-post journey.
- Document the returning-user daily prompt journey.
- Document the friend interaction journey.
- Define the exact steps from creating a post to seeing it appear as a flower.

Resolved decisions:

- Users should land on the feed first after logging in.
- The daily prompt should appear as a banner.
- The daily prompt resets at 6:00 AM each day.

### 4. Define the screen inventory

Tasks:

- Create a list of required screens:
  - Auth
  - Home feed
  - Create post
  - My field
  - Friend field
  - Post detail
  - Settings/privacy
- Define the purpose of each screen.
- Define the empty state for each screen.
- Define mobile layout expectations for each screen.

Resolved decisions:

- Post detail opens as a modal in MVP.
- Personal field includes edit-oriented controls.

### 5. Produce low-fidelity wireframes

Tasks:

- Sketch desktop wireframes for all MVP screens.
- Sketch mobile wireframes for all MVP screens.
- Confirm placement of:
  - Daily prompt
  - Create post CTA
  - Field navigation
  - Comments
  - Reactions
  - Privacy selector

Resolved decisions:

- The create-post flow should be an overlay sheet.

## Phase 3: Domain and Data Modeling

### 6. Define the core entities

Tasks:

- Write entity definitions for:
  - User
  - Prompt
  - Follow
  - Post
  - Category
  - FlowerType
  - Reaction
  - Comment
  - Streak
- Record required fields and relationships.
- Define timestamps and ownership rules.

Resolved decisions:

- `Profile` and `User` can be the same entity in MVP.
- `FlowerType` should exist as a dedicated entity because multiple flower varieties are planned for MVP.

### 7. Lock the category and flower mapping

Tasks:

- Create the category list.
- Create the default flower mapping:
  - Friends -> Sunflower
  - Partners -> Rose
  - The Little Things -> Tulip
  - Nature -> Wildflower
  - Life -> Lavender
  - Health -> Daisy
  - Memory -> Bellflower
  - Other -> No default
- Define category colors.
- Define how manual flower override is stored.

Resolved decisions:

- Flower override should be allowed for every category in MVP.

### 8. Define post and privacy rules

Tasks:

- Record post validation rules:
  - Text is required
  - Max text length
  - Category required
  - Privacy required
- Record privacy visibility logic:
  - Public
  - Following-only or friends-only if needed by the final model
  - Private
  - Anonymous public
- Define whether reactions/comments are permitted for each privacy mode.

Resolved decisions:

- Anonymous public posts should allow comments.
- Private posts should not render as flowers.
- Anonymous public posts should not appear in the author’s field.

## Phase 4: Technical Foundation

### 9. Choose the implementation stack

Tasks:

- Select the frontend framework.
- Select the backend or full-stack framework.
- Select the database.
- Select the auth approach.
- Select the image upload/storage approach.
- Select deployment targets for staging and production.

Resolved decisions:

- The priority is fastest solo development.

Unresolved issues:

- **? Should auth be custom, provider-based, or platform-managed?**
- **? What stack will be used for auth, database, and media storage?**

### 10. Scaffold the codebase

Tasks:

- Create the project structure.
- Configure environment variables.
- Add linting and formatting.
- Add a component/UI foundation.
- Add routing structure.
- Add database connection setup.
- Add auth initialization.

Unresolved issues:

- **? Should the repo be a single full-stack app or a separated frontend/backend workspace?**

### 11. Establish design tokens

Tasks:

- Define color tokens.
- Define typography.
- Define spacing tokens.
- Define radius/shadow/card styles.
- Define category-specific flower colors.
- Define mobile breakpoints.

Resolved decisions:

- Flower visuals should be image assets generated separately.

## Phase 5: Authentication and User Setup

### 12. Build authentication

Tasks:

- Implement sign up.
- Implement log in.
- Implement log out.
- Add session persistence.
- Add protected routes.

Resolved decisions:

- Email/password is sufficient for MVP.

### 13. Build user onboarding

Tasks:

- Create profile setup flow.
- Allow name and optional avatar.
- Prepare a first-use empty state.
- Introduce the gratitude concept and field metaphor.

Resolved decisions:

- Onboarding should skip friend and interest selection for MVP.
- Testing can start with manually linked users.
- Early testing can default new users to follow the founder account.

## Phase 6: Posting and Flower Generation

### 14. Build the create-post experience

Tasks:

- Add text input.
- Add category selection.
- Add flower selection or override.
- Add privacy selection.
- Exclude person tagging from MVP.
- Add optional free-text location or memory tag.
- Add validation and submit handling.

Resolved decisions:

- Person tagging should not be implemented in MVP.
- Location tagging should use free text.

### 15. Implement post persistence

Tasks:

- Save posts to the database.
- Save category, flower, privacy, and metadata.
- Add delete behavior for the author.

Resolved decisions:

- Users should not be allowed to edit posts in MVP; they may delete them only.

### 16. Implement flower generation rules

Tasks:

- Translate each saved post into a flower representation.
- Apply category color mapping.
- Apply flower type mapping.
- Ensure each post appears as exactly one flower item in the field when eligible for field rendering.
- Reserve the center position for the first-entry special object.

Resolved decisions:

- The first-ever post should be visually special and appear at the center of the user’s field as a signpost.

## Phase 7: Feed and Social Layer

### 17. Build the follow model

Tasks:

- Create follow relationships.
- Build add/remove follow behavior.
- Treat one-way follows as the base relationship.
- Derive friendship from mutual following when needed.
- Gate feed visibility by relationship and privacy rules.

Resolved decisions:

- MVP should use one-way following.
- Mutual following can be treated as friendship.
- Testing can start with manually linked users.

### 18. Build the home feed

Tasks:

- Fetch eligible followed-user posts.
- Render post cards with flower/category context.
- Show author, timestamp, and text.
- Add quick actions for reactions and comments.
- Add empty state when the user has no friend activity yet.

Resolved decisions:

- The feed should be strictly reverse-chronological in MVP.

### 19. Build reactions

Tasks:

- Add `water` reaction support.
- Add `sunshine` reaction support.
- Store per-user reactions.
- Display reaction counts or presence.

Unresolved issues:

- Users should be able to apply only one reaction type per post.
- Reaction counts should not be shown; the app should avoid comparison mechanics.

### 20. Build comments

Tasks:

- Add comment creation.
- Add comment listing.
- Add comment deletion rules.
- Enforce visibility permissions.

Unresolved issues:

- Users cannot edit comments in MVP; they may delete them only.

## Phase 8: Field Experience

### 21. Build the personal field page

Tasks:

- Fetch all field-eligible posts for the current user.
- Exclude private posts from field rendering.
- Exclude anonymous public posts from field rendering.
- Render flowers in a simple grid or scattered meadow.
- Show empty field state for new users.
- Open the related post on click/tap.
- Include edit-oriented controls for actions like deleting eligible posts.

Unresolved issues:

- The first MVP layout should have a scattered meadow vibe.

### 22. Build the friend field page

Tasks:

- Fetch viewable flowers for another user.
- Apply privacy filtering.
- Open related post details on interaction.
- Keep visual treatment close to the personal field for consistency.

Resolved decision:

- Guestbook should be deferred from MVP to protect the 24-hour build path and keep focus on feed, comments, and fields.

### 23. Add field density progression

Tasks:

- Increase visible field fullness as post count grows.
- Ensure the layout remains readable with many flowers.
- Test mobile tap targets in dense states.

Unresolved issues:

- Pagination should be included for easier scaling.

## Phase 9: Prompt and Habit Loop

### 24. Build the daily prompt system

Tasks:

- Create a prompt dataset.
- Implement one prompt per day behavior.
- Display the current prompt in the UI as a banner.
- Reset prompt state at 6:00 AM each day.
- Connect the prompt to post creation flow.

Unresolved issues:

- Prompts should be randomized for users from a maintained prompt list.

### 25. Build streak tracking

Tasks:

- Define streak rules.
- Track whether the user posted on a given day.
- Increment or reset the streak based on the rules.
- Show the streak in an encouraging way.

Unresolved issues:

- Streak logic should use server time in US Eastern Time.
- One qualifying post is enough per day.

## Phase 10: Safety, Privacy, and Settings

### 26. Build privacy enforcement

Tasks:

- Enforce post visibility rules at the API/data layer.
- Enforce privacy rules in feed queries.
- Enforce privacy rules in field queries.
- Enforce privacy rules in post detail and comments.
- Enforce anonymous public author hiding in all public contexts.

Unresolved issues:

- Blocked-user functionality can be deferred from MVP.

### 27. Build settings

Tasks:

- Add profile editing.
- Add privacy preference management.
- Add account session controls.
- Add basic content-management tools for the user’s own posts.

Unresolved issues:

- Users should be able to default new posts to private mode.
- Public should remain the default post visibility unless the user changes that preference.

## Phase 11: Responsiveness, QA, and Launch Prep

### 28. Optimize responsive behavior

Tasks:

- Validate all key screens on phone-width layouts.
- Confirm create-post overlay works smoothly on mobile web.
- Confirm field interactions are tap-friendly.
- Confirm feed and comments are readable on smaller screens.

Unresolved issues:

- Standard responsive web behavior is sufficient for MVP.

### 29. Seed content and internal test data

Tasks:

- Create sample prompts.
- Create sample users.
- Create sample follow relationships.
- Create sample posts in all categories.
- Create sample field states with low, medium, and dense flower counts.

Unresolved issues:

- **? Should MVP include a lightweight internal admin panel, or should setup rely on seed scripts and direct database seeding?**

### 30. Run QA against acceptance criteria

Tasks:

- Verify sign-up and login.
- Verify create-post flow.
- Verify flower creation and field rendering.
- Verify feed visibility.
- Verify reactions and comments.
- Verify privacy rules.
- Verify daily prompt behavior.
- Verify streak logic.
- Verify mobile responsiveness.
- Verify moderation catches banned terms and obvious substitutions.

Unresolved issues:

- **? What minimum browser support target should MVP commit to for launch?**

### 31. Prepare launch checklist

Tasks:

- Configure staging environment.
- Configure production environment.
- Verify environment variables and secrets.
- Test deployment pipeline.
- Prepare basic analytics if desired.
- Prepare basic error monitoring if desired.

Unresolved issues:

- No analytics are needed in v1.
- **? Should MVP include lightweight admin/moderation functionality for public and anonymous content?**

## Recommended Build Order

Execute the roadmap in this order:

1. Product lock
2. UX flow and wireframes
3. Data model and privacy rules
4. Stack selection and scaffolding
5. Auth and onboarding
6. Post creation and flower generation
7. Follow model and feed
8. Reactions and comments
9. Personal and friend fields
10. Daily prompt and streaks
11. Settings and privacy enforcement
12. Responsive QA and launch prep

## Highest-Priority Open Decisions

These should be settled first because they affect architecture and scope the most:

- Platform-based auth should be used.
- The app should be a single full-stack application.
- **? What stack will be used for database, hosting, and storage?**
- **? Should MVP include lightweight admin/moderation functionality?**
- **? What minimum browser support target should MVP commit to?**

"use client";

import { authenticate, createMockUser } from "@/lib/auth/mockAuth";
import { checkPostBody } from "@/lib/moderation/checkPost";
import { getDailyPrompt } from "@/lib/prompts/dailyPrompt";
import { applyPostToStreak } from "@/lib/streaks/streaks";
import { canRenderInField, canViewPost } from "@/lib/visibility/rules";
import { seedState } from "./seed";
import { defaultFlowerForCategory } from "./taxonomy";
import type {
  CategoryId,
  CenterpieceId,
  FieldTile,
  Comment,
  FlowerId,
  GardenState,
  GardenUser,
  Post,
  Privacy,
  ReactionType,
  Session,
  UserSettings
} from "./types";

const STATE_KEY = "gratitude-garden-state-v1";
const SESSION_KEY = "gratitude-garden-session-v1";
const SEED_VERSION_KEY = "gratitude-garden-seed-version-v1";
const SEED_VERSION = "2026-05-01-rich-sample-users";
const FOUNDER_ID = "user_founder";

function cloneSeed(): GardenState {
  return JSON.parse(JSON.stringify(seedState)) as GardenState;
}

function normalizeGardenState(state: GardenState): GardenState {
  return {
    ...state,
    fieldSettings:
      state.fieldSettings ??
      state.users.map((user) => ({
        userId: user.id,
        centerpieceId: "sign1"
      })),
    fieldTiles: state.fieldTiles ?? []
  };
}

function mergeById<T extends { id: string }>(current: T[], seeded: T[]) {
  const existingIds = new Set(current.map((item) => item.id));
  return [...current, ...seeded.filter((item) => !existingIds.has(item.id))];
}

function mergeByUserId<T extends { userId: string }>(current: T[], seeded: T[]) {
  const existingIds = new Set(current.map((item) => item.userId));
  return [...current, ...seeded.filter((item) => !existingIds.has(item.userId))];
}

function mergeFollows(current: GardenState["follows"], seeded: GardenState["follows"]) {
  const existingKeys = new Set(current.map((item) => `${item.followerId}:${item.followingId}`));
  return [...current, ...seeded.filter((item) => !existingKeys.has(`${item.followerId}:${item.followingId}`))];
}

function mergeReactions(current: GardenState["reactions"], seeded: GardenState["reactions"]) {
  const existingKeys = new Set(current.map((item) => `${item.userId}:${item.postId}`));
  return [...current, ...seeded.filter((item) => !existingKeys.has(`${item.userId}:${item.postId}`))];
}

function mergeSeedRecords(state: GardenState): GardenState {
  const current = normalizeGardenState(state);
  const seeded = cloneSeed();

  return normalizeGardenState({
    ...current,
    users: mergeById(current.users, seeded.users),
    settings: mergeByUserId(current.settings, seeded.settings),
    fieldSettings: mergeByUserId(current.fieldSettings, seeded.fieldSettings),
    follows: mergeFollows(current.follows, seeded.follows),
    flowerTypes: mergeById(current.flowerTypes, seeded.flowerTypes),
    categories: mergeById(current.categories, seeded.categories),
    posts: mergeById(current.posts, seeded.posts),
    comments: mergeById(current.comments, seeded.comments),
    reactions: mergeReactions(current.reactions, seeded.reactions),
    prompts: mergeById(current.prompts, seeded.prompts),
    streaks: mergeByUserId(current.streaks, seeded.streaks)
  });
}

export interface CreatePostInput {
  body: string;
  category: CategoryId;
  flowerTypeId?: FlowerId;
  privacy: Privacy;
  locationTag?: string;
}

export function loadGardenState(): GardenState {
  if (typeof window === "undefined") {
    return cloneSeed();
  }

  const stored = window.localStorage.getItem(STATE_KEY);
  if (!stored) {
    const seeded = cloneSeed();
    window.localStorage.setItem(STATE_KEY, JSON.stringify(seeded));
    window.localStorage.setItem(SEED_VERSION_KEY, SEED_VERSION);
    return normalizeGardenState(seeded);
  }

  try {
    const parsed = normalizeGardenState(JSON.parse(stored) as GardenState);

    if (window.localStorage.getItem(SEED_VERSION_KEY) !== SEED_VERSION) {
      const merged = mergeSeedRecords(parsed);
      window.localStorage.setItem(STATE_KEY, JSON.stringify(merged));
      window.localStorage.setItem(SEED_VERSION_KEY, SEED_VERSION);
      return merged;
    }

    return parsed;
  } catch {
    const seeded = cloneSeed();
    window.localStorage.setItem(STATE_KEY, JSON.stringify(seeded));
    window.localStorage.setItem(SEED_VERSION_KEY, SEED_VERSION);
    return normalizeGardenState(seeded);
  }
}

export function saveGardenState(state: GardenState) {
  window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
  window.localStorage.setItem(SEED_VERSION_KEY, SEED_VERSION);
}

export function loadSession(): Session | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  const stored = window.localStorage.getItem(SESSION_KEY);
  return stored ? (JSON.parse(stored) as Session) : undefined;
}

export function saveSession(session: Session | undefined) {
  if (!session) {
    window.localStorage.removeItem(SESSION_KEY);
    return;
  }

  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function signIn(state: GardenState, email: string, password: string) {
  const user = authenticate(state, email, password);
  if (!user) {
    throw new Error("Email or password did not match a garden account.");
  }
  return { userId: user.id };
}

export function signUp(state: GardenState, email: string, password: string, name: string): GardenState {
  if (state.users.some((user) => user.email.toLowerCase() === email.toLowerCase().trim())) {
    throw new Error("A garden account already exists for that email.");
  }

  const user = createMockUser(email, password, name);
  return {
    ...state,
    users: [...state.users, user],
    settings: [...state.settings, { userId: user.id, defaultPrivacy: "public" }],
    fieldSettings: [...state.fieldSettings, { userId: user.id, centerpieceId: "sign1" }],
    follows: [...state.follows, { followerId: user.id, followingId: FOUNDER_ID }],
    streaks: [...state.streaks, { userId: user.id, currentCount: 0 }]
  };
}

export function currentUser(state: GardenState, session: Session | undefined) {
  return session ? state.users.find((user) => user.id === session.userId) : undefined;
}

export function userSettings(state: GardenState, userId: string): UserSettings {
  return state.settings.find((settings) => settings.userId === userId) ?? { userId, defaultPrivacy: "public" };
}

export function updateSettings(state: GardenState, userId: string, patch: Partial<UserSettings>) {
  const existing = userSettings(state, userId);
  const next = { ...existing, ...patch, userId };

  return {
    ...state,
    settings: [...state.settings.filter((settings) => settings.userId !== userId), next]
  };
}

export function updateCenterpiece(state: GardenState, userId: string, centerpieceId: CenterpieceId) {
  const existing = state.fieldSettings.find((settings) => settings.userId === userId);
  const next = { userId, centerpieceId };

  return {
    ...state,
    fieldSettings: existing
      ? state.fieldSettings.map((settings) => (settings.userId === userId ? next : settings))
      : [...state.fieldSettings, next]
  };
}

export function userCenterpiece(state: GardenState, userId: string): CenterpieceId {
  return state.fieldSettings.find((settings) => settings.userId === userId)?.centerpieceId ?? "sign1";
}

export function updateProfile(state: GardenState, userId: string, patch: Pick<GardenUser, "name" | "bio">) {
  return {
    ...state,
    users: state.users.map((user) => (user.id === userId ? { ...user, ...patch } : user))
  };
}

export function createPost(state: GardenState, authorId: string, input: CreatePostInput): GardenState {
  const body = input.body.trim();
  if (body.length < 3) {
    throw new Error("Write at least a few words before planting.");
  }
  if (body.length > 500) {
    throw new Error("Gratitude notes can be up to 500 characters for the MVP.");
  }

  if (input.privacy !== "private") {
    const result = checkPostBody(body);
    if (!result.ok) {
      const log = {
        id: `mod_${crypto.randomUUID()}`,
        userId: authorId,
        body,
        reason: result.reason ?? "Moderation block",
        createdAt: new Date().toISOString()
      };
      return {
        ...state,
        moderationLogs: [log, ...state.moderationLogs]
      };
    }
  }

  const firstPersistedPost = !state.posts.some((post) => post.authorId === authorId);
  const post: Post = {
    id: `post_${crypto.randomUUID()}`,
    authorId,
    body,
    category: input.category,
    flowerTypeId: input.flowerTypeId ?? defaultFlowerForCategory(input.category),
    privacy: input.privacy,
    locationTag: input.locationTag?.trim() || undefined,
    isFirstFieldAnchor: firstPersistedPost,
    createdAt: new Date().toISOString()
  };

  const nextStreak = applyPostToStreak(
    state.streaks.find((streak) => streak.userId === authorId),
    authorId
  );

  return {
    ...state,
    posts: [post, ...state.posts],
    streaks: [...state.streaks.filter((streak) => streak.userId !== authorId), nextStreak]
  };
}

export function deletePost(state: GardenState, userId: string, postId: string) {
  const post = state.posts.find((candidate) => candidate.id === postId);
  if (!post || post.authorId !== userId) {
    throw new Error("Only the gardener who planted this can remove it.");
  }

  return {
    ...state,
    posts: state.posts.filter((candidate) => candidate.id !== postId),
    comments: state.comments.filter((comment) => comment.postId !== postId),
    reactions: state.reactions.filter((reaction) => reaction.postId !== postId)
  };
}

export function visibleFeedPosts(state: GardenState, viewerId: string) {
  const followedIds = new Set([
    viewerId,
    ...state.follows.filter((follow) => follow.followerId === viewerId).map((follow) => follow.followingId)
  ]);

  return state.posts
    .filter((post) => followedIds.has(post.authorId) || post.privacy === "anonymous_public")
    .filter((post) => canViewPost(post, viewerId, state.follows))
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export function visibleFieldPosts(state: GardenState, fieldOwnerId: string, viewerId: string) {
  return state.posts
    .filter((post) => canRenderInField(post, fieldOwnerId, viewerId, state.follows))
    .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
}

export interface FieldPosition {
  key: string;
  x: number;
  y: number;
  ring: number;
}

function hashToUnit(seed: string) {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967295;
}

function randomInt(seed: string, min: number, max: number) {
  return min + Math.floor(hashToUnit(seed) * (max - min + 1));
}

export function fieldKey(x: number, y: number) {
  return `${x},${y}`;
}

export function orderedTilePositions(rings: number): FieldPosition[] {
  const positions: FieldPosition[] = [];

  for (let ring = 1; ring <= rings; ring += 1) {
    for (let x = -ring; x <= ring; x += 1) {
      positions.push({ x, y: -ring, ring, key: fieldKey(x, -ring) });
    }

    for (let y = -ring + 1; y <= ring; y += 1) {
      positions.push({ x: ring, y, ring, key: fieldKey(ring, y) });
    }

    for (let x = ring - 1; x >= -ring; x -= 1) {
      positions.push({ x, y: ring, ring, key: fieldKey(x, ring) });
    }

    for (let y = ring - 1; y >= -ring + 1; y -= 1) {
      positions.push({ x: -ring, y, ring, key: fieldKey(-ring, y) });
    }
  }

  return positions;
}

export function ringsForFlowerCount(flowerCount: number) {
  const target = Math.max(1, flowerCount);
  let rings = 0;
  let capacity = 0;

  while (capacity < target) {
    rings += 1;
    capacity += rings * 8;
  }

  return rings;
}

function rollDecoration(seed: string): 1 | 2 | 3 | null {
  if (hashToUnit(`${seed}:decorates`) >= 0.5) {
    return null;
  }
  return randomInt(`${seed}:decoration`, 1, 3) as 1 | 2 | 3;
}

function createFieldTile(userId: string, position: FieldPosition, occupied: boolean): FieldTile {
  const seed = `${userId}:${position.key}`;
  return {
    userId,
    key: position.key,
    x: position.x,
    y: position.y,
    ring: position.ring,
    blockVariant: randomInt(`${seed}:block`, 1, 5) as 1 | 2 | 3 | 4 | 5,
    decorationVariant: occupied ? null : rollDecoration(seed),
    hadFlower: occupied
  };
}

export function ensureFieldTiles(
  state: GardenState,
  userId: string,
  rings: number,
  occupiedTileKeys: Set<string>
): GardenState {
  let changed = false;
  const requiredPositions = orderedTilePositions(rings);
  const requiredKeys = new Set(requiredPositions.map((position) => position.key));
  const existing = new Map(state.fieldTiles.filter((tile) => tile.userId === userId).map((tile) => [tile.key, tile]));
  const nextTilesForUser: FieldTile[] = [];

  for (const position of requiredPositions) {
    const occupied = occupiedTileKeys.has(position.key);
    const previous = existing.get(position.key);

    if (!previous) {
      changed = true;
      nextTilesForUser.push(createFieldTile(userId, position, occupied));
      continue;
    }

    let next = previous;
    if (occupied && (previous.decorationVariant !== null || !previous.hadFlower)) {
      next = { ...previous, decorationVariant: null, hadFlower: true };
      changed = true;
    }

    if (!occupied && previous.hadFlower) {
      next = {
        ...previous,
        decorationVariant: rollDecoration(`${userId}:${position.key}:after-flower:${state.posts.length}`),
        hadFlower: false
      };
      changed = true;
    }

    nextTilesForUser.push(next);
  }

  const retainedTiles = state.fieldTiles.filter((tile) => tile.userId !== userId || requiredKeys.has(tile.key));
  const otherUserTiles = retainedTiles.filter((tile) => tile.userId !== userId);

  if (retainedTiles.length !== state.fieldTiles.length) {
    changed = true;
  }

  if (!changed) {
    return state;
  }

  return {
    ...state,
    fieldTiles: [...otherUserTiles, ...nextTilesForUser]
  };
}

export function toggleFollow(state: GardenState, followerId: string, followingId: string) {
  if (followerId === followingId) {
    return state;
  }

  const exists = state.follows.some(
    (follow) => follow.followerId === followerId && follow.followingId === followingId
  );

  return {
    ...state,
    follows: exists
      ? state.follows.filter((follow) => !(follow.followerId === followerId && follow.followingId === followingId))
      : [...state.follows, { followerId, followingId }]
  };
}

export function setReaction(state: GardenState, userId: string, postId: string, type: ReactionType) {
  const existing = state.reactions.find((reaction) => reaction.userId === userId && reaction.postId === postId);

  return {
    ...state,
    reactions:
      existing?.type === type
        ? state.reactions.filter((reaction) => !(reaction.userId === userId && reaction.postId === postId))
        : [
            ...state.reactions.filter((reaction) => !(reaction.userId === userId && reaction.postId === postId)),
            { userId, postId, type, createdAt: new Date().toISOString() }
          ]
  };
}

export function addComment(state: GardenState, userId: string, postId: string, body: string) {
  const trimmed = body.trim();
  if (trimmed.length < 2) {
    throw new Error("Leave a little more of a note.");
  }

  const result = checkPostBody(trimmed);
  if (!result.ok) {
    throw new Error(result.reason);
  }

  const comment: Comment = {
    id: `comment_${crypto.randomUUID()}`,
    postId,
    authorId: userId,
    body: trimmed,
    createdAt: new Date().toISOString()
  };

  return {
    ...state,
    comments: [...state.comments, comment]
  };
}

export function deleteComment(state: GardenState, userId: string, commentId: string) {
  const comment = state.comments.find((candidate) => candidate.id === commentId);
  if (!comment || comment.authorId !== userId) {
    throw new Error("Only the note author can remove this comment.");
  }

  return {
    ...state,
    comments: state.comments.filter((candidate) => candidate.id !== commentId)
  };
}

export function dailyPromptForState(state: GardenState) {
  return getDailyPrompt(state.prompts);
}

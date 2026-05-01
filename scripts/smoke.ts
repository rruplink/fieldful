import { createPost, setReaction, visibleFeedPosts, visibleFieldPosts } from "../lib/data/gardenStore";
import { seedState } from "../lib/data/seed";

function assert(condition: unknown, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

const founderId = "user_founder";
let state = structuredClone(seedState);

assert(
  !visibleFieldPosts(state, founderId, founderId).some((post) => post.privacy === "private"),
  "Private posts must not render in the author field."
);

assert(
  !visibleFieldPosts(state, "user_lena", founderId).some((post) => post.privacy === "anonymous_public"),
  "Anonymous public posts must not render in the author field."
);

assert(
  visibleFeedPosts(state, founderId).some((post) => post.privacy === "anonymous_public"),
  "Anonymous public posts should be visible in feed contexts."
);

const beforeModeration = state.moderationLogs.length;
state = createPost(state, founderId, {
  body: "$h1t should be normalized and blocked",
  category: "other",
  flowerTypeId: "wildflower",
  privacy: "anonymous_public"
});
assert(state.moderationLogs.length === beforeModeration + 1, "Moderation should log blocked public-facing posts.");

state = setReaction(state, founderId, "post_2", "water");
state = setReaction(state, founderId, "post_2", "sunshine");
assert(
  state.reactions.filter((reaction) => reaction.userId === founderId && reaction.postId === "post_2").length === 1,
  "Only one reaction per user/post should exist."
);

const beforePosts = state.posts.length;
state = createPost(state, founderId, {
  body: "Grateful that this smoke test can plant a clean post.",
  category: "life",
  flowerTypeId: "lavender",
  privacy: "public"
});
assert(state.posts.length === beforePosts + 1, "Clean public posts should persist.");

console.log("Smoke checks passed.");

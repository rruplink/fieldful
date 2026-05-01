import type { Follow, GardenUser, Post } from "@/lib/data/types";

export function isFollowing(follows: Follow[], followerId: string, followingId: string) {
  return follows.some((follow) => follow.followerId === followerId && follow.followingId === followingId);
}

export function areMutuals(follows: Follow[], userA: string, userB: string) {
  return isFollowing(follows, userA, userB) && isFollowing(follows, userB, userA);
}

export function canViewPost(post: Post, viewerId: string | undefined, follows: Follow[]) {
  if (post.privacy === "public" || post.privacy === "anonymous_public") {
    return true;
  }

  if (!viewerId) {
    return false;
  }

  if (post.authorId === viewerId) {
    return true;
  }

  if (post.privacy === "followers_only") {
    return isFollowing(follows, viewerId, post.authorId);
  }

  return false;
}

export function canRenderInField(post: Post, fieldOwnerId: string, viewerId: string | undefined, follows: Follow[]) {
  if (post.authorId !== fieldOwnerId) {
    return false;
  }

  if (post.privacy === "private" || post.privacy === "anonymous_public") {
    return false;
  }

  return canViewPost(post, viewerId, follows);
}

export function displayAuthor(post: Post, author: GardenUser | undefined, viewerId: string | undefined) {
  if (post.privacy === "anonymous_public" && post.authorId !== viewerId) {
    return {
      name: "Anonymous gardener",
      handle: "anonymous",
      avatarColor: "#9b8564"
    };
  }

  return {
    name: author?.name ?? "Unknown gardener",
    handle: author?.handle ?? "unknown",
    avatarColor: author?.avatarColor ?? "#9b8564"
  };
}

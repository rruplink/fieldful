"use client";

import {
  BookOpen,
  Flower2,
  Home,
  LogOut,
  MessageCircle,
  Plus,
  Settings,
  Shield,
  Sprout,
  Trash2,
  UserRound
} from "lucide-react";
import type React from "react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { DiamondField } from "@/components/garden/DiamondField";
import { FlowerGlyph } from "@/components/garden/FlowerGlyph";
import {
  addComment,
  createPost,
  dailyPromptForState,
  deleteComment,
  deletePost,
  loadGardenState,
  loadSession,
  saveGardenState,
  saveSession,
  setReaction,
  signIn,
  signUp,
  toggleFollow,
  updateProfile,
  updateSettings,
  userSettings,
  visibleFeedPosts,
  visibleFieldPosts
} from "@/lib/data/gardenStore";
import type { CategoryId, FlowerId, GardenState, Post, Privacy, ReactionType } from "@/lib/data/types";
import { defaultFlowerForCategory } from "@/lib/data/taxonomy";
import { getEasternGardenDate } from "@/lib/prompts/dailyPrompt";
import { canRenderInField, canViewPost, displayAuthor, isFollowing } from "@/lib/visibility/rules";

type View = "feed" | "field" | "friends" | "settings";
type AuthMode = "signin" | "signup";
type FeedMode = "global" | "friends";

const privacyLabels: Record<Privacy, string> = {
  public: "Public",
  followers_only: "Followers",
  private: "Private",
  anonymous_public: "Anonymous public"
};

const reactionLabels: Record<ReactionType, string> = {
  water: "Water",
  sunshine: "Sunshine"
};

function formatTime(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
}

export function GratitudeGardenApp() {
  const [state, setState] = useState<GardenState | undefined>();
  const [session, setSession] = useState(loadSession);
  const [view, setView] = useState<View>("feed");
  const [authMode, setAuthMode] = useState<AuthMode>("signin");
  const [authError, setAuthError] = useState("");
  const [composeOpen, setComposeOpen] = useState(false);
  const [feedMode, setFeedMode] = useState<FeedMode>("friends");
  const [selectedPostId, setSelectedPostId] = useState<string | undefined>();
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setState(loadGardenState());
  }, []);

  useEffect(() => {
    if (state) {
      saveGardenState(state);
    }
  }, [state]);

  useEffect(() => {
    saveSession(session);
  }, [session]);

  const currentUser = useMemo(() => {
    if (!state || !session) {
      return undefined;
    }
    return state.users.find((user) => user.id === session.userId);
  }, [state, session]);

  const prompt = state ? dailyPromptForState(state) : undefined;
  const selectedPost = state?.posts.find((post) => post.id === selectedPostId);

  if (!state) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <div className="rounded-lg bg-white/80 px-5 py-4 shadow-soft">Warming the soil...</div>
      </main>
    );
  }

  if (!currentUser) {
    return (
      <AuthScreen
        mode={authMode}
        error={authError}
        onModeChange={setAuthMode}
        onSubmit={(email, password, name) => {
          try {
            setAuthError("");
            if (authMode === "signup") {
              const next = signUp(state, email, password, name);
              const created = next.users.find((user) => user.email === email.toLowerCase().trim());
              setState(next);
              setSession(created ? { userId: created.id } : undefined);
              return;
            }
            setSession(signIn(state, email, password));
          } catch (error) {
            setAuthError(error instanceof Error ? error.message : "Something went sideways.");
          }
        }}
      />
    );
  }

  const streak = state.streaks.find((candidate) => candidate.userId === currentUser.id);
  const friendFeedPosts = visibleFeedPosts(state, currentUser.id);
  const globalFeedPosts = state.posts
    .filter((post) => canViewPost(post, currentUser.id, state.follows))
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  const feedPosts = feedMode === "friends" ? friendFeedPosts : globalFeedPosts;
  const myFieldPosts = visibleFieldPosts(state, currentUser.id, currentUser.id);
  const friends = state.users.filter((user) => user.id !== currentUser.id);
  const settings = userSettings(state, currentUser.id);

  function commit(next: GardenState) {
    setState(next);
  }

  function handleCreatePost(input: {
    body: string;
    category: CategoryId;
    flowerTypeId: FlowerId;
    privacy: Privacy;
    locationTag: string;
  }) {
    const activeState = state;
    const activeUser = currentUser;
    if (!activeState || !activeUser) {
      return;
    }

    const beforeCount = activeState.posts.length;
    const beforeModerationCount = activeState.moderationLogs.length;
    const next = createPost(activeState, activeUser.id, input);
    commit(next);

    if (next.moderationLogs.length > beforeModerationCount && next.posts.length === beforeCount) {
      setNotice("This gratitude could not be posted. Please rewrite it in a gentler way.");
      return;
    }

    setComposeOpen(false);
    setNotice("Planted.");
  }

  return (
    <main className="pasture-shell min-h-screen px-4 py-5 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5">
        <header className="garden-surface-strong flex flex-col gap-4 rounded-lg p-4 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-moss text-white shadow-sm ring-4 ring-[#dce9c4]">
              <Sprout aria-hidden size={25} />
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold leading-tight">Gratitude Garden</p>
              <p className="text-sm font-medium text-stone-600">Signed in as {currentUser.name}</p>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-2 sm:flex">
            <NavButton active={view === "feed"} icon={<Home size={17} />} label="Feed" onClick={() => setView("feed")} />
            <NavButton
              active={view === "field"}
              icon={<Flower2 size={17} />}
              label="My Field"
              onClick={() => setView("field")}
            />
            <NavButton
              active={view === "friends"}
              icon={<UserRound size={17} />}
              label="Friends"
              onClick={() => setView("friends")}
            />
            <NavButton
              active={view === "settings"}
              icon={<Settings size={17} />}
              label="Settings"
              onClick={() => setView("settings")}
            />
          </nav>
        </header>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="flex min-w-0 flex-col gap-5">
            <PromptBanner prompt={prompt?.text} streakCount={streak?.currentCount ?? 0} onPlant={() => setComposeOpen(true)} />
            {notice ? (
              <div className="garden-surface rounded-lg px-4 py-3 text-sm font-semibold text-clay">{notice}</div>
            ) : null}

            {view === "feed" ? (
              <FeedView
                state={state}
                viewerId={currentUser.id}
                posts={feedPosts}
                mode={feedMode}
                onModeChange={setFeedMode}
                onPostClick={setSelectedPostId}
                onReact={(postId, type) => commit(setReaction(state, currentUser.id, postId, type))}
              />
            ) : null}

            {view === "field" ? (
              <FieldView
                title={`${currentUser.name}'s field`}
                subtitle="Private and anonymous public posts stay out of the visible field."
                state={state}
                ownerId={currentUser.id}
                posts={myFieldPosts}
                personal
                onStateChange={commit}
                onPostClick={setSelectedPostId}
                onDelete={(postId) => commit(deletePost(state, currentUser.id, postId))}
              />
            ) : null}

            {view === "friends" ? (
              <FriendsView
                state={state}
                viewerId={currentUser.id}
                friends={friends}
                onToggleFollow={(userId) => commit(toggleFollow(state, currentUser.id, userId))}
                onStateChange={commit}
                onPostClick={setSelectedPostId}
              />
            ) : null}

            {view === "settings" ? (
              <SettingsView
                state={state}
                user={currentUser}
                settings={settings}
                onSaveProfile={(name, bio) => commit(updateProfile(state, currentUser.id, { name, bio }))}
                onSavePrivacy={(privacy) => commit(updateSettings(state, currentUser.id, { defaultPrivacy: privacy }))}
                onResetDemo={() => {
                  window.localStorage.clear();
                  setState(loadGardenState());
                  setSession(undefined);
                }}
              />
            ) : null}
          </div>

          <aside className="flex flex-col gap-4">
            <button
              className="pasture-button flex items-center justify-center gap-2 rounded-lg px-4 py-3 font-semibold transition"
              onClick={() => setComposeOpen(true)}
            >
              <Plus size={18} aria-hidden />
              Plant gratitude
            </button>
            <SidePanel state={state} currentUserId={currentUser.id} onPostClick={setSelectedPostId} />
            <button
              className="garden-surface flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-stone-700 transition hover:-translate-y-0.5"
              onClick={() => setSession(undefined)}
            >
              <LogOut size={17} aria-hidden />
              Log out
            </button>
          </aside>
        </section>
      </div>

      {composeOpen ? (
        <ComposeSheet
          state={state}
          defaultPrivacy={settings.defaultPrivacy}
          onClose={() => setComposeOpen(false)}
          onSubmit={handleCreatePost}
        />
      ) : null}

      {selectedPost ? (
        <PostModal
          state={state}
          post={selectedPost}
          viewerId={currentUser.id}
          onClose={() => setSelectedPostId(undefined)}
          onReact={(type) => commit(setReaction(state, currentUser.id, selectedPost.id, type))}
          onComment={(body) => commit(addComment(state, currentUser.id, selectedPost.id, body))}
          onDeleteComment={(commentId) => commit(deleteComment(state, currentUser.id, commentId))}
          onDeletePost={
            selectedPost.authorId === currentUser.id
              ? () => {
                  commit(deletePost(state, currentUser.id, selectedPost.id));
                  setSelectedPostId(undefined);
                }
              : undefined
          }
        />
      ) : null}
    </main>
  );
}

function AuthScreen({
  mode,
  error,
  onModeChange,
  onSubmit
}: {
  mode: AuthMode;
  error: string;
  onModeChange: (mode: AuthMode) => void;
  onSubmit: (email: string, password: string, name: string) => void;
}) {
  const [email, setEmail] = useState("founder@garden.test");
  const [password, setPassword] = useState("garden123");
  const [name, setName] = useState("");

  return (
    <main className="grid min-h-screen place-items-center p-5">
      <section className="garden-surface-strong w-full max-w-5xl overflow-hidden rounded-lg backdrop-blur md:grid md:grid-cols-[1fr_24rem]">
        <div className="meadow min-h-[25rem] p-8">
          <div className="max-w-xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-2 text-sm font-semibold text-moss">
              <Sprout size={17} />
              MVP local build
            </div>
            <h1 className="font-serif text-5xl font-semibold leading-tight text-ink sm:text-6xl">Gratitude Garden</h1>
            <p className="mt-4 max-w-lg text-lg leading-8 text-stone-700">
              Plant text gratitudes, grow a field, and leave gentle notes without likes, counts, or comparison.
            </p>
            <div className="mt-8 grid max-w-md grid-cols-3 gap-3">
              {["sunflower", "rose", "lavender"].map((flower) => (
                <div key={flower} className="rounded-lg bg-white/75 p-4 shadow-sm">
                  <FlowerGlyph flowerId={flower as FlowerId} size="large" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <form
          className="flex flex-col gap-4 p-6"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(email, password, name);
          }}
        >
          <div>
            <h2 className="font-serif text-3xl font-semibold">{mode === "signin" ? "Welcome back" : "Start a field"}</h2>
            <p className="mt-1 text-sm text-stone-600">Demo account: founder@garden.test / garden123</p>
          </div>

          {mode === "signup" ? <TextField label="Name" value={name} onChange={setName} required /> : null}
          <TextField label="Email" type="email" value={email} onChange={setEmail} required />
          <TextField label="Password" type="password" value={password} onChange={setPassword} required />
          {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
          <button className="leaf-button rounded-lg px-4 py-3 font-semibold" type="submit">
            {mode === "signin" ? "Log in" : "Create account"}
          </button>
          <button
            className="pasture-pill rounded-lg px-4 py-3 text-sm font-semibold"
            type="button"
            onClick={() => onModeChange(mode === "signin" ? "signup" : "signin")}
          >
            {mode === "signin" ? "Create a test account" : "Use an existing account"}
          </button>
        </form>
      </section>
    </main>
  );
}

function NavButton({
  active,
  icon,
  label,
  onClick
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
        active ? "leaf-button shadow-sm" : "pasture-pill hover:bg-white"
      }`}
      onClick={onClick}
      type="button"
    >
      {icon}
      {label}
    </button>
  );
}

function PromptBanner({
  prompt,
  streakCount,
  onPlant
}: {
  prompt?: string;
  streakCount: number;
  onPlant: () => void;
}) {
  return (
    <section className="garden-surface-strong rounded-lg p-6 backdrop-blur">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-moss">
            <BookOpen size={16} />
            Daily prompt
          </div>
          <p className="max-w-3xl font-serif text-4xl font-semibold leading-tight">{prompt ?? "What are you grateful for today?"}</p>
          <p className="mt-3 text-sm font-medium text-stone-600">Resets daily at 6:00 AM Eastern. One post keeps the streak alive.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-[#f3e1d6] px-6 py-4 text-center shadow-inner">
            <p className="text-3xl font-bold">{streakCount}</p>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-stone-600">streak</p>
          </div>
          <button className="pasture-button rounded-lg px-5 py-4 font-semibold transition" onClick={onPlant}>
            Plant
          </button>
        </div>
      </div>
    </section>
  );
}

function FeedView({
  state,
  viewerId,
  posts,
  mode,
  onModeChange,
  onPostClick,
  onReact
}: {
  state: GardenState;
  viewerId: string;
  posts: Post[];
  mode: FeedMode;
  onModeChange: (mode: FeedMode) => void;
  onPostClick: (postId: string) => void;
  onReact: (postId: string, type: ReactionType) => void;
}) {
  if (posts.length === 0) {
    return (
      <section className="flex flex-col gap-4">
        <FeedModeControl mode={mode} onModeChange={onModeChange} />
        <EmptyState title="No flowers in the feed yet" body="Follow a few gardeners or plant the first note of the day." />
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4">
      <FeedModeControl mode={mode} onModeChange={onModeChange} />
      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <PostCard key={post.id} state={state} post={post} viewerId={viewerId} onOpen={onPostClick} onReact={onReact} />
        ))}
      </div>
    </section>
  );
}

function FeedModeControl({ mode, onModeChange }: { mode: FeedMode; onModeChange: (mode: FeedMode) => void }) {
  return (
    <div className="garden-surface flex flex-col gap-3 rounded-lg p-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-serif text-xl font-semibold">Feed</p>
        <p className="text-sm font-medium text-stone-600">Both views stay reverse chronological.</p>
      </div>
      <div className="grid grid-cols-2 gap-2 rounded-lg bg-[#edf7dc] p-1">
        {(["friends", "global"] as FeedMode[]).map((item) => (
          <button
            key={item}
            className={`rounded-md px-4 py-2 text-sm font-bold transition ${
              mode === item ? "leaf-button shadow-sm" : "text-stone-700 hover:bg-white"
            }`}
            onClick={() => onModeChange(item)}
          >
            {item === "friends" ? "Friends" : "Global"}
          </button>
        ))}
      </div>
    </div>
  );
}

function PostCard({
  state,
  post,
  viewerId,
  onOpen,
  onReact
}: {
  state: GardenState;
  post: Post;
  viewerId: string;
  onOpen: (postId: string) => void;
  onReact: (postId: string, type: ReactionType) => void;
}) {
  const author = displayAuthor(post, state.users.find((user) => user.id === post.authorId), viewerId);
  const rawAuthor = state.users.find((user) => user.id === post.authorId);
  const category = state.categories.find((candidate) => candidate.id === post.category);
  const reaction = state.reactions.find((candidate) => candidate.postId === post.id && candidate.userId === viewerId);
  const comments = state.comments.filter((comment) => comment.postId === post.id);

  return (
    <article className="pasture-card overflow-hidden rounded-lg p-4 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="grid gap-4 md:grid-cols-[4rem_minmax(0,1fr)_11rem] md:items-start">
        <div className="flex md:block">
          <UserAvatar name={author.name} color={author.avatarColor ?? rawAuthor?.avatarColor} anonymous={post.privacy === "anonymous_public" && post.authorId !== viewerId} />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-sm font-semibold text-stone-600">
            <span className="font-extrabold text-ink">{author.name}</span>
            <span>planted a {state.flowerTypes.find((flower) => flower.id === post.flowerTypeId)?.name}</span>
            <span>{formatTime(post.createdAt)}</span>
          </div>
          <button className="mt-3 text-left font-serif text-[1.35rem] leading-8 text-ink" onClick={() => onOpen(post.id)}>
            {post.body}
          </button>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full px-3 py-1 font-semibold" style={{ backgroundColor: `${category?.color ?? "#9b8564"}2f` }}>
              {category?.name}
            </span>
            <span className="pasture-pill rounded-full px-3 py-1">{privacyLabels[post.privacy]}</span>
            {post.locationTag ? <span className="rounded-full bg-white px-3 py-1 text-stone-600 shadow-sm">{post.locationTag}</span> : null}
          </div>
        </div>

        <button
          className="flex h-48 w-full items-center justify-center rounded-lg bg-[#f6f0e5] p-3 md:h-44"
          onClick={() => onOpen(post.id)}
          title="Open post"
        >
          {post.isFirstFieldAnchor ? (
            <img alt="First gratitude signpost" className="h-full w-full object-contain object-bottom drop-shadow-sm" src="/images/sign1.png" />
          ) : (
            <img
              alt={`${post.flowerTypeId} flower`}
              className="h-full w-full object-contain object-bottom drop-shadow-sm"
              src={`/images/${post.flowerTypeId}1.png`}
            />
          )}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 pl-0 md:pl-20">
        <ReactionButton active={reaction?.type === "water"} type="water" onClick={() => onReact(post.id, "water")} />
        <ReactionButton
          active={reaction?.type === "sunshine"}
          type="sunshine"
          onClick={() => onReact(post.id, "sunshine")}
        />
        <button
          className="pasture-pill flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold hover:bg-white"
          onClick={() => onOpen(post.id)}
        >
          <MessageCircle size={16} />
          Note{comments.length === 1 ? "" : "s"}
        </button>
      </div>
    </article>
  );
}

function UserAvatar({ name, color, anonymous }: { name: string; color?: string; anonymous?: boolean }) {
  const initials = anonymous
    ? "?"
    : name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();

  return (
    <div
      className="flex h-14 w-14 items-center justify-center rounded-full text-lg font-black text-white shadow-sm ring-4 ring-white"
      style={{ backgroundColor: anonymous ? "#8f5f3f" : color ?? "#008947" }}
      title={name}
    >
      {initials}
    </div>
  );
}

function ReactionButton({ active, type, onClick }: { active: boolean; type: ReactionType; onClick: () => void }) {
  return (
    <button
      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${
        active ? "leaf-button shadow-sm" : "pasture-pill hover:bg-white"
      }`}
      onClick={onClick}
      title={reactionLabels[type]}
    >
      <img alt="" className="h-5 w-5 object-contain" src={`/images/${type === "water" ? "water" : "sun"}.png`} />
      {reactionLabels[type]}
    </button>
  );
}

function FieldView({
  title,
  subtitle,
  state,
  ownerId,
  posts,
  personal,
  onPostClick,
  onDelete,
  onStateChange
}: {
  title: string;
  subtitle: string;
  state: GardenState;
  ownerId: string;
  posts: Post[];
  personal?: boolean;
  onPostClick: (postId: string) => void;
  onDelete?: (postId: string) => void;
  onStateChange: (state: GardenState) => void;
}) {
  const owner = state.users.find((user) => user.id === ownerId);

  return (
    <section className="garden-surface-strong overflow-hidden rounded-lg backdrop-blur">
      <div className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-serif text-3xl font-semibold">{title}</h2>
          <p className="mt-1 text-sm text-stone-600">{subtitle}</p>
        </div>
        {owner ? (
          <div className="pasture-pill rounded-lg px-4 py-3 text-sm font-semibold">
            @{owner.handle} · {posts.length} visible flower{posts.length === 1 ? "" : "s"}
          </div>
        ) : null}
      </div>
      <div>
        {posts.length === 0 ? (
          <DiamondField
            state={state}
            ownerId={ownerId}
            posts={posts}
            personal={personal}
            onStateChange={onStateChange}
            onPostClick={onPostClick}
            onDelete={onDelete}
          />
        ) : (
          <DiamondField
            state={state}
            ownerId={ownerId}
            posts={posts}
            personal={personal}
            onStateChange={onStateChange}
            onPostClick={onPostClick}
            onDelete={onDelete}
          />
        )}
      </div>
    </section>
  );
}

function FriendsView({
  state,
  viewerId,
  friends,
  onToggleFollow,
  onStateChange,
  onPostClick
}: {
  state: GardenState;
  viewerId: string;
  friends: { id: string; name: string; handle: string; bio: string; avatarColor: string }[];
  onToggleFollow: (userId: string) => void;
  onStateChange: (state: GardenState) => void;
  onPostClick: (postId: string) => void;
}) {
  const [selectedFriendId, setSelectedFriendId] = useState(friends[0]?.id);
  const selectedFriend = friends.find((friend) => friend.id === selectedFriendId) ?? friends[0];
  const posts = selectedFriend ? visibleFieldPosts(state, selectedFriend.id, viewerId) : [];

  return (
    <section className="grid gap-5 xl:grid-cols-[22rem_minmax(0,1fr)]">
      <div className="garden-surface rounded-lg p-3">
        <div className="mb-3 px-1">
          <h2 className="font-serif text-2xl font-semibold">Gardeners</h2>
          <p className="text-sm font-medium text-stone-600">Choose a field to visit.</p>
        </div>
        <div className="max-h-[38rem] overflow-y-auto pr-1">
          <div className="flex flex-col gap-3">
        {friends.map((friend) => {
          const following = isFollowing(state.follows, viewerId, friend.id);
          return (
            <article
              key={friend.id}
              className={`rounded-lg p-4 transition ${
                selectedFriend?.id === friend.id ? "garden-surface-strong ring-2 ring-moss/20" : "garden-surface"
              }`}
            >
              <button className="block text-left" onClick={() => setSelectedFriendId(friend.id)}>
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-full" style={{ backgroundColor: friend.avatarColor }} />
                  <span>
                    <span className="block font-semibold">{friend.name}</span>
                    <span className="block text-sm text-stone-600">@{friend.handle}</span>
                  </span>
                </div>
                <p className="mt-3 text-sm text-stone-600">{friend.bio}</p>
              </button>
              <button
                className="pasture-pill mt-3 w-full rounded-lg px-3 py-2 text-sm font-semibold hover:bg-white"
                onClick={() => onToggleFollow(friend.id)}
              >
                {following ? "Following" : "Follow"}
              </button>
            </article>
          );
        })}
          </div>
        </div>
      </div>
      {selectedFriend ? (
        <FieldView
          title={`${selectedFriend.name}'s field`}
          subtitle="Friend fields show only posts you are allowed to see."
          state={state}
          ownerId={selectedFriend.id}
          posts={posts}
          onStateChange={onStateChange}
          onPostClick={onPostClick}
        />
      ) : null}
    </section>
  );
}

function SettingsView({
  state,
  user,
  settings,
  onSaveProfile,
  onSavePrivacy,
  onResetDemo
}: {
  state: GardenState;
  user: { id: string; name: string; bio: string; isAdmin?: boolean };
  settings: { defaultPrivacy: Privacy };
  onSaveProfile: (name: string, bio: string) => void;
  onSavePrivacy: (privacy: Privacy) => void;
  onResetDemo: () => void;
}) {
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio);

  return (
    <section className="grid gap-5 lg:grid-cols-2">
      <form
        className="garden-surface rounded-lg p-5"
        onSubmit={(event) => {
          event.preventDefault();
          onSaveProfile(name, bio);
        }}
      >
        <h2 className="font-serif text-3xl font-semibold">Profile</h2>
        <div className="mt-4 flex flex-col gap-4">
          <TextField label="Name" value={name} onChange={setName} required />
          <label className="flex flex-col gap-1 text-sm font-semibold text-stone-700">
            Bio
            <textarea
              className="rounded-lg border border-[#d8d1c4] bg-white px-3 py-2 text-base text-ink outline-none focus:border-moss"
              value={bio}
              onChange={(event) => setBio(event.target.value)}
            />
          </label>
          <button className="leaf-button rounded-lg px-4 py-3 font-semibold">Save profile</button>
        </div>
      </form>

      <div className="garden-surface rounded-lg p-5">
        <h2 className="font-serif text-3xl font-semibold">Privacy</h2>
        <p className="mt-1 text-sm text-stone-600">Sets the default for future gratitude posts.</p>
        <div className="mt-4 grid gap-2">
          {(Object.keys(privacyLabels) as Privacy[]).map((privacy) => (
            <button
              key={privacy}
              className={`rounded-lg border px-3 py-3 text-left font-semibold ${
                settings.defaultPrivacy === privacy ? "border-moss leaf-button" : "pasture-pill"
              }`}
              onClick={() => onSavePrivacy(privacy)}
            >
              {privacyLabels[privacy]}
            </button>
          ))}
        </div>
        {user.isAdmin ? (
          <div className="mt-5 rounded-lg bg-[#f5f0e5] p-4">
            <div className="flex items-center gap-2 font-semibold">
              <Shield size={17} />
              Admin utility
            </div>
            <p className="mt-2 text-sm text-stone-600">
              Blocked anonymous/public attempts logged in this browser: {state.moderationLogs.length}
            </p>
          </div>
        ) : null}
        <button className="mt-5 rounded-lg border border-clay px-4 py-3 text-sm font-semibold text-clay" onClick={onResetDemo}>
          Reset local demo
        </button>
      </div>
    </section>
  );
}

function SidePanel({
  state,
  currentUserId,
  onPostClick
}: {
  state: GardenState;
  currentUserId: string;
  onPostClick: (postId: string) => void;
}) {
  const myPosts = state.posts.filter((post) => post.authorId === currentUserId);
  const latest = myPosts.slice().sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))[0];

  return (
    <section className="garden-surface rounded-lg p-4">
      <h2 className="font-serif text-2xl font-semibold">Today in your garden</h2>
      <dl className="mt-4 grid grid-cols-2 gap-3">
        <Metric label="Posts" value={myPosts.length} />
        <Metric label="Followers" value={state.follows.filter((follow) => follow.followingId === currentUserId).length} />
      </dl>
      {latest ? (
        <button className="mt-4 rounded-lg bg-[#f7f1e8] p-3 text-left text-sm text-stone-700 transition hover:bg-white" onClick={() => onPostClick(latest.id)}>
          <span className="block font-semibold text-ink">Latest planting</span>
          <span className="mt-1 line-clamp-3 block">{latest.body}</span>
        </button>
      ) : null}
    </section>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-[#f4eadc] px-3 py-3">
      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">{label}</dt>
      <dd className="text-2xl font-bold">{value}</dd>
    </div>
  );
}

function ComposeSheet({
  state,
  defaultPrivacy,
  onClose,
  onSubmit
}: {
  state: GardenState;
  defaultPrivacy: Privacy;
  onClose: () => void;
  onSubmit: (input: {
    body: string;
    category: CategoryId;
    flowerTypeId: FlowerId;
    privacy: Privacy;
    locationTag: string;
  }) => void;
}) {
  const [body, setBody] = useState("");
  const [category, setCategory] = useState<CategoryId>("friends");
  const [flowerTypeId, setFlowerTypeId] = useState<FlowerId>(defaultFlowerForCategory("friends"));
  const [privacy, setPrivacy] = useState<Privacy>(defaultPrivacy);
  const [locationTag, setLocationTag] = useState("");

  function changeCategory(next: CategoryId) {
    setCategory(next);
    setFlowerTypeId(defaultFlowerForCategory(next));
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-stone-900/35 p-3 sm:items-center">
      <form
        className="garden-surface-strong max-h-[94vh] w-full max-w-3xl overflow-auto rounded-lg p-5"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit({ body, category, flowerTypeId, privacy, locationTag });
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-serif text-3xl font-semibold">Plant gratitude</h2>
            <p className="mt-1 text-sm text-stone-600">Text-only MVP. Choose a category, flower, and privacy.</p>
          </div>
          <button className="pasture-pill rounded-lg px-3 py-2 text-sm font-semibold" type="button" onClick={onClose}>
            Close
          </button>
        </div>

        <label className="mt-5 flex flex-col gap-2 text-sm font-semibold text-stone-700">
          Gratitude
          <textarea
            className="min-h-36 rounded-lg border border-[#d8d1c4] bg-white px-3 py-3 text-base leading-7 text-ink outline-none focus:border-moss"
            maxLength={500}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Grateful for..."
            required
          />
          <span className="self-end text-xs text-stone-500">{body.length}/500</span>
        </label>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <ControlGroup title="Category">
            {state.categories.map((item) => (
              <button
                key={item.id}
                className={`rounded-lg border px-3 py-2 text-left text-sm font-semibold ${
                  category === item.id ? "border-moss leaf-button" : "pasture-pill"
                }`}
                type="button"
                onClick={() => changeCategory(item.id)}
              >
                {item.name}
              </button>
            ))}
          </ControlGroup>

          <ControlGroup title="Flower override">
            <div className="col-span-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {state.flowerTypes.map((flower) => (
                <button
                  key={flower.id}
                  className={`aspect-square rounded-lg border p-2 text-center text-sm font-bold transition ${
                    flowerTypeId === flower.id ? "border-clay bg-[#f3e1d6] shadow-sm" : "pasture-pill hover:bg-white"
                  }`}
                  type="button"
                  onClick={() => setFlowerTypeId(flower.id)}
                >
                  <span className="flex h-full flex-col items-center justify-center gap-2">
                    <img
                      alt={`${flower.name} flower`}
                      className="h-20 w-full object-contain object-bottom"
                      draggable={false}
                      src={`/images/${flower.id}1.png`}
                    />
                    <span>{flower.name}</span>
                  </span>
                </button>
              ))}
            </div>
          </ControlGroup>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-semibold text-stone-700">
            Location or memory tag
            <input
              className="rounded-lg border border-[#d8d1c4] bg-white px-3 py-2 text-base outline-none focus:border-moss"
              value={locationTag}
              onChange={(event) => setLocationTag(event.target.value)}
              placeholder="porch, cafe, walk home"
            />
          </label>
          <ControlGroup title="Privacy">
            {(Object.keys(privacyLabels) as Privacy[]).map((item) => (
              <button
                key={item}
                className={`rounded-lg border px-3 py-2 text-left text-sm font-semibold ${
                  privacy === item ? "border-moss leaf-button" : "pasture-pill"
                }`}
                type="button"
                onClick={() => setPrivacy(item)}
              >
                {privacyLabels[item]}
              </button>
            ))}
          </ControlGroup>
        </div>

        <button className="pasture-button mt-5 w-full rounded-lg px-4 py-3 font-semibold" type="submit">
          Plant this flower
        </button>
      </form>
    </div>
  );
}

function ControlGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-1 text-sm font-semibold text-stone-700">{title}</legend>
      <div className="grid grid-cols-2 gap-2">{children}</div>
    </fieldset>
  );
}

function PostModal({
  state,
  post,
  viewerId,
  onClose,
  onReact,
  onComment,
  onDeleteComment,
  onDeletePost
}: {
  state: GardenState;
  post: Post;
  viewerId: string;
  onClose: () => void;
  onReact: (type: ReactionType) => void;
  onComment: (body: string) => void;
  onDeleteComment: (commentId: string) => void;
  onDeletePost?: () => void;
}) {
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const author = displayAuthor(post, state.users.find((user) => user.id === post.authorId), viewerId);
  const comments = state.comments.filter((candidate) => candidate.postId === post.id);
  const reaction = state.reactions.find((candidate) => candidate.postId === post.id && candidate.userId === viewerId);
  const postGardenDate = getEasternGardenDate(new Date(post.createdAt));
  const sameDayFieldPosts = state.posts
    .filter((candidate) => candidate.authorId === post.authorId)
    .filter((candidate) => getEasternGardenDate(new Date(candidate.createdAt)) === postGardenDate)
    .filter((candidate) => canRenderInField(candidate, post.authorId, viewerId, state.follows))
    .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));

  function submitComment(event: FormEvent) {
    event.preventDefault();
    try {
      setError("");
      onComment(comment);
      setComment("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "That note could not be posted.");
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-stone-900/40 p-3">
      <section className="garden-surface-strong max-h-[94vh] w-full max-w-2xl overflow-auto rounded-lg p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <FlowerGlyph flowerId={post.flowerTypeId} anchor={post.isFirstFieldAnchor} />
            <div>
              <h2 className="font-serif text-3xl font-semibold">{author.name}</h2>
              <p className="text-sm text-stone-600">{formatTime(post.createdAt)} · {privacyLabels[post.privacy]}</p>
            </div>
          </div>
          <button className="pasture-pill rounded-lg px-3 py-2 text-sm font-semibold" onClick={onClose}>
            Close
          </button>
        </div>
        <p className="mt-5 text-xl leading-8">{post.body}</p>
        {sameDayFieldPosts.length > 1 ? (
          <div className="mt-5 rounded-lg bg-[#f7f1e8] p-4">
            <h3 className="font-serif text-xl font-semibold">This day&apos;s gratitude</h3>
            <div className="mt-3 flex flex-col gap-3">
              {sameDayFieldPosts.map((item) => (
                <article key={item.id} className="rounded-lg bg-white/85 p-3">
                  <p className="text-sm font-semibold text-stone-600">{formatTime(item.createdAt)}</p>
                  <p className="mt-1 text-stone-800">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        ) : null}
        <div className="mt-5 flex flex-wrap gap-2">
          <ReactionButton active={reaction?.type === "water"} type="water" onClick={() => onReact("water")} />
          <ReactionButton active={reaction?.type === "sunshine"} type="sunshine" onClick={() => onReact("sunshine")} />
          {onDeletePost ? (
            <button className="flex items-center gap-2 rounded-lg border border-clay px-3 py-2 text-sm font-semibold text-clay" onClick={onDeletePost}>
              <Trash2 size={16} />
              Delete post
            </button>
          ) : null}
        </div>

        <div className="mt-6">
          <h3 className="font-serif text-2xl font-semibold">Notes</h3>
          <div className="mt-3 flex flex-col gap-3">
            {comments.length === 0 ? <p className="text-sm text-stone-600">No notes yet.</p> : null}
            {comments.map((item) => {
              const commenter = state.users.find((user) => user.id === item.authorId);
              return (
                <div key={item.id} className="rounded-lg bg-[#f7f1e8] p-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold">{commenter?.name ?? "Gardener"}</p>
                    {item.authorId === viewerId ? (
                      <button className="text-xs font-semibold text-clay" onClick={() => onDeleteComment(item.id)}>
                        Delete
                      </button>
                    ) : null}
                  </div>
                  <p className="mt-1 text-stone-700">{item.body}</p>
                </div>
              );
            })}
          </div>
          <form className="mt-4 flex gap-2" onSubmit={submitComment}>
            <input
              className="min-w-0 flex-1 rounded-lg border border-[#d8d1c4] bg-white px-3 py-2 outline-none focus:border-moss"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Leave a gentle note"
            />
            <button className="leaf-button rounded-lg px-4 py-2 font-semibold">Send</button>
          </form>
          {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
        </div>
      </section>
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
  required
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm font-semibold text-stone-700">
      {label}
      <input
        className="rounded-lg border border-[#d8d1c4] bg-white px-3 py-2 text-base text-ink outline-none focus:border-moss"
        type={type}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="garden-surface rounded-lg border-dashed p-8 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#dfecc7] text-moss">
        <Sprout size={26} />
      </div>
      <h3 className="mt-3 font-serif text-2xl font-semibold">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-600">{body}</p>
    </div>
  );
}

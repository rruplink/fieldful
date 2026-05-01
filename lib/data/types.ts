export type CategoryId =
  | "friends"
  | "partners"
  | "little-things"
  | "nature"
  | "life"
  | "health"
  | "memory"
  | "other";

export type FlowerId =
  | "sunflower"
  | "rose"
  | "tulip"
  | "wildflower"
  | "lavender"
  | "daisy"
  | "bellflower";

export type Privacy = "public" | "private" | "anonymous_public" | "followers_only";
export type ReactionType = "water" | "sunshine";

export interface GardenUser {
  id: string;
  email: string;
  password: string;
  name: string;
  handle: string;
  bio: string;
  avatarColor: string;
  isAdmin?: boolean;
  createdAt: string;
}

export interface UserSettings {
  userId: string;
  defaultPrivacy: Privacy;
}

export type CenterpieceId = "sign1" | "sign2" | "sign3";

export interface UserFieldSettings {
  userId: string;
  centerpieceId: CenterpieceId;
}

export interface FieldTile {
  userId: string;
  key: string;
  x: number;
  y: number;
  ring: number;
  blockVariant: 1 | 2 | 3 | 4 | 5;
  decorationVariant: 1 | 2 | 3 | null;
  hadFlower: boolean;
}

export interface Follow {
  followerId: string;
  followingId: string;
}

export interface FlowerType {
  id: FlowerId;
  name: string;
  asset: string;
  color: string;
  accent: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  defaultFlowerId?: FlowerId;
  color: string;
}

export interface Post {
  id: string;
  authorId: string;
  body: string;
  category: CategoryId;
  flowerTypeId: FlowerId;
  privacy: Privacy;
  locationTag?: string;
  isFirstFieldAnchor: boolean;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  body: string;
  createdAt: string;
}

export interface Reaction {
  userId: string;
  postId: string;
  type: ReactionType;
  createdAt: string;
}

export interface Prompt {
  id: string;
  text: string;
  active: boolean;
}

export interface Streak {
  userId: string;
  currentCount: number;
  lastQualifiedDate?: string;
}

export interface ModerationLog {
  id: string;
  userId: string;
  body: string;
  reason: string;
  createdAt: string;
}

export interface GardenState {
  users: GardenUser[];
  settings: UserSettings[];
  fieldSettings: UserFieldSettings[];
  fieldTiles: FieldTile[];
  follows: Follow[];
  flowerTypes: FlowerType[];
  categories: Category[];
  posts: Post[];
  comments: Comment[];
  reactions: Reaction[];
  prompts: Prompt[];
  streaks: Streak[];
  moderationLogs: ModerationLog[];
}

export interface Session {
  userId: string;
}

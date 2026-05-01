import { categories, flowerTypes } from "./taxonomy";
import type { GardenState } from "./types";

const now = new Date("2026-05-01T16:00:00.000Z");
const hoursAgo = (hours: number) => new Date(now.getTime() - hours * 60 * 60 * 1000).toISOString();

export const seedState: GardenState = {
  users: [
    {
      id: "user_founder",
      email: "founder@garden.test",
      password: "garden123",
      name: "Maya Stone",
      handle: "maya",
      bio: "Planting the first rows of Gratitude Garden.",
      avatarColor: "#d96d7a",
      isAdmin: true,
      createdAt: hoursAgo(260)
    },
    {
      id: "user_lena",
      email: "lena@garden.test",
      password: "garden123",
      name: "Lena Park",
      handle: "lena",
      bio: "Collector of tiny bright moments.",
      avatarColor: "#eab23f",
      createdAt: hoursAgo(210)
    },
    {
      id: "user_jules",
      email: "jules@garden.test",
      password: "garden123",
      name: "Jules Rivera",
      handle: "jules",
      bio: "Learning to notice the good out loud.",
      avatarColor: "#6f99cc",
      createdAt: hoursAgo(190)
    },
    {
      id: "user_mina",
      email: "mina@garden.test",
      password: "garden123",
      name: "Mina Ortiz",
      handle: "mina",
      bio: "Walks, soup, houseplants, and voice memos from friends.",
      avatarColor: "#7ba768",
      createdAt: hoursAgo(180)
    },
    {
      id: "user_theo",
      email: "theo@garden.test",
      password: "garden123",
      name: "Theo Bennett",
      handle: "theo",
      bio: "Finding steadiness in ordinary routines.",
      avatarColor: "#ee8c64",
      createdAt: hoursAgo(170)
    },
    {
      id: "user_asha",
      email: "asha@garden.test",
      password: "garden123",
      name: "Asha Wells",
      handle: "asha",
      bio: "A soft place for repair, weather, and good tea.",
      avatarColor: "#9b8ccc",
      createdAt: hoursAgo(150)
    },
    {
      id: "user_noa",
      email: "noa@garden.test",
      password: "garden123",
      name: "Noa Kim",
      handle: "noa",
      bio: "Making notes about the parts of the day that almost slipped by.",
      avatarColor: "#cf6371",
      createdAt: hoursAgo(138)
    },
    {
      id: "user_priya",
      email: "priya@garden.test",
      password: "garden123",
      name: "Priya Shah",
      handle: "priya",
      bio: "Grateful for group chats, careful lists, and second chances.",
      avatarColor: "#d5aa3c",
      createdAt: hoursAgo(120)
    },
    {
      id: "user_ellis",
      email: "ellis@garden.test",
      password: "garden123",
      name: "Ellis Morgan",
      handle: "ellis",
      bio: "Keeps a pocket notebook for small mercies.",
      avatarColor: "#9b8564",
      createdAt: hoursAgo(108)
    }
  ],
  settings: [
    { userId: "user_founder", defaultPrivacy: "public" },
    { userId: "user_lena", defaultPrivacy: "public" },
    { userId: "user_jules", defaultPrivacy: "followers_only" },
    { userId: "user_mina", defaultPrivacy: "public" },
    { userId: "user_theo", defaultPrivacy: "followers_only" },
    { userId: "user_asha", defaultPrivacy: "public" },
    { userId: "user_noa", defaultPrivacy: "public" },
    { userId: "user_priya", defaultPrivacy: "followers_only" },
    { userId: "user_ellis", defaultPrivacy: "public" }
  ],
  fieldSettings: [
    { userId: "user_founder", centerpieceId: "sign1" },
    { userId: "user_lena", centerpieceId: "sign2" },
    { userId: "user_jules", centerpieceId: "sign1" },
    { userId: "user_mina", centerpieceId: "sign3" },
    { userId: "user_theo", centerpieceId: "sign2" },
    { userId: "user_asha", centerpieceId: "sign1" },
    { userId: "user_noa", centerpieceId: "sign3" },
    { userId: "user_priya", centerpieceId: "sign2" },
    { userId: "user_ellis", centerpieceId: "sign1" }
  ],
  fieldTiles: [],
  follows: [
    { followerId: "user_founder", followingId: "user_lena" },
    { followerId: "user_founder", followingId: "user_jules" },
    { followerId: "user_founder", followingId: "user_mina" },
    { followerId: "user_founder", followingId: "user_theo" },
    { followerId: "user_founder", followingId: "user_asha" },
    { followerId: "user_founder", followingId: "user_noa" },
    { followerId: "user_founder", followingId: "user_priya" },
    { followerId: "user_founder", followingId: "user_ellis" },
    { followerId: "user_lena", followingId: "user_founder" },
    { followerId: "user_lena", followingId: "user_jules" },
    { followerId: "user_lena", followingId: "user_mina" },
    { followerId: "user_lena", followingId: "user_asha" },
    { followerId: "user_jules", followingId: "user_founder" },
    { followerId: "user_jules", followingId: "user_lena" },
    { followerId: "user_jules", followingId: "user_theo" },
    { followerId: "user_jules", followingId: "user_noa" },
    { followerId: "user_mina", followingId: "user_founder" },
    { followerId: "user_mina", followingId: "user_lena" },
    { followerId: "user_mina", followingId: "user_asha" },
    { followerId: "user_mina", followingId: "user_priya" },
    { followerId: "user_theo", followingId: "user_founder" },
    { followerId: "user_theo", followingId: "user_jules" },
    { followerId: "user_theo", followingId: "user_ellis" },
    { followerId: "user_asha", followingId: "user_founder" },
    { followerId: "user_asha", followingId: "user_lena" },
    { followerId: "user_asha", followingId: "user_mina" },
    { followerId: "user_asha", followingId: "user_noa" },
    { followerId: "user_noa", followingId: "user_founder" },
    { followerId: "user_noa", followingId: "user_jules" },
    { followerId: "user_noa", followingId: "user_priya" },
    { followerId: "user_priya", followingId: "user_founder" },
    { followerId: "user_priya", followingId: "user_mina" },
    { followerId: "user_priya", followingId: "user_asha" },
    { followerId: "user_ellis", followingId: "user_founder" },
    { followerId: "user_ellis", followingId: "user_theo" },
    { followerId: "user_ellis", followingId: "user_noa" }
  ],
  flowerTypes,
  categories,
  posts: [
    {
      id: "post_1",
      authorId: "user_founder",
      body: "Grateful for the first person who said this idea felt gentle enough to come back to.",
      category: "life",
      flowerTypeId: "lavender",
      privacy: "public",
      locationTag: "first sketch",
      isFirstFieldAnchor: true,
      createdAt: hoursAgo(118)
    },
    {
      id: "post_2",
      authorId: "user_lena",
      body: "My neighbor left extra basil on the porch rail and somehow it made dinner feel fancy.",
      category: "little-things",
      flowerTypeId: "tulip",
      privacy: "public",
      locationTag: "kitchen window",
      isFirstFieldAnchor: true,
      createdAt: hoursAgo(96)
    },
    {
      id: "post_3",
      authorId: "user_jules",
      body: "The rain stopped right before my walk home.",
      category: "nature",
      flowerTypeId: "wildflower",
      privacy: "followers_only",
      locationTag: "maple street",
      isFirstFieldAnchor: true,
      createdAt: hoursAgo(82)
    },
    {
      id: "post_4",
      authorId: "user_founder",
      body: "Grateful for coffee with Sam after a long week.",
      category: "friends",
      flowerTypeId: "sunflower",
      privacy: "public",
      locationTag: "corner cafe",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(76)
    },
    {
      id: "post_5",
      authorId: "user_lena",
      body: "Anonymous gratitude for getting through something hard without needing to explain it.",
      category: "health",
      flowerTypeId: "daisy",
      privacy: "anonymous_public",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(66)
    },
    {
      id: "post_6",
      authorId: "user_founder",
      body: "Private note to remember: call Mom this weekend and say thanks for the recipes.",
      category: "memory",
      flowerTypeId: "bellflower",
      privacy: "private",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(60)
    },
    {
      id: "post_7",
      authorId: "user_mina",
      body: "Grateful for a bus driver who waited while I crossed the block.",
      category: "little-things",
      flowerTypeId: "tulip",
      privacy: "public",
      locationTag: "route 14",
      isFirstFieldAnchor: true,
      createdAt: hoursAgo(54)
    },
    {
      id: "post_8",
      authorId: "user_theo",
      body: "The clean sheets were warm from the dryer and the whole room felt reset.",
      category: "life",
      flowerTypeId: "lavender",
      privacy: "followers_only",
      locationTag: "home",
      isFirstFieldAnchor: true,
      createdAt: hoursAgo(49)
    },
    {
      id: "post_9",
      authorId: "user_asha",
      body: "My sister sent a photo of the old dogwood blooming again.",
      category: "memory",
      flowerTypeId: "bellflower",
      privacy: "public",
      locationTag: "family thread",
      isFirstFieldAnchor: true,
      createdAt: hoursAgo(43)
    },
    {
      id: "post_10",
      authorId: "user_noa",
      body: "Grateful for three quiet minutes before the meeting started.",
      category: "health",
      flowerTypeId: "daisy",
      privacy: "public",
      locationTag: "conference room",
      isFirstFieldAnchor: true,
      createdAt: hoursAgo(38)
    },
    {
      id: "post_11",
      authorId: "user_priya",
      body: "A friend checked in with a song instead of a question, and it was exactly right.",
      category: "friends",
      flowerTypeId: "sunflower",
      privacy: "followers_only",
      locationTag: "voice note",
      isFirstFieldAnchor: true,
      createdAt: hoursAgo(34)
    },
    {
      id: "post_12",
      authorId: "user_ellis",
      body: "The library had the book I wanted waiting on the return cart.",
      category: "little-things",
      flowerTypeId: "tulip",
      privacy: "public",
      locationTag: "main branch",
      isFirstFieldAnchor: true,
      createdAt: hoursAgo(30)
    },
    {
      id: "post_13",
      authorId: "user_founder",
      body: "The field layout finally clicked after I stopped trying to force it.",
      category: "life",
      flowerTypeId: "lavender",
      privacy: "public",
      locationTag: "late desk",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(26)
    },
    {
      id: "post_14",
      authorId: "user_lena",
      body: "The first strawberry from the little pot tasted like the whole season arriving early.",
      category: "nature",
      flowerTypeId: "wildflower",
      privacy: "public",
      locationTag: "balcony",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(23)
    },
    {
      id: "post_15",
      authorId: "user_jules",
      body: "Mina remembered the appointment time and texted me before I could spiral about it.",
      category: "friends",
      flowerTypeId: "sunflower",
      privacy: "followers_only",
      locationTag: "waiting room",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(21)
    },
    {
      id: "post_16",
      authorId: "user_mina",
      body: "The soup turned out better because Theo said to add lemon at the end.",
      category: "friends",
      flowerTypeId: "sunflower",
      privacy: "public",
      locationTag: "blue pot",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(19)
    },
    {
      id: "post_17",
      authorId: "user_theo",
      body: "Grateful for a list short enough to finish and a pencil sharp enough to enjoy it.",
      category: "little-things",
      flowerTypeId: "tulip",
      privacy: "public",
      locationTag: "morning table",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(17)
    },
    {
      id: "post_18",
      authorId: "user_asha",
      body: "The porch smelled like rain and jasmine for about ten perfect seconds.",
      category: "nature",
      flowerTypeId: "wildflower",
      privacy: "public",
      locationTag: "front steps",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(15)
    },
    {
      id: "post_19",
      authorId: "user_noa",
      body: "Anonymous gratitude for being forgiven quickly after a clumsy moment.",
      category: "partners",
      flowerTypeId: "rose",
      privacy: "anonymous_public",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(13)
    },
    {
      id: "post_20",
      authorId: "user_priya",
      body: "A tiny win: I folded the laundry before it became part of the furniture.",
      category: "little-things",
      flowerTypeId: "tulip",
      privacy: "public",
      locationTag: "bedroom chair",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(11)
    },
    {
      id: "post_21",
      authorId: "user_ellis",
      body: "The person ahead of me paid for my tea and disappeared before I could make it awkward.",
      category: "other",
      flowerTypeId: "wildflower",
      privacy: "public",
      locationTag: "train kiosk",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(9)
    },
    {
      id: "post_22",
      authorId: "user_founder",
      body: "Someone used the word gentle in a bug report and I felt weirdly proud of this place.",
      category: "life",
      flowerTypeId: "lavender",
      privacy: "public",
      locationTag: "review notes",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(7)
    },
    {
      id: "post_23",
      authorId: "user_lena",
      body: "Jules sent a photo of clouds shaped like folded blankets.",
      category: "friends",
      flowerTypeId: "sunflower",
      privacy: "public",
      locationTag: "sky text",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(6)
    },
    {
      id: "post_24",
      authorId: "user_jules",
      body: "Grateful for physical therapy homework that is finally getting easier.",
      category: "health",
      flowerTypeId: "daisy",
      privacy: "followers_only",
      locationTag: "living room mat",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(5)
    },
    {
      id: "post_25",
      authorId: "user_mina",
      body: "The corner store clerk saved me the last peach because I asked about them yesterday.",
      category: "little-things",
      flowerTypeId: "tulip",
      privacy: "public",
      locationTag: "corner store",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(4)
    },
    {
      id: "post_26",
      authorId: "user_theo",
      body: "Private note: the walk helped more than I expected. Remember that next time.",
      category: "health",
      flowerTypeId: "daisy",
      privacy: "private",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(3.5)
    },
    {
      id: "post_27",
      authorId: "user_asha",
      body: "Priya made the spreadsheet less scary by naming the tabs like chapters.",
      category: "friends",
      flowerTypeId: "sunflower",
      privacy: "public",
      locationTag: "planning call",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(2.75)
    },
    {
      id: "post_28",
      authorId: "user_noa",
      body: "I found the missing earring in a jacket pocket from February.",
      category: "memory",
      flowerTypeId: "bellflower",
      privacy: "public",
      locationTag: "hall closet",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(2)
    },
    {
      id: "post_29",
      authorId: "user_priya",
      body: "The whole team paused so I could finish a sentence at my own speed.",
      category: "life",
      flowerTypeId: "lavender",
      privacy: "followers_only",
      locationTag: "standup",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(1.25)
    },
    {
      id: "post_30",
      authorId: "user_ellis",
      body: "Grateful for the golden stripe of light that landed exactly across my notebook.",
      category: "nature",
      flowerTypeId: "wildflower",
      privacy: "public",
      locationTag: "window desk",
      isFirstFieldAnchor: false,
      createdAt: hoursAgo(0.5)
    }
  ],
  comments: [
    {
      id: "comment_1",
      postId: "post_2",
      authorId: "user_founder",
      body: "That is exactly the kind of tiny magic this place is for.",
      createdAt: hoursAgo(95)
    },
    {
      id: "comment_2",
      postId: "post_5",
      authorId: "user_jules",
      body: "Sending a quiet little cheer for that.",
      createdAt: hoursAgo(65)
    },
    {
      id: "comment_3",
      postId: "post_7",
      authorId: "user_lena",
      body: "I love when a whole day gets gentler because one person noticed you.",
      createdAt: hoursAgo(53)
    },
    {
      id: "comment_4",
      postId: "post_9",
      authorId: "user_mina",
      body: "Dogwood season always feels like a small reunion.",
      createdAt: hoursAgo(42)
    },
    {
      id: "comment_5",
      postId: "post_12",
      authorId: "user_theo",
      body: "Return cart luck is deeply real.",
      createdAt: hoursAgo(29)
    },
    {
      id: "comment_6",
      postId: "post_14",
      authorId: "user_asha",
      body: "Balcony strawberry feels like a tiny triumph.",
      createdAt: hoursAgo(22)
    },
    {
      id: "comment_7",
      postId: "post_16",
      authorId: "user_priya",
      body: "Lemon at the end fixes so many things.",
      createdAt: hoursAgo(18)
    },
    {
      id: "comment_8",
      postId: "post_18",
      authorId: "user_noa",
      body: "I could smell this sentence.",
      createdAt: hoursAgo(14)
    },
    {
      id: "comment_9",
      postId: "post_21",
      authorId: "user_founder",
      body: "A perfect little stranger story.",
      createdAt: hoursAgo(8.5)
    },
    {
      id: "comment_10",
      postId: "post_23",
      authorId: "user_jules",
      body: "They really did look folded. I stand by it.",
      createdAt: hoursAgo(5.5)
    },
    {
      id: "comment_11",
      postId: "post_25",
      authorId: "user_ellis",
      body: "That peach had a destiny.",
      createdAt: hoursAgo(3.75)
    },
    {
      id: "comment_12",
      postId: "post_27",
      authorId: "user_priya",
      body: "Chapter tabs are my love language for logistics.",
      createdAt: hoursAgo(2.4)
    },
    {
      id: "comment_13",
      postId: "post_28",
      authorId: "user_lena",
      body: "A tiny time capsule with a clasp.",
      createdAt: hoursAgo(1.8)
    },
    {
      id: "comment_14",
      postId: "post_30",
      authorId: "user_asha",
      body: "Notebook light deserves its own category.",
      createdAt: hoursAgo(0.25)
    }
  ],
  reactions: [
    { userId: "user_founder", postId: "post_2", type: "sunshine", createdAt: hoursAgo(95.5) },
    { userId: "user_jules", postId: "post_2", type: "water", createdAt: hoursAgo(95) },
    { userId: "user_lena", postId: "post_4", type: "water", createdAt: hoursAgo(75) },
    { userId: "user_mina", postId: "post_4", type: "sunshine", createdAt: hoursAgo(74.5) },
    { userId: "user_founder", postId: "post_7", type: "sunshine", createdAt: hoursAgo(53.5) },
    { userId: "user_lena", postId: "post_8", type: "water", createdAt: hoursAgo(48) },
    { userId: "user_theo", postId: "post_9", type: "sunshine", createdAt: hoursAgo(42.5) },
    { userId: "user_founder", postId: "post_10", type: "water", createdAt: hoursAgo(37) },
    { userId: "user_mina", postId: "post_11", type: "sunshine", createdAt: hoursAgo(33) },
    { userId: "user_ellis", postId: "post_12", type: "water", createdAt: hoursAgo(29.5) },
    { userId: "user_lena", postId: "post_13", type: "sunshine", createdAt: hoursAgo(25) },
    { userId: "user_founder", postId: "post_14", type: "sunshine", createdAt: hoursAgo(22.5) },
    { userId: "user_asha", postId: "post_15", type: "water", createdAt: hoursAgo(20) },
    { userId: "user_theo", postId: "post_16", type: "sunshine", createdAt: hoursAgo(18.5) },
    { userId: "user_priya", postId: "post_17", type: "water", createdAt: hoursAgo(16.5) },
    { userId: "user_noa", postId: "post_18", type: "sunshine", createdAt: hoursAgo(14.5) },
    { userId: "user_founder", postId: "post_19", type: "water", createdAt: hoursAgo(12.5) },
    { userId: "user_lena", postId: "post_20", type: "sunshine", createdAt: hoursAgo(10) },
    { userId: "user_mina", postId: "post_21", type: "water", createdAt: hoursAgo(8.75) },
    { userId: "user_jules", postId: "post_22", type: "sunshine", createdAt: hoursAgo(6.75) },
    { userId: "user_noa", postId: "post_23", type: "water", createdAt: hoursAgo(5.75) },
    { userId: "user_founder", postId: "post_24", type: "sunshine", createdAt: hoursAgo(4.75) },
    { userId: "user_ellis", postId: "post_25", type: "sunshine", createdAt: hoursAgo(3.8) },
    { userId: "user_asha", postId: "post_28", type: "water", createdAt: hoursAgo(1.9) },
    { userId: "user_founder", postId: "post_29", type: "water", createdAt: hoursAgo(1) },
    { userId: "user_lena", postId: "post_30", type: "sunshine", createdAt: hoursAgo(0.2) }
  ],
  prompts: [
    { id: "prompt_1", text: "What made today feel lighter?", active: true },
    { id: "prompt_2", text: "Who helped you feel a little more held?", active: true },
    { id: "prompt_3", text: "What small detail are you glad you noticed?", active: true },
    { id: "prompt_4", text: "What would you like to remember from this week?", active: true },
    { id: "prompt_5", text: "Where did softness show up recently?", active: true },
    { id: "prompt_6", text: "What part of your body carried you today?", active: true },
    { id: "prompt_7", text: "What ordinary thing felt unusually kind?", active: true },
    { id: "prompt_8", text: "Who deserves a quiet thank-you?", active: true }
  ],
  streaks: [
    { userId: "user_founder", currentCount: 6, lastQualifiedDate: "2026-05-01" },
    { userId: "user_lena", currentCount: 5, lastQualifiedDate: "2026-05-01" },
    { userId: "user_jules", currentCount: 3, lastQualifiedDate: "2026-05-01" },
    { userId: "user_mina", currentCount: 4, lastQualifiedDate: "2026-05-01" },
    { userId: "user_theo", currentCount: 2, lastQualifiedDate: "2026-05-01" },
    { userId: "user_asha", currentCount: 5, lastQualifiedDate: "2026-05-01" },
    { userId: "user_noa", currentCount: 3, lastQualifiedDate: "2026-05-01" },
    { userId: "user_priya", currentCount: 2, lastQualifiedDate: "2026-05-01" },
    { userId: "user_ellis", currentCount: 4, lastQualifiedDate: "2026-05-01" }
  ],
  moderationLogs: []
};

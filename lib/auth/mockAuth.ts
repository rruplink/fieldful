import type { GardenState, GardenUser } from "@/lib/data/types";

export function authenticate(state: GardenState, email: string, password: string) {
  return state.users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase().trim() && user.password === password
  );
}

export function createMockUser(email: string, password: string, name: string): GardenUser {
  const handleBase = email
    .split("@")[0]
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 18);

  return {
    id: `user_${crypto.randomUUID()}`,
    email: email.toLowerCase().trim(),
    password,
    name: name.trim(),
    handle: handleBase || "gardener",
    bio: "New to the garden.",
    avatarColor: "#7ba768",
    createdAt: new Date().toISOString()
  };
}

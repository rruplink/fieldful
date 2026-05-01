import type { Category, FlowerType } from "./types";

export const flowerTypes: FlowerType[] = [
  {
    id: "sunflower",
    name: "Sunflower",
    asset: "/flowers/sunflower.svg",
    color: "#e7a920",
    accent: "#5f4722"
  },
  {
    id: "rose",
    name: "Rose",
    asset: "/flowers/rose.svg",
    color: "#cf6371",
    accent: "#7b3340"
  },
  {
    id: "tulip",
    name: "Tulip",
    asset: "/flowers/tulip.svg",
    color: "#ee8c64",
    accent: "#9d4d42"
  },
  {
    id: "wildflower",
    name: "Wildflower",
    asset: "/flowers/wildflower.svg",
    color: "#8a7cc4",
    accent: "#4f4e83"
  },
  {
    id: "lavender",
    name: "Lavender",
    asset: "/flowers/lavender.svg",
    color: "#9b8ccc",
    accent: "#5a5187"
  },
  {
    id: "daisy",
    name: "Daisy",
    asset: "/flowers/daisy.svg",
    color: "#f2d56b",
    accent: "#7a6b32"
  },
  {
    id: "bellflower",
    name: "Bellflower",
    asset: "/flowers/bellflower.svg",
    color: "#6e93ce",
    accent: "#375f98"
  }
];

export const categories: Category[] = [
  {
    id: "friends",
    name: "Friends",
    defaultFlowerId: "sunflower",
    color: "#eab23f"
  },
  {
    id: "partners",
    name: "Partners",
    defaultFlowerId: "rose",
    color: "#d96d7a"
  },
  {
    id: "little-things",
    name: "The Little Things",
    defaultFlowerId: "tulip",
    color: "#ee986f"
  },
  {
    id: "nature",
    name: "Nature",
    defaultFlowerId: "wildflower",
    color: "#7ba768"
  },
  {
    id: "life",
    name: "Life",
    defaultFlowerId: "lavender",
    color: "#9a84c6"
  },
  {
    id: "health",
    name: "Health",
    defaultFlowerId: "daisy",
    color: "#d5aa3c"
  },
  {
    id: "memory",
    name: "Memory",
    defaultFlowerId: "bellflower",
    color: "#6f99cc"
  },
  {
    id: "other",
    name: "Other",
    color: "#9b8564"
  }
];

export function defaultFlowerForCategory(categoryId: string) {
  const category = categories.find((item) => item.id === categoryId);
  return category?.defaultFlowerId ?? "wildflower";
}

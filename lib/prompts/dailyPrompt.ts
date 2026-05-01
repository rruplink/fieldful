import type { Prompt } from "@/lib/data/types";

const EASTERN_TIMEZONE = "America/New_York";
const RESET_HOUR = 6;

export function getEasternGardenDate(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: EASTERN_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hour12: false
  })
    .formatToParts(date)
    .reduce<Record<string, string>>((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});

  const hour = Number(parts.hour);
  const rawDate = new Date(`${parts.year}-${parts.month}-${parts.day}T12:00:00.000Z`);

  if (hour < RESET_HOUR) {
    rawDate.setUTCDate(rawDate.getUTCDate() - 1);
  }

  return rawDate.toISOString().slice(0, 10);
}

export function getDailyPrompt(prompts: Prompt[], date = new Date()) {
  const activePrompts = prompts.filter((prompt) => prompt.active);
  if (activePrompts.length === 0) {
    return undefined;
  }

  const gardenDate = getEasternGardenDate(date);
  const seed = gardenDate.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return activePrompts[seed % activePrompts.length];
}

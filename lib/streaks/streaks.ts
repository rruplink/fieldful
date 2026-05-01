import type { Streak } from "@/lib/data/types";
import { getEasternGardenDate } from "@/lib/prompts/dailyPrompt";

function previousGardenDate(date: string) {
  const previous = new Date(`${date}T12:00:00.000Z`);
  previous.setUTCDate(previous.getUTCDate() - 1);
  return previous.toISOString().slice(0, 10);
}

export function applyPostToStreak(streak: Streak | undefined, userId: string, now = new Date()): Streak {
  const today = getEasternGardenDate(now);

  if (!streak) {
    return { userId, currentCount: 1, lastQualifiedDate: today };
  }

  if (streak.lastQualifiedDate === today) {
    return streak;
  }

  const yesterday = previousGardenDate(today);
  const nextCount = streak.lastQualifiedDate === yesterday ? streak.currentCount + 1 : 1;

  return {
    ...streak,
    currentCount: nextCount,
    lastQualifiedDate: today
  };
}

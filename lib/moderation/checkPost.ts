import { bannedTerms } from "./bannedTerms";
import { compactModerationText, normalizeForModeration } from "./normalize";

export interface ModerationResult {
  ok: boolean;
  reason?: string;
}

export function checkPostBody(body: string): ModerationResult {
  const normalized = normalizeForModeration(body);
  const compact = compactModerationText(body);
  const tokens = normalized.split(/\s+/).filter(Boolean);

  for (const term of bannedTerms) {
    const normalizedTerm = compactModerationText(term);
    if (tokens.includes(normalizedTerm) || compact.includes(normalizedTerm)) {
      return {
        ok: false,
        reason: "This gratitude could not be posted. Please rewrite it in a gentler way."
      };
    }
  }

  return { ok: true };
}

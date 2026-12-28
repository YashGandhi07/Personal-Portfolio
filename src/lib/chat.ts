export type ChatMessage = { role: "user" | "assistant"; content: string };

const MAX_HISTORY = 8;
const MAX_MESSAGE_CHARS = 800;

export function sanitizeHistory(input: unknown): ChatMessage[] {
  if (!Array.isArray(input)) return [];
  const cleaned: ChatMessage[] = [];
  for (const item of input) {
    if (
      item &&
      typeof item === "object" &&
      (item.role === "user" || item.role === "assistant") &&
      typeof item.content === "string" &&
      item.content.trim().length > 0
    ) {
      cleaned.push({
        role: item.role,
        content: item.content.slice(0, MAX_MESSAGE_CHARS),
      });
    }
  }
  // A conversation has to open with the visitor, so cutting it to length can't leave an answer first.
  const recent = cleaned.slice(-MAX_HISTORY);
  const first = recent.findIndex((m) => m.role === "user");
  return first === -1 ? [] : recent.slice(first);
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;
// shortcut: counted per server instance, move to a shared store if the chat gets real traffic
const rateLimitBuckets = new Map<string, number[]>();

export function isRateLimited(ip: string, now = Date.now()): boolean {
  for (const [key, times] of rateLimitBuckets) {
    if (now - times[times.length - 1] >= RATE_LIMIT_WINDOW_MS) rateLimitBuckets.delete(key);
  }
  const hits = (rateLimitBuckets.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  const limited = hits.length >= RATE_LIMIT_MAX_REQUESTS;
  if (!limited) hits.push(now);
  rateLimitBuckets.set(ip, hits);
  return limited;
}

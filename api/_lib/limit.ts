// Best-effort per-IP limit. Memory is per server instance, so on serverless
// it resets on cold start; it still stops a single client hammering one instance.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;
export const MAX_QUESTION_LENGTH = 500;

const hits = new Map<string, number[]>();

export function clientIp(req: any): string {
  const fwd = req.headers?.["x-forwarded-for"];
  const first = Array.isArray(fwd) ? fwd[0] : typeof fwd === "string" ? fwd.split(",")[0] : "";
  return first.trim() || req.socket?.remoteAddress || "unknown";
}

export function isRateLimited(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (now - times[times.length - 1] >= WINDOW_MS) hits.delete(key);
    }
  }
  return recent.length > MAX_REQUESTS;
}

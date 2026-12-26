import "server-only";
import { createHash } from "node:crypto";
import { dbSettings, execute, query } from "./db";

type HeaderBag = { get(name: string): string | null };

export function clientIp(headers: HeaderBag): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip")?.trim() || "unknown";
}

/** IP addresses are never stored as-is, only as a salted hash used for rate limits. */
export function hashIp(ip: string): string {
  return createHash("sha256").update(`${dbSettings()?.database || "pdm"}:${ip}`).digest("hex");
}

/**
 * Records one event and reports whether the caller is still under `max` events in
 * the last `windowSeconds`. Old events are cleaned up now and then.
 */
export async function allowRate(bucket: string, ipHash: string, max: number, windowSeconds: number): Promise<boolean> {
  const rows = await query<{ n: number }>(
    "SELECT COUNT(*) AS n FROM rate_events WHERE bucket = ? AND ip_hash = ? AND created_at > (UTC_TIMESTAMP() - INTERVAL ? SECOND)",
    [bucket, ipHash, windowSeconds],
  );
  if (Number(rows[0]?.n ?? 0) >= max) return false;
  await execute("INSERT INTO rate_events (bucket, ip_hash) VALUES (?, ?)", [bucket, ipHash]);
  if (Math.random() < 0.05) {
    await execute("DELETE FROM rate_events WHERE created_at < (UTC_TIMESTAMP() - INTERVAL 2 DAY)").catch(() => {});
  }
  return true;
}

/** Blocks cross-site form posts: the Origin header, when sent, must match this site's host. */
export function sameOrigin(headers: HeaderBag): boolean {
  const origin = headers.get("origin");
  if (!origin) return true; // same-origin fetches from older browsers may omit it; cookies are sameSite=lax
  const host = headers.get("x-forwarded-host") || headers.get("host");
  try {
    return Boolean(host) && new URL(origin).host === host!.split(",")[0].trim();
  } catch {
    return false;
  }
}

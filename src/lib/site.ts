import "server-only";
import { headers } from "next/headers";

/** Public origin for emailed and shared links. A localhost setting is ignored once deployed. */
export async function siteUrl() {
  const set = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (set && !/localhost|127\.0\.0\.1/.test(set)) return set;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000";
  return `${h.get("x-forwarded-proto") || "http"}://${host}`;
}

// Opt-in checks against the real services: LIVE=1 npx vitest run tests/live.test.ts
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

if (process.env.LIVE && existsSync(".env.local")) process.loadEnvFile(".env.local");

describe.skipIf(!process.env.LIVE)("live services", () => {
  const get = (path: string, key: string) => fetch(process.env.NEXT_PUBLIC_SUPABASE_URL + path, { headers: { apikey: key, Authorization: `Bearer ${key}` } });

  it("reaches Supabase auth", async () => {
    const r = await get("/auth/v1/settings", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const s = await r.json();
    console.log("auth", r.status, { email: s.external?.email, signupDisabled: s.disable_signup, autoconfirm: s.mailer_autoconfirm });
    expect(r.status).toBe(200);
  });

  it("has the migrated tables", async () => {
    const out: Record<string, number> = {};
    for (const t of ["organizations", "profiles", "documents", "subscriptions", "leads"]) out[t] = (await get(`/rest/v1/${t}?select=*&limit=0`, process.env.SUPABASE_SERVICE_ROLE_KEY!)).status;
    console.log("tables", out);
    expect(Object.values(out).every((s) => s === 200)).toBe(true);
  });

  it("gets a structured answer from Gemini", async () => {
    const { generate, draftSchema } = await import("@/lib/ai");
    const out = await generate("Write a short job post draft.", "Role: support specialist. Remote. Answers customer email.", draftSchema);
    console.log("gemini", JSON.stringify(out).slice(0, 400));
    expect(out).toBeTruthy();
  }, 90000);
});

import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { SUPABASE_KEY, SUPABASE_URL, timedFetch } from "./env";

export async function db() {
  const jar = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    global: { fetch: timedFetch },
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => {
        // Server Components cannot set cookies; the proxy refreshes sessions for them.
        try { list.forEach(({ name, value, options }) => jar.set(name, value, options)); } catch {}
      },
    },
  });
}

/** Bypasses row level security. Only for trusted server code (webhooks, credit refunds). */
export function admin() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return SUPABASE_URL && key ? createClient(SUPABASE_URL, key, { auth: { persistSession: false } }) : null;
}

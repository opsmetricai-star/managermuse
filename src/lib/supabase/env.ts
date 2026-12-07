export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
export const configured = Boolean(SUPABASE_URL && SUPABASE_KEY);
export const UNAVAILABLE = "ManagerMuse accounts are temporarily unavailable. Please try again shortly.";

/** Fails a stalled request instead of leaving the page loading. */
export const timedFetch: typeof fetch = (input, init) => fetch(input, { ...init, signal: init?.signal ?? AbortSignal.timeout(12_000) });

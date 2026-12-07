import { NextResponse } from "next/server";
import { db } from "@/lib/supabase/server";
import { configured } from "@/lib/supabase/env";
import { safeNext } from "@/lib/safe";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as "signup" | "recovery" | "email" | null;
  if (configured && (code || (token_hash && type))) {
    const auth = (await db()).auth;
    const { error } = code ? await auth.exchangeCodeForSession(code) : await auth.verifyOtp({ token_hash: token_hash!, type: type! });
    if (!error) return NextResponse.redirect(new URL(safeNext(url.searchParams.get("next")), url.origin));
  }
  return NextResponse.redirect(new URL("/login?error=link", url.origin));
}

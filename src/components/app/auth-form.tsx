"use client";
import Link from "next/link";
import { useActionState } from "react";
import { authenticate, type State } from "@/app/actions";
import { UNAVAILABLE } from "@/lib/supabase/env";

const COPY = { login: ["Sign in to ManagerMuse", "Sign in"], signup: ["Create your ManagerMuse account", "Create account"], forgot: ["Reset your password", "Send reset link"], reset: ["Choose a new password", "Save password"] } as const;
const ERRORS: Record<string, string> = { setup: UNAVAILABLE, link: "That link is invalid or has expired. Sign in, or request a new link.", profile: "Your workspace could not be loaded. Please try again shortly." };

export function AuthForm({ mode, next, error }: { mode: keyof typeof COPY; next?: string; error?: string }) {
  const [state, action, pending] = useActionState<State, FormData>(authenticate, {});
  const message = state.error || (error ? ERRORS[error] : "");
  const q = next ? `?next=${encodeURIComponent(next)}` : "";
  return (
    <form action={action} onReset={(e) => e.preventDefault()} className="space-y-4 text-left">
      <h1 className="text-center !text-[26px]">{COPY[mode][0]}</h1>
      <input type="hidden" name="mode" value={mode} /><input type="hidden" name="next" value={next || ""} />
      {mode === "signup" && <><label className="block"><span className="label">Your name</span><input className="field" name="full_name" autoComplete="name" required maxLength={120} /></label><label className="block"><span className="label">Company</span><input className="field" name="company" autoComplete="organization" maxLength={120} /></label></>}
      {mode !== "reset" && <label className="block"><span className="label">Work email</span><input className="field" type="email" name="email" autoComplete="email" required /></label>}
      {mode !== "forgot" && <label className="block"><span className="label">Password</span><input className="field" type="password" name="password" minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} required /></label>}
      {message && <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">{message}</p>}
      {state.ok && <p role="status" className="rounded bg-green-50 p-3 text-sm text-green-800">{state.ok}</p>}
      <button className="btn w-full" disabled={pending}>{pending ? "Working…" : COPY[mode][1]}</button>
      <div className="flex justify-between text-sm">
        {mode === "login" ? <><Link className="tlink" href="/forgot-password">Forgot password?</Link><Link className="tlink" href={`/signup${q}`}>Create account</Link></> : <Link className="tlink" href={`/login${q}`}>Sign in</Link>}
      </div>
      {mode === "signup" && <p className="text-center text-xs text-gray-500">By creating an account you accept the <Link href="/terms-of-service" className="tlink">terms</Link> and <Link href="/privacy" className="tlink">privacy policy</Link>.</p>}
    </form>
  );
}

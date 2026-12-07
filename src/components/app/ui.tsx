"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { State } from "@/app/actions";

export function ActionForm({ action, children, className = "", submit, btn = "", reset = true }: { action: (s: State, f: FormData) => Promise<State>; children: React.ReactNode; className?: string; submit: string; btn?: string; reset?: boolean }) {
  const [state, run, pending] = useActionState<State, FormData>(action, {});
  return (
    <form action={run} className={`space-y-3 ${className}`} onReset={reset ? undefined : (e) => e.preventDefault()}>
      {children}
      {state.error && <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">{state.error}</p>}
      {state.ok && <p role="status" className="rounded bg-green-50 p-3 text-sm text-green-800">{state.ok}</p>}
      <button className={`btn btn-sm ${btn}`} disabled={pending}>{pending ? "Working…" : submit}</button>
    </form>
  );
}

export function Submit({ children, className = "btn btn-sm", confirm: ask }: { children: React.ReactNode; className?: string; confirm?: string }) {
  const { pending } = useFormStatus();
  return <button className={className} disabled={pending} onClick={(e) => { if (ask && !window.confirm(ask)) e.preventDefault(); }}>{pending ? "…" : children}</button>;
}

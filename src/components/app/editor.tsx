"use client";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { Copy, Sparkles } from "lucide-react";
import { analyze, CATEGORY, type BrandRule, type DocKind, type Issue } from "@/lib/analysis";
import { aiDraft, saveDocument } from "@/app/actions";

type Doc = { id: string; kind: DocKind; title: string; body: string; status: string; details: Record<string, string> };

const FIELDS: Record<DocKind, [string, string][]> = {
  job_post: [["role", "Job title"], ["location", "Location"], ["company", "Company"]],
  feedback: [["direction", "Direction (manager, peer, upward, self, informal)"]],
  email: [["recipient", "Recipient"], ["role", "Role you are hiring for"]],
};
const PROMPTS = ["What happened, and when?", "What effect did it have?", "What should they continue, start or stop?"];

export function Editor({ doc, rules, person }: { doc: Doc; rules: BrandRule[]; person?: string }) {
  const [title, setTitle] = useState(doc.title);
  const [body, setBody] = useState(doc.body);
  const [status, setStatus] = useState(doc.status);
  const [details, setDetails] = useState<Record<string, string>>(doc.details || {});
  const [notes, setNotes] = useState("");
  const [answers, setAnswers] = useState(["", "", ""]);
  const [message, setMessage] = useState<{ error?: boolean; text: string } | null>(null);
  const [dirty, setDirty] = useState(false);
  const [undo, setUndo] = useState<string | null>(null);
  const [saving, startSave] = useTransition();
  const [thinking, startAI] = useTransition();
  const area = useRef<HTMLTextAreaElement>(null);
  const mirror = useRef<HTMLDivElement>(null);
  const a = useMemo(() => analyze(body, doc.kind, rules), [body, doc.kind, rules]);
  const problems = a.issues.filter((i) => i.category !== "positive");

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const edit = (v: string) => { setBody(v); setDirty(true); };
  const save = () => startSave(async () => {
    const r = await saveDocument({ id: doc.id, title, body, status, details });
    setMessage({ error: !!r.error, text: r.error || "Saved." });
    if (!r.error) setDirty(false);
  });
  const ai = (mode: "draft" | "rewrite" | "warmer" | "direct") => startAI(async () => {
    setMessage(null);
    const guided = answers.map((x, i) => (x.trim() ? `${PROMPTS[i]} ${x}` : "")).filter(Boolean).join("\n");
    const context = [person && `Recipient: ${person}`, ...Object.entries(details).map(([k, v]) => `${k}: ${v}`), `Title: ${title}`].filter(Boolean).join("; ");
    const r = await aiDraft({ kind: doc.kind, mode, notes: [notes, guided].filter(Boolean).join("\n"), current: body, context: context.slice(0, 1000) });
    if (r.error || !r.data) return setMessage({ error: true, text: r.error || "No result." });
    setUndo(body); edit(r.data.body);
    if (title === "Untitled") setTitle(r.data.title.slice(0, 200));
    setMessage({ text: "Draft added. Check every fact before you use it." });
  });
  const select = (i: Issue) => { area.current?.focus(); area.current?.setSelectionRange(i.start, i.end); };
  const replace = (i: Issue) => edit(body.slice(0, i.start) + i.try + body.slice(i.end));

  const parts: React.ReactNode[] = [];
  let at = 0;
  a.issues.forEach((i, k) => { parts.push(body.slice(at, i.start), <mark key={k} className={`rounded-sm text-transparent ${CATEGORY[i.category].css}`}>{body.slice(i.start, i.end)}</mark>); at = i.end; });
  parts.push(body.slice(at) + "\n ");
  const type = "whitespace-pre-wrap break-words p-4 font-sans text-[16px] leading-7";
  const scoreColor = a.score >= 80 ? "#5a9c00" : a.score >= 55 ? "#e08600" : "#c81e45";

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_330px]">
      <div className="min-w-0 space-y-4">
        <input aria-label="Title" className="w-full border-b bg-transparent pb-2 font-display text-3xl font-bold outline-none focus:border-magenta" value={title} maxLength={200} onChange={(e) => { setTitle(e.target.value); setDirty(true); }} />
        {person && <p className="text-sm text-gray-500">About {person}</p>}
        <div className="grid gap-3 sm:grid-cols-3">{FIELDS[doc.kind].map(([k, l]) => <label key={k}><span className="label">{l}</span><input className="field" value={details[k] || ""} onChange={(e) => { setDetails({ ...details, [k]: e.target.value }); setDirty(true); }} /></label>)}</div>
        {doc.kind === "feedback" && <details className="card p-4" open={!doc.body}><summary className="cursor-pointer font-bold">Guide me with prompts</summary><div className="mt-3 space-y-3">{PROMPTS.map((p, i) => <label key={p} className="block"><span className="label">{p}</span><textarea className="field" rows={2} value={answers[i]} onChange={(e) => setAnswers(answers.map((x, k) => (k === i ? e.target.value : x)))} /></label>)}<button type="button" className="btn btn-sm btn-outline" onClick={() => { const t = answers.filter((x) => x.trim()).join("\n\n"); if (t) { setUndo(body); edit([body, t].filter(Boolean).join("\n\n")); } }}>Add answers to the document</button></div></details>}
        <div className="card relative">
          <div ref={mirror} aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden text-transparent ${type}`}>{parts}</div>
          <textarea ref={area} aria-label="Document text" className={`relative block h-[420px] w-full resize-y overflow-y-scroll bg-transparent outline-none ${type}`} maxLength={40000} placeholder="Start writing, or paste text to check it." value={body} onChange={(e) => edit(e.target.value)} onScroll={(e) => { if (mirror.current) mirror.current.scrollTop = e.currentTarget.scrollTop; }} />
        </div>
        <div className="card space-y-3 p-4">
          <p className="flex items-center gap-2 font-bold"><Sparkles size={18} className="text-cyan-500" />Write it with Muse AI <span className="text-xs font-normal text-gray-500">uses 1 AI action</span></p>
          <textarea className="field" rows={3} maxLength={4000} placeholder="Rough notes: facts, examples, requirements" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-sm btn-cyan" disabled={thinking} onClick={() => ai("draft")}>{thinking ? "Writing…" : "Write a draft"}</button>
            {([["rewrite", "Rewrite"], ["warmer", "Warmer tone"], ["direct", "More direct"]] as const).map(([m, l]) => <button key={m} type="button" className="btn btn-sm btn-outline btn-cyan" disabled={thinking || !body} onClick={() => ai(m)}>{l}</button>)}
            {undo !== null && <button type="button" className="btn btn-sm btn-outline btn-dark" onClick={() => { edit(undo); setUndo(null); }}>Undo</button>}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button className="btn btn-sm" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save"}</button>
          <select aria-label="Status" className="field !w-auto" value={status} onChange={(e) => { setStatus(e.target.value); setDirty(true); }}><option value="draft">Draft</option><option value="ready">Ready</option><option value="shared">Shared</option></select>
          <button className="btn btn-sm btn-outline btn-dark" onClick={() => navigator.clipboard.writeText(body).then(() => setMessage({ text: "Copied." }), () => setMessage({ error: true, text: "Copy failed." }))}><Copy size={15} />Copy</button>
          {dirty && <span className="text-sm text-gray-500">Unsaved changes</span>}
          {message && <span role="status" className={`text-sm ${message.error ? "text-red-700" : "text-green-700"}`}>{message.text}</span>}
        </div>
      </div>
      <aside className="space-y-4">
        <div className="card p-5 text-center"><div className="mx-auto grid size-24 place-items-center rounded-full" style={{ background: `conic-gradient(${scoreColor} ${a.score}%, #eee 0)` }}><span className="grid size-[76px] place-items-center rounded-full bg-white font-display text-3xl font-bold">{a.score}</span></div><p className="mt-2 font-bold">Muse Score</p><p className="text-sm text-gray-500">{a.words} words · {problems.length} to review</p></div>
        {doc.kind !== "feedback" && <>
          <div className="card p-5"><p className="mb-3 font-bold">Gender meter</p><div className="relative h-2 rounded-full bg-gradient-to-r from-sky-400 via-gray-200 to-fuchsia-500"><span className="absolute -top-1 size-4 -translate-x-1/2 rounded-full border-2 border-ink bg-white transition-all" style={{ left: `${50 + a.gender.lean * 48}%` }} /></div><div className="mt-2 flex justify-between text-xs"><span>Masculine-coded: {a.gender.masculine}</span><span>Feminine-coded: {a.gender.feminine}</span></div></div>
          <div className="card p-5"><p className="mb-1 font-bold">Age appeal</p><div className="flex justify-between">{a.age.map((g) => <div key={g.band} className="text-center text-xs"><div className="grid h-10 place-items-center text-lg font-bold" style={{ color: g.value > 0 ? "#5a9c00" : g.value < 0 ? "#c81e45" : "#aaa" }}>{g.value > 0 ? "↑" : g.value < 0 ? "↓" : "•"}</div>{g.band}</div>)}</div><p className="mt-2 text-[11px] text-gray-500">A rough word-list heuristic, not a measurement of real readers.</p></div>
        </>}
        <div className="card p-5"><p className="mb-3 font-bold">Checklist</p><ul className="space-y-2 text-sm">{a.checks.map((c) => <li key={c.label}><span className={c.ok ? "text-green-700" : "text-orange-600"}>{c.ok ? "✓" : "○"}</span> {c.label}{!c.ok && <span className="block pl-4 text-xs text-gray-500">{c.tip}</span>}</li>)}</ul></div>
        <div className="space-y-3">{a.issues.map((i, k) => <div key={k} className="rounded-md border-2 bg-white p-3 text-sm" style={{ borderColor: CATEGORY[i.category].color }}><p className="text-[11px] font-bold uppercase" style={{ color: CATEGORY[i.category].color }}>{i.label}</p><button className="text-left font-bold hover:underline" onClick={() => select(i)}>“{i.text}”</button><p className="text-gray-600">{i.why}</p>{i.try && (i.category === "brand" ? <button className="btn btn-xs mt-2" onClick={() => replace(i)}>Replace with “{i.try}”</button> : <p className="mt-1 text-xs">Try: {i.try}</p>)}</div>)}</div>
      </aside>
    </div>
  );
}

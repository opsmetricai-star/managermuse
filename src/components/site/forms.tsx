"use client";
import { useState } from "react";
import { Search } from "lucide-react";

export type Topic = { title: string; articles: [string, string][] };
export function HelpCenter({ topics }: { topics: Topic[] }) {
  const [q, setQ] = useState("");
  const shown = topics.map((t) => ({ ...t, articles: t.articles.filter(([a, b]) => (a + b).toLowerCase().includes(q.trim().toLowerCase())) })).filter((t) => t.articles.length);
  return (
    <>
      <div className="px-5 py-20 text-center text-white" style={{ background: "linear-gradient(139deg,#85c902 24%,#00bdff)" }}>
        <h1>Hi. How can we help?</h1>
        <label className="mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-md bg-white px-4 py-3 text-ink"><Search size={18} /><input className="w-full outline-none" placeholder="Search help articles" aria-label="Search help articles" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      </div>
      <div className="wrap grid gap-8 py-14 md:grid-cols-2 lg:grid-cols-3">
        {shown.length ? shown.map((t) => <section key={t.title} className="card p-6"><h2 className="mb-4 !text-base uppercase">{t.title}</h2>{t.articles.map(([a, b]) => <details key={a} className="border-t py-3" open={!!q}><summary className="cursor-pointer text-link">{a}</summary><p className="mt-2 text-[15px]">{b}</p></details>)}</section>) : <p>No articles match “{q}”.</p>}
      </div>
    </>
  );
}

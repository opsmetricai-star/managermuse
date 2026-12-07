"use client";
import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import { byKind, type Entry } from "@/content/resources";
import { Art, EntryCard } from "./cards";

const all = byKind("blog");
const of = (t: string) => all.filter((e) => e.topic === t);
const Row = ({ e }: { e: Entry }) => <Link href={`/resources/article/${e.slug}`} className="block border-b border-gray-100 py-4 hover:text-magenta"><b>{e.title}</b><p className="line-clamp-2 text-[15px]">{e.summary}</p></Link>;

export function BlogIndex() {
  const [q, setQ] = useState("");
  const [lead, ...featured] = of("Featured");
  const hits = q.trim() ? all.filter((e) => (e.title + e.summary + e.topic).toLowerCase().includes(q.trim().toLowerCase())) : null;
  const col = (t: string, big = false) => {
    const [a, ...r] = of(t);
    return <div key={t}><h2 className="mb-5 !text-[27px]">{t}</h2><Link href={`/resources/article/${a.slug}`}><Art e={a} className={`rounded-lg ${big ? "h-52" : "h-32"}`} /></Link><Row e={a} />{r.map((e) => <Row key={e.slug} e={e} />)}</div>;
  };
  return (
    <div className="wrap pt-14">
      <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
        <Link href={`/resources/article/${lead.slug}`}><Art e={lead} className="h-72 rounded-lg !text-3xl" /><h3 className="mt-6">{lead.title}</h3><p className="mt-2">{lead.summary}</p></Link>
        <div><h3>Featured stories</h3>{featured.map((e) => <Row key={e.slug} e={e} />)}</div>
      </div>
      <div className="mt-20 flex flex-col justify-between gap-5 md:flex-row"><h2>Explore our stories</h2><label className="card flex items-center gap-3 px-4 py-3 md:w-96"><Search size={18} /><input className="w-full outline-none" placeholder="Search..." aria-label="Search stories" value={q} onChange={(e) => setQ(e.target.value)} /></label></div>
      {hits ? <div className="mt-10 grid gap-8 md:grid-cols-3">{hits.length ? hits.map((e) => <EntryCard key={e.slug} e={e} />) : <p>No stories match “{q}”.</p>}</div> : <>
        <div className="mt-14 grid gap-10 md:grid-cols-2">{["For HR", "For managers"].map((t) => col(t, true))}</div>
        <div className="mt-16 grid gap-10 md:grid-cols-3">{["AI", "Recruiting", "Feedback", "Product", "Data", "Talent"].map((t) => col(t))}</div></>}
    </div>
  );
}

import Link from "next/link";
import { NotebookText, BarChart3, Clapperboard, GraduationCap, Library, type LucideIcon } from "lucide-react";
import type { Entry } from "@/content/resources";
import { Oval, CTA } from "./blocks";

const GRADS = ["linear-gradient(120deg,#2fd6c3,#14b86f)", "linear-gradient(120deg,#00bdff,#b30bdb 60%,#ec2fa0)", "linear-gradient(120deg,#2a2a6e,#12124a)", "linear-gradient(120deg,#ff8a00,#ec2fa0)", "linear-gradient(120deg,#7fb2ff,#1170ff)", "linear-gradient(35deg,#6ea600,#0091c4)"];
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

export function Art({ e, className = "h-40" }: { e: Entry; className?: string }) {
  return <div className={`grid place-items-center overflow-hidden p-5 text-center font-display text-xl font-bold leading-tight text-white ${className}`} style={{ background: GRADS[hash(e.slug) % GRADS.length] }}>{e.title}</div>;
}
export function EntryCard({ e }: { e: Entry }) {
  return <Link href={`/resources/article/${e.slug}`} className="card lift block overflow-hidden"><Art e={e} /><div className="p-5"><b className="block leading-snug">{e.title}</b><p className="mt-2 line-clamp-3 text-[15px]">{e.summary}</p></div></Link>;
}
export function Categories({ more = false }: { more?: boolean }) {
  const items: [string, string, LucideIcon, string][] = [
    ["Research", "/resources/research", BarChart3, "#ec2fa0"], ["Tutorials", "/resources/tutorials", Clapperboard, "#ff8a00"],
    ...(more ? ([["Courses", "/academy", GraduationCap, "#00bdff"], ["All resources", "/resources", Library, "#85c902"]] as [string, string, LucideIcon, string][]) : ([["Blog", "/blog", NotebookText, "#00bdff"]] as [string, string, LucideIcon, string][])),
  ];
  return <section className="wrap py-16"><h2 className="mb-8 text-center">Explore categories</h2><div className="flex flex-wrap justify-center gap-6">{items.map(([t, h, I, c]) => <Link key={t} href={h} className="card lift grid w-36 place-items-center gap-4 py-6 text-xs font-bold uppercase"><I size={44} color={c} />{t}</Link>)}</div></section>;
}
export const AcademyBand = () => <Oval bg="linear-gradient(90deg,#a816df,#14a8ff)" bottom="none" className="text-white"><CTA title="Train every hiring manager to one standard" text="Muse Academy: focused lessons on fair job posts and high-impact feedback." btnClass="btn-white" /></Oval>;

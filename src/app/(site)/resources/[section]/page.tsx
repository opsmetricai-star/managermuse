import { notFound } from "next/navigation";
import { AcademyBand, EntryCard } from "@/components/site/cards";
import { byKind, type Kind } from "@/content/resources";

const MAP: Record<string, [string, Kind, string]> = {
  research: ["Research", "research", "Reading guides and notes on our method."],
  tutorials: ["Tutorials", "tutorial", "Step-by-step help for common writing moments."],
};
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(MAP).map((section) => ({ section })); }
export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) { return { title: MAP[(await params).section]?.[0] }; }
export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const m = MAP[(await params).section];
  if (!m) notFound();
  return (<><div className="narrow py-14 text-center"><p className="eyebrow">Resources</p><h1>{m[0]}</h1><p className="mt-4">{m[2]}</p></div><div className="wrap grid gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-3">{byKind(m[1]).map((e) => <EntryCard key={e.slug} e={e} />)}</div><AcademyBand /></>);
}

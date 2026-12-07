import Link from "next/link";
import { notFound } from "next/navigation";
import { Art, EntryCard } from "@/components/site/cards";
import { byKind, ENTRIES, KIND_LABEL } from "@/content/resources";

export const dynamicParams = false;
export function generateStaticParams() { return ENTRIES.map((e) => ({ slug: e.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const s = (await params).slug; return { title: ENTRIES.find((e) => e.slug === s)?.title }; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const e = ENTRIES.find((x) => x.slug === slug);
  if (!e) notFound();
  return (
    <>
      <article className="narrow prose-doc py-14">
        <p className="eyebrow text-link">{KIND_LABEL[e.kind]}</p><h1 className="mb-5">{e.title}</h1><p className="lead">{e.summary}</p>
        <Art e={e} className="my-8 h-60 rounded-lg" />
        <h2>{e.kind === "tutorial" ? "Steps" : "Key points"}</h2>
        <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <h2>Put it into practice</h2>
        <p>Pick one document you are working on this week and apply the points above. In ManagerMuse you can paste it into the editor, read each highlight and decide what to change. Compare the score before and after.</p>
        <p><Link href="/signup" className="btn mt-4">Sign up</Link></p>
      </article>
      <section className="wrap py-12"><h2 className="mb-8 !text-[28px]">Keep reading</h2><div className="grid gap-8 md:grid-cols-3">{byKind(e.kind).filter((x) => x.slug !== e.slug).slice(0, 3).map((x) => <EntryCard key={x.slug} e={x} />)}</div></section>
    </>
  );
}

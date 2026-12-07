import Link from "next/link";
import { AcademyBand, Art, Categories, EntryCard } from "@/components/site/cards";
import { byKind, KIND_LABEL } from "@/content/resources";
export const metadata = { title: "Resource center" };
export default function Page() {
  const featured = [byKind("research")[0], byKind("tutorial")[0], byKind("research")[1], byKind("research")[5]];
  const rails = [["Research and reports", "research", "research", 2], ["Tutorials", "tutorial", "tutorials", 3]] as const;
  return (
    <>
      <div className="narrow py-14 text-center"><h1>Resource center</h1><p className="mt-4">Practical guidance on AI, leadership, bias at work and more.</p></div>
      <div className="wrap !max-w-[880px] grid gap-10 md:grid-cols-2">{featured.map((e) => <Link key={e.slug} href={`/resources/article/${e.slug}`}><Art e={e} className="h-52 rounded-lg" /><p className="mt-5 text-xs font-bold uppercase text-link">{KIND_LABEL[e.kind]}</p><h3 className="mt-2">{e.title}</h3><p className="mt-2 text-[15px]">{e.summary}</p></Link>)}</div>
      {rails.map(([t, k, path, n]) => <section key={t} className="wrap !max-w-[880px] pt-20"><div className="mb-8 flex items-end justify-between gap-4"><h2 className="!text-[30px]">{t}</h2><Link href={`/resources/${path}`} className="text-xs font-bold uppercase text-link">View all</Link></div><div className={`grid gap-8 ${n === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>{byKind(k).slice(0, n).map((e) => <EntryCard key={e.slug} e={e} />)}</div></section>)}
      <Categories />
      <AcademyBand />
    </>
  );
}

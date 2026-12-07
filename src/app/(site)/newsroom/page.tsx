import Link from "next/link";
import { CTA, Head, Oval } from "@/components/site/blocks";
import { Art } from "@/components/site/cards";
import { byKind } from "@/content/resources";
export const metadata = { title: "Newsroom" };
export default function Page() {
  const [first, ...rest] = byKind("news");
  return (<><div className="py-14"><Head title="Newsroom"><p>Company and product announcements.</p></Head></div>
    <div className="wrap !max-w-[880px]"><Link href={`/resources/article/${first.slug}`} className="card lift grid overflow-hidden md:grid-cols-2"><Art e={first} className="min-h-56" /><div className="p-8"><p className="eyebrow text-link">Latest</p><h3>{first.title}</h3><p className="mt-3">{first.summary}</p></div></Link>
    <h2 className="mb-4 mt-16 !text-[28px]">Announcements</h2>{rest.map((e) => <Link key={e.slug} href={`/resources/article/${e.slug}`} className="block border-b py-6 hover:text-magenta"><p className="text-xs font-bold uppercase text-gray-500">ManagerMuse</p><h3 className="!text-lg">{e.title}</h3><p className="mt-1">{e.summary}</p></Link>)}</div>
    <div className="h-20" /><Oval bg="linear-gradient(#e6f9ff,#fff)" bottom="none"><CTA title="Put ManagerMuse to work" /></Oval></>);
}

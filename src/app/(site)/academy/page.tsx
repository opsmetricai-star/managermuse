import { CTA, Head } from "@/components/site/blocks";
import { EntryCard } from "@/components/site/cards";
import { byKind } from "@/content/resources";
export const metadata = { title: "Muse Academy" };
export default function Page() { return (<><div className="py-14"><Head title="Muse Academy"><p>Self-paced written lessons.</p></Head></div><div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{byKind("tutorial").map((e) => <EntryCard key={e.slug} e={e} />)}</div><div className="py-20"><CTA title="Practice on your own drafts" /></div></>); }

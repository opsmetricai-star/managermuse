import Link from "next/link";
import { markRead } from "@/app/actions";
import { Delete, Empty, Title } from "@/components/app/parts";
import { Submit } from "@/components/app/ui";
import { session } from "@/lib/session";
export const metadata = { title: "Notifications" };
export default async function Page() {
  const { sb, user } = await session();
  const { data } = await sb.from("notifications").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(100);
  return (<><Title>Notifications</Title>{data?.some((n) => !n.read_at) && <form action={markRead} className="mb-4"><Submit>Mark all as read</Submit></form>}
    <div className="space-y-3">{data?.length ? data.map((n) => <div key={n.id} className={`card flex justify-between gap-4 p-4 ${n.read_at ? "" : "border-l-4 border-magenta"}`}><Link href={n.href}><b>{n.title}</b><p className="text-sm text-gray-600">{n.body}</p></Link><Delete table="notifications" id={n.id} /></div>) : <Empty>Nothing new.</Empty>}</div></>);
}

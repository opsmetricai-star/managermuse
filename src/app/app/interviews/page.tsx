import Link from "next/link";
import { createRole } from "@/app/actions";
import { Empty, Title } from "@/components/app/parts";
import { ActionForm } from "@/components/app/ui";
import { session } from "@/lib/session";
export const metadata = { title: "Interviews" };
export default async function Page() {
  const { sb, orgId } = await session();
  const { data } = await sb.from("interview_roles").select("id,title,guide,candidates(count)").eq("org_id", orgId).order("created_at", { ascending: false });
  return (<><Title sub="Roles, structured guides and candidates.">Interview Intelligence</Title>
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]"><ActionForm action={createRole} submit="Create role" reset={false} className="card self-start p-5"><label className="block"><span className="label">Role title</span><input name="title" className="field" required maxLength={160} /></label><label className="block"><span className="label">Job description</span><textarea name="description" rows={8} className="field" placeholder="Paste responsibilities and requirements" /></label></ActionForm>
      <div className="space-y-3">{data?.length ? data.map((r) => <Link key={r.id} href={`/app/interviews/${r.id}`} className="card lift block p-4"><b>{r.title}</b><p className="text-sm text-gray-500">{(r.candidates as unknown as { count: number }[])[0]?.count || 0} candidates · {r.guide ? "guide ready" : "no guide yet"}</p></Link>) : <Empty>Create a role to begin.</Empty>}</div></div></>);
}

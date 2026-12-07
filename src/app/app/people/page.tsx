import Link from "next/link";
import { addPerson } from "@/app/actions";
import { Delete, Empty, Title } from "@/components/app/parts";
import { ActionForm } from "@/components/app/ui";
import { session } from "@/lib/session";
export const metadata = { title: "People" };
export default async function Page() {
  const { sb, orgId } = await session();
  const { data } = await sb.from("people").select("*").eq("org_id", orgId).order("first_name");
  return (<><Title sub="The people you write feedback about. Visible to you and workspace admins.">People</Title>
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]"><ActionForm action={addPerson} submit="Add person" className="card self-start p-5"><label className="block"><span className="label">First name</span><input name="first_name" className="field" required /></label><label className="block"><span className="label">Last name</span><input name="last_name" className="field" /></label><label className="block"><span className="label">Pronouns</span><select name="pronouns" className="field"><option>they/them</option><option>she/her</option><option>he/him</option></select></label><label className="block"><span className="label">Job title</span><input name="job_title" className="field" /></label></ActionForm>
      <div className="space-y-3">{data?.length ? data.map((p) => <div key={p.id} className="card flex flex-wrap items-center justify-between gap-3 p-4"><div><b>{p.first_name} {p.last_name}</b><p className="text-sm text-gray-500">{p.job_title || "No title"} · {p.pronouns}</p></div><div className="flex gap-4"><Link className="tlink text-sm" href={`/app/feedback?person=${p.id}`}>Feedback</Link><Delete table="people" id={p.id} /></div></div>) : <Empty>Add the first person to link feedback to them.</Empty>}</div></div></>);
}

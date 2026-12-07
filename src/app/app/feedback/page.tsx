import Link from "next/link";
import { createDocument } from "@/app/actions";
import { DOC_COLS, DocTable, Title, type DocRow } from "@/components/app/parts";
import { Submit } from "@/components/app/ui";
import { session } from "@/lib/session";
export const metadata = { title: "Feedback" };
export default async function Page({ searchParams }: { searchParams: Promise<{ person?: string }> }) {
  const { sb, orgId, user } = await session();
  const person = (await searchParams).person;
  const people = (await sb.from("people").select("id,first_name,last_name").eq("org_id", orgId).order("first_name")).data || [];
  let q = sb.from("documents").select(DOC_COLS).eq("org_id", orgId).eq("kind", "feedback").eq("created_by", user.id);
  if (person && /^[0-9a-f-]{36}$/i.test(person)) q = q.eq("person_id", person);
  const { data } = await q.order("updated_at", { ascending: false });
  return (<><Title sub="Private to you. Reviews, quick notes, peer, upward and self feedback.">Feedback</Title>
    <form action={createDocument} className="card mb-6 grid items-end gap-3 p-5 md:grid-cols-4"><input type="hidden" name="kind" value="feedback" /><label><span className="label">Who is it for?</span><select name="person_id" className="field" defaultValue={person || ""}><option value="">Not linked to a person</option>{people.map((p) => <option key={p.id} value={p.id}>{p.first_name} {p.last_name}</option>)}</select></label><label><span className="label">Direction</span><select name="direction" className="field"><option value="informal">Informal note</option><option value="manager">Performance review</option><option value="peer">Peer</option><option value="upward">Upward</option><option value="self">Self assessment</option></select></label><label><span className="label">Title</span><input name="title" className="field" placeholder="Q4 check-in" required maxLength={200} /></label><Submit>New feedback</Submit></form>
    <p className="mb-4 text-sm"><Link className="tlink" href="/app/people">Manage people</Link>{person && <> · <Link className="tlink" href="/app/feedback">Show all feedback</Link></>}</p>
    <DocTable docs={(data || []) as DocRow[]} /></>);
}

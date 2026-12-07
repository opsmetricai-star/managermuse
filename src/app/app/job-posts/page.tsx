import { createDocument } from "@/app/actions";
import { DOC_COLS, DocTable, Title, type DocRow } from "@/components/app/parts";
import { Submit } from "@/components/app/ui";
import { session } from "@/lib/session";
export const metadata = { title: "Recruiting" };
export default async function Page() {
  const { sb, orgId } = await session();
  const { data } = await sb.from("documents").select(DOC_COLS).eq("org_id", orgId).in("kind", ["job_post", "email"]).order("updated_at", { ascending: false });
  return (<><Title sub="Job posts and outreach, scored as you write.">Recruiting</Title>
    <form action={createDocument} className="card mb-6 flex flex-wrap items-end gap-3 p-5"><label className="min-w-52 flex-1"><span className="label">Title</span><input name="title" className="field" placeholder="Software Engineer" required maxLength={200} /></label><label><span className="label">Type</span><select name="kind" className="field"><option value="job_post">Job post</option><option value="email">Outreach email</option></select></label><Submit>New document</Submit></form>
    <DocTable docs={(data || []) as DocRow[]} /></>);
}

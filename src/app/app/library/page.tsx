import { DOC_COLS, DocTable, Title, type DocRow } from "@/components/app/parts";
import { session } from "@/lib/session";
export const metadata = { title: "Document library" };
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; kind?: string; status?: string }> }) {
  const { sb, orgId } = await session();
  const f = await searchParams;
  let q = sb.from("documents").select(DOC_COLS).eq("org_id", orgId);
  if (f.q) q = q.ilike("title", `%${f.q.replace(/[%_\\]/g, "\\$&")}%`);
  if (f.kind && ["job_post", "feedback", "email"].includes(f.kind)) q = q.eq("kind", f.kind);
  if (f.status && ["draft", "ready", "shared"].includes(f.status)) q = q.eq("status", f.status);
  const { data } = await q.order("updated_at", { ascending: false }).limit(200);
  return (<><Title sub="Everything you can access, in one place.">Document library</Title>
    <form className="card mb-6 flex flex-wrap gap-3 p-4"><input name="q" defaultValue={f.q} placeholder="Search titles" className="field !w-auto flex-1" aria-label="Search titles" /><select name="kind" defaultValue={f.kind} className="field !w-auto" aria-label="Type"><option value="">All types</option><option value="job_post">Job posts</option><option value="email">Emails</option><option value="feedback">Feedback</option></select><select name="status" defaultValue={f.status} className="field !w-auto" aria-label="Status"><option value="">Any status</option><option value="draft">Draft</option><option value="ready">Ready</option><option value="shared">Shared</option></select><button className="btn btn-sm">Filter</button></form>
    <DocTable docs={(data || []) as DocRow[]} /></>);
}

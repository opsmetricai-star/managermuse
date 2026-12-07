import { addRule } from "@/app/actions";
import { Delete, Empty, Title } from "@/components/app/parts";
import { ActionForm } from "@/components/app/ui";
import { session } from "@/lib/session";
export const metadata = { title: "Brand guidance" };
export default async function Page() {
  const { sb, orgId } = await session();
  const { data } = await sb.from("brand_rules").select("*").eq("org_id", orgId).order("phrase");
  return (<><Title sub="Phrases your workspace flags in every editor and in AI drafts.">Brand guidance</Title>
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]"><ActionForm action={addRule} submit="Add rule" className="card self-start p-5"><label className="block"><span className="label">When someone writes</span><input name="phrase" className="field" placeholder="employee" required minLength={2} maxLength={80} /></label><label className="block"><span className="label">Suggest instead</span><input name="replacement" className="field" placeholder="teammate" /></label><label className="block"><span className="label">Why</span><input name="note" className="field" /></label></ActionForm>
      <div className="space-y-3">{data?.length ? data.map((r) => <div key={r.id} className="card flex items-center justify-between gap-3 p-4"><div><b>“{r.phrase}”</b>{r.replacement && <> → “{r.replacement}”</>}<p className="text-sm text-gray-500">{r.note}</p></div><Delete table="brand_rules" id={r.id} /></div>) : <Empty>No rules yet.</Empty>}</div></div></>);
}

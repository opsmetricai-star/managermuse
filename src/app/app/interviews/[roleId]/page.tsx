import Link from "next/link";
import { notFound } from "next/navigation";
import { addCandidate, createGuide, updateRole } from "@/app/actions";
import { Delete, Empty, Title } from "@/components/app/parts";
import { ActionForm } from "@/components/app/ui";
import { scorecard } from "@/lib/analysis";
import type { Guide, Summary } from "@/lib/ai";
import { session } from "@/lib/session";
export const metadata = { title: "Interview role" };
const DECISION: Record<string, string> = { undecided: "Undecided", definitely_not: "Definitely not", no: "No", yes: "Yes", strong_yes: "Strong yes" };

export default async function Page({ params }: { params: Promise<{ roleId: string }> }) {
  const { sb, orgId } = await session();
  const { roleId } = await params;
  const { data: role } = await sb.from("interview_roles").select("*").eq("id", roleId).eq("org_id", orgId).maybeSingle();
  if (!role) notFound();
  const cands = (await sb.from("candidates").select("id,name,ratings,decision,summary").eq("role_id", roleId).order("created_at")).data || [];
  const guide = role.guide as Guide | null;
  return (<><Link href="/app/interviews" className="tlink text-sm">← All roles</Link><div className="mt-3"><Title>{role.title}</Title></div>
    <details className="card mb-6 p-5" open={!guide}><summary className="cursor-pointer font-bold">Job description</summary><ActionForm action={updateRole} submit="Save description" reset={false} className="mt-3"><input type="hidden" name="role_id" value={role.id} /><textarea name="description" rows={8} className="field" defaultValue={role.description} aria-label="Job description" /></ActionForm></details>
    <section className="card p-5"><h2 className="mb-3 !text-2xl">Interview guide</h2>{guide ? <ol className="mb-4 space-y-4">{guide.competencies.map((c, i) => <li key={i} className="border-l-4 border-violet-400 pl-4"><b>{c.name}</b><p>{c.question}</p><ul className="list-disc pl-5 text-sm">{c.followUps.map((f) => <li key={f}>{f}</li>)}</ul><p className="text-sm text-gray-500">Strong answer: {c.strongAnswer}</p></li>)}</ol> : <p className="mb-3 text-gray-500">Generate questions from the job description. Uses 1 AI action.</p>}<ActionForm action={createGuide} submit={guide ? "Regenerate guide" : "Generate guide"}><input type="hidden" name="role_id" value={role.id} /></ActionForm></section>
    <h2 className="mb-3 mt-10 !text-2xl">Candidates</h2>
    <ActionForm action={addCandidate} submit="Add candidate" className="card mb-4 max-w-md p-5"><input type="hidden" name="role_id" value={role.id} /><input name="name" className="field" placeholder="Candidate name" aria-label="Candidate name" required /></ActionForm>
    {cands.length ? <div className="card overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm"><thead className="border-b text-xs uppercase text-gray-500"><tr><th className="p-3">Candidate</th><th>Average</th>{guide?.competencies.map((c) => <th key={c.name} className="px-2">{c.name}</th>)}<th>Decision</th><th>Strengths (AI)</th><th /></tr></thead><tbody>{cands.map((c) => <tr key={c.id} className="border-b align-top last:border-0"><td className="p-3 font-bold"><Link className="tlink" href={`/app/interviews/${role.id}/${c.id}`}>{c.name}</Link></td><td className="py-3">{scorecard(c.ratings as Record<string, number>) ?? "–"}</td>{guide?.competencies.map((g) => <td key={g.name} className="px-2 py-3">{(c.ratings as Record<string, number>)[g.name] ?? "–"}</td>)}<td className="py-3">{DECISION[c.decision]}</td><td className="max-w-52 py-3">{(c.summary as Summary | null)?.strengths.slice(0, 2).join("; ") || "–"}</td><td className="py-3 pr-3"><Delete table="candidates" id={c.id} /></td></tr>)}</tbody></table></div> : <Empty>No candidates yet.</Empty>}
    <div className="mt-8"><Delete table="interview_roles" id={role.id} redirect="/app/interviews" /></div></>);
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { saveCandidate, summarizeCandidate } from "@/app/actions";
import { Title } from "@/components/app/parts";
import { ActionForm } from "@/components/app/ui";
import { analyze, CATEGORY, scorecard } from "@/lib/analysis";
import type { Guide, Summary } from "@/lib/ai";
import { session } from "@/lib/session";
export const metadata = { title: "Candidate" };

export default async function Page({ params }: { params: Promise<{ roleId: string; candidateId: string }> }) {
  const { sb, orgId } = await session();
  const { roleId, candidateId } = await params;
  const { data: c } = await sb.from("candidates").select("*").eq("id", candidateId).eq("role_id", roleId).eq("org_id", orgId).maybeSingle();
  if (!c) notFound();
  const { data: role } = await sb.from("interview_roles").select("title,guide").eq("id", roleId).single();
  const comps = (role?.guide as Guide | null)?.competencies.map((x) => x.name) || ["Role skills", "Communication", "Problem solving"];
  const ratings = c.ratings as Record<string, number>;
  const summary = c.summary as Summary | null;
  const flags = analyze(c.notes, "feedback").issues.filter((i) => i.category === "inappropriate" || i.category === "personality");
  const file = c.transcript_path ? (await sb.storage.from("transcripts").createSignedUrl(c.transcript_path, 300)).data?.signedUrl : null;
  const lists: [string, string[]][] = summary ? [["Interview strengths", summary.strengths], ["Observations", summary.observations], ["Things to consider", summary.considerations]] : [];
  return (<><Link href={`/app/interviews/${roleId}`} className="tlink text-sm">← {role?.title}</Link><div className="mt-3"><Title sub={`Average rating: ${scorecard(ratings) ?? "not rated"}`}>{c.name}</Title></div>
    <div className="grid gap-6 lg:grid-cols-2">
      <ActionForm action={saveCandidate} submit="Save candidate" reset={false} className="card self-start p-5"><input type="hidden" name="candidate_id" value={c.id} />
        <label className="block"><span className="label">Interviewer notes</span><textarea name="notes" rows={7} className="field" defaultValue={c.notes} /></label>
        {flags.length > 0 && <div className="rounded bg-pink-50 p-3 text-sm"><b>Check these before relying on your notes:</b>{flags.map((f, i) => <p key={i}><span className={`hl ${CATEGORY[f.category].css}`}>{f.text}</span> {f.why}</p>)}</div>}
        <label className="block"><span className="label">Transcript</span><textarea key={c.transcript_path || "t"} name="transcript" rows={7} className="field" defaultValue={c.transcript} /></label>
        <label className="block"><span className="label">Or upload a transcript (.txt .md .vtt .srt, 1 MB). Replaces the text above.</span><input type="file" name="file" accept=".txt,.md,.vtt,.srt" className="text-sm" /></label>
        {file && <a className="tlink text-sm" href={file}>Download uploaded file</a>}
        <fieldset><legend className="label">Scorecard (1 low, 5 high)</legend>{comps.map((n) => <label key={n} className="flex items-center justify-between gap-3 py-1 text-sm"><span>{n}</span><select name={`rating:${n}`} className="field !w-24" defaultValue={ratings[n] || ""}><option value="">–</option>{[1, 2, 3, 4, 5].map((v) => <option key={v}>{v}</option>)}</select></label>)}</fieldset>
        <label className="block"><span className="label">Did the candidate pass?</span><select name="decision" className="field" defaultValue={c.decision}><option value="undecided">Undecided</option><option value="definitely_not">Definitely not</option><option value="no">No</option><option value="yes">Yes</option><option value="strong_yes">Strong yes</option></select></label>
        <label className="block"><span className="label">Reason for the decision</span><textarea name="decision_reason" rows={3} className="field" defaultValue={c.decision_reason} /></label>
      </ActionForm>
      <section className="card self-start p-5"><h2 className="mb-2 !text-2xl">Summary &amp; analysis</h2><p className="mb-4 text-sm text-gray-500">AI organizes your saved material. Verify it. It does not make the decision.</p>
        {summary && <div className="mb-5 space-y-4 text-sm"><p>{summary.overview}</p>{lists.map(([t, l]) => <div key={t}><b>{t}</b><ul className="list-disc pl-5">{l.map((x, i) => <li key={i}>{x}</li>)}</ul></div>)}<div><b>Evidence by competency</b>{summary.evidence.map((x, i) => <p key={i} className="mt-1"><i>{x.competency}:</i> {x.evidence}</p>)}</div></div>}
        <ActionForm action={summarizeCandidate} submit={summary ? "Summarize again" : "Summarize interview"}><input type="hidden" name="candidate_id" value={c.id} /></ActionForm>
      </section>
    </div></>);
}

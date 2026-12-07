import Link from "next/link";
import { FileText, MessageSquare, Mic } from "lucide-react";
import { DOC_COLS, DocTable, Title, type DocRow } from "@/components/app/parts";
import { entitlement, session } from "@/lib/session";

export default async function Page() {
  const { sb, orgId, profile } = await session();
  const e = await entitlement();
  const [docs, all, cands, rules] = await Promise.all([
    sb.from("documents").select(DOC_COLS).eq("org_id", orgId).order("updated_at", { ascending: false }).limit(6),
    sb.from("documents").select("score").eq("org_id", orgId),
    sb.from("candidates").select("id", { count: "exact", head: true }).eq("org_id", orgId),
    sb.from("brand_rules").select("id", { count: "exact", head: true }).eq("org_id", orgId),
  ]);
  const scored = (all.data || []).filter((d) => d.score > 0);
  const avg = scored.length ? Math.round(scored.reduce((n, d) => n + d.score, 0) / scored.length) : "–";
  const stats = [["Documents", all.data?.length || 0], ["Average Muse Score", avg], ["Candidates", cands.count || 0], ["AI actions left", Math.max(0, e.credit_limit - e.used)]];
  const steps: [boolean, string, string][] = [[!!all.data?.length, "Check your first document", "/app/job-posts"], [!!cands.count, "Set up an interview role and candidate", "/app/interviews"], [!!rules.count, "Add a brand guidance rule", "/app/guidance"]];
  const actions = [["Write a job post", "/app/job-posts", FileText, "#ec2fa0"], ["Run an interview", "/app/interviews", Mic, "#9b2fe0"], ["Give feedback", "/app/feedback", MessageSquare, "#17a890"]] as const;
  return (
    <>
      <Title sub={e.plan === "expired" ? "Your trial has ended. Upgrade to keep using AI actions." : e.plan === "trial" ? `Trial ends ${new Date(e.period_end).toLocaleDateString("en-US")}` : `${e.plan} plan`}>Hello{profile.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}</Title>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([l, v]) => <div key={l} className="card p-5"><p className="text-sm text-gray-500">{l}</p><p className="font-display text-4xl font-bold">{v}</p></div>)}</div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">{actions.map(([t, h, I, c]) => <Link key={t} href={h} className="card lift flex items-center gap-4 p-5 font-bold"><I color={c} size={30} />{t}</Link>)}</div>
      {steps.some(([d]) => !d) && <div className="card mt-6 p-5"><p className="mb-3 font-bold">Getting started</p>{steps.map(([done, t, h]) => <Link key={t} href={h} className={`block py-1 ${done ? "text-gray-400 line-through" : "tlink"}`}>{t}</Link>)}</div>}
      <h2 className="mb-4 mt-10 !text-2xl">Recent documents</h2>
      <DocTable docs={(docs.data || []) as DocRow[]} />
    </>
  );
}

import { Empty, Title } from "@/components/app/parts";
import { analyze, CATEGORY, type BrandRule, type Category, type DocKind } from "@/lib/analysis";
import { entitlement, session } from "@/lib/session";
export const metadata = { title: "Reports" };

function Bars({ data, color, max }: { data: [string, number][]; color: string; max?: number }) {
  const top = max || Math.max(1, ...data.map((d) => d[1]));
  return <ul className="space-y-3">{data.map(([l, v]) => <li key={l} className="grid grid-cols-[120px_1fr_40px] items-center gap-3 text-sm"><span className="truncate capitalize">{l}</span><span className="h-3 overflow-hidden rounded bg-gray-100"><span className="block h-full rounded" style={{ width: `${(v / top) * 100}%`, background: color }} /></span><b className="text-right">{v}</b></li>)}</ul>;
}

export default async function Page() {
  const { sb, orgId } = await session();
  const e = await entitlement();
  const docs = (await sb.from("documents").select("kind,body,score,created_at").eq("org_id", orgId).order("created_at", { ascending: false }).limit(500)).data || [];
  const rules = ((await sb.from("brand_rules").select("phrase,replacement,note").eq("org_id", orgId)).data || []) as BrandRule[];
  const usage = (await sb.from("usage_events").select("action").eq("org_id", orgId).order("created_at", { ascending: false }).limit(1000)).data || [];
  const written = docs.filter((d) => d.body.trim());
  const flags = new Map<Category, number>();
  for (const d of written) for (const i of analyze(d.body, d.kind as DocKind, rules).issues) if (i.category !== "positive") flags.set(i.category, (flags.get(i.category) || 0) + 1);
  const avg = (k: string) => { const s = written.filter((d) => d.kind === k); return s.length ? Math.round(s.reduce((n, d) => n + d.score, 0) / s.length) : 0; };
  const months = Array.from({ length: 6 }, (_, i): [string, number] => { const d = new Date(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() - 5 + i); const key = d.toISOString().slice(0, 7); return [d.toLocaleString("en-US", { month: "short", year: "2-digit", timeZone: "UTC" }), written.filter((x) => x.created_at.startsWith(key)).length]; });
  const counts = new Map<string, number>();
  for (const u of usage) { const k = u.action.replace("ai_", ""); counts.set(k, (counts.get(k) || 0) + 1); }
  return (<><Title sub="Based on documents you can access. Other people’s private feedback is excluded.">Reports</Title>
    {!written.length ? <Empty>Reports appear once you have saved documents with text.</Empty> : <div className="grid gap-6 md:grid-cols-2">
      <div className="card p-5"><p className="mb-4 font-bold">Average Muse Score</p><Bars max={100} color="#b30bdb" data={[["Job posts", avg("job_post")], ["Feedback", avg("feedback")], ["Emails", avg("email")]]} /></div>
      <div className="card p-5"><p className="mb-4 font-bold">Documents created by month</p><Bars color="#00a6e0" data={months} /></div>
      <div className="card p-5"><p className="mb-4 font-bold">Current flags by type</p>{flags.size ? <Bars color="#ff8a00" data={[...flags].sort((a, b) => b[1] - a[1]).map(([c, n]): [string, number] => [CATEGORY[c].label, n])} /> : <p className="text-gray-500">No flags.</p>}</div>
      <div className="card p-5"><p className="mb-4 font-bold">AI usage ({e.used} of {e.credit_limit} this period)</p>{counts.size ? <Bars color="#17a890" data={[...counts]} /> : <p className="text-gray-500">No AI actions yet.</p>}</div>
    </div>}</>);
}

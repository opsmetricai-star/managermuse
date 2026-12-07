import { Title } from "@/components/app/parts";
import { Checks } from "@/components/site/blocks";
import { PLANS } from "@/lib/plans";
import { entitlement, session } from "@/lib/session";
export const metadata = { title: "Billing" };

export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { sb, orgId, isAdmin, user } = await session();
  const e = await entitlement();
  const { data: sub } = await sb.from("subscriptions").select("plan,status,current_period_end").eq("org_id", orgId).maybeSingle();
  const history = (await sb.from("usage_events").select("action,created_at").eq("org_id", orgId).order("created_at", { ascending: false }).limit(15)).data || [];
  const chosen = (await searchParams).plan;
  const active = sub?.status === "active" && e.plan === sub.plan;
  const checkout = (link: string) => { const u = new URL(link); u.searchParams.set("client_reference_id", orgId); u.searchParams.set("prefilled_email", user.email || ""); return u.toString(); };
  return (<><Title sub="Your plan activates as soon as payment is confirmed.">Billing and usage</Title>
    <div className="card p-6"><p className="text-sm text-gray-500">Current plan</p><p className="font-display text-3xl font-bold capitalize">{e.plan}</p><p>{e.used} of {e.credit_limit} AI actions used · {e.seats} seats · {e.plan === "expired" ? "ended" : "period ends"} {new Date(e.period_end).toLocaleDateString("en-US")}</p>{sub && sub.status !== "active" && <p className="mt-2 text-red-700">Subscription status: {sub.status.replace("_", " ")}</p>}</div>
    {active && <p className="mt-4 rounded bg-amber-50 p-4 text-sm">Your subscription is active. To change or cancel it, reply to your Stripe receipt. This prevents a duplicate charge.</p>}
    <div className="mt-6 grid gap-5 md:grid-cols-3">{PLANS.map((p) => <div key={p.id} className={`card flex flex-col p-6 ${chosen === p.id ? "ring-2 ring-magenta" : ""}`}><h3>{p.name}</h3><p className="my-2"><span className="font-display text-4xl font-bold">${p.price}</span> / month</p><div className="mb-6 flex-1 text-sm"><Checks color={p.color} items={p.features} /></div>{active ? <span className="text-sm font-bold text-gray-500">{sub!.plan === p.id ? "Your current plan" : "Change through your Stripe receipt"}</span> : isAdmin ? <a className="btn btn-sm" href={checkout(p.link)} target="_blank" rel="noreferrer">Upgrade to {p.name}</a> : <span className="text-sm text-gray-500">Ask a workspace admin to upgrade.</span>}</div>)}</div>
    <p className="mt-3 text-sm text-gray-500">After paying, refresh this page. Confirmation usually arrives within a minute.</p>
    <h2 className="mb-3 mt-10 !text-2xl">Recent AI usage</h2><div className="card divide-y text-sm">{history.length ? history.map((h, i) => <p key={i} className="flex justify-between p-3"><span className="capitalize">{h.action.replace("ai_", "")}</span><span>{new Date(h.created_at).toLocaleString("en-US")}</span></p>) : <p className="p-4 text-gray-500">No AI actions yet.</p>}</div></>);
}

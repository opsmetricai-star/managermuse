import Link from "next/link";
import { Checks, CTA, FAQ, Head, Oval } from "@/components/site/blocks";
import { PLANS, TRIAL } from "@/lib/plans";
export const metadata = { title: "Pricing" };
export default function Page() {
  return (<>
    <Oval bg="linear-gradient(#ffd0ee,#f3c6ff)" top="none" bottom="cut" className="!pt-16">
      <Head eyebrow="Pricing" title="Pricing built to return its cost"><p className="lead">Every plan runs the full ManagerMuse AI engine across recruiting, interviews and feedback. Start with a {TRIAL.days}-day free trial, no card required.</p></Head>
      <div className="wrap mt-12 grid !max-w-[980px] gap-8 md:grid-cols-3">{PLANS.map((p) => <div key={p.id} className={`card lift flex flex-col p-8 ${p.featured ? "ring-2 ring-magenta" : ""}`}><p className="eyebrow" style={{ color: p.color }}>{p.featured ? "Most popular" : " "}</p><h3>{p.name}</h3><p className="mt-3"><span className="font-display text-5xl font-bold">${p.price}</span> / month</p><p className="my-4">{p.blurb}</p><div className="mb-8 flex-1"><Checks color={p.color} items={p.features} /></div><Link href={`/signup?next=${encodeURIComponent(`/app/billing?plan=${p.id}`)}`} className={`btn ${p.featured ? "" : "btn-outline"}`}>Sign up</Link></div>)}</div>
      <p className="mt-6 px-5 text-center text-sm">Create your account, then pay securely through Stripe. The plan attaches to your workspace.</p>
    </Oval>
    <section className="wrap overflow-x-auto py-16"><h2 className="mb-8 text-center">Compare plans</h2><table className="w-full min-w-[560px] text-left"><thead><tr className="border-b-2"><th className="py-3">Included</th><th>Trial</th>{PLANS.map((p) => <th key={p.id}>{p.name}</th>)}</tr></thead><tbody>{[["AI actions per month", String(TRIAL.credits), ...PLANS.map((p) => String(p.credits))], ["Team members", String(TRIAL.seats), ...PLANS.map((p) => String(p.seats))], ["Language checks and score", "Unlimited", "Unlimited", "Unlimited", "Unlimited"], ["Interview Intelligence", "Yes", "Yes", "Yes", "Yes"], ["Brand guidance rules", "Yes", "Yes", "Yes", "Yes"]].map((r) => <tr key={r[0]} className="border-b">{r.map((c, i) => <td key={i} className="py-3">{c}</td>)}</tr>)}</tbody></table></section>
    <FAQ items={[["What is an AI action?", "One AI draft, rewrite, interview guide or interview summary. Language checks and scores are rule based and do not use actions."], ["When is my plan activated?", "Only after Stripe confirms the payment to our server. Returning from checkout alone does not unlock anything."], ["Can I cancel?", "Yes. Reply to your Stripe receipt to cancel. Access continues to the end of the paid period."], ["What happens when I run out?", "AI features pause until your next period or an upgrade. Your documents and checks keep working."]]} />
    <Oval bg="linear-gradient(#e0faf7,#dfffa8)" bottom="none"><CTA title="Start with your team this week" /></Oval>
  </>);
}

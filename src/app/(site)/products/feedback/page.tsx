import Link from "next/link";
import { RefreshCw, MessageSquareCheck, Zap, Pencil, MessageSquarePlus, Sparkles, Search, Gauge, FolderOpen } from "lucide-react";
import { Checks, CTA, Head, IconCols, Oval, Ribbon } from "@/components/site/blocks";
import { FeedbackPrompt, VerifiedDraft } from "@/components/site/mocks";
import { FEEDBACK_TOOLS } from "@/content/features";

export const metadata = { title: "Feedback" };
const grad = "linear-gradient(115deg,#00b5f5,#1dbaa5)";
const T = "#17bfa8";

export default function Page() {
  return (
    <>
      <section className="pt-14 md:pt-20">
        <Head eyebrow="Muse Feedback" title={<span className="text-[1.1em]">AI performance coaching for every manager</span>}><p>ManagerMuse AI analyzes feedback as it is written, flags legal and retention risk and drafts specific next steps, across your whole organization.</p></Head>
        <p className="mt-8 text-center"><Link href="/signup" className="btn btn-cyan">Sign up</Link></p>
        <div className="mx-auto mt-14 max-w-[610px] px-5 lg:[zoom:1.55]"><FeedbackPrompt /></div>
      </section>
      <Ribbon from="#00bdf2" to="#1dbfa8" />
      <section className="pb-20 pt-6">
        <Head title="Stronger performance, lower people risk" />
        <IconCols color={T} items={[
          { icon: RefreshCw, title: "Help managers give better feedback", text: "Short, guided flows meet managers where they are and make feedback simple." },
          { icon: MessageSquareCheck, title: "Build trust in performance reviews", text: "Spot biased wording in evaluations before it shapes someone’s opportunities." },
          { icon: Zap, title: "Spread good habits across the company", text: "Every leader gets coaching inside the draft, which is training that stays with them." },
        ]} />
      </section>
      <Oval bg={grad} className="text-white">
        <Head title="One feedback standard, company-wide"><p>The same AI analysis covers every direction of feedback, so quality does not depend on the author.</p></Head>
        <div className="wrap mt-12 grid gap-8 md:grid-cols-6">
          {[["Interview feedback", "No hiring on hunches. Stay focused on skills while you assess candidates."], ["Informal feedback", "Drop in rough notes, tidy them quickly and send them while they still matter."], ["Performance reviews", "Write clear, growth-minded assessments and spend less of the cycle staring at a blank box."], ["Self assessments", "People describe their own work very differently. Guidance helps everyone make their case."], ["Peer and upward feedback", "Direction changes what is useful. Write peer and upward notes a manager can act on."]].map(([t, d], i) => <div key={t} className={`glass lift ${i < 3 ? "md:col-span-2" : "md:col-span-3"}`}><h3 className="mb-4 !text-lg">{t}</h3><p>{d}</p></div>)}
        </div>
      </Oval>
      <section className="wrap grid items-center gap-12 py-12 md:grid-cols-2">
        <div>
          <h2>Draft feedback that is safe for work and worth reading</h2>
          <p className="my-5">Any chatbot can produce something labelled feedback. ManagerMuse AI is instructed to stay on observable work, suggest a next step, and avoid comments about protected traits.</p>
          <Checks color={T} items={["Prompts designed for performance conversations", "Transparent checks that flag bias before it lands", "Drafts re-scanned after generation", "Made to keep actionable feedback easy"]} />
          <Link href="/signup" className="btn btn-cyan mt-8">Create account</Link>
        </div>
        <VerifiedDraft />
      </section>
      <Ribbon from="#00bdf2" to="#1dbfa8" flip />
      <section className="py-10">
        <Head title="Automation at the moment of decision"><p>Long training days are costly and fade fast. Here, leaders get help at the moment they need to say something that matters.</p></Head>
        <IconCols color={T} items={FEEDBACK_TOOLS.map((f, i) => ({ ...f, icon: [Pencil, MessageSquarePlus, Sparkles, Search, Gauge, FolderOpen][i] }))} />
      </section>
      <section className="py-10">
        <Head title="Quantify quality and risk"><p>Workspace reports track these across your teams.</p></Head>
        <div className="mx-auto mt-10 grid max-w-[560px] grid-cols-3 divide-x divide-sky-100 text-center">
          {[["Score", "average feedback quality"], ["Volume", "notes written per month"], ["Flags", "issues found and resolved"]].map(([n, d]) => <div key={n} className="px-3 py-6"><p className="font-display text-3xl font-bold" style={{ color: T }}>{n}</p><p className="mt-3 text-xs font-bold uppercase">{d}</p></div>)}
        </div>
      </section>
      <section className="pb-24 pt-10"><CTA title="Turn every manager into a performance driver" btnClass="btn-cyan" /></section>
    </>
  );
}

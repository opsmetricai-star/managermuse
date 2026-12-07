import Link from "next/link";
import { Users, RefreshCw, Zap, Gauge, LineChart, Scale, Lightbulb, Wrench, Sparkles } from "lucide-react";
import { Checks, CTA, Head, IconCols, Oval, Ribbon } from "@/components/site/blocks";
import { DraftModal, VerifiedDraft } from "@/components/site/mocks";

export const metadata = { title: "Recruiting" };
const grad = "linear-gradient(115deg,#ff8a00,#f4586a 55%,#ec2fa0)";
const O = "#ff7a1a";

export default function Page() {
  return (
    <>
      <section className="pt-14 md:pt-20">
        <Head eyebrow="Muse Recruiting" title={<span className="text-[1.1em]">AI that fills your pipeline and protects your brand</span>}><p>ManagerMuse AI drafts job posts and outreach, analyzes every phrase and enforces your brand standards, so open roles fill faster with less recruiter time.</p></Head>
        <p className="mt-8 text-center"><Link href="/signup" className="btn btn-pink">Sign up</Link></p>
        <div className="mx-auto mt-14 max-w-[690px] px-5 lg:[zoom:1.38]"><DraftModal /></div>
      </section>
      <Ribbon from="#f65c5c" to="#f65c5c" flip />
      <section className="pb-20 pt-6">
        <Head title="More qualified applicants, less recruiter cost" />
        <IconCols color={O} items={[
          { icon: Users, title: "Appeal to a wider, skilled audience", text: "Use clear, inclusive recruiting language that invites more qualified people to apply." },
          { icon: RefreshCw, title: "Give candidates one consistent experience", text: "Help every recruiter and manager produce on-brand posts and emails." },
          { icon: Zap, title: "Work faster and fill roles sooner", text: "Drop the busywork and draft targeted hiring content from a few details." },
        ]} />
      </section>
      <Oval bg={grad} className="text-white">
        <Head title="One brand standard across every hiring team"><p>The AI applies your language rules to every draft, from every author, automatically.</p></Head>
        <div className="wrap mt-12 grid gap-8 md:grid-cols-3">
          {[["Employer branding", "Shape careers content in your own voice, with growth-minded language and your preferred terms."], ["Sourcing", "Write human, considerate outreach that gives good candidates a reason to answer."], ["Job posts", "Draft a post from a few details and keep a library of descriptions your team trusts."]].map(([t, d]) => <div key={t} className="glass lift"><h3 className="mb-4 !text-lg">{t}</h3><p>{d}</p></div>)}
          <Link href="/solutions/interview-feedback" className="glass lift md:col-span-3"><h3 className="mb-3 !text-lg underline">Interview feedback</h3><p>Reach fair hiring decisions with better interview notes: stay on skills and spot loaded phrasing.</p></Link>
        </div>
      </Oval>
      <section className="wrap grid items-center gap-12 py-12 md:grid-cols-2">
        <div>
          <h2>Draft job posts that are worth publishing</h2>
          <p className="my-5">Leave vague, off-key AI text behind. Each draft is run through the same language checks as your own writing, so you see anything questionable before it goes out.</p>
          <Checks color={O} items={["Structured prompts built for job posts, not open-ended chat", "Every draft scanned for loaded and exclusionary phrasing", "Your brand rules applied to tone and preferred terms", "Designed to help you reach qualified, varied applicant pools"]} />
          <Link href="/signup" className="btn btn-pink mt-8">Create account</Link>
        </div>
        <VerifiedDraft />
      </section>
      <Ribbon from="#f4505f" to="#f66a3c" />
      <section className="py-14">
        <Head title="The intelligence behind every post"><p>Generative drafting, automated language analysis and measurable quality in one workflow.</p></Head>
        <IconCols color={O} items={[
          { icon: Gauge, title: "Muse Score", text: "Every email, post and page gets a score out of 100 from transparent rules, with each deduction explained." },
          { icon: LineChart, title: "Age appeal graph", text: "See which phrases may tilt toward some age groups, so your message can speak to all of them." },
          { icon: Scale, title: "Gender meter", text: "A tally of gender-coded words shows which way your wording leans and how to even it out." },
          { icon: Lightbulb, title: "Custom brand guidance", text: "Program your own rules. Prefer “teammate” over “employee”? Add it once and everyone sees it." },
          { icon: Wrench, title: "Tools to stay organized", text: "Keep one tidy library of posts, with statuses and search, so good work gets reused." },
          { icon: Sparkles, title: "Write it with Muse AI", text: "Add a few details for a first draft, then polish it and send it." },
        ]} />
      </section>
      <Oval bg={grad} bottom="none" className="text-white"><CTA title="Cut the bias and build remarkable teams" btnClass="btn-white" /></Oval>
    </>
  );
}

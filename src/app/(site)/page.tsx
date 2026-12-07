import Link from "next/link";
import { CTA, Head, Oval, Ribbon, Split } from "@/components/site/blocks";
import { ActionTip, AgeTip, FeedbackPrompt, HeroCollage, InterviewModal, DraftModal } from "@/components/site/mocks";

const STATS = [
  ["Analyze", "every job post, note and review for bias, risk and weak language"],
  ["Draft", "job posts, interview guides and feedback from the facts your team supplies"],
  ["Structure", "interview evidence into one comparable record for every candidate"],
  ["Score", "content from 0 to 100 against transparent rules and your own standards"],
];

export default function Home() {
  return (
    <>
      <Link href="/products/interviews" className="block bg-[#2e1f3f] px-4 py-2.5 text-center text-sm font-bold text-white">
        <span className="mr-2 text-[#d66bff]">NOW INTRODUCING!</span>Interview Intelligence turns every interview into structured, comparable evidence
      </Link>
      <Oval bg="linear-gradient(#ffd0ee, #f9ccf6 55%, #f3c6ff)" top="none" bottom="cut" className="!pt-14 md:!pt-44">
        <div className="wrap grid items-center gap-12 md:grid-cols-2 md:pb-10">
          <div className="rise max-w-[480px] text-center md:text-left">
            <h1>The AI platform for hiring and performance decisions</h1>
            <p className="lead mt-5">ManagerMuse AI analyzes your talent communication, drafts it, flags risk before it ships and organizes interview evidence, so your teams hire faster and decide with confidence.</p>
            <div className="mt-8 flex justify-center gap-4 md:justify-start">
              <Link href="/login" className="btn btn-outline">Sign in</Link>
              <Link href="/signup" className="btn">Sign up</Link>
            </div>
          </div>
          <HeroCollage />
        </div>
      </Oval>

      <section className="py-16 md:py-24">
        <Head eyebrow="One AI engine" title="Three revenue-critical workflows, one intelligence layer">
          <p className="lead">Open roles cost revenue. Poor hires and unclear reviews cost more. ManagerMuse applies one AI engine and one set of standards to recruiting, interviews and performance.</p>
          <p className="lead">Your organization gets the same analysis, the same rules and the same audit-ready record across every team.</p>
        </Head>
      </section>

      <Split big flip visualFirst eyebrow="Recruiting" title="Fill roles faster with content that converts" text={<p>The AI drafts job posts and outreach from your inputs, analyzes every phrase for exclusionary or off-brand language and shows the fix before anything is published.</p>} visual={<DraftModal />} />
      <Split big flip visualFirst eyebrow="Interview intelligence - new!" title="Make hiring decisions on evidence" text={<p>The AI builds a question guide from each role, turns notes and transcripts into a structured summary and puts every candidate on the same scorecard. Your leaders make the call.</p>} visual={<InterviewModal />} />
      <Split big flip visualFirst eyebrow="Feedback" title="Raise performance across every manager" text={<p>The AI analyzes reviews as they are written, flags legal and retention risk and rewrites vague comments into specific next steps.</p>} visual={<FeedbackPrompt />} />

      <Ribbon from="#ffd9b8" to="#ffc4dc" flip />

      <section className="py-14">
        <Head eyebrow="The ManagerMuse engine" title="AI at the core, accountable by design">
          <p className="lead">Generative AI does the drafting and synthesis. A deterministic rules engine verifies the result, so every flag has a stated reason.</p>
        </Head>
        <div className="mx-auto mt-12 grid max-w-[540px] grid-cols-2 px-5">
          {STATS.map(([n, t], i) => (
            <div key={n} className={`px-4 py-8 text-center md:px-8 ${i % 2 ? "" : "border-r border-gray-400"} ${i < 2 ? "border-b border-gray-400" : ""}`}>
              <h3 className="!text-[30px]">{n}</h3><p className="mt-3">{t}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center"><Link href="/signup" className="btn">Sign up</Link></p>
      </section>

      <Oval bg="linear-gradient(#ffd0ee, #f3c6ff 45%, #d4f1ff)">
        <Split big flip eyebrow="Talent transformation" title={<>Reports describe.<br />Action drives results.</>} text={<p>ManagerMuse puts analysis inside the draft, where recruiters and managers act on it, then reports quality and risk trends to leadership.</p>} visual={<AgeTip />} />
        <Split big eyebrow="Designed for managers" title="Replace one-off training with continuous coaching" text={<p>Every draft becomes a coaching moment. Standards reach each manager at the point of decision, at the speed your business moves.</p>} visual={<ActionTip />} />
      </Oval>


      <Ribbon from="#c9f7f2" to="#c9f0ff" />
      <section className="pb-20 pt-6">
        <CTA title="Build the workforce that wins your market" text="Start a 14-day trial with your team. No card required." />
      </section>

    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { Zap, Users, ListChecks, ExternalLink, MessageSquareX, Sprout, LineChart, Heart } from "lucide-react";
import { CTA, FAQ, Head, IconCols, Oval, Ribbon, Split, type Item } from "@/components/site/blocks";
import { AppealList, AgeTip, FixTip, InterviewModal, Outreach, PersonForm, RejectionNotes, RiskTip, SayMenu, VerifiedDraft } from "@/components/site/mocks";

type Row = { title: string; text: string; link: [string, string]; visual: React.ReactNode };
type S = {
  faq: [string, string][]; cta: string;
  title: string; accent: string; btn: string; soft: [string, string]; ribbon: [string, string]; eyebrow: string; h1: string; sub: string; hero: React.ReactNode;
  benefitsTitle: string; benefits: Item[]; rowsEyebrow: string; rowsTitle: string; rows: Row[];
  band?: { title: string; text: string; link: [string, string]; visual: React.ReactNode };
};
const pricingFaq: [string, string] = ["How does pricing work?", "Three monthly plans: Starter $47, Plus $57 and Pro $97. Each includes a different monthly allowance of AI actions. See the pricing page."];
const setupFaq: [string, string] = ["How long does it take to get started?", "You can create an account and write your first guided draft the same day. Team rollout depends on how many brand rules and people you want to set up."];

const DATA: Record<string, S> = {
  "talent-management": {
    title: "Talent management", accent: "#17a890", btn: "btn-teal", soft: ["#fff", "#d5fbf3"], ribbon: ["#d3f5fb", "#c9ecfb"], eyebrow: "For talent management",
    h1: "Raise manager performance without another training program", sub: "ManagerMuse AI analyzes every review as it is written, flags risk and drafts the next step, so your standards apply to every manager.", hero: <FixTip />,
    benefitsTitle: "Made for teams that run on trust",
    benefits: [{ icon: ExternalLink, title: "Support every manager at once", text: "Each manager gets a feedback coach with real-time help on the draft in front of them." }, { icon: MessageSquareX, title: "Retire lazy labels", text: "Words like “abrasive” or “nice” rarely help anyone improve. Catch them and ask for examples." }, { icon: Sprout, title: "Rebuild trust, lift performance", text: "Clear, actionable feedback shows people what to do next and that someone noticed." }],
    rowsEyebrow: "Manager enablement that scales", rowsTitle: "Consistent feedback, consistently better managers",
    rows: [{ title: "Raise the quality of all feedback", text: "From a quick note to a formal review, the same coaching applies.", link: ["Learn about Muse Feedback", "/products/feedback"], visual: <PersonForm /> }, { title: "Head off risks before they ship", text: "Inappropriate or potentially unlawful remarks are highlighted so managers can remove or reword them.", link: ["Learn about Muse Feedback", "/products/feedback"], visual: <RiskTip /> }, { title: "Give managers time back", text: "Notes stay organized by person, and AI drafting shortens the slowest part.", link: ["Learn about ManagerMuse AI", "/ai"], visual: <SayMenu /> }],
    band: { title: "Close skill gaps sooner", text: "When coaching shows you a missing skill, draft an inclusive, on-brand job post for it in minutes.", link: ["Learn about Muse Recruiting", "/products/recruiting"], visual: <VerifiedDraft /> },
    faq: [["How is this different from the writing help bundled in other HR software?", "ManagerMuse shows exactly which phrases were flagged and why, applies your own rules, and keeps a history per person."], setupFaq, pricingFaq], cta: "Make every manager a performance driver",
  },
  "talent-acquisition": {
    title: "Talent acquisition", accent: "#ff7fcb", btn: "btn-crimson", soft: ["#fff", "#ffc5e8"], ribbon: ["#ffcbd8", "#ffd8c4"], eyebrow: "For talent acquisition",
    h1: "Win the candidates your competitors want", sub: "ManagerMuse AI drafts and analyzes every post and message, so your talent team moves faster and your employer brand stays sharp.", hero: <AppealList />,
    benefitsTitle: "Win strong talent and save time",
    benefits: [{ icon: Users, title: "Widen your pipeline", text: "Write inviting recruiting content that does not turn qualified people away." }, { icon: Zap, title: "Recruit more efficiently", text: "Let focused AI take the repetitive drafting so roles fill sooner." }, { icon: ListChecks, title: "Lift the candidate experience", text: "Hold one high standard across every message a candidate receives." }],
    rowsEyebrow: "Your team’s writing toolkit", rowsTitle: "Replace forgettable recruiting content at scale",
    rows: [{ title: "Stand apart from the sameness", text: "Hiring teams can produce distinct, effective posts, sourcing emails and social copy.", link: ["Learn about Muse Recruiting", "/products/recruiting"], visual: <Outreach /> }, { title: "Tune for appeal and inclusion", text: "The Muse Score, age graph and gender meter show where to make the content more engaging.", link: ["Learn about Muse Recruiting", "/products/recruiting"], visual: <AgeTip /> }, { title: "Use AI with a clear brief", text: "Generate recruiting copy from the facts you supply, then check it with the same rules.", link: ["Learn about ManagerMuse AI", "/ai"], visual: <VerifiedDraft /> }],
    band: { title: "Keep the people you hire", text: "Replace “culture fit” hunches with fair evaluation, and give each new hire guidance that helps them settle and grow.", link: ["Learn about Muse Feedback", "/products/feedback"], visual: <FixTip /> },
    faq: [["How is this different from the free suggestions in my applicant tracker?", "You get a documented score, visible reasons for every flag, your own brand rules and a shared library."], setupFaq, pricingFaq], cta: "Make a strong first impression on top candidates",
  },
  "interview-feedback": {
    title: "Interview feedback", accent: "#7fd8ff", btn: "btn-cyan", soft: ["#fff", "#cdf0ff"], ribbon: ["#7fd8ff", "#d4f2ff"], eyebrow: "Interview feedback",
    h1: "Replace hiring instinct with structured evidence", sub: "ManagerMuse AI builds the interview plan and synthesizes what was said, so leaders compare candidates on the same criteria.", hero: <InterviewModal />,
    benefitsTitle: "Here for hires that work out",
    benefits: [{ icon: LineChart, title: "Judge skills, not impressions", text: "Vague notes lead to weak decisions. Structure keeps each assessment tied to the role." }, { icon: Heart, title: "Help hiring managers interview well", text: "Most managers are not recruiters. Good questions and prompts carry them through." }, { icon: Sprout, title: "Hire well, lose fewer people", text: "People matched to the work tend to do better, engage more and stay." }],
    rowsEyebrow: "Structured hiring", rowsTitle: "Sharper hiring, stronger teams",
    rows: [{ title: "Capture feedback while it is fresh", text: "Swap gut calls for documented notes that link back to the skills in the job post.", link: ["Learn about Interview Intelligence", "/products/interviews"], visual: <InterviewModal /> }, { title: "Keep the runners-up in view", text: "Good records help excellent candidates get reconsidered instead of starting over.", link: ["Learn about Muse Feedback", "/products/feedback"], visual: <RejectionNotes /> }, { title: "Back hiring teams as they write", text: "Live guidance helps managers communicate clearly without queuing for HR partners.", link: ["Learn about ManagerMuse AI", "/ai"], visual: <RiskTip /> }],
    faq: [["How does ManagerMuse improve interview feedback?", "It supplies role-based questions, a consistent scorecard and checks on the wording of notes."], ["How are bias and invented details handled?", "AI is told to use only the material provided and its output is re-scanned. It can still be wrong, so review it against your notes."], setupFaq, pricingFaq], cta: "Make every manager a performance driver",
  },
};

export function generateStaticParams() { return Object.keys(DATA).map((slug) => ({ slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { return { title: DATA[(await params).slug]?.title }; }

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const s = DATA[(await params).slug];
  if (!s) notFound();
  return (
    <>
      <Oval bg={`linear-gradient(${s.soft[0]},${s.soft[1]})`} top="none" bottom="cut" className="!pt-14">
        <div className="wrap grid items-center gap-12 md:grid-cols-2">
          <div className="rise max-w-[420px]"><p className="eyebrow">{s.eyebrow}</p><h1>{s.h1}</h1><p className="mt-4">{s.sub}</p><Link href="/signup" className={`btn mt-7 ${s.btn}`}>Sign up</Link></div>
          <div>{s.hero}</div>
        </div>
      </Oval>
      <section className="py-14"><Head title={s.benefitsTitle} /><IconCols color={s.accent} items={s.benefits} /></section>
      <Ribbon from={s.ribbon[0]} to={s.ribbon[1]} flip />
      <section className="py-10">
        <div className="wrap"><p className="eyebrow">{s.rowsEyebrow}</p><h2>{s.rowsTitle}</h2></div>
        {s.rows.map((r, i) => <Split key={r.title} flip={i % 2 === 1} title={r.title} text={<p>{r.text}</p>} visual={r.visual} />)}
      </section>
      {s.band && <Oval bg={`linear-gradient(${s.soft[1]},${s.ribbon[1]})`}><Split big flip title={s.band.title} text={<p>{s.band.text}</p>} visual={s.band.visual} /></Oval>}
      <FAQ items={s.faq} />
      <Oval bg={`linear-gradient(${s.soft[1]},#fff)`} bottom="none"><CTA title={s.cta} btnClass={s.btn} /></Oval>
    </>
  );
}

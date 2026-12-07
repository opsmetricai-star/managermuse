import Link from "next/link";
import { ListChecks, FileText, Users, ClipboardList, Upload, Sparkles, Scale, Star, FolderOpen } from "lucide-react";
import { Checks, CTA, FAQ, Head, IconCols, Oval, Ribbon } from "@/components/site/blocks";
import { HeroCollage, InterviewModal } from "@/components/site/mocks";

export const metadata = { title: "Interview Intelligence" };
const V = "#9b2fe0";
export default function Page() {
  return (
    <>
      <section className="pt-14 md:pt-20">
        <Head eyebrow="Interview Intelligence" title={<span className="text-[1.1em]">AI interview intelligence for confident hiring decisions</span>}><p>ManagerMuse AI generates the question guide, synthesizes notes and transcripts and puts every candidate on one scorecard, cutting debrief time and mis-hire risk.</p></Head>
        <p className="mt-8 text-center"><Link href="/signup" className="btn">Sign up</Link></p>
        <div className="mx-auto mt-14 max-w-[480px] px-5"><HeroCollage /></div>
      </section>
      <Ribbon from="#b30bdb" to="#00bdff" />
      <section className="pb-20 pt-6"><Head title="Consistent interviews at any scale" /><IconCols color={V} items={[
        { icon: ListChecks, title: "Ask what matters", text: "Questions and follow-ups are generated from the skills in your job description." },
        { icon: FileText, title: "Keep the evidence", text: "Notes and transcript files stay with the candidate, not in someone’s notebook." },
        { icon: Users, title: "Compare fairly", text: "Everyone is rated on the same criteria, side by side." },
      ]} /></section>
      <Oval bg="linear-gradient(115deg,#7a2ff0,#b30bdb)" className="text-white">
        <Head title="From job description to debrief"><p>One thread connects preparation, the conversation and the decision.</p></Head>
        <div className="wrap mt-12 grid gap-8 md:grid-cols-3">{[["Prepare", "Create a role, choose its competencies and generate a structured guide."], ["Capture", "Type notes or upload a text transcript for each candidate."], ["Decide", "Review an AI summary, add your own ratings and compare."]].map(([t, d]) => <div key={t} className="glass lift"><h3 className="mb-3">{t}</h3><p>{d}</p></div>)}</div>
      </Oval>
      <section className="wrap grid items-center gap-12 py-12 md:grid-cols-2">
        <div><h2>Summaries that point back to what was said</h2><p className="my-5">AI organizes the material into strengths, observations and open questions. It does not rank people or make the call.</p><Checks color={V} items={["Evidence listed per competency", "Gaps flagged so the next round can cover them", "Interviewer ratings stay separate from AI text", "Human decision recorded with the reason"]} /></div>
        <InterviewModal />
      </section>
      <Ribbon from="#00bdff" to="#b30bdb" flip />
      <section className="py-10"><Head title="Everything an interview loop needs" /><IconCols color={V} items={[
        { icon: ClipboardList, title: "Question guides", text: "Behavioral questions with follow-ups and what a strong answer includes." },
        { icon: Upload, title: "Transcript upload", text: "Attach plain-text transcripts to private storage. Audio transcription is not included." },
        { icon: Sparkles, title: "AI summary", text: "A structured digest you can check against the source." },
        { icon: Scale, title: "Language checks", text: "Notes are scanned for comments that should not influence a decision." },
        { icon: Star, title: "Scorecards", text: "Rate each competency and let the average be computed the same way for all." },
        { icon: FolderOpen, title: "Candidate record", text: "A tidy history of every interview and recommendation." },
      ]} /></section>
      <FAQ items={[["Does ManagerMuse record or join calls?", "No. You add notes or a text transcript yourself. Follow your local consent rules if you record elsewhere."], ["Does the AI decide who gets hired?", "No. It summarizes what you provide. Ratings and decisions are entered by people."], ["Which files can I upload?", "Plain text, Markdown, VTT and SRT files up to 1 MB."]]} />
      <Oval bg="linear-gradient(#f6e6ff,#fff)" bottom="none"><CTA title="Hire on evidence, at scale" /></Oval>
    </>
  );
}

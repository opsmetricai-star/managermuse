import Link from "next/link";
import { Pencil, MessageSquarePlus, Sparkles, Search, Gauge, FolderOpen } from "lucide-react";
import { Checks, CTA, Head, IconCols, Oval, Ribbon } from "@/components/site/blocks";
import { Carousel } from "@/components/site/carousel";
import { Tip } from "@/components/site/mocks";
import { FEEDBACK_TOOLS } from "@/content/features";
export const metadata = { title: "Start your free trial" };

const SLIDES: [string, string, string, string][] = [
  ["#6fa800", "Make it actionable", "Specific examples and a next step give people a real chance to succeed. You will see when they are missing.", "Alex is not good at leading meetings."],
  ["#ff8a00", "Keep it relevant", "Comments about personality rarely help. Point to the work and its effect.", "Alex can be abrasive."],
  ["#c81e45", "Remove what does not belong", "References to family, age or appearance are flagged for removal.", "Since the new baby, Alex is distracted."],
  ["#0092cc", "Be direct", "Hedging hides the message. Say it plainly and kindly.", "I just wanted to say maybe the report was late."],
  ["#b30bdb", "Use your own rules", "Add phrases your workspace prefers and everyone sees the same guidance.", "Our employees did well."],
];

export default function Page() {
  const grad = "linear-gradient(115deg,#00b5f5,#1dbaa5)";
  return (<>
    <section className="pt-14"><Head eyebrow="Muse Feedback" title={<span className="text-[#00bdff]">Start your free trial</span>}><p>Finding it hard to write good feedback? Most people do. Try ManagerMuse on your next note.</p></Head><p className="mt-8 text-center"><Link href="/signup" className="btn btn-cyan">Create account</Link></p><div className="mb-12" /></section>
    <Oval bg={grad} className="text-white"><Head title="This is what clearer feedback looks like"><p>See where your feedback is clear, and where it needs work.</p></Head>
      <div className="mt-10"><Carousel light slides={SLIDES.map(([c, t, d, s]) => <div key={t} className="card mx-auto grid w-full max-w-[690px] overflow-hidden text-ink md:grid-cols-2"><div className="border-r p-8"><Tip color={c} kicker={t}>Read the highlighted sentence.</Tip><p className="mt-4 text-lg"><span className="hl" style={{ background: `${c}33` }}>{s}</span></p></div><div className="p-8"><b style={{ color: c }}>{t}</b><p className="mt-2">{d}</p></div></div>)} /></div>
    </Oval>
    <Oval bg="linear-gradient(#fff,#d9fbf5)" top="none" className="!pt-10"><Head title="From quick notes to annual reviews, including your own" /><div className="mx-auto mt-8 grid max-w-[420px] gap-6 px-5 font-bold sm:grid-cols-2"><Checks color="#17bfa8" items={["Interview feedback", "Everyday feedback", "Performance reviews"]} /><Checks color="#17bfa8" items={["Self assessments", "Peer feedback", "Upward feedback"]} /></div></Oval>
    <section className="py-10"><Head title="How it works" /><IconCols color="#17bfa8" items={FEEDBACK_TOOLS.map((f, i) => ({ ...f, icon: [Pencil, MessageSquarePlus, Sparkles, Search, Gauge, FolderOpen][i] }))} /></section>
    <Ribbon from="#00bdf2" to="#1dbfa8" flip />
    <section className="py-10"><div><CTA title={<>Start your 14-day free trial <span className="text-[#00bdff]">today</span></>} btnClass="btn-cyan" /></div></section>
  </>);
}

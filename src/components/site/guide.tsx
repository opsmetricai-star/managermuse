import Link from "next/link";
import { Timer, Zap, CalendarCheck, Handshake, Heart, NotebookText, GraduationCap, BarChart3, Users, RefreshCw } from "lucide-react";
import { Head, Oval, Ribbon, SubNav } from "./blocks";

export type Guide = {
  product: string; accent: string; soft: [string, string]; ribbon: [string, string]; btn: string; intro: string;
  phases: { name: string; when: string; why: string[]; how: string[] }[]; onboarding: string; buyerIntro: string;
  cards: [string, string][]; roi: [string, string, string][]; roiIntro: string; quote: string;
};
export function BuyersGuide({ g }: { g: Guide }) {
  const tabs = [["Timeline and onboarding", "#timeline"], ["What to expect as a buyer", "#buyer"], ["What to expect as a project owner", "#owner"], ["Return on investment", "#roi"]].map(([label, href]) => ({ label, href }));
  const own: [typeof Heart, string][] = [[Heart, "A defined rollout plan with clear owners"], [NotebookText, "Step-by-step articles in the support center"], [GraduationCap, "Muse Academy lessons for your writers"], [BarChart3, "Usage and quality reports in your workspace"], [Users, "Role-based access for every seat"], [RefreshCw, "Notes on new features as they ship"]];
  return (
    <>
      <SubNav items={tabs} color={g.accent} />
      <Oval bg={`linear-gradient(${g.soft[0]},${g.soft[1]})`} top="none" className="!pt-14">
        <div className="narrow text-center"><h1>A buyer’s guide to {g.product}</h1><p className="mt-5">{g.intro}</p><p className="mt-3">Here is what a typical rollout looks like and what you can expect along the way.</p><Link href="/signup" className={`btn mt-7 ${g.btn}`}>Sign up</Link></div>
      </Oval>
      <section id="timeline" className="scroll-mt-32 py-12">
        <Head title="Anticipated timeline"><p>Three plain phases take you from signup to everyday use.</p></Head>
        <div className="relative mx-auto mt-10 flex max-w-[420px] justify-between px-3">
          <div className="absolute inset-x-12 top-[6px] border-t-2 border-dashed" style={{ borderColor: g.accent }} />
          {g.phases.map((p) => <div key={p.name} className="relative text-center"><span className="mx-auto block size-3.5 rounded-full" style={{ background: g.accent }} /><p className="mt-2 text-xs font-bold uppercase" style={{ color: g.accent }}>{p.when}</p><b className="font-display text-lg">{p.name}</b></div>)}
        </div>
      </section>
      <Ribbon from={g.ribbon[0]} to={g.ribbon[1]} />
      <section className="py-10">
        <Head title="Onboarding phases"><p>{g.onboarding}</p></Head>
        <div className="mx-auto mt-10 grid max-w-[800px] grid-cols-2 px-5 md:grid-cols-4">{([[Timer, "Have little spare time"], [Zap, "Need to show impact quickly"], [CalendarCheck, "Like clear milestones"], [Handshake, "Want help getting it right"]] as const).map(([I, t]) => <div key={t} className="border-r px-5 py-6 text-center last:border-0" style={{ borderColor: g.accent }}><I className="mx-auto mb-3" style={{ color: g.accent }} />{t}</div>)}</div>
        <div className="mx-auto mt-12 max-w-[900px] px-5">{g.phases.map((p) => (
          <div key={p.name} className="grid gap-4 md:grid-cols-[180px_1fr]">
            <h3 className="md:text-right">{p.name}</h3>
            <div className="relative border-l-2 border-dashed pb-12 pl-9" style={{ borderColor: g.accent }}><span className="absolute -left-[7px] top-1.5 size-3 rounded-full" style={{ background: g.accent }} />
              <h4>Why we do it</h4><ul className="mb-6 mt-3 list-disc space-y-1 pl-5">{p.why.map((x) => <li key={x}>{x}</li>)}</ul>
              <h4>How we do it</h4><ul className="mt-3 list-disc space-y-1 pl-5">{p.how.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>))}</div>
      </section>
      <Oval id="buyer" bg={`linear-gradient(${g.soft[1]},${g.ribbon[1]})`} className="scroll-mt-32">
        <Head title="What to expect as a buyer"><p>{g.buyerIntro}</p></Head>
        <div className="wrap mt-10 grid gap-8 md:grid-cols-3">{g.cards.map(([t, d]) => <div key={t} className="card p-7"><h3 className="mb-4 !text-lg">{t}</h3><p>{d}</p></div>)}</div>
      </Oval>
      <section id="owner" className="scroll-mt-32 py-12">
        <Head title="What to expect as a project owner"><p>You are not left to work it out alone. These help you make the most of the rollout.</p></Head>
        <div className="mx-auto mt-10 grid max-w-[860px] px-5 sm:grid-cols-3">{own.map(([I, t], i) => <div key={t} className={`px-6 py-8 text-center ${i % 3 < 2 ? "sm:border-r" : ""} ${i < 3 ? "border-b" : ""}`} style={{ borderColor: g.accent }}><I className="mx-auto mb-4" size={32} style={{ color: g.accent }} />{t}</div>)}</div>
      </section>
      <Ribbon from={g.ribbon[1]} to={g.ribbon[0]} flip />
      <section id="roi" className="wrap scroll-mt-32 py-10"><h2>Return on investment</h2><p className="mt-4 max-w-2xl">{g.roiIntro}</p>
        <div className="mt-10 grid gap-9 md:grid-cols-3">{g.roi.map(([t, d, m]) => <div key={t}><h3 className="mb-4 !text-lg">{t}</h3><p>{d}</p><p className="mt-4"><b style={{ color: g.accent }}>What to measure: </b>{m}</p></div>)}</div>
      </section>
    </>
  );
}

import { MousePointer2, Sparkles } from "lucide-react";
import { Logo } from "./logo";

/** Original product illustrations recreating the reference's mockup compositions. */
export function Person({ bg = "#cfe8f3", shirt = "#3a6ea5", skin = "#c98d6b", hair = "#2d211c", className = "" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="100" height="100" fill={bg} />
      <path d="M16 100c2-25 17-33 34-33s32 8 34 33z" fill={shirt} />
      <rect x="43" y="55" width="14" height="16" rx="6" fill={skin} />
      <circle cx="50" cy="41" r="19" fill={skin} />
      <path d="M30 40c-2-30 42-30 40 0-3-8-10-12-12-14-6 8-18 11-28 14z" fill={hair} />
      <circle cx="43" cy="42" r="2" fill="#222" /><circle cx="57" cy="42" r="2" fill="#222" />
      <path d="M43 50q7 6 14 0" stroke="#7a3b33" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

const Lines = ({ n = 3 }: { n?: number }) => <div className="space-y-1.5">{Array.from({ length: n }, (_, i) => <div key={i} className="h-1.5 rounded bg-gray-200" style={{ width: `${95 - ((i * 23) % 40)}%` }} />)}</div>;

export function HeroCollage() {
  return (
    <div className="float relative mx-auto h-[340px] w-full max-w-[400px] text-[10px]" aria-hidden>
      <div className="card absolute left-0 top-9 w-40 space-y-2 p-3 opacity-60"><b>Priya Raman</b><Lines /></div>
      <div className="card absolute right-0 top-0 h-[335px] w-[200px] overflow-hidden">
        <div className="flex gap-5 border-b bg-gray-50 px-4 py-2.5 font-bold"><span className="border-b-2 border-blue-500 text-blue-600">Transcript</span><span>Notes</span></div>
        <div className="relative mx-2 mt-2"><Person className="h-28 w-full rounded" /><div className="absolute inset-x-0 bottom-2 flex justify-center gap-2">{["#555", "#555", "#e11", "#555"].map((c, i) => <span key={i} className="size-4 rounded-full" style={{ background: c }} />)}</div></div>
        <div className="space-y-3 p-3"><b className="text-blue-600">Dana Okafor:</b><Lines /><b className="text-teal-600">Sam Ortiz:</b><Lines n={4} /></div>
      </div>
      <div className="card absolute left-14 top-16 w-40 space-y-2 p-3"><b>Dana Okafor</b><p className="text-gray-400">6 years in lifecycle marketing</p><Lines /></div>
      <div className="absolute left-[90px] top-[143px] flex h-6 w-36 items-center gap-[2px] rounded-full border border-blue-200 bg-blue-50 px-3">{Array.from({ length: 30 }, (_, i) => <span key={i} className="w-[2px] bg-teal-400" style={{ height: 4 + ((i * 7) % 13) }} />)}</div>
      <div className="card absolute bottom-0 left-0 w-[240px] space-y-2 p-4">
        <p className="text-xs font-bold">Summary &amp; Analysis</p>
        <p><b>Interview strengths:</b> Launch ownership, B2B marketing, budget planning</p>
        <p><b>Observations:</b> Proactive problem solver, data-led, clear communicator</p>
        <p><b>Thing to consider:</b> Limited people leadership</p>
      </div>
      <span className="absolute bottom-3 right-8 rounded-full bg-blue-600 px-4 py-1.5 font-bold text-white shadow">Compare candidates</span>
    </div>
  );
}

export function Window({ children, dim = false, className = "" }: { children: React.ReactNode; dim?: boolean; className?: string }) {
  return (
    <div className={`card overflow-hidden ${className}`}>
      <div className="flex gap-1.5 bg-[#c9c7c9] px-3 py-2">{[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-[#777]" />)}</div>
      <div className="flex items-center gap-4 px-4 pt-3 text-[11px] text-gray-500"><Logo size={18} text={14} /><span className="hidden sm:inline">New · Import · History · Help</span></div>
      <div className={`relative p-5 ${dim ? "mt-2 bg-[#6d6b6d]" : ""}`}>{children}</div>
    </div>
  );
}

const Fake = ({ children, w = "" }: { children: React.ReactNode; w?: string }) => <div className={`rounded border px-2 py-1.5 text-gray-400 ${w}`}>{children}</div>;

export function DraftModal() {
  return (
    <Window dim>
      <div className="mx-auto max-w-[300px] space-y-2 rounded bg-white p-4 text-[11px] shadow-xl">
        <p className="flex items-center gap-2 text-sm"><Sparkles size={16} className="text-cyan-500" />Let’s draft a job post</p>
        <Fake>Software Engineer</Fake><Fake><span className="text-magenta">Choose role type</span></Fake><Fake><span className="text-magenta">Choose location</span></Fake>
        <p className="font-bold">Anything else to include?</p><div className="h-20 rounded border border-teal-400 p-2 text-gray-300">Rough notes are fine.</div>
        <div className="flex justify-end gap-2"><span className="rounded bg-cyan-500 px-3 py-1.5 font-bold text-white">Write a first draft for me</span><span className="rounded border px-3 py-1.5">Cancel</span></div>
      </div>
    </Window>
  );
}

export function FeedbackPrompt() {
  return (
    <Window>
      <div className="relative h-52 pt-8 text-center">
        <p className="font-display text-2xl font-bold">What feedback do you have for Alex?</p>
        <div className="mx-auto mt-5 flex max-w-[270px] items-center justify-between rounded-md border-2 border-cyan-400 p-1 pl-3 text-xs text-gray-400">Don’t worry about wording.<span className="rounded bg-cyan-500 px-4 py-1 font-bold text-white">Next</span></div>
        <div className="mt-3 flex justify-center gap-2 text-[11px] font-bold text-white"><span className="rounded bg-teal-500 px-3 py-1">Guide me with prompts</span><span className="rounded bg-teal-500 px-3 py-1">Blank page</span></div>
        <MousePointer2 className="absolute left-[40%] top-36 fill-white" size={22} />
      </div>
      <svg className="absolute inset-x-0 bottom-0 h-16 w-full" viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 40C100 -5 260 5 400 35V60H0Z" fill="#14b3ba" /></svg>
    </Window>
  );
}

export function InterviewModal() {
  return (
    <Window dim>
      <div className="mx-auto max-w-[330px] space-y-2 rounded bg-white p-4 text-[11px] shadow-xl">
        <p className="font-display text-lg font-bold">Let’s draft interview feedback</p>
        <div className="grid grid-cols-2 gap-2"><Fake>First name</Fake><Fake>Last name</Fake></div>
        <Fake><span className="flex justify-between">Software Engineer II<b className="text-cyan-600">Choose a job post</b></span></Fake>
        <p className="font-bold">Did the candidate pass? <span className="text-magenta">(required)</span></p>
        <div className="grid grid-cols-4 gap-1.5 text-center">{["Definitely not", "No", "Yes", "Strong yes"].map((t, i) => <span key={t} className={`rounded border py-1 ${i === 3 ? "bg-lime-600 text-white" : ""}`}>{t}</span>)}</div>
        <div className="h-20 rounded border p-2 text-gray-400">Walked through a systems design clearly and tested assumptions early.</div>
        <div className="flex justify-end"><span className="rounded bg-cyan-500 px-3 py-1.5 font-bold text-white">Write a first draft for me</span></div>
      </div>
    </Window>
  );
}

export function VerifiedDraft() {
  return (
    <div className="card relative overflow-hidden bg-[#7d7b7d] p-6 text-[11px]">
      <p className="mb-24 text-[#ddd]">Brightpath is looking for a proactive Software Engineer to join our team. You will build, test and document services used by thousands of people.</p>
      <div className="absolute inset-x-[10%] top-[18%] overflow-hidden rounded bg-white shadow-xl">
        <p className="flex items-center gap-2 px-4 py-3 text-sm"><Sparkles size={16} className="text-cyan-500" />Here’s a good first draft</p>
        <p className="bg-gradient-to-r from-lime-500 to-cyan-500 px-4 py-2 font-bold text-white">Muse checked. No flagged phrases in this draft.</p>
        <div className="flex justify-end p-3"><span className="rounded bg-cyan-500 px-3 py-1.5 font-bold text-white">Let’s check it out</span></div>
      </div>
      <p className="text-[#ddd]">• Collaborate on code reviews<br />• Improve reliability and performance<br />• Mentor newer engineers</p>
    </div>
  );
}

export function Tip({ color, kicker, title, children, button, className = "" }: { color: string; kicker?: string; title?: string; children: React.ReactNode; button?: string; className?: string }) {
  return (
    <div className={`rounded-md border-2 bg-white p-3 text-xs shadow-lg ${className}`} style={{ borderColor: color }}>
      {kicker && <p className="flex justify-between text-[10px] font-bold uppercase" style={{ color }}>{kicker}<span className="font-normal normal-case text-gray-400">Why?</span></p>}
      {title && <p className="my-1 text-[15px]">{title}</p>}
      <div className="text-gray-600">{children}</div>
      {button && <p className="mt-2 rounded py-1.5 text-center font-bold text-white" style={{ background: color }}>{button}</p>}
    </div>
  );
}

export function AgeTip() {
  return (
    <div className="card relative aspect-square overflow-hidden p-0 text-[clamp(15px,2vw,23px)] leading-[2.4] text-gray-600">
      <div className="whitespace-nowrap pt-2">
        <p><span className="hl hl-gray">a Software Engineer,</span> demonstrating except</p><p><span className="hl hl-lime">attention to detail.</span></p>
        <p>le progress across Java, Pyth</p><p>of software design and data str</p><p>le development and version co</p><p><span className="hl hl-yellow">ion skills</span> and the ability to</p>
        <p><span className="hl hl-violet">ratively</span> in a <span className="hl hl-yellow">team environment,</span> as well</p><p>t or design <span className="hl hl-gray">is a plus.</span></p>
      </div>
      <Tip color="#f5e94e" className="absolute left-[12%] top-[22%] w-[76%] !p-5 text-center !text-sm leading-normal">
        This phrase appeals to some age groups more than others.
        <div className="mt-5 flex justify-between border-t pt-2 text-gray-400">{["20s", "30s", "40s", "50s", "60s"].map((a, i) => <span key={a}>{i === 2 || i === 4 ? <b className="block text-lime-600">↑</b> : <span className="block">•</span>}{a}</span>)}</div>
      </Tip>
    </div>
  );
}

export function ActionTip() {
  return (
    <div className="card relative aspect-square overflow-hidden text-[clamp(15px,2vw,23px)] leading-[2.2] text-gray-500">
      <div className="whitespace-nowrap pt-2">
        <p>e Alex <span className="hl hl-orange">is standoffish</span> with some of the m</p><p>product leaders. At their core, they want to</p><p>they’re still learning what the team need.</p><p>shares help only when asked and when</p><p>this pattern was openly shared</p><p>gets stuck and unsure how to proceed</p><p>under pressure.</p>
        <p><span className="hl hl-lime">Most of the time, Alex avoids pushing back</span></p><p><span className="hl hl-lime">or asking for clarification.</span></p>
      </div>
      <Tip color="#85c902" kicker="Make it actionable" title="Suggest an action" button="Help me think of ideas" className="absolute left-[20%] top-[22%] w-[60%] !text-sm leading-normal">What could this person do differently next time? Name a habit to try.</Tip>
    </div>
  );
}

export function FixTip() {
  return (
    <div className="relative mx-auto min-h-[300px] max-w-[420px]">
      <div className="card w-[88%] p-8 text-[17px] leading-relaxed">Alex has consistently outperformed their peers, but is too <span className="hl hl-orange">opinionated.</span> It’s hard to work with someone who disagrees with <span className="hl hl-lime">every sentence.</span></div>
      <Tip color="#ff8a00" kicker="Keep it relevant" title="Personality" button="Let’s fix this sentence" className="float absolute bottom-0 right-0 w-56">This reads as a comment on personality rather than work.</Tip>
    </div>
  );
}

export function RiskTip() {
  return (
    <div className="card relative h-72 overflow-hidden p-6 text-2xl leading-loose text-gray-300">
      <p className="whitespace-nowrap">I noticed the call went less smoothly</p><p className="whitespace-nowrap">than hoped. The customer looked lost</p><p className="whitespace-nowrap">and you weren’t sure of their questions.</p><p className="whitespace-nowrap">I understand you may be tired, given</p><p className="whitespace-nowrap text-gray-400">you’re back as a new <span className="hl hl-pink text-ink">mom.</span></p>
      <Tip color="#c81e45" kicker="Inappropriate" title="Discriminatory" button="Let’s fix this sentence" className="absolute left-[26%] top-3 w-52 leading-normal">Parental status is never relevant to feedback and may create legal risk. Remove it.</Tip>
    </div>
  );
}

export function PersonForm() {
  return (
    <div className="card bg-[#5b6264] p-7">
      <div className="rounded-lg border-4 border-teal-400 bg-white p-5 text-xs">
        <p className="font-display text-xl font-bold">Who’s getting the feedback?</p><p className="mb-3 text-gray-500">Name, pronouns and title help us get the details right.</p>
        <div className="grid grid-cols-3 gap-2"><Fake>First name</Fake><Fake>Last name</Fake><Fake>they/them ▾</Fake></div>
        <div className="mt-2"><Fake>Job title</Fake></div>
        <p className="mt-3 text-right"><span className="rounded bg-teal-500 px-3 py-1.5 font-bold text-white">Add this person</span></p>
      </div>
    </div>
  );
}

export function SayMenu() {
  return (
    <div className="card relative h-64 overflow-hidden p-6 text-2xl leading-loose text-gray-200">
      {Array.from({ length: 5 }, (_, i) => <p key={i} className="whitespace-nowrap">they should be invited to client meetings and</p>)}
      <div className="absolute left-[14%] top-8 w-64 rounded border bg-white py-3 text-sm leading-normal text-ink shadow-lg">
        <p className="px-4 pb-2 text-xs font-bold uppercase">What do you need to say?</p>
        {["Celebrate something that went well", "Suggest a growth activity", "Stop a problematic behavior", "Turn rough thoughts into feedback"].map((t, i) => <p key={t} className={`px-4 py-1.5 ${i === 1 ? "bg-gray-100" : ""}`}>{t}</p>)}
      </div>
      <span className="absolute bottom-4 right-10 rounded-md bg-teal-800 px-5 py-2 text-sm font-bold text-white">Add more</span>
    </div>
  );
}

export function AppealList() {
  return (
    <div className="relative mx-auto max-w-[440px] pb-16 pt-6">
      <div className="card p-6 text-sm leading-8">
        <p><span className="hl hl-lime">We’d love to hear from you</span> if you:</p>
        <ul className="list-disc pl-5"><li>Bring a <span className="hl hl-lime">low ego</span> approach</li><li>Are <span className="hl hl-yellow">curious</span> about our customers</li><li><span className="hl hl-yellow">Thrive</span> in a <span className="hl hl-violet">collaborative, inclusive</span> environment</li><li>Are <span className="hl hl-yellow">thoughtful</span> in your work</li><li>Can learn in a <span className="hl hl-lime">fast-paced,</span> <span className="hl hl-blue">changing</span> setting</li></ul>
      </div>
      <Tip color="#b30bdb" className="float absolute right-6 top-0 w-40 text-center">This phrase tends to resonate with some groups more than others.</Tip>
      <Tip color="#85c902" className="absolute bottom-0 left-24 w-44 text-center">Phrases like this make your post appealing to more people.</Tip>
    </div>
  );
}

export function Outreach() {
  return (
    <div className="card overflow-hidden text-[11px]">
      <div className="bg-[#1d3f66] px-3 py-2 font-bold text-white">Recruiter inbox · New message</div>
      <div className="grid grid-cols-5 gap-3 p-4">
        <div className="col-span-2"><Person className="aspect-square w-full rounded" bg="#f2d9c4" shirt="#26364f" /><b className="mt-2 block">Mira Solano</b><p className="mb-2 text-gray-500">Media sourcing</p><Lines n={4} /></div>
        <div className="col-span-3 space-y-2 rounded border p-3"><p>Hi Mira,</p><p>Your work on <span className="hl hl-lime">community campaigns</span> stood out.</p><p><span className="hl hl-orange">We need a rockstar</span> who can own it.</p><Tip color="#ff8a00">This cliché may lower replies. Describe the work instead.</Tip><Lines n={4} /></div>
      </div>
    </div>
  );
}

export function RejectionNotes() {
  return (
    <div className="card p-6 text-sm">
      <p className="mb-3">Did the candidate pass the interview?</p>
      <div className="mb-6 flex gap-3">{["Definitely not", "No", "Yes"].map((t) => <span key={t} className={`rounded-md border px-4 py-2 ${t === "No" ? "border-pink-500 bg-pink-200" : ""}`}>{t}</span>)}</div>
      <p className="mb-2 text-gray-500">Interview notes</p>
      <p className="rounded-md border p-4 text-base">This candidate was excellent. The decision came down to industry experience. I would gladly consider them for a future role.</p>
    </div>
  );
}

export function EditorShot() {
  return (
    <Window>
      <div className="grid grid-cols-3 gap-4 text-[11px] leading-5">
        <div className="col-span-2"><p className="mb-2 font-display text-lg font-bold">Feedback for Alex</p><p>Alex is quiet with some senior partners. <span className="hl hl-lime">In the last two reviews they didn’t share their point of view</span> until asked directly, which delayed decisions.</p><p className="mt-2">This year they handled a great deal of ambiguity and shipped every milestone.</p></div>
        <div className="space-y-2"><p className="text-sm font-bold text-lime-600">Make it actionable</p><p className="text-gray-500">Give specific examples and a next step.</p>{[["Actionable", "hl-lime"], ["Clear", "hl-violet"], ["Direct", "hl-blue"], ["Relevant", "hl-orange"]].map(([t, c]) => <p key={t} className="flex justify-between">{t}<span className={`hl ${c}`}>2</span></p>)}</div>
      </div>
    </Window>
  );
}

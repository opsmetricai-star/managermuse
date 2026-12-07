import { CTA, Head, Oval, SubNav } from "@/components/site/blocks";
import { AI_TABS } from "@/content/ai";
export const metadata = { title: "AI data privacy" };
const BLOCKS: [string, string][] = [
  ["Privacy policy and data protection", "Our privacy policy describes what we collect and why. If you are subject to GDPR or similar law, review it with your advisor before adding personal data."],
  ["Processing and subprocessors", "The service relies on Supabase for database, sign-in and file storage, Google for AI processing, Stripe for payments and your chosen host. Review each provider’s terms."],
  ["Reducing risk", "Row level security separates workspaces. Feedback documents are visible only to their author. AI requests are sent from the server, only when you press an AI button."],
  ["Your team’s habits", "Include only what a task needs. Leave health, family and other sensitive details out of notes, transcripts and prompts."],
];
export default function Page() {
  return (<>
    <SubNav label="ManagerMuse AI" items={AI_TABS} active="/ai/data-privacy" />
    <div className="py-14"><Head eyebrow="ManagerMuse AI" title="How ManagerMuse handles data privacy" /></div>
    <Oval bg="linear-gradient(135deg,#0ab4ff,#7b45e6 60%,#a816df)" className="text-white"><div className="wrap grid gap-8 md:grid-cols-2">{BLOCKS.map(([t, d]) => <div key={t} className="glass"><h2 className="mb-3 !text-2xl">{t}</h2><p>{d}</p></div>)}</div></Oval>
    <div className="py-16"><CTA title="Adopt AI you can question" text="Deploy with a clear view of where your data goes." /></div>
  </>);
}

import { HelpCenter, type Topic } from "@/components/site/forms";
export const metadata = { title: "Support" };

const TOPICS: Topic[] = [
  { title: "Writing with Muse Recruiting", articles: [["Getting to know the Muse Score", "The score starts at 100. Flagged phrases and unmet checklist items subtract fixed amounts. The same text and rules always give the same number."], ["Understanding highlight colors", "Pink is inappropriate, violet is gender-coded, yellow is age-coded, orange is cliché or personality, lime is vague, blue is indirect and gray is your brand guidance."], ["Reading the age graph and gender meter", "Both are word-list heuristics. Use them as prompts to reread, not as measurements of real readers."]] },
  { title: "General information", articles: [["What is an AI action?", "One draft, rewrite, tone change, interview guide or interview summary. Language checks are unlimited."], ["Which languages are supported?", "Language checks currently cover English only."], ["How does content move in and out?", "Paste text into the editor or upload text transcripts, then copy the finished result into your systems."]] },
  { title: "Writing with Muse Feedback", articles: [["Who can see my feedback?", "Feedback documents are visible only to their author. People records are visible to their creator and workspace admins."], ["Using guided prompts", "Open a feedback document, answer the three questions, then add them to the text or ask AI to draft from them."], ["Changing the tone", "Use Warmer tone or More direct, then check that nothing important was lost. Undo restores the previous text."]] },
  { title: "Recruiting guidance", articles: [["Setting brand rules", "Open Brand guidance, enter a phrase, an optional replacement and a reason."], ["Inclusive phrasing basics", "Describe the work, keep requirements essential and avoid slogans."], ["Measuring impact", "Use the Reports page to follow average score and flag counts."]] },
  { title: "Interview Intelligence", articles: [["Creating an interview guide", "Create a role with a job description of at least a few sentences, then choose Generate guide."], ["Uploading a transcript", "Upload .txt, .md, .vtt or .srt files up to 1 MB on the candidate page."], ["Consent when recording", "ManagerMuse does not record. If you record elsewhere, follow the consent laws that apply to you."]] },
  { title: "Workspace administration", articles: [["Inviting teammates", "Admins create an invitation on the Team page and send the link. The recipient must sign in with the invited, confirmed email."], ["Roles and permissions", "Owners manage roles. Admins invite and remove members and rename the workspace."], ["Billing and plans", "Upgrade from the Billing page. Plans activate after Stripe confirms payment."]] },
];

export default function Page() {
  return <HelpCenter topics={TOPICS} />;
}

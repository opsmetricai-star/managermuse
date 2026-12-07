import { BuyersGuide } from "@/components/site/guide";
export const metadata = { title: "Buyer’s guide to Muse Feedback" };
export default function Page() {
  return <BuyersGuide g={{ product: "Muse Feedback", accent: "#17a890", soft: ["#f7fffd", "#cff7ef"], ribbon: ["#c8f4ee", "#c9ecff"], btn: "btn-teal",
    intro: "You want feedback that helps people grow. This guide shows how to get there.",
    onboarding: "Onboarding fits around real work and suits people who:",
    phases: [
      { name: "Planning", when: "Within 7 days", why: ["Alignment early avoids confusion later", "Managers need to know why this matters", "A baseline makes progress visible"], how: ["Choose a pilot group", "Define the feedback moments that matter", "Agree a privacy notice for your team"] },
      { name: "Education", when: "Within 30 days", why: ["Practice beats presentations", "Writers should understand each highlight", "Questions surface early"], how: ["Hold a short working session", "Share tutorials", "Add people records and first notes"] },
      { name: "Rollout", when: "Within 60 days", why: ["Habits form around real cycles", "Wider use shows patterns", "Leaders set the example"], how: ["Invite all managers", "Use guidance during the next review window", "Read reports together monthly"] },
    ],
    buyerIntro: "People teams usually come to this with three needs.",
    cards: [["Better feedback with less effort", "Fixing feedback with workshops alone is slow. Coaching inside the draft helps at the moment of writing."], ["AI you can question", "Each flag has a reason, and AI drafts are labelled and editable. Nothing is sent automatically."], ["A rollout you control", "Start with a pilot, add your rules, and widen access when the results make sense."]],
    roiIntro: "Quality feedback pays off over time. Track these in your own workspace rather than relying on anyone else’s figures.",
    roi: [["Time returned to managers", "Prompts and drafts cut the blank-page stretch of review season.", "minutes per finished review"], ["More useful feedback", "Specific examples and next steps help people act.", "average feedback score and actionable flags"], ["Fewer risky remarks", "Comments on protected traits are caught before sharing.", "inappropriate flags per 100 notes"]],
    quote: "Every manager can tell someone clearly what went well and what to try next." }} />;
}

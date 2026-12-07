import { BuyersGuide } from "@/components/site/guide";
export const metadata = { title: "Buyer’s guide to Muse Recruiting" };
export default function Page() {
  return <BuyersGuide g={{ product: "Muse Recruiting", accent: "#ff8a00", soft: ["#fffaf5", "#ffe0c8"], ribbon: ["#ffd9bd", "#ffc6e0"], btn: "btn-pink",
    intro: "You want to change how your organization recruits. This guide shows the path.",
    onboarding: "The rollout is deliberately small so that busy teams can finish it. It suits people who:",
    phases: [
      { name: "Planning", when: "Week 1", why: ["A shared plan keeps the rollout smooth", "Clear roles and goals lead to better results", "Early decisions prevent rework"], how: ["Agree what success looks like", "Name an owner and a few pilot writers", "Collect three current job posts as a baseline"] },
      { name: "Configuration", when: "Week 2", why: ["Guidance should reflect your workflow", "Brand rules make the tool feel like yours", "Good setup drives adoption"], how: ["Create your organization and invite teammates", "Add preferred and discouraged terms", "Score the baseline posts and note common flags"] },
      { name: "Adoption", when: "Weeks 3-4", why: ["Clear communication carries a rollout", "People need a short introduction", "Visible wins build momentum"], how: ["Run a live session with real drafts", "Open access to the wider hiring team", "Schedule regular reviews of the reports page"] },
    ],
    buyerIntro: "Hiring teams tend to look at recruiting guidance for a few clear reasons.",
    cards: [["A better recruiting rhythm", "Inconsistent messages and old templates cost applicants. A shared editor and library bring one standard to every post."], ["AI with a narrow brief", "Generation works from facts you provide and is checked afterwards. You can read how data is handled before you buy."], ["Ownership of outcomes", "Score trends and flag counts show whether writing is improving, so the review is based on your numbers."]],
    roiIntro: "We do not promise a percentage. Measure your own baseline first, then compare after a month of use.",
    roi: [["Fill roles with less drag", "Drafting from details and reusing approved posts shortens preparation.", "hours from request to published post"], ["Widen the pipeline", "Fewer exclusionary phrases give more readers a reason to continue.", "applicant volume and mix per role"], ["Strengthen the brand", "Rules and templates keep voice and values consistent.", "average Muse Score and brand-rule hits"]],
    quote: "The whole hiring team, not only recruiting, writes to the same standard." }} />;
}

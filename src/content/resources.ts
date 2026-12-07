export type Kind = "research" | "tutorial" | "news" | "blog";
export type Entry = { slug: string; kind: Kind; title: string; summary: string; points: string[]; topic?: string };
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const make = (kind: Kind, rows: [string, string, string[], string?, string?][]): Entry[] =>
  rows.map(([title, summary, points, topic, slug]) => ({ kind, title, summary, points, topic, slug: slug || slugify(title) }));

const RES = make("research", [
  ["How hiring decisions drift toward impressions", "A reading guide on why likability crowds out skill, and what structure changes.", ["Unstructured conversations reward familiarity.", "Written criteria make disagreement discussable.", "Independent scoring reduces anchoring."]],
  ["Our approach to measuring language guidance", "How the Muse Score is calculated and where its limits are.", ["The score is rule based and repeatable.", "Word lists cannot read intent.", "Treat flags as prompts for judgment."]],
  ["Why vague feedback stalls people", "What makes a comment usable, and how to check for it.", ["Examples let people verify a claim.", "Personality labels invite defensiveness.", "Next steps turn opinion into a plan."]],
  ["The hidden cost of unhelpful reviews", "A framework for estimating the cost in your own organization.", ["Count drafting and rework time.", "Track internal movement and exits.", "Compare teams with care."]],
  ["Interrupting bias while recruiting", "Checks that fit into a normal hiring week.", ["Review requirements before posting.", "Audit adjectives.", "Use the same rubric for referrals."]],
  ["Patterns to watch in performance writing", "Common wording issues and neutral alternatives.", ["Look for traits standing in for outcomes.", "Remove references to family or age.", "Balance praise and direction."]],
]);
const TUT = make("tutorial", [
  ["Keep strong performers motivated with feedback", "Give your best people something specific to work toward.", ["Open the feedback writer and pick the person.", "Describe one result and its effect.", "Add a stretch goal and check the flags."]],
  ["Make a case for promotion in your self review", "Show your value clearly without overselling.", ["List outcomes with evidence.", "Connect them to the next level.", "Use AI to tighten the draft."]],
  ["Write suggestions people can act on", "Turn criticism into a next step.", ["Resolve each actionable flag.", "State the expected behavior.", "Agree a date to revisit."]],
  ["Give constructive feedback without the dread", "A simple structure for hard messages.", ["Cover situation, behavior and effect.", "Remove absolutes like always.", "Offer support."]],
  ["Write useful peer feedback", "Help a colleague and their manager.", ["Choose peer as the direction.", "Stick to work you saw.", "Suggest one thing to continue."]],
  ["Draft an inclusive job post", "From a few details to a scored draft.", ["Create a job post document.", "Add facts and draft with AI.", "Work through highlights until the score settles."]],
]);
const NEWS = make("news", [
  ["ManagerMuse brings recruiting, interviews and feedback into one workspace", "Product announcement.", ["One account covers three writing workflows.", "Guidance is shared across them.", "Accounts start with a free trial."], undefined, "one-workspace"],
  ["Interview Intelligence joins the suite", "Structured guides, transcript upload, summaries and scorecards.", ["Guides are built from the role.", "Summaries draw on the supplied material.", "People record the decision."]],
  ["Brand rules arrive for recruiting teams", "Teams can encode preferred and discouraged terms.", ["Rules apply as you type.", "Your team manages the list.", "Hits appear beside other flags."]],
  ["How we handle your data", "A plain summary of storage, access and AI processing.", ["Row-level security separates organizations.", "AI requests are made server side.", "You can delete your documents."]],
]);
const B = (topic: string, titles: [string, string][]) => make("blog", titles.map(([t, s]) => [t, s, ["Start from a real example in your own team.", "Change one habit and observe it for two weeks.", "Keep what helps and drop the rest."], topic]));
const BLOG = [
  ...B("Featured", [["Still interviewing the old way? Time to update the playbook", "Structured methods help you hire better and explain why."], ["What talent leaders can learn about staying valuable", "Judgment matters more as drafting gets easier."], ["Why job posts matter more than you think", "The post is often the first conversation."], ["What strong candidates want beyond pay", "Growth, clarity and people worth learning from."]]),
  ...B("For HR", [["The feedback gap behind many talent problems", "When people do not hear the truth, small issues grow."], ["Giving remote feedback without the awkwardness", "Write first, then talk."], ["Four questions before buying an AI tool", "Ask about task, data, checks and exit."]]),
  ...B("For managers", [["Make manager training stick", "Practice at the point of need."], ["Building a people-first culture", "Small, repeated actions count."], ["What putting people first really means", "It shows up in how you write about them."]]),
  ...B("AI", [["Reading AI claims in HR software", "Look past the label."], ["Where AI drafting goes wrong", "Invented examples and flat voice."], ["Keeping humans in the decision", "Summaries inform; people decide."]]),
  ...B("Recruiting", [["Stop writing posts that put people off", "Cut the clichés."], ["The true cost of a mis-hire", "Estimate it with your own numbers."], ["Planning an intentional candidate journey", "Every message counts."]]),
  ...B("Feedback", [["The fifteen-minute team meeting", "Only what cannot be an email."], ["Better weekly one-to-ones", "A shared agenda helps."], ["Fighting manager burnout", "Spread the writing load."]]),
  ...B("Product", [["Spotting AI washing", "Questions that reveal substance."], ["How to review an AI-drafted review", "Verify every claim."], ["What the Muse Score can and cannot tell you", "A guide, not a verdict."]]),
  ...B("Data", [["From feedback to retention", "Which signals to watch."], ["Reading your own hiring numbers", "Small samples need care."], ["Writing outreach that earns a reply", "Be specific and brief."]]),
  ...B("Talent", [["Why top performers leave", "Often they stop learning."], ["Five habits for keeping good people", "Start with honest conversations."], ["Writing high-quality performance feedback", "Specific, relevant, actionable."]]),
];
export const ENTRIES: Entry[] = [...RES, ...TUT, ...NEWS, ...BLOG];
export const byKind = (k: Kind) => ENTRIES.filter((e) => e.kind === k);
export const KIND_LABEL: Record<Kind, string> = { research: "Research", tutorial: "Tutorial", news: "Announcement", blog: "Blog" };

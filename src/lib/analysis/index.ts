/** Deterministic language checks. The same text and rules always give the same score. */
export type DocKind = "job_post" | "feedback" | "email";
export type Category = "inappropriate" | "gendered" | "age" | "cliche" | "personality" | "vague" | "indirect" | "brand" | "positive";
export type BrandRule = { phrase: string; replacement: string; note: string };
export type Issue = { start: number; end: number; text: string; category: Category; label: string; why: string; try?: string };
export type Analysis = {
  score: number; issues: Issue[]; words: number;
  gender: { masculine: number; feminine: number; lean: number };
  age: { band: string; value: number }[];
  checks: { label: string; ok: boolean; tip: string }[];
};

export const CATEGORY: Record<Category, { label: string; color: string; css: string; penalty: number }> = {
  inappropriate: { label: "Inappropriate", color: "#c81e45", css: "hl-pink", penalty: 15 },
  gendered: { label: "Gender-coded", color: "#b30bdb", css: "hl-violet", penalty: 3 },
  age: { label: "Age-coded", color: "#c7a500", css: "hl-yellow", penalty: 5 },
  cliche: { label: "Cliché", color: "#ff8a00", css: "hl-orange", penalty: 4 },
  personality: { label: "Keep it relevant", color: "#ff8a00", css: "hl-orange", penalty: 6 },
  vague: { label: "Make it actionable", color: "#6fa800", css: "hl-lime", penalty: 4 },
  indirect: { label: "Be direct", color: "#0092cc", css: "hl-blue", penalty: 2 },
  brand: { label: "Brand guidance", color: "#555", css: "hl-gray", penalty: 3 },
  positive: { label: "Appealing", color: "#6fa800", css: "hl-lime", penalty: 0 },
};

type Term = [pattern: string, why: string, replacement?: string];
const ALL: DocKind[] = ["job_post", "feedback", "email"];
const LEXICON: { category: Category; kinds: DocKind[]; terms: Term[] }[] = [
  { category: "inappropriate", kinds: ALL, terms: [
    ["pregnan(?:t|cy)|maternity|as a (?:new )?(?:mom|mum|dad|mother|father)|(?:her|his|their) (?:kids|children|husband|wife)", "Family or parental status is not relevant to work and may create legal risk.", "Remove this reference"],
    ["young and (?:energetic|hungry)|too old|digital native|recent grad(?:uate)?s? only", "This refers to age, which may be unlawful to consider.", "Describe the skill needed"],
    ["attractive|good[- ]looking|(?:her|his|their) appearance|overweight", "Comments about appearance do not belong in work writing.", "Remove this reference"],
    ["native english speakers?|culture fit|able[- ]bodied|manpower", "This can exclude people on grounds unrelated to the job.", "State the actual requirement"],
  ] },
  { category: "cliche", kinds: ["job_post", "email"], terms: [
    ["rock ?stars?|ninjas?|gurus?|unicorns?", "Slogans say little and put many readers off.", "specialist"],
    ["fast[- ]paced", "Overused. Say what actually changes quickly."], ["work hard,? play hard", "Readers often take this as long hours.", "describe your real working pattern"],
    ["wear many hats", "Vague about the job.", "list the main duties"], ["hit the ground running", "Suggests there is no onboarding."],
    ["like a family", "Can signal blurred boundaries."], ["synergy|leverage synergies|thought leader", "Jargon obscures meaning."], ["self[- ]starter|go[- ]getter", "Stock phrase. Name the behavior you need."],
  ] },
  { category: "age", kinds: ["job_post", "email"], terms: [["energetic|youthful", "May read as aimed at younger people.", "motivated"], ["seasoned|mature", "May read as aimed at older people.", "experienced"], ["tech[- ]savvy", "Often read as age-coded.", "comfortable with our tools"]] },
  { category: "personality", kinds: ["feedback"], terms: [
    ["abrasive|bossy|aggressive|emotional|opinionated|standoffish|difficult|lazy|bubbly|nice|helpful person|shrill|moody", "This judges personality rather than work. Describe a behavior and its effect.", "describe what happened"],
    ["attitude|personality", "Focus on observable actions.", "describe the behavior"],
  ] },
  { category: "vague", kinds: ["feedback"], terms: [
    ["good job|great job|nice work|doing well|keep it up", "Say what was good and what it achieved.", "name the action and result"],
    ["needs? to improve|could be better|not good at|step up|more proactive|better communicator", "There is no next step here.", "give an example and what to try"],
    ["always|never", "Absolutes invite argument. Cite a specific moment.", "in the last review"],
  ] },
  { category: "indirect", kinds: ["feedback", "email"], terms: [["i (?:feel|think) (?:like |that )?", "Hedging weakens the point.", ""], ["it seem(?:s|ed) like|sort of|kind of|maybe|perhaps|just wanted to", "Indirect phrasing communicates uncertainty.", ""]] },
];
const MASCULINE = "competitive|compete|dominate|dominant|aggressive|fearless|driven|ninjas?|rock ?stars?|decisive|ambitious|crush(?:ing)?|determined|outspoken|independent|strong";
const FEMININE = "collaborat(?:e|ive|ion)|support(?:ive)?|nurtur(?:e|ing)|empath(?:y|etic)|inclusive|together|community|interpersonal|loyal|share|sharing|understanding";
const AGE_SIGNALS: [string, number[]][] = [["fast[- ]paced|energetic|ninjas?|rock ?stars?|hustle", [3, 2, 0, -2, -3]], ["flexib(?:le|ility)|growth|learning|mentor(?:ship)?", [2, 2, 1, 0, 0]], ["stability|pension|retirement|experienced|seasoned", [-1, 0, 2, 3, 2]], ["collaborative|team|impact", [1, 1, 1, 1, 1]], ["digital native|recent graduate", [2, -1, -3, -4, -4]]];

const rx = (p: string) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${p})(?![\\p{L}\\p{N}])`, "giu");
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const count = (text: string, p: string) => [...text.matchAll(rx(p))].length;
const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

export function analyze(text: string, kind: DocKind, rules: BrandRule[] = []): Analysis {
  const found: Issue[] = [];
  const add = (p: string, category: Category, why: string, replacement?: string) => {
    for (const m of text.matchAll(rx(p))) found.push({ start: m.index, end: m.index + m[0].length, text: m[0], category, label: CATEGORY[category].label, why, try: replacement });
  };
  for (const g of LEXICON) if (g.kinds.includes(kind)) for (const [p, why, r] of g.terms) add(p, g.category, why, r);
  for (const r of rules) if (r.phrase.trim()) add(escape(r.phrase.trim()), "brand", r.note || "Your workspace guidance flags this phrase.", r.replacement || undefined);
  if (kind !== "feedback") add("collaborative|inclusive|flexible|mentorship|learning", "positive", "Phrases like this tend to widen appeal.");
  // Keep the most severe issue where ranges overlap.
  found.sort((a, b) => CATEGORY[b.category].penalty - CATEGORY[a.category].penalty || a.start - b.start);
  const issues: Issue[] = [];
  for (const i of found) if (!issues.some((k) => i.start < k.end && k.start < i.end)) issues.push(i);
  issues.sort((a, b) => a.start - b.start);

  const words = (text.match(/[\p{L}\p{N}’']+/gu) || []).length;
  const sentences = Math.max(1, (text.match(/[.!?](\s|$)/g) || []).length);
  const avg = words / sentences;
  const masculine = count(text, MASCULINE), feminine = count(text, FEMININE);
  const lean = masculine + feminine ? (feminine - masculine) / (masculine + feminine) : 0;

  const checks: Analysis["checks"] = [];
  if (kind === "job_post") checks.push(
    { label: "Length", ok: words >= 150 && words <= 700, tip: "Aim for 150 to 700 words." },
    { label: "Speaks to the reader", ok: count(text, "you|your") >= 3, tip: "Use “you” so readers can picture themselves." },
    { label: "Scannable lists", ok: /^\s*[-•*]\s+/m.test(text), tip: "Add a short bulleted list." },
    { label: "Growth mentioned", ok: count(text, "learn(?:ing)?|grow(?:th)?|develop(?:ment)?|mentor(?:ship)?") > 0, tip: "Say how someone will grow." },
  );
  if (kind === "feedback") checks.push(
    { label: "Enough detail", ok: words >= 40, tip: "Write at least 40 words." },
    { label: "Concrete example", ok: count(text, "when|for example|for instance|during|last (?:week|month|quarter|sprint)|in the") > 0, tip: "Point to a specific moment." },
    { label: "Next step", ok: count(text, "next|try|going forward|i suggest|goal|continue|start|stop") > 0, tip: "Say what to try next." },
  );
  if (kind === "email") checks.push(
    { label: "Brief", ok: words >= 30 && words <= 200, tip: "Keep outreach between 30 and 200 words." },
    { label: "Speaks to the reader", ok: count(text, "you|your") >= 2, tip: "Make it about the person." },
    { label: "Clear ask", ok: text.includes("?"), tip: "End with a question." },
  );
  checks.push({ label: "Readable sentences", ok: words === 0 || avg <= 22, tip: "Shorten long sentences." });

  const penalty = issues.reduce((n, i) => n + CATEGORY[i.category].penalty, 0) + checks.filter((c) => !c.ok).length * 7 + (Math.abs(lean) > 0.5 && masculine + feminine >= 3 ? 6 : 0);
  const age = ["20s", "30s", "40s", "50s", "60s"].map((band, k) => ({ band, value: Math.max(-5, Math.min(5, AGE_SIGNALS.reduce((n, [p, w]) => n + Math.min(count(text, p), 2) * w[k], 0))) }));
  return { score: words === 0 ? 0 : clamp(100 - penalty), issues, words, gender: { masculine, feminine, lean }, age, checks };
}

/** Average of 1-5 competency ratings, to one decimal; null when nothing is rated. */
export function scorecard(ratings: Record<string, number>): number | null {
  const v = Object.values(ratings).filter((n) => n >= 1 && n <= 5);
  return v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10 : null;
}

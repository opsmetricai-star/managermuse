import { describe, expect, it } from "vitest";
import { analyze, scorecard } from "@/lib/analysis";

describe("language analysis", () => {
  it("flags parental references in feedback", () => {
    const r = analyze("As a new mom she seemed tired.", "feedback");
    expect(r.issues[0].category).toBe("inappropriate");
  });
  it("matches whole words only", () => {
    expect(analyze("The niceties of the contract.", "feedback").issues).toHaveLength(0);
  });
  it("gives offsets that point at the flagged text", () => {
    const t = "We need a rockstar who thrives in a fast-paced team.";
    for (const i of analyze(t, "job_post").issues) expect(t.slice(i.start, i.end)).toBe(i.text);
  });
  it("applies brand rules, including special characters", () => {
    const r = analyze("Every employee (FTE) matters.", "email", [{ phrase: "employee (FTE)", replacement: "teammate", note: "" }]);
    expect(r.issues.find((i) => i.category === "brand")?.try).toBe("teammate");
  });
  it("scores clearer writing higher and is repeatable", () => {
    const bad = "Good job. You are abrasive and always difficult.";
    const good = "During last week's launch review you summarised the risks clearly, which helped the team decide quickly. Next time, try sharing the summary a day earlier so others can prepare questions. I suggest we check in on this goal next month and see how it went.";
    expect(analyze(good, "feedback").score).toBeGreaterThan(analyze(bad, "feedback").score);
    expect(analyze(bad, "feedback")).toEqual(analyze(bad, "feedback"));
  });
  it("scores empty text as zero", () => expect(analyze("", "job_post").score).toBe(0));
  it("averages scorecards", () => { expect(scorecard({ a: 4, b: 5, c: 0 })).toBe(4.5); expect(scorecard({})).toBeNull(); });
});

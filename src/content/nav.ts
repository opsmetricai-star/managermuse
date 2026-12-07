type L = { label: string; href: string; note?: string };
type Group = { label: string; columns: { title?: string; links: L[] }[] };

export const NAV: Group[] = [
  { label: "Product", columns: [
    { title: "Products", links: [
      { label: "Recruiting", href: "/products/recruiting", note: "Job posts and outreach that land" },
      { label: "Interview Intelligence", href: "/products/interviews", note: "Structured, evidence-based hiring" },
      { label: "Feedback", href: "/products/feedback", note: "Coaching for every manager" },
    ] },
    { title: "ManagerMuse AI", links: [
      { label: "AI overview", href: "/ai" },
      { label: "Building AI", href: "/ai/building-responsibly" },
      { label: "Data privacy", href: "/ai/data-privacy" },
    ] },
  ] },
  { label: "Solutions", columns: [{ links: [
    { label: "Talent management", href: "/solutions/talent-management" },
    { label: "Talent acquisition", href: "/solutions/talent-acquisition" },
    { label: "Interview feedback", href: "/solutions/interview-feedback" },
  ] }] },
  { label: "Resources", columns: [
    { links: [
      { label: "Resource center", href: "/resources" },
      { label: "Research and reports", href: "/resources/research" },
    ] },
    { links: [
      { label: "Tutorials", href: "/resources/tutorials" },
      { label: "Muse Academy", href: "/academy" },
      { label: "Support", href: "/support" },
    ] },
  ] },
  { label: "Company", columns: [{ links: [
    { label: "About", href: "/about" },
    { label: "Newsroom", href: "/newsroom" },
    { label: "Blog", href: "/blog" },
  ] }] },
];

export const FOOTER: { title: string; links: L[] }[] = [
  { title: "Product", links: [{ label: "Recruiting", href: "/products/recruiting" }, { label: "Interview Intelligence", href: "/products/interviews" }, { label: "Feedback", href: "/products/feedback" }, { label: "Pricing", href: "/pricing" }] },
  { title: "Solutions", links: [{ label: "Talent management", href: "/solutions/talent-management" }, { label: "Talent acquisition", href: "/solutions/talent-acquisition" }, { label: "Interview feedback", href: "/solutions/interview-feedback" }] },
  { title: "Resources", links: [{ label: "Resource center", href: "/resources" }, { label: "Muse Academy", href: "/academy" }, { label: "Blog", href: "/blog" }, { label: "Support", href: "/support" }] },
  { title: "Company", links: [{ label: "About", href: "/about" }, { label: "ManagerMuse AI", href: "/ai" }, { label: "Newsroom", href: "/newsroom" }] },
];

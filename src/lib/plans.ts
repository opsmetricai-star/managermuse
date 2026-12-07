export type PlanId = "starter" | "plus" | "pro";
export const TRIAL = { days: 14, credits: 20, seats: 3 };
export const PLANS: { id: PlanId; name: string; price: number; credits: number; seats: number; blurb: string; color: string; featured?: boolean; link: string; features: string[] }[] = [
  { id: "starter", name: "Starter", price: 47, credits: 100, seats: 3, color: "#00a6e0", blurb: "For focused teams standardizing their first hiring workflows.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", features: ["100 AI actions per month", "Up to 3 team members", "Job post, feedback and interview tools", "Unlimited language checks"] },
  { id: "plus", name: "Plus", price: 57, credits: 250, seats: 10, color: "#b30bdb", featured: true, blurb: "For growing organizations that hire and review continuously.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_PLUS || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", features: ["250 AI actions per month", "Up to 10 team members", "All three writing workflows", "Shared brand guidance"] },
  { id: "pro", name: "Pro", price: 97, credits: 1000, seats: 30, color: "#17a890", blurb: "For organization-wide rollout across every manager.", link: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", features: ["1,000 AI actions per month", "Up to 30 team members", "All three writing workflows", "Reports across the whole organization"] },
];
export const planByAmount = (cents: number) => PLANS.find((p) => p.price * 100 === cents);

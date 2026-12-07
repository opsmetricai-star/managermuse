import type Stripe from "stripe";
import { planByAmount } from "./plans";

export type Change =
  | { type: "activate"; orgId: string; plan: string; customer: string; subscription: string; amount: number }
  | { type: "renew"; subscription: string; amount: number; start: number; end: number }
  | { type: "status"; subscription: string; status: "active" | "past_due" | "canceled" }
  | null;

const ref = (v: string | { id: string } | null | undefined) => (typeof v === "string" ? v : v?.id || "");
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Translate a signature-verified Stripe event into a database change. */
export function interpret(event: Stripe.Event): Change {
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const s = event.data.object;
      const plan = planByAmount(s.amount_subtotal ?? -1);
      if (s.payment_status !== "paid" || s.currency !== "usd" || !plan || !UUID.test(s.client_reference_id || "") || !ref(s.subscription)) return null;
      return { type: "activate", orgId: s.client_reference_id!, plan: plan.id, customer: ref(s.customer), subscription: ref(s.subscription), amount: s.amount_total ?? 0 };
    }
    case "invoice.paid": {
      const inv = event.data.object;
      const line = inv.lines?.data?.[0];
      const sub = ref(inv.parent?.subscription_details?.subscription);
      return sub && line ? { type: "renew", subscription: sub, amount: inv.amount_paid, start: line.period.start, end: line.period.end } : null;
    }
    case "invoice.payment_failed": {
      const sub = ref(event.data.object.parent?.subscription_details?.subscription);
      return sub ? { type: "status", subscription: sub, status: "past_due" } : null;
    }
    case "customer.subscription.deleted":
      return { type: "status", subscription: event.data.object.id, status: "canceled" };
    default:
      return null;
  }
}

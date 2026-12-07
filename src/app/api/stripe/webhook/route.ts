import Stripe from "stripe";
import { admin } from "@/lib/supabase/server";
import { interpret } from "@/lib/stripe";

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const sb = admin();
  if (!secret || !sb) return new Response("Webhook is not configured", { status: 503 });
  let event: Stripe.Event;
  try {
    // Signature verification needs only the webhook secret, not the API key.
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_unused");
    event = stripe.webhooks.constructEvent(await req.text(), req.headers.get("stripe-signature") || "", secret);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }
  const change = interpret(event);
  if (!change) return Response.json({ ignored: true });

  const seen = await sb.from("payment_events").insert({ id: event.id, type: event.type, org_id: change.type === "activate" ? change.orgId : null, amount_cents: "amount" in change ? change.amount : null });
  if (seen.error?.code === "23505") return Response.json({ duplicate: true });

  let error = seen.error;
  if (!error && change.type === "activate") {
    const now = new Date();
    ({ error } = await sb.from("subscriptions").upsert({ org_id: change.orgId, plan: change.plan, status: "active", stripe_customer_id: change.customer, stripe_subscription_id: change.subscription, current_period_start: now.toISOString(), current_period_end: new Date(now.getTime() + 31 * 864e5).toISOString(), updated_at: now.toISOString() }));
    if (!error) {
      const { data: org } = await sb.from("organizations").select("owner_id").eq("id", change.orgId).single();
      if (org) await sb.from("notifications").insert({ user_id: org.owner_id, title: "Payment confirmed", body: `Your ${change.plan} plan is active.`, href: "/app/billing" });
    }
  } else if (!error && change.type === "renew") {
    ({ error } = await sb.from("subscriptions").update({ status: "active", current_period_start: new Date(change.start * 1000).toISOString(), current_period_end: new Date(change.end * 1000).toISOString(), updated_at: new Date().toISOString() }).eq("stripe_subscription_id", change.subscription));
  } else if (!error && change.type === "status") {
    ({ error } = await sb.from("subscriptions").update({ status: change.status, updated_at: new Date().toISOString() }).eq("stripe_subscription_id", change.subscription));
  }
  if (error) {
    console.error("Stripe webhook failed", error.message);
    await sb.from("payment_events").delete().eq("id", event.id); // let Stripe retry
    return new Response("Processing failed", { status: 500 });
  }
  return Response.json({ received: true });
}

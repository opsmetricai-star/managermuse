import { describe, expect, it } from "vitest";
import type Stripe from "stripe";
import { interpret } from "@/lib/stripe";
import { safeNext } from "@/lib/safe";

const org = "3f2c9a44-1111-4222-8333-abcdefabcdef";
const checkout = (o: object) => ({ type: "checkout.session.completed", data: { object: { payment_status: "paid", currency: "usd", amount_subtotal: 5700, amount_total: 5700, client_reference_id: org, subscription: "sub_1", customer: "cus_1", ...o } } }) as unknown as Stripe.Event;

describe("payment interpretation", () => {
  it("activates the plan that matches the amount paid", () => expect(interpret(checkout({}))).toMatchObject({ type: "activate", plan: "plus", orgId: org }));
  it.each([{ payment_status: "unpaid" }, { amount_subtotal: 100 }, { currency: "inr" }, { client_reference_id: null }, { client_reference_id: "x" }, { subscription: null }])("ignores %o", (o) => expect(interpret(checkout(o))).toBeNull());
});
describe("redirect safety", () => {
  it("rejects off-site targets", () => { for (const bad of ["https://evil.test", "//evil.test", "/\\evil.test", null]) expect(safeNext(bad)).toBe("/app"); expect(safeNext("/app/billing?plan=pro")).toBe("/app/billing?plan=pro"); });
});

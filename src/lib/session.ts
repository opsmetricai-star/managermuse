import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { db } from "./supabase/server";
import { configured } from "./supabase/env";

export type Entitlement = { plan: string; credit_limit: number; used: number; seats: number; period_end: string };

export const session = cache(async () => {
  if (!configured) redirect("/login?error=setup");
  const sb = await db();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await sb.from("profiles").select("*").eq("id", user.id).single();
  const { data: memberships } = await sb.from("memberships").select("org_id, role, organizations(id, name)").eq("user_id", user.id);
  const list = (memberships || []) as unknown as { org_id: string; role: string; organizations: { id: string; name: string } }[];
  const current = list.find((m) => m.org_id === profile?.current_org) || list[0];
  if (!profile || !current) redirect("/login?error=profile");
  return { sb, user, profile, orgId: current.org_id, org: current.organizations, role: current.role, memberships: list, isAdmin: current.role !== "member" };
});

export async function entitlement(): Promise<Entitlement> {
  const { sb, orgId } = await session();
  const { data, error } = await sb.rpc("entitlement", { o: orgId });
  if (error) throw new Error(error.message);
  return (data as Entitlement[])[0];
}

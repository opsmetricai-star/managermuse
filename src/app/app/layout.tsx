import { Shell } from "@/components/app/shell";
import { entitlement, session } from "@/lib/session";

export const metadata = { title: "Workspace", robots: { index: false } };
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export default async function Layout({ children }: { children: React.ReactNode }) {
  const s = await session();
  const e = await entitlement();
  const { count } = await s.sb.from("notifications").select("id", { count: "exact", head: true }).eq("user_id", s.user.id).is("read_at", null);
  return <Shell name={s.profile.full_name.split(" ")[0]} orgId={s.orgId} orgs={s.memberships.map((m) => m.organizations)} unread={count || 0} usage={{ plan: e.plan, used: e.used, limit: e.credit_limit }}>{children}</Shell>;
}

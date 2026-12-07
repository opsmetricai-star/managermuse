import { siteUrl } from "@/lib/site";
import { invite, manageMember } from "@/app/actions";
import { Delete, Title } from "@/components/app/parts";
import { ActionForm, Submit } from "@/components/app/ui";
import { entitlement, session } from "@/lib/session";
export const metadata = { title: "Team" };
export default async function Page() {
  const { sb, orgId, isAdmin, role, user } = await session();
  const e = await entitlement();
  const members = ((await sb.from("memberships").select("user_id,role,profiles(full_name,email)").eq("org_id", orgId)).data || []) as unknown as { user_id: string; role: string; profiles: { full_name: string; email: string } }[];
  const invites = isAdmin ? (await sb.from("invitations").select("id,email,role,token").eq("org_id", orgId).is("accepted_at", null)).data || [] : [];
  const site = await siteUrl();
  return (<><Title sub={`${members.length} of ${e.seats} seats used`}>Team</Title>
    <div className="card divide-y">{members.map((m) => <div key={m.user_id} className="flex flex-wrap items-center justify-between gap-3 p-4"><div><b>{m.profiles?.full_name || m.profiles?.email}</b><p className="text-sm text-gray-500">{m.profiles?.email} · {m.role}</p></div>
      {m.role !== "owner" && <div className="flex gap-3">{role === "owner" && <form action={manageMember}><input type="hidden" name="user_id" value={m.user_id} /><input type="hidden" name="role" value={m.role === "admin" ? "member" : "admin"} /><Submit className="tlink text-sm">Make {m.role === "admin" ? "member" : "admin"}</Submit></form>}{(isAdmin || m.user_id === user.id) && <form action={manageMember}><input type="hidden" name="user_id" value={m.user_id} /><input type="hidden" name="op" value="remove" /><Submit className="text-sm text-red-700" confirm="Remove this member?">Remove</Submit></form>}</div>}</div>)}</div>
    {isAdmin && <><ActionForm action={invite} submit="Create invitation" className="card mt-6 max-w-md p-5"><label className="block"><span className="label">Teammate email</span><input type="email" name="email" className="field" required /></label><label className="block"><span className="label">Role</span><select name="role" className="field"><option value="member">Member</option><option value="admin">Admin</option></select></label></ActionForm>
      {invites.map((i) => <div key={i.id} className="card mt-3 p-4 text-sm"><div className="flex justify-between"><b>{i.email} ({i.role})</b><Delete table="invitations" id={i.id} /></div><p className="mt-2 text-gray-500">Send this link yourself. It works for 14 days and only for that address.</p><input readOnly className="field mt-1" value={`${site}/app/invite/${i.token}`} aria-label="Invitation link" /></div>)}</>}</>);
}

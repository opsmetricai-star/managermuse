import Link from "next/link";
import { saveSettings } from "@/app/actions";
import { Title } from "@/components/app/parts";
import { ActionForm } from "@/components/app/ui";
import { session } from "@/lib/session";
export const metadata = { title: "Settings" };
export default async function Page() {
  const { profile, org, isAdmin, user } = await session();
  return (<><Title>Settings</Title><ActionForm action={saveSettings} submit="Save settings" reset={false} className="card max-w-lg p-6"><label className="block"><span className="label">Your name</span><input name="full_name" className="field" defaultValue={profile.full_name} /></label><label className="block"><span className="label">Job title</span><input name="job_title" className="field" defaultValue={profile.job_title} /></label><label className="block"><span className="label">Workspace name</span><input name="org_name" className="field" defaultValue={org.name} disabled={!isAdmin} /></label><label className="block"><span className="label">Email</span><input className="field bg-gray-50" value={user.email} readOnly /></label></ActionForm>
    <p className="mt-6"><Link href="/reset-password" className="tlink">Change password</Link></p></>);
}

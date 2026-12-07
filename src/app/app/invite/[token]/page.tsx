import { acceptInvite } from "@/app/actions";
import { Title } from "@/components/app/parts";
import { ActionForm } from "@/components/app/ui";
export const metadata = { title: "Invitation" };
export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  return (<><Title sub="Accept to join your teammate’s workspace.">You’re invited</Title><ActionForm action={acceptInvite} submit="Accept invitation" className="card max-w-md p-6"><input type="hidden" name="token" value={(await params).token} /></ActionForm></>);
}

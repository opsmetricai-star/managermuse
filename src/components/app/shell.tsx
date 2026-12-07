"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BarChart3, Bell, BookOpen, CreditCard, FileText, FolderOpen, LayoutDashboard, LogOut, Menu, MessageSquare, Mic, Settings, UserRound, Users, X } from "lucide-react";
import { signOut, switchWorkspace } from "@/app/actions";
import { Logo } from "../site/logo";

const NAV = [["/app", "Dashboard", LayoutDashboard], ["/app/job-posts", "Recruiting", FileText], ["/app/interviews", "Interviews", Mic], ["/app/feedback", "Feedback", MessageSquare], ["/app/library", "Document library", FolderOpen], ["/app/people", "People", UserRound], ["/app/guidance", "Brand guidance", BookOpen], ["/app/reports", "Reports", BarChart3], ["/app/team", "Team", Users], ["/app/notifications", "Notifications", Bell], ["/app/billing", "Billing", CreditCard], ["/app/settings", "Settings", Settings]] as const;

type Props = { children: React.ReactNode; name: string; orgId: string; orgs: { id: string; name: string }[]; unread: number; usage: { plan: string; used: number; limit: number } };

export function Shell({ children, name, orgId, orgs, unread, usage }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const nav = (
    <>
      {orgs.length > 1 && <form action={switchWorkspace} className="mb-3"><select name="org_id" aria-label="Workspace" defaultValue={orgId} key={orgId} className="field" onChange={(e) => e.currentTarget.form?.requestSubmit()}>{orgs.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}</select></form>}
      <nav className="space-y-0.5">{NAV.map(([href, label, Icon]) => { const on = href === "/app" ? path === href : path.startsWith(href); return <Link key={href} href={href} className={`flex items-center gap-3 rounded-md px-3 py-2 text-[15px] ${on ? "bg-fuchsia-50 font-bold text-magenta" : "hover:bg-gray-100"}`}><Icon size={18} />{label}{href === "/app/notifications" && unread > 0 && <span className="ml-auto rounded-full bg-magenta px-2 text-xs text-white">{unread}</span>}</Link>; })}</nav>
      <Link href="/app/billing" className="mt-5 block rounded-lg bg-gray-50 p-3 text-xs"><span className="flex justify-between font-bold capitalize"><span>{usage.plan}</span><span>{usage.used}/{usage.limit} AI actions</span></span><span className="mt-2 block h-1.5 overflow-hidden rounded bg-gray-200"><span className="block h-full bg-magenta" style={{ width: `${usage.limit ? Math.min(100, (usage.used / usage.limit) * 100) : 100}%` }} /></span></Link>
      <form action={signOut}><button className="mt-3 flex w-full items-center gap-3 px-3 py-2 text-sm hover:text-magenta"><LogOut size={17} />Sign out {name && `(${name})`}</button></form>
    </>
  );
  return (
    <div className="min-h-dvh bg-[#f7f6f7] lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="sticky top-0 hidden h-dvh overflow-y-auto border-r bg-white p-4 lg:block"><Link href="/app" className="mb-5 block"><Logo size={30} text={22} /></Link>{nav}</aside>
      <header className="sticky top-0 z-40 flex h-[60px] items-center justify-between border-b bg-white px-4 lg:hidden"><Link href="/app"><Logo size={28} text={20} /></Link><button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></header>
      {open && <div className="fixed inset-x-0 bottom-0 top-[60px] z-30 overflow-y-auto bg-white p-4 lg:hidden">{nav}</div>}
      <main className="min-w-0 p-5 md:p-8"><div className="mx-auto max-w-[1100px]">{children}</div></main>
    </div>
  );
}

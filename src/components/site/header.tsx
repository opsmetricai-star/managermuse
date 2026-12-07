"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { NAV } from "@/content/nav";

export function Header() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); setMenu(null); }, [path]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`sticky top-0 z-50 bg-white transition-shadow ${scrolled || open ? "shadow-[0_2px_14px_rgb(0_0_0/.08)]" : ""}`}>
      <div className="flex h-[70px] items-center gap-6 px-5 lg:px-7">
        <Link href="/" aria-label="ManagerMuse home"><Logo size={34} text={25} /></Link>
        <nav className="ml-4 hidden items-center lg:flex">
          {NAV.map((g) => (
            <div key={g.label} className="relative" onMouseEnter={() => setMenu(g.label)} onMouseLeave={() => setMenu(null)}>
              <button className="flex items-center gap-1.5 px-4 py-6 hover:text-magenta" aria-expanded={menu === g.label} onClick={() => setMenu(menu === g.label ? null : g.label)}>
                {g.label}<ChevronDown size={15} />
              </button>
              {menu === g.label && (
                <div className="absolute left-0 top-[66px] flex gap-8 rounded-lg bg-white p-6 shadow-[0_8px_30px_rgb(0_0_0/.15)]">
                  {g.columns.map((col, i) => (
                    <div key={i} className="min-w-52">
                      {col.title && <p className="mb-2 text-xs font-bold uppercase text-gray-500">{col.title}</p>}
                      {col.links.map((l) => (
                        <Link key={l.href} href={l.href} className="block rounded px-2 py-2 hover:bg-[#faf0fd] hover:text-magenta">
                          <span className="block font-bold">{l.label}</span>
                          {l.note && <span className="block text-[13px] text-gray-500">{l.note}</span>}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/pricing" className="px-4 py-6 hover:text-magenta">Pricing</Link>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link href="/login" className="btn btn-sm btn-outline hidden sm:inline-flex">Sign in</Link>
          <Link href="/signup" className="btn btn-sm">Sign up</Link>
          <button className="p-1 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={30} /> : <Menu size={30} />}</button>
        </div>
      </div>
      {open && (
        <div className="max-h-[calc(100dvh-70px)] overflow-y-auto border-t px-5 pb-8 lg:hidden">
          {NAV.map((g) => (
            <details key={g.label} className="border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-bold">{g.label}<ChevronDown size={18} /></summary>
              <div className="pb-3">{g.columns.flatMap((c) => c.links).map((l) => <Link key={l.href} href={l.href} className="block py-2 pl-3">{l.label}</Link>)}</div>
            </details>
          ))}
          <Link href="/pricing" className="block border-b py-4 font-bold">Pricing</Link>
          <Link href="/signup" className="btn mt-5 w-full">Sign up</Link>
          <Link href="/login" className="btn btn-outline mt-3 w-full">Sign in</Link>
        </div>
      )}
    </header>
  );
}

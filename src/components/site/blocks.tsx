import Link from "next/link";
import { Check, type LucideIcon } from "lucide-react";
import { FOOTER } from "@/content/nav";
import { Mark } from "./logo";

export function Footer() {
  return (
    <footer className="bg-footer px-5 pb-10 pt-16 text-[15px] text-white">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {FOOTER.map((c) => (
          <div key={c.title}>
            <p className="mb-4 font-display text-[17px] font-bold">{c.title}</p>
            {c.links.map((l) => <Link key={l.label} href={l.href} className="mb-3 block leading-tight hover:underline">{l.label}</Link>)}
          </div>
        ))}
      </div>
      <div className="wrap mt-14 flex flex-col items-center gap-4 text-[13px] font-bold lg:flex-row lg:justify-between">
        <div className="flex gap-6"><Link href="/terms-of-service">Terms of service</Link><Link href="/privacy">Privacy</Link><Link href="/security">Security</Link></div>
        <span className="flex items-center gap-2">© {new Date().getFullYear()} ManagerMuse <Mark size={26} mono /></span>
      </div>
    </footer>
  );
}

type Cap = "arch" | "bulge" | "cut" | "none";
/** Coloured section with the curved top and bottom edges. */
export function Oval({ bg, top = "arch", bottom = "bulge", className = "", children, id }: { bg: string; top?: Cap; bottom?: Cap; className?: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="relative" style={{ background: bg }}>
      {top === "arch" && <svg className="absolute inset-x-0 -top-px h-[45px] w-full md:h-[75px]" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden><path fill="#fff" d="M0 0H1440V80Q720 -80 0 80Z" /></svg>}
      <div className={`relative ${top === "arch" ? "pt-24 md:pt-32" : "pt-16"} ${bottom === "none" ? "pb-16 md:pb-20" : "pb-24 md:pb-32"} ${className}`}>{children}</div>
      {bottom === "bulge" && <svg className="absolute inset-x-0 -bottom-px h-[45px] w-full md:h-[75px]" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden><path fill="#fff" d="M0 80H1440V0Q720 160 0 0Z" /></svg>}
      {bottom === "cut" && <svg className="absolute inset-x-0 -bottom-px h-[50px] w-full md:h-[90px]" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden><path fill="#fff" d="M0 90V75Q720 -65 1440 75V90Z" /></svg>}
    </section>
  );
}

export function Ribbon({ from, to, flip = false }: { from: string; to: string; flip?: boolean }) {
  const id = `r${from}${to}${flip}`.replace(/\W/g, "");
  return (
    <svg className="my-4 block h-[70px] w-full md:h-[150px]" viewBox="0 0 1366 160" preserveAspectRatio="none" style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      <defs><linearGradient id={id}><stop offset="0" stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient></defs>
      <path fill={`url(#${id})`} d="M0 40C120 -5 270 5 450 45S700 80 880 60S1200 55 1366 130V148C1200 100 1040 88 890 92S640 112 450 82S130 25 0 60Z" />
    </svg>
  );
}

export function Head({ eyebrow, title, children, className = "" }: { eyebrow?: string; title: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <div className={`mx-auto max-w-[640px] px-5 text-center ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {children && <div className="mt-4 space-y-4">{children}</div>}
    </div>
  );
}

export type Item = { icon: LucideIcon; title: string; text: string };
export function IconCols({ items, color }: { items: Item[]; color: string }) {
  return (
    <div className="wrap mt-12 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <div key={i.title} className="mx-auto max-w-[270px] text-center">
          <i.icon size={44} className="mx-auto mb-4" style={{ color }} strokeWidth={2.3} />
          <h3 className="mb-3">{i.title}</h3>
          <p>{i.text}</p>
        </div>
      ))}
    </div>
  );
}

/** Two-column mockup + copy row; `flip` puts the copy on the left. */
export function Split({ eyebrow, title, text, visual, flip, big, visualFirst }: {
  eyebrow?: string; title: React.ReactNode; text: React.ReactNode; visual: React.ReactNode; flip?: boolean;
  big?: boolean; visualFirst?: boolean;
}) {
  const Title = big ? "h2" : "h3";
  return (
    <div className="wrap grid items-center gap-10 py-10 md:grid-cols-2 md:gap-16 md:py-14">
      <div className={`${flip ? "md:order-1" : "md:order-2"} min-w-0 max-w-[440px]`}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Title className={big ? "" : "!text-[26px]"}>{title}</Title>
        <div className="mt-4 space-y-4">{text}</div>
      </div>
      <div className={`${flip ? "md:order-2 md:justify-self-end" : "md:order-1"} ${visualFirst ? "max-md:order-first" : ""} w-full min-w-0 max-w-[520px]`}>{visual}</div>
    </div>
  );
}

export function Checks({ items, color }: { items: string[]; color: string }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3"><span className="mt-1 grid size-4 shrink-0 place-items-center rounded-[3px] text-white" style={{ background: color }}><Check size={12} strokeWidth={4} /></span>{t}</li>
      ))}
    </ul>
  );
}

export function CTA({ title, text, btnClass = "" }: { title: React.ReactNode; text?: React.ReactNode; btnClass?: string }) {
  return (
    <div className="mx-auto max-w-[560px] px-5 text-center">
      <h2>{title}</h2>
      {text && <p className="mt-4">{text}</p>}
      <Link href="/signup" className={`btn mt-7 ${btnClass}`}>Sign up</Link>
    </div>
  );
}

export function FAQ({ items }: { items: [string, string][] }) {
  return (
    <section className="wrap py-16">
      <h2 className="mb-6">Frequently asked questions</h2>
      {items.map(([q, a]) => (
        <details key={q} className="group border-b border-gray-400">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[19px] font-bold">{q}<span className="text-3xl leading-none transition-transform group-open:rotate-45">+</span></summary>
          <p className="max-w-3xl pb-6">{a}</p>
        </details>
      ))}
    </section>
  );
}

export function SubNav({ items, active, label, color = "#b30bdb" }: { items: { label: string; href: string }[]; active?: string; label?: string; color?: string }) {
  return (
    <div className="sticky top-[70px] z-40 border-b bg-white">
      <div className="mx-auto flex max-w-[900px] items-stretch gap-7 overflow-x-auto whitespace-nowrap px-5 text-sm md:justify-center">
        {label && <span className="py-4 font-bold">{label}</span>}
        {items.map((i) => <Link key={i.href} href={i.href} className="border-b-[3px] py-4" style={active === i.href ? { borderColor: color, color, fontWeight: 700 } : { borderColor: "transparent" }}>{i.label}</Link>)}
      </div>
    </div>
  );
}

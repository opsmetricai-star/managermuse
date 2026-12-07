import Link from "next/link";
import { Logo } from "@/components/site/logo";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-[#f4f3f4] px-5 py-12">
      <div className="card w-full max-w-[380px] p-8 text-center">
        <Link href="/" className="mb-6 inline-block"><Logo /></Link>
        {children}
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { Alegreya_Sans, Public_Sans } from "next/font/google";
import "./globals.css";

const body = Public_Sans({ subsets: ["latin"], variable: "--font-body" });
const head = Alegreya_Sans({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-head" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "ManagerMuse | AI for Recruiting and Performance Management", template: "%s | ManagerMuse" },
  description: "Write fairer job posts, run structured interviews and give feedback people can act on.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${head.variable}`}>
      <body>{children}</body>
    </html>
  );
}

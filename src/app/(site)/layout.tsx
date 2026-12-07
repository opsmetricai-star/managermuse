import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/blocks";
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (<><Header /><main>{children}</main><Footer /></>);
}

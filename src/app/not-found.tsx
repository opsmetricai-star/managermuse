import Link from "next/link";
import { Header } from "@/components/site/header";
export default function NotFound() {
  return (<><Header /><main className="mx-auto max-w-lg px-5 py-24 text-center"><h1 className="mt-6">Page not found</h1><p className="my-5">This address does not match a ManagerMuse page. <Link href="/" className="tlink">Return to the home page.</Link></p></main></>);
}

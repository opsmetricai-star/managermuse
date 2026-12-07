import { AuthForm } from "@/components/app/auth-form";
export const metadata = { title: "Sign in" };
export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const q = await searchParams;
  return <AuthForm mode="login" next={q.next} error={q.error} />;
}

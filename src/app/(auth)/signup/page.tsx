import { AuthForm } from "@/components/app/auth-form";
export const metadata = { title: "Create your account" };
export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return <AuthForm mode="signup" next={(await searchParams).next} />;
}

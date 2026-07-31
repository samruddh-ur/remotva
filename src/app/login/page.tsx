import type { Metadata } from "next";
import AuthShell from "@/components/AuthShell";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Sign in · Remotva" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your concierge — your matches, tracker and insights are waiting."
    >
      <AuthForm mode="login" next={next ?? "/dashboard"} />
    </AuthShell>
  );
}

import type { Metadata } from "next";
import AuthShell from "@/components/AuthShell";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Create your account · Remotva" };

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return (
    <AuthShell
      title="Start with Remotva"
      subtitle="Build your profile in two minutes and see your first ranked matches today."
    >
      <AuthForm mode="signup" next={next ?? "/onboarding"} />
    </AuthShell>
  );
}

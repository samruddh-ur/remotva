import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { IconCheck, IconArrow } from "@/components/icons";

export const metadata: Metadata = { title: "Payment complete · Remotva" };

export default function CheckoutSuccessPage() {
  return (
    <div className="relative min-h-screen">
      <SiteHeader />
      <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
        <span
          className="grid h-16 w-16 place-items-center rounded-full text-white"
          style={{
            background: "linear-gradient(150deg,var(--primary),var(--primary-deep))",
          }}
        >
          <IconCheck className="h-8 w-8" />
        </span>
        <h1 className="mt-6 text-[clamp(1.9rem,4vw,2.6rem)] font-extrabold tracking-[-0.03em] text-ink">
          You&apos;re all set
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[16px] leading-relaxed text-ink-soft">
          Payment received — thank you. Your plan is active and you can publish
          your role now.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/post" className="btn btn-primary text-[15px]">
            Post your role <IconArrow className="h-4 w-4" />
          </Link>
          <Link href="/dashboard" className="btn btn-ghost text-[15px]">
            Go to dashboard
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

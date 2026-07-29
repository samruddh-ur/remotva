import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { IconArrow } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="relative min-h-screen">
      <SiteHeader />
      <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center">
        <span className="eyebrow">404</span>
        <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-extrabold tracking-[-0.03em] text-ink">
          This role has moved on
        </h1>
        <p className="mt-4 max-w-md text-[16px] leading-relaxed text-ink-soft">
          The page you&apos;re after isn&apos;t here — but there are plenty of
          fresh remote roles waiting on the board.
        </p>
        <Link href="/jobs" className="btn btn-primary mt-7 text-[15px]">
          Browse jobs <IconArrow className="h-4 w-4" />
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}

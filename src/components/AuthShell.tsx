import Link from "next/link";
import { BrandMark } from "./SiteHeader";
import { IconArrow } from "./icons";

export default function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="brand-ground flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-[420px]">
        <div className="flex justify-center">
          <BrandMark />
        </div>

        <div className="glass mt-6 rounded-[28px] p-8">
          <h1 className="text-[24px] font-extrabold tracking-tight text-ink">
            {title}
          </h1>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-soft">
            {subtitle}
          </p>
          <div className="mt-6">{children}</div>
        </div>

        <Link
          href="/"
          className="mt-5 flex items-center justify-center gap-1.5 text-[13.5px] font-medium text-ink-soft transition hover:text-ink"
        >
          <IconArrow className="h-4 w-4 rotate-180" /> Back to home
        </Link>
      </div>
    </div>
  );
}

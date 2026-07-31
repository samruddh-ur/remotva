import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { IconBolt } from "./icons";

export function BrandMark() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span
        className="grid h-8 w-8 place-items-center rounded-[10px] text-white"
        style={{
          background: "linear-gradient(150deg,var(--primary),var(--primary-deep))",
          boxShadow: "0 6px 16px -6px var(--shadow-strong)",
        }}
      >
        <IconBolt className="h-4 w-4" />
      </span>
      <span className="text-[18px] font-extrabold tracking-tight text-ink">
        Remotva
      </span>
    </Link>
  );
}

const navLinks = [
  { href: "/jobs", label: "Find jobs" },
  { href: "/#features", label: "Features" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/#companies", label: "For companies" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-3">
      <nav className="glass mx-auto flex h-[var(--nav-h)] max-w-6xl items-center justify-between rounded-full px-3 pl-5">
        <BrandMark />

        <div className="hidden items-center gap-7 text-[14px] font-medium text-ink-soft md:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-ink">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/login"
            className="hidden text-[14px] font-semibold text-ink-soft transition hover:text-ink sm:inline"
          >
            Sign in
          </Link>
          <Link href="/signup" className="btn btn-primary text-[14px]">
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
}

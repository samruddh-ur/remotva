"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "./SiteHeader";
import ThemeToggle from "./ThemeToggle";
import {
  IconDashboard,
  IconSalary,
  IconSkill,
  IconBell,
  IconChat,
  IconMatch,
} from "./icons";
import { signOut } from "@/lib/actions/auth";

const nav = [
  { href: "/dashboard", label: "Overview", icon: IconDashboard },
  { href: "/dashboard/salary", label: "Salary insights", icon: IconSalary },
  { href: "/dashboard/skills", label: "Skill-gap", icon: IconSkill },
  { href: "/dashboard/alerts", label: "Alerts", icon: IconBell },
  { href: "/dashboard/community", label: "Community", icon: IconChat },
];

export default function DashboardShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="mx-auto flex max-w-7xl gap-6 px-4 py-5">
      {/* sidebar */}
      <aside className="sticky top-5 hidden h-[calc(100vh-2.5rem)] w-60 shrink-0 flex-col lg:flex">
        <div className="glass flex h-full flex-col rounded-[24px] p-4">
          <div className="px-2 pb-4 pt-1">
            <BrandMark />
          </div>

          <nav className="flex flex-1 flex-col gap-1">
            {nav.map((item) => {
              const active =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-[14px] px-3 py-2.5 text-[14px] font-semibold transition"
                  style={
                    active
                      ? {
                          background:
                            "linear-gradient(150deg,var(--primary),var(--primary-deep))",
                          color: "#fff5ea",
                          boxShadow: "0 8px 18px -10px var(--shadow-strong)",
                        }
                      : { color: "var(--ink-soft)" }
                  }
                >
                  <item.icon className="h-[18px] w-[18px]" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/jobs"
            className="mt-2 flex items-center gap-3 rounded-[14px] border border-hairline px-3 py-2.5 text-[14px] font-semibold text-ink transition hover:bg-sand"
          >
            <IconMatch className="h-[18px] w-[18px]" />
            Find new roles
          </Link>
          <form action={signOut} className="mt-1">
            <button
              type="submit"
              className="w-full rounded-[14px] px-3 py-2.5 text-left text-[13.5px] font-medium text-ink-soft transition hover:text-ink"
            >
              Sign out
            </button>
          </form>
        </div>
      </aside>

      {/* main */}
      <main className="min-w-0 flex-1">
        {/* topbar */}
        <div className="glass mb-5 flex items-center justify-between rounded-full px-4 py-2.5">
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <BrandMark />
            </div>
            <h1 className="hidden text-[18px] font-extrabold tracking-tight text-ink lg:block">
              {title}
            </h1>
          </div>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <div
              className="grid h-9 w-9 place-items-center rounded-full text-[13px] font-bold text-white"
              style={{
                background:
                  "linear-gradient(150deg,var(--primary),var(--primary-deep))",
              }}
              aria-label="Your account"
            >
              AM
            </div>
          </div>
        </div>

        {/* mobile nav */}
        <div className="mb-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {nav.map((item) => {
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="chip whitespace-nowrap transition"
                style={
                  active
                    ? {
                        background:
                          "linear-gradient(150deg,var(--primary),var(--primary-deep))",
                        color: "#fff5ea",
                        borderColor: "transparent",
                      }
                    : undefined
                }
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </div>

        {children}
      </main>
    </div>
  );
}

import Link from "next/link";
import { BrandMark } from "./SiteHeader";

const columns = [
  {
    h: "Product",
    links: [
      { label: "Find jobs", href: "/jobs" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Salary insights", href: "/dashboard/salary" },
      { label: "How it works", href: "/#how" },
    ],
  },
  {
    h: "Companies",
    links: [
      { label: "Post a job", href: "/post" },
      { label: "For teams", href: "/#companies" },
      { label: "Pricing", href: "/#companies" },
      { label: "Contact", href: "/#companies" },
    ],
  },
  {
    h: "Company",
    links: [
      { label: "About", href: "/#" },
      { label: "Community", href: "/#" },
      { label: "Privacy", href: "/#" },
      { label: "Terms", href: "/#" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="px-4 pb-10 pt-8">
      <div className="mx-auto max-w-6xl">
        <div className="glass rounded-[28px] p-8 sm:p-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <BrandMark />
              <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-ink-soft">
                Your remote-career concierge. Only the roles that actually fit.
              </p>
            </div>

            {columns.map((col) => (
              <div key={col.h}>
                <h4 className="text-[13px] font-bold uppercase tracking-[0.12em] text-ink-faint">
                  {col.h}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-[14.5px] font-medium text-ink-soft transition hover:text-ink"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-col items-center justify-between gap-3 border-t border-hairline pt-6 text-[13px] text-ink-faint sm:flex-row">
            <span>
              © {new Date().getFullYear()} Remotva. Made for remote humans.
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: "var(--accent)" }}
              />
              All systems remote
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

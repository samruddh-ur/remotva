import type { Metadata } from "next";
import Link from "next/link";
import DashboardShell from "@/components/DashboardShell";
import StatTile from "@/components/StatTile";
import { salaryLabel } from "@/data/jobs";
import { applications, stages, type Stage } from "@/data/dashboard";
import {
  IconDashboard,
  IconChat,
  IconBolt,
  IconSalary,
  IconResume,
  IconPen,
  IconCheck,
  IconArrow,
} from "@/components/icons";

export const metadata: Metadata = { title: "Overview · Remotva" };

const stageMeta: Record<Stage, { tint: string }> = {
  Saved: { tint: "var(--ink-faint)" },
  Applied: { tint: "var(--primary)" },
  Interviewing: { tint: "var(--accent-strong)" },
  Offer: { tint: "#3f9d6a" },
};

function ApplicationCard({
  app,
}: {
  app: (typeof applications)[number];
}) {
  return (
    <Link
      href={`/jobs/${app.slug}`}
      className="card-warm block p-3.5 transition hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-3">
        <div
          className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] text-[18px]"
          style={{ background: "var(--sand)" }}
        >
          {app.logo}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-bold leading-tight text-ink">
            {app.role}
          </p>
          <p className="text-[12.5px] font-medium text-ink-soft">{app.company}</p>
        </div>
        <span className="tabular text-[12px] font-bold text-accent-strong">
          {app.match}%
        </span>
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        <span className="chip tabular !py-0.5 !text-[11px]">
          {salaryLabel(app.salaryLow, app.salaryHigh)}
        </span>
        {app.resumeTuned && (
          <span
            className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10.5px] font-semibold"
            style={{ background: "var(--glow-soft)", color: "var(--accent-strong)" }}
          >
            <IconCheck className="h-3 w-3" /> Resume
          </span>
        )}
        {app.coverDrafted && (
          <span
            className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10.5px] font-semibold"
            style={{ background: "var(--glow-soft)", color: "var(--accent-strong)" }}
          >
            <IconCheck className="h-3 w-3" /> Cover
          </span>
        )}
      </div>

      <p className="mt-2.5 border-t border-hairline pt-2.5 text-[12px] font-medium text-ink-soft">
        {app.nextStep}
      </p>
    </Link>
  );
}

export default function DashboardOverview() {
  const activeCount = applications.filter((a) => a.stage !== "Saved").length;
  const interviewCount = applications.filter(
    (a) => a.stage === "Interviewing"
  ).length;
  const offerCount = applications.filter((a) => a.stage === "Offer").length;
  const avgMatch = Math.round(
    applications.reduce((s, a) => s + a.match, 0) / applications.length
  );

  return (
    <DashboardShell title="Overview">
      {/* greeting */}
      <div className="mb-5">
        <h2 className="text-[22px] font-extrabold tracking-tight text-ink">
          Good to see you, Amara
        </h2>
        <p className="mt-1 text-[14.5px] text-ink-soft">
          You have{" "}
          <span className="font-semibold text-ink">{interviewCount} interviews</span>{" "}
          in flight and{" "}
          <span className="font-semibold text-ink">{offerCount} offer</span> to
          review.
        </p>
      </div>

      {/* stats */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <StatTile icon={IconDashboard} value={`${activeCount}`} label="Active applications" />
        <StatTile icon={IconChat} value={`${interviewCount}`} label="Interviewing" />
        <StatTile icon={IconBolt} value={`${avgMatch}%`} label="Avg. match" accent />
        <StatTile icon={IconSalary} value={`${offerCount}`} label="Offers" />
      </div>

      {/* pipeline */}
      <div className="mt-8 flex items-center justify-between">
        <h3 className="text-[18px] font-extrabold tracking-tight text-ink">
          Your pipeline
        </h3>
        <Link
          href="/jobs"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-accent-strong transition hover:gap-2.5"
        >
          Add a role <IconArrow className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-4 grid gap-3.5 md:grid-cols-2 xl:grid-cols-4">
        {stages.map((stage) => {
          const items = applications.filter((a) => a.stage === stage);
          return (
            <div key={stage} className="rounded-[22px] bg-sand/50 p-3">
              <div className="mb-3 flex items-center justify-between px-1.5">
                <span className="flex items-center gap-2 text-[13px] font-bold text-ink">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: stageMeta[stage].tint }}
                  />
                  {stage}
                </span>
                <span className="tabular text-[12px] font-semibold text-ink-faint">
                  {items.length}
                </span>
              </div>
              <div className="space-y-3">
                {items.map((app) => (
                  <ApplicationCard key={app.id} app={app} />
                ))}
                {items.length === 0 && (
                  <p className="px-1.5 py-6 text-center text-[12.5px] text-ink-faint">
                    Nothing here yet
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* AI concierge documents */}
      <div className="mt-8">
        <h3 className="text-[18px] font-extrabold tracking-tight text-ink">
          Your concierge is on it
        </h3>
        <div className="mt-4 grid gap-3.5 md:grid-cols-3">
          {[
            {
              icon: IconResume,
              title: "Resume optimization",
              body: "7 tailored versions ready — one per application, tuned to each posting.",
              cta: "Review resumes",
            },
            {
              icon: IconPen,
              title: "Cover letters",
              body: "5 drafted in each company's voice. 2 more waiting on your go-ahead.",
              cta: "Review drafts",
            },
            {
              icon: IconSalary,
              title: "Offer to review",
              body: "Northwind offered $158k — just above the market midpoint for this role.",
              cta: "Open negotiation notes",
            },
          ].map((c) => (
            <div key={c.title} className="glass rounded-[20px] p-5">
              <span
                className="grid h-10 w-10 place-items-center rounded-[12px] text-white"
                style={{
                  background:
                    "linear-gradient(150deg,var(--primary),var(--primary-deep))",
                }}
              >
                <c.icon className="h-5 w-5" />
              </span>
              <h4 className="mt-3.5 text-[15px] font-bold tracking-tight text-ink">
                {c.title}
              </h4>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">
                {c.body}
              </p>
              <button className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-strong transition hover:gap-2.5">
                {c.cta} <IconArrow className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-[12px] text-ink-faint">
          Demo — AI generation is mocked for now.
        </p>
      </div>
    </DashboardShell>
  );
}

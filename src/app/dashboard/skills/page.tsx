import type { Metadata } from "next";
import DashboardShell from "@/components/DashboardShell";
import { skillGap as sg } from "@/data/dashboard";
import { IconSkill, IconCheck, IconArrow, IconBolt } from "@/components/icons";

export const metadata: Metadata = { title: "Skill-gap analysis · Remotva" };

export default function SkillsPage() {
  const gaps = sg.skills.filter((s) => s.you < s.target);

  return (
    <DashboardShell title="Skill-gap analysis">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
        {/* fit summary */}
        <div className="glass flex flex-col items-center rounded-[24px] p-7 text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
            Fit for
          </p>
          <p className="mt-1 text-[16px] font-extrabold tracking-tight text-ink">
            {sg.targetRole}
          </p>

          {/* radial gauge */}
          <div className="relative mt-5 grid h-40 w-40 place-items-center">
            <svg viewBox="0 0 120 120" className="h-40 w-40 -rotate-90">
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="var(--sand)"
                strokeWidth="12"
              />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="url(#g)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${(sg.overall / 100) * 2 * Math.PI * 52} ${2 * Math.PI * 52}`}
              />
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="var(--primary)" />
                  <stop offset="1" stopColor="var(--accent)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="tabular text-[34px] font-extrabold leading-none text-ink">
                {sg.overall}%
              </span>
              <span className="text-[12px] font-medium text-ink-soft">match</span>
            </div>
          </div>

          <p className="mt-5 text-[13.5px] leading-relaxed text-ink-soft">
            Close{" "}
            <span className="font-semibold text-ink">{gaps.length} gaps</span> to
            reach a strong 95%+ fit. Est.{" "}
            <span className="tabular font-semibold text-ink">
              {sg.recommendations.reduce((h, r) => h + r.hours, 0)}h
            </span>{" "}
            of focused learning.
          </p>
        </div>

        {/* skills breakdown */}
        <div className="glass rounded-[24px] p-6">
          <h3 className="flex items-center gap-2 text-[16px] font-extrabold tracking-tight text-ink">
            <IconSkill className="h-5 w-5 text-accent-strong" /> Your skills vs the role
          </h3>
          <div className="mt-5 space-y-4">
            {sg.skills.map((sk) => {
              const met = sk.you >= sk.target;
              return (
                <div key={sk.name}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[13.5px] font-semibold text-ink">
                      {sk.name}
                    </span>
                    <span className="flex items-center gap-1.5 text-[12px] font-medium text-ink-soft">
                      {met ? (
                        <span className="inline-flex items-center gap-1 text-[color:var(--accent-strong)]">
                          <IconCheck className="h-3.5 w-3.5" /> met
                        </span>
                      ) : (
                        <span className="tabular text-[color:var(--accent-strong)] font-bold">
                          +{sk.target - sk.you} to target
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="relative h-3 rounded-full bg-sand">
                    {/* your level */}
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${sk.you}%`,
                        background: met
                          ? "linear-gradient(90deg,var(--primary),var(--primary-deep))"
                          : "linear-gradient(90deg,var(--primary),var(--accent))",
                      }}
                    />
                    {/* target marker */}
                    <div
                      className="absolute -top-1 h-5 w-0.5 rounded bg-ink/50"
                      style={{ left: `${sk.target}%` }}
                      title={`Target ${sk.target}%`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 flex items-center gap-2 text-[12px] text-ink-faint">
            <span className="h-3 w-0.5 rounded bg-ink/50" /> marker = level this
            role expects
          </p>
        </div>
      </div>

      {/* recommendations */}
      <div className="mt-8">
        <h3 className="text-[18px] font-extrabold tracking-tight text-ink">
          Recommended to close your gaps
        </h3>
        <div className="mt-4 grid gap-3.5 md:grid-cols-3">
          {sg.recommendations.map((r) => (
            <div key={r.title} className="glass rounded-[20px] p-5">
              <div className="flex items-center justify-between">
                <span
                  className="grid h-10 w-10 place-items-center rounded-[12px] text-white"
                  style={{
                    background:
                      "linear-gradient(150deg,var(--primary),var(--primary-deep))",
                  }}
                >
                  <IconBolt className="h-5 w-5" />
                </span>
                <span className="chip tabular !text-[11px]">{r.hours}h</span>
              </div>
              <h4 className="mt-3.5 text-[15px] font-bold leading-tight tracking-tight text-ink">
                {r.title}
              </h4>
              <p className="mt-1 text-[12.5px] font-medium text-ink-soft">
                {r.provider}
              </p>
              <div
                className="mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold"
                style={{ background: "var(--glow-soft)", color: "var(--accent-strong)" }}
              >
                Closes: {r.closes}
              </div>
              <button className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-strong transition hover:gap-2.5">
                Start learning <IconArrow className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-[12px] text-ink-faint">
          Demo — analysis and recommendations are mocked for now.
        </p>
      </div>
    </DashboardShell>
  );
}

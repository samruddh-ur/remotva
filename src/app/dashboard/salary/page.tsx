import type { Metadata } from "next";
import DashboardShell from "@/components/DashboardShell";
import { salaryInsight as s } from "@/data/dashboard";
import { IconSalary, IconBolt, IconCheck, IconGlobe } from "@/components/icons";

export const metadata: Metadata = { title: "Salary insights · Remotva" };

export default function SalaryPage() {
  const span = s.predictedHigh - s.predictedLow;
  const targetPct = ((s.yourTarget - s.predictedLow) / span) * 100;
  const midPct = ((s.predictedMid - s.predictedLow) / span) * 100;
  const maxMarket = Math.max(...s.market.map((m) => m.value));

  return (
    <DashboardShell title="Salary insights">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div>
          <h2 className="text-[22px] font-extrabold tracking-tight text-ink">
            Salary prediction
          </h2>
          <p className="mt-1 text-[14.5px] text-ink-soft">
            {s.role} · {s.region}
          </p>
        </div>
        <span
          className="chip ml-auto"
          style={{
            background: "var(--glow-soft)",
            color: "var(--accent-strong)",
            borderColor: "rgba(233,176,92,0.4)",
          }}
        >
          <IconBolt className="h-3.5 w-3.5" /> {s.confidence} confidence
        </span>
      </div>

      {/* prediction card */}
      <div className="glass rounded-[24px] p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
              Predicted range
            </p>
            <p className="mt-2 tabular text-[34px] font-extrabold leading-none text-ink">
              ${s.predictedLow}k
              <span className="mx-2 text-ink-faint">–</span>${s.predictedHigh}k
            </p>
          </div>
          <div className="text-right">
            <p className="text-[13px] font-medium text-ink-soft">Your target</p>
            <p className="tabular text-[22px] font-extrabold text-accent-strong">
              ${s.yourTarget}k
            </p>
          </div>
        </div>

        {/* range bar */}
        <div className="mt-8 mb-2">
          <div
            className="relative h-3 rounded-full"
            style={{
              background:
                "linear-gradient(90deg,var(--sand),var(--primary) 55%,var(--accent))",
            }}
          >
            {/* midpoint marker */}
            <div
              className="absolute -top-1 h-5 w-0.5 rounded bg-ink/40"
              style={{ left: `${midPct}%` }}
            />
            {/* target marker */}
            <div
              className="absolute -top-2.5 flex -translate-x-1/2 flex-col items-center"
              style={{ left: `${targetPct}%` }}
            >
              <span className="wish-glow grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-accent text-[11px] font-bold text-[#3a2a14]">
                ★
              </span>
            </div>
          </div>
          <div className="mt-2.5 flex justify-between tabular text-[12px] font-medium text-ink-faint">
            <span>${s.predictedLow}k</span>
            <span>midpoint ${s.predictedMid}k</span>
            <span>${s.predictedHigh}k</span>
          </div>
        </div>

        <p className="mt-5 flex items-center gap-2 text-[13px] text-ink-soft">
          <IconGlobe className="h-4 w-4 text-accent-strong" />
          Based on{" "}
          <span className="tabular font-semibold text-ink">
            {s.basedOn.toLocaleString()}
          </span>{" "}
          recent remote offers for comparable roles.
        </p>
      </div>

      {/* percentiles */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="glass rounded-[24px] p-6">
          <h3 className="flex items-center gap-2 text-[16px] font-extrabold tracking-tight text-ink">
            <IconSalary className="h-5 w-5 text-accent-strong" /> Market distribution
          </h3>
          <div className="mt-5 space-y-3.5">
            {s.market.map((m) => {
              const isMid = m.label === "50th";
              return (
                <div key={m.label} className="flex items-center gap-3">
                  <span className="w-10 shrink-0 text-[12.5px] font-semibold text-ink-soft">
                    {m.label}
                  </span>
                  <div className="h-6 flex-1 overflow-hidden rounded-full bg-sand">
                    <div
                      className="flex h-full items-center justify-end rounded-full pr-2 text-[11px] font-bold text-white"
                      style={{
                        width: `${(m.value / maxMarket) * 100}%`,
                        background: isMid
                          ? "linear-gradient(90deg,var(--accent-strong),var(--accent))"
                          : "linear-gradient(90deg,var(--primary),var(--primary-deep))",
                      }}
                    >
                      <span className="tabular">${m.value}k</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* negotiation */}
        <div className="glass rounded-[24px] p-6">
          <h3 className="text-[16px] font-extrabold tracking-tight text-ink">
            Negotiation insights
          </h3>
          <p className="mt-1 text-[13.5px] text-ink-soft">
            Tuned to this role, your signal, and how this company usually operates.
          </p>
          <div className="mt-5 space-y-3.5">
            {s.tips.map((t, i) => (
              <div key={t.title} className="flex gap-3.5">
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white"
                  style={{
                    background:
                      "linear-gradient(150deg,var(--primary),var(--primary-deep))",
                  }}
                >
                  {i + 1}
                </span>
                <div>
                  <p className="text-[14px] font-bold text-ink">{t.title}</p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-ink-soft">
                    {t.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div
            className="mt-5 flex items-center gap-2 rounded-[14px] px-4 py-3 text-[13px] text-ink-soft"
            style={{ background: "var(--glow-soft)" }}
          >
            <IconCheck className="h-4 w-4 shrink-0 text-accent-strong" />
            Your target of ${s.yourTarget}k sits in the top quartile — defensible
            given your match scores.
          </div>
        </div>
      </div>

      <p className="mt-5 text-center text-[12px] text-ink-faint">
        Demo — predictions are illustrative mock data.
      </p>
    </DashboardShell>
  );
}

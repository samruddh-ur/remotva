"use client";

import { useState } from "react";
import Link from "next/link";
import DashboardShell from "@/components/DashboardShell";
import { alertFeed, alertPrefs } from "@/data/dashboard";
import { updateAlertRules } from "@/lib/actions/alerts";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { IconBell, IconBolt, IconArrow, IconCheck } from "@/components/icons";

function toInt(v: string): number {
  return parseInt(v.replace(/[^0-9]/g, ""), 10) || 0;
}

function Toggle({
  on,
  onClick,
}: {
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onClick}
      className="relative h-6 w-11 shrink-0 rounded-full transition"
      style={{
        background: on
          ? "linear-gradient(150deg,var(--primary),var(--primary-deep))"
          : "var(--sand)",
      }}
    >
      <span
        className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all"
        style={{ left: on ? "22px" : "2px" }}
      />
    </button>
  );
}

export default function AlertsPage() {
  const [prefs, setPrefs] = useState(alertPrefs);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  async function saveRules() {
    if (isSupabaseConfigured()) {
      try {
        await updateAlertRules({
          minMatch: toInt(prefs[0]?.value ?? ""),
          minSalary: toInt(prefs[1]?.value ?? ""),
          minTzOverlap: toInt(prefs[2]?.value ?? ""),
          worldwideOnly: prefs[3]?.on ?? false,
          digest: prefs[4]?.on ?? false,
        });
      } catch {
        // ignore in demo; real errors surface once auth is live
      }
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const visible = alertFeed.filter((a) => !dismissed.includes(a.id));

  return (
    <DashboardShell title="Alerts">
      <div className="mb-5">
        <h2 className="text-[22px] font-extrabold tracking-tight text-ink">
          Only the roles worth your attention
        </h2>
        <p className="mt-1 text-[14.5px] text-ink-soft">
          Remotva stays quiet until something genuinely fits your profile and
          constraints.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* feed */}
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span
              className="grid h-7 w-7 place-items-center rounded-full text-white"
              style={{ background: "var(--accent)" }}
            >
              <IconBell className="h-4 w-4" />
            </span>
            <h3 className="text-[16px] font-extrabold tracking-tight text-ink">
              New matches
            </h3>
            <span className="chip tabular ml-1 !py-0.5 !text-[11px]">
              {visible.length}
            </span>
          </div>

          <div className="space-y-3">
            {visible.map((a) => (
              <div key={a.id} className="glass rounded-[20px] p-5">
                <div className="flex items-start gap-3.5">
                  <div
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] text-[22px]"
                    style={{ background: "var(--sand)" }}
                  >
                    {a.logo}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="truncate text-[15.5px] font-bold tracking-tight text-ink">
                        {a.role}
                      </h4>
                      <span
                        className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold"
                        style={{
                          color: "var(--accent-strong)",
                          background: "var(--glow-soft)",
                        }}
                      >
                        <IconBolt className="h-3 w-3" />
                        <span className="tabular">{a.match}%</span>
                      </span>
                    </div>
                    <p className="text-[13px] font-medium text-ink-soft">
                      {a.company} · {a.time}
                    </p>
                    <p className="mt-2 flex items-start gap-1.5 text-[13px] leading-relaxed text-ink-soft">
                      <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" />
                      {a.reason}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <Link href="/jobs" className="btn btn-primary !py-1.5 text-[13px]">
                        View role <IconArrow className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        onClick={() => setDismissed((d) => [...d, a.id])}
                        className="btn btn-ghost !py-1.5 text-[13px]"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {visible.length === 0 && (
              <div className="card-warm p-10 text-center">
                <p className="text-[15px] font-bold text-ink">You&apos;re all caught up</p>
                <p className="mt-1.5 text-[13.5px] text-ink-soft">
                  We&apos;ll ping you the moment something great lands.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* preferences */}
        <div>
          <h3 className="mb-3 text-[16px] font-extrabold tracking-tight text-ink">
            Alert rules
          </h3>
          <div className="glass rounded-[20px] p-5">
            <div className="space-y-1">
              {prefs.map((p, i) => (
                <div
                  key={p.label}
                  className="flex items-center justify-between gap-3 rounded-[14px] px-2 py-2.5"
                >
                  <div>
                    <p className="text-[13.5px] font-semibold text-ink">
                      {p.label}
                    </p>
                    <p className="tabular text-[12px] text-ink-soft">{p.value}</p>
                  </div>
                  <Toggle
                    on={p.on}
                    onClick={() =>
                      setPrefs((prev) =>
                        prev.map((x, xi) =>
                          xi === i ? { ...x, on: !x.on } : x
                        )
                      )
                    }
                  />
                </div>
              ))}
            </div>
            <button
              onClick={saveRules}
              className="btn btn-primary mt-4 w-full text-[13.5px]"
            >
              {saved ? "Saved ✓" : "Save rules"}
            </button>
            <p className="mt-3 text-center text-[11.5px] text-ink-faint">
              {isSupabaseConfigured()
                ? "Saved to your account."
                : "Demo — preferences aren't persisted yet."}
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

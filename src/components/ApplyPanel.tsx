"use client";

import { useEffect, useState } from "react";
import { type Job, salaryLabel } from "@/data/jobs";
import { applyToJob } from "@/lib/actions/applications";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { IconBolt, IconGlobe, IconPin, IconCheck, IconArrow } from "./icons";

type Stage = "idle" | "tuning" | "drafting" | "ready";

const steps: { key: Stage; label: string }[] = [
  { key: "tuning", label: "Tailoring your resume to this role" },
  { key: "drafting", label: "Drafting a cover letter in the company's voice" },
  { key: "ready", label: "Reviewing true-remote eligibility" },
];

export default function ApplyPanel({ job }: { job: Job }) {
  const [stage, setStage] = useState<Stage>("idle");

  useEffect(() => {
    if (stage === "idle" || stage === "ready") return;
    const next = stage === "tuning" ? "drafting" : "ready";
    const t = setTimeout(() => setStage(next), 1100);
    return () => clearTimeout(t);
  }, [stage]);

  const stageIndex = ["tuning", "drafting", "ready"].indexOf(stage);

  return (
    <aside className="lg:sticky lg:top-24">
      <div className="glass rounded-[24px] p-6">
        {/* match */}
        <div className="flex items-center justify-between">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold"
            style={{
              color: "var(--accent-strong)",
              background: "var(--glow-soft)",
              boxShadow: "inset 0 0 0 1px rgba(233,176,92,0.3)",
            }}
          >
            <IconBolt className="h-4 w-4" />
            <span className="tabular">{job.match}% match</span>
          </span>
        </div>

        <div className="mt-4 space-y-3 text-[14px]">
          <div className="flex items-center justify-between">
            <span className="text-ink-soft">Salary</span>
            <span className="tabular font-bold text-ink">
              {salaryLabel(job.salaryLow, job.salaryHigh)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-ink-soft">Region</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
              <IconGlobe className="h-4 w-4 text-accent-strong" /> {job.region}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-ink-soft">Time zone</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
              <IconPin className="h-4 w-4 text-accent-strong" /> {job.timezone}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-ink-soft">Type</span>
            <span className="font-semibold text-ink">
              {job.type} · {job.level}
            </span>
          </div>
        </div>

        <div className="my-5 h-px bg-hairline" />

        {stage === "idle" && (
          <>
            <button
              onClick={() => {
                // Persist the application once the DB is live; the animation
                // runs regardless.
                if (isSupabaseConfigured()) {
                  applyToJob(job.id).catch(() => {});
                }
                setStage("tuning");
              }}
              className="btn btn-primary w-full text-[15px]"
            >
              Apply with Remotva <IconArrow className="h-4 w-4" />
            </button>
            <p className="mt-3 text-center text-[12.5px] leading-relaxed text-ink-faint">
              Your concierge tailors the resume, drafts a cover letter and
              tracks the application.
            </p>
          </>
        )}

        {(stage === "tuning" || stage === "drafting") && (
          <div className="space-y-3">
            {steps.slice(0, 3).map((s, i) => {
              const done = i < stageIndex;
              const active = i === stageIndex;
              return (
                <div key={s.key} className="flex items-center gap-3">
                  <span
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-white transition"
                    style={{
                      background: done
                        ? "var(--primary)"
                        : active
                        ? "var(--accent)"
                        : "var(--sand)",
                    }}
                  >
                    {done ? (
                      <IconCheck className="h-3.5 w-3.5" />
                    ) : (
                      <span
                        className={
                          active ? "h-2 w-2 animate-pulse rounded-full bg-white" : ""
                        }
                      />
                    )}
                  </span>
                  <span
                    className={`text-[13.5px] ${
                      active ? "font-semibold text-ink" : "text-ink-soft"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {stage === "ready" && (
          <div className="wish-glow rounded-[18px] p-4" style={{ background: "var(--glow-soft)" }}>
            <div className="flex items-center gap-2">
              <span
                className="grid h-7 w-7 place-items-center rounded-full text-white"
                style={{ background: "var(--primary)" }}
              >
                <IconCheck className="h-4 w-4" />
              </span>
              <p className="text-[14px] font-bold text-ink">Application drafted</p>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
              Resume tuned and cover letter ready to review. It&apos;s now on your
              tracker.
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <button className="btn btn-primary w-full text-[13.5px]">
                Review tailored resume
              </button>
              <button className="btn btn-ghost w-full text-[13.5px]">
                Review cover letter
              </button>
            </div>
            <p className="mt-3 text-center text-[11.5px] text-ink-faint">
              Demo flow — AI generation is mocked for now.
            </p>
          </div>
        )}
      </div>

      <button className="btn btn-ghost mt-3 w-full text-[13.5px]">
        Save for later
      </button>
    </aside>
  );
}

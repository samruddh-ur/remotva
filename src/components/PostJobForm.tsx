"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { categories } from "@/data/jobs";
import { createJob } from "@/lib/actions/jobs";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { IconCheck, IconArrow, IconBolt } from "./icons";

const inputClass =
  "w-full rounded-[14px] border border-hairline bg-sand px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink-faint focus:border-[color:var(--accent)] focus:ring-4 focus:ring-[color:var(--glow-soft)]";
const labelClass = "mb-1.5 block text-[13.5px] font-semibold text-ink";

const levels = ["Junior", "Mid", "Senior", "Staff", "Lead"];
const types = ["Full-time", "Part-time", "Contract"];

export default function PostJobForm() {
  const router = useRouter();
  const [posted, setPosted] = useState(false);
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    // Once the DB is live, persist the role; otherwise show the demo success.
    if (isSupabaseConfigured()) {
      setSubmitting(true);
      setError(null);
      try {
        const { slug } = await createJob(new FormData(form));
        router.push(`/jobs/${slug}`);
        return;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Could not publish the role."
        );
        setSubmitting(false);
        return;
      }
    }

    setPosted(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (posted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="glass wish-glow rounded-[28px] p-10 text-center">
          <span
            className="mx-auto grid h-14 w-14 place-items-center rounded-full text-white"
            style={{
              background:
                "linear-gradient(150deg,var(--primary),var(--primary-deep))",
            }}
          >
            <IconCheck className="h-7 w-7" />
          </span>
          <h1 className="mt-5 text-[26px] font-extrabold tracking-tight text-ink">
            Your role is live
          </h1>
          <p className="mx-auto mt-3 max-w-md text-[15.5px] leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">
              {role || "Your role"}
            </span>{" "}
            at{" "}
            <span className="font-semibold text-ink">
              {company || "your company"}
            </span>{" "}
            is now being matched to candidates whose skills and time zone fit.
            We&apos;ll surface it only to genuinely relevant people.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/jobs" className="btn btn-primary text-[14px]">
              View the board <IconArrow className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setPosted(false)}
              className="btn btn-ghost text-[14px]"
            >
              Post another
            </button>
          </div>
          <p className="mt-6 text-[12px] text-ink-faint">
            Demo flow — postings aren&apos;t persisted yet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pb-16">
      <div className="pt-10">
        <span className="chip">
          <IconBolt className="h-3.5 w-3.5 text-accent-strong" /> For companies
        </span>
        <h1 className="mt-4 text-[clamp(2rem,4.5vw,2.8rem)] font-extrabold tracking-[-0.03em] text-ink">
          Post a remote role
        </h1>
        <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-ink-soft">
          Reach only the candidates who actually fit — matched on skills and
          time-zone overlap, not keyword spam.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass mt-8 rounded-[24px] p-6 sm:p-8">
        <div className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="role" className={labelClass}>
                Role title
              </label>
              <input
                id="role" name="role"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Senior Product Designer"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="company" className={labelClass}>
                Company
              </label>
              <input
                id="company" name="company"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Lumen Labs"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="category" className={labelClass}>
                Category
              </label>
              <select id="category" name="category" className={inputClass} defaultValue="">
                <option value="" disabled>
                  Select…
                </option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="level" className={labelClass}>
                Level
              </label>
              <select id="level" name="level" className={inputClass} defaultValue="Senior">
                {levels.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="type" className={labelClass}>
                Type
              </label>
              <select id="type" name="type" className={inputClass} defaultValue="Full-time">
                {types.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="region" className={labelClass}>
                Eligible region
              </label>
              <input
                id="region" name="region"
                placeholder="e.g. Worldwide, Americas + EU"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="timezone" className={labelClass}>
                Time-zone window
              </label>
              <input
                id="timezone" name="timezone"
                placeholder="e.g. UTC−3 to UTC+3"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="salaryLow" className={labelClass}>
                Salary min (USD/yr)
              </label>
              <input
                id="salaryLow" name="salaryLow"
                type="number"
                inputMode="numeric"
                placeholder="120000"
                className={`${inputClass} tabular`}
              />
            </div>
            <div>
              <label htmlFor="salaryHigh" className={labelClass}>
                Salary max (USD/yr)
              </label>
              <input
                id="salaryHigh" name="salaryHigh"
                type="number"
                inputMode="numeric"
                placeholder="160000"
                className={`${inputClass} tabular`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="tags" className={labelClass}>
              Key skills{" "}
              <span className="font-normal text-ink-faint">
                (comma-separated)
              </span>
            </label>
            <input
              id="tags" name="tags"
              placeholder="Figma, Design systems, Prototyping"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="description" className={labelClass}>
              Role description
            </label>
            <textarea
              id="description" name="description"
              rows={6}
              placeholder="What the role involves, who you're looking for, and what makes your team a great remote place to work…"
              className={`${inputClass} resize-y`}
            />
          </div>

          {/* AI assist note — amber accent */}
          <div
            className="flex items-center gap-3 rounded-[16px] px-4 py-3"
            style={{ background: "var(--glow-soft)" }}
          >
            <span
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white"
              style={{ background: "var(--primary)" }}
            >
              <IconBolt className="h-4 w-4" />
            </span>
            <p className="text-[13px] leading-relaxed text-ink-soft">
              Remotva will auto-generate a match score for each applicant and
              filter for true-remote eligibility before anyone reaches your inbox.
            </p>
          </div>
        </div>

        {error && (
          <p
            className="mt-5 rounded-[14px] px-3.5 py-3 text-[13px] font-medium"
            style={{ background: "rgba(194,107,74,0.12)", color: "#b5502f" }}
          >
            {error}
          </p>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary px-7 text-[15px] disabled:opacity-60"
          >
            {submitting ? "Publishing…" : "Publish role"}
            {!submitting && <IconArrow className="h-4 w-4" />}
          </button>
          <Link href="/jobs" className="btn btn-ghost text-[15px]">
            Cancel
          </Link>
          <span className="text-[12.5px] text-ink-faint">
            Free to post during beta
          </span>
        </div>
      </form>
    </div>
  );
}

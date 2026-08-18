"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { categories, type Job } from "@/data/jobs";
import { matchJobsToProfile, type SeekerProfile } from "@/lib/resume";
import {
  analyzeResumeAction,
  type AnalysisResult,
} from "@/lib/actions/analyze";
import { saveOnboarding } from "@/lib/actions/profile";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import JobCard from "./JobCard";
import { BrandMark } from "./SiteHeader";
import { IconArrow, IconCheck, IconResume, IconBolt } from "./icons";

const inputClass =
  "w-full rounded-[14px] border border-hairline bg-sand px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink-faint focus:border-[color:var(--accent)] focus:ring-4 focus:ring-[color:var(--glow-soft)]";
const labelClass = "mb-1.5 block text-[13.5px] font-semibold text-ink";

const prefs = ["Remote", "Hybrid", "Onsite"] as const;

function ChipInput({
  values,
  onChange,
  placeholder,
}: {
  values: string[];
  onChange: (v: string[]) => void;
  placeholder: string;
}) {
  const [draft, setDraft] = useState("");
  function add() {
    const v = draft.trim();
    if (v && !values.includes(v)) onChange([...values, v]);
    setDraft("");
  }
  return (
    <div>
      <div className="flex items-center gap-2 rounded-[14px] border border-hairline bg-sand px-3 py-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            }
          }}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent py-1 text-[15px] text-ink outline-none placeholder:text-ink-faint"
        />
        <button
          type="button"
          onClick={add}
          className="btn btn-ghost !px-3 !py-1.5 text-[13px]"
        >
          Add
        </button>
      </div>
      {values.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {values.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => onChange(values.filter((x) => x !== v))}
              className="chip transition hover:text-ink"
            >
              {v} ✕
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const STEPS = ["About you", "Skills & projects", "Preferences", "Resume"];

export default function OnboardingWizard({ jobs }: { jobs: Job[] }) {
  const [step, setStep] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // profile state
  const [experienceLevel, setExperienceLevel] =
    useState<SeekerProfile["experienceLevel"]>("experienced");
  const [yearsExperience, setYears] = useState(3);
  const [domain, setDomain] = useState("");
  const [role, setRole] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [projects, setProjects] = useState("");
  const [location, setLocation] = useState("");
  const [workPreference, setWorkPreference] =
    useState<SeekerProfile["workPreference"]>("Remote");
  const [languages, setLanguages] = useState<string[]>([]);
  const [resumeName, setResumeName] = useState<string | undefined>();
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const profile: SeekerProfile = {
    experienceLevel,
    yearsExperience: experienceLevel === "fresher" ? 0 : yearsExperience,
    domain,
    role,
    skills,
    projects,
    location,
    workPreference,
    languages,
    resumeName,
  };

  const matched = useMemo(
    () => (analysis ? matchJobsToProfile(jobs, profile).slice(0, 4) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [analysis]
  );

  const canContinue =
    (step === 0 && domain) ||
    (step === 1 && skills.length > 0) ||
    step === 2 ||
    step === 3;

  async function runAnalysis() {
    setAnalyzing(true);
    if (isSupabaseConfigured()) {
      saveOnboarding(profile).catch(() => {});
    }
    try {
      const fd = new FormData();
      if (resumeFile) fd.append("resume", resumeFile);
      const result = await analyzeResumeAction(profile, fd);
      setAnalysis(result);
    } finally {
      setAnalyzing(false);
    }
  }

  // ---------- results ----------
  if (analysis) {
    const circumference = 2 * Math.PI * 52;
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="flex items-center gap-2.5">
          <BrandMark />
        </div>

        <div className="glass mt-6 rounded-[28px] p-6 sm:p-8">
          <div className="grid gap-8 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="relative mx-auto grid h-40 w-40 place-items-center">
              <svg viewBox="0 0 120 120" className="h-40 w-40 -rotate-90">
                <circle cx="60" cy="60" r="52" fill="none" stroke="var(--sand)" strokeWidth="12" />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="url(#rg)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${(analysis.score / 100) * circumference} ${circumference}`}
                />
                <defs>
                  <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="var(--primary)" />
                    <stop offset="1" stopColor="var(--accent)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="tabular text-[36px] font-extrabold leading-none text-ink">
                  {analysis.score}
                </span>
                <span className="text-[12px] font-medium text-ink-soft">/ 100</span>
              </div>
            </div>

            <div>
              <span
                className="chip !text-[11px]"
                style={{
                  background: "var(--glow-soft)",
                  color: "var(--accent-strong)",
                  borderColor: "rgba(233,176,92,0.4)",
                }}
              >
                <IconBolt className="h-3 w-3" /> {analysis.verdict} resume
              </span>
              <h1 className="mt-3 text-[22px] font-extrabold tracking-tight text-ink">
                Your resume, analysed
              </h1>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                {analysis.summary}
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <div>
              <h2 className="text-[14px] font-bold text-ink">What's working</h2>
              <ul className="mt-2.5 space-y-2">
                {analysis.strengths.map((s) => (
                  <li key={s} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-soft">
                    <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-[14px] font-bold text-ink">To improve</h2>
              <ul className="mt-2.5 space-y-2">
                {analysis.improvements.map((s) => (
                  <li key={s} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-strong" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {analysis.keywords.length > 0 && (
            <div className="mt-6 rounded-[16px] px-4 py-3" style={{ background: "var(--glow-soft)" }}>
              <p className="text-[13px] font-medium text-ink-soft">
                <span className="font-bold text-ink">Add these keywords:</span>{" "}
                {analysis.keywords.join(" · ")}
              </p>
            </div>
          )}
        </div>

        {/* matched jobs */}
        <div className="mt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-[20px] font-extrabold tracking-tight text-ink">
              Jobs matched to you
            </h2>
            <Link
              href="/jobs"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent-strong transition hover:gap-2.5"
            >
              See all <IconArrow className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-1.5 text-[14px] text-ink-soft">
            Ranked against your {domain || "profile"} skills and{" "}
            {workPreference.toLowerCase()} preference.
          </p>
          <div className="mt-5 grid gap-3.5 lg:grid-cols-2">
            {matched.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/dashboard" className="btn btn-primary text-[15px]">
              Go to your dashboard <IconArrow className="h-4 w-4" />
            </Link>
            <Link href="/jobs" className="btn btn-ghost text-[15px]">
              Browse all roles
            </Link>
          </div>
          <p className="mt-5 text-center text-[12px] text-ink-faint">
            {analysis.source === "ai"
              ? analysis.usedResume
                ? "Your uploaded resume was read and analysed live by AI (Gemini)."
                : "Analysed live by AI (Gemini) from your profile — upload a resume for a deeper review."
              : "Demo — analysis is simulated. Add a free GEMINI_API_KEY to enable real AI."}
          </p>
        </div>
      </div>
    );
  }

  // ---------- wizard ----------
  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <div className="flex justify-center">
        <BrandMark />
      </div>

      {/* progress */}
      <div className="mt-7 flex items-center gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex-1">
            <div
              className="h-1.5 rounded-full transition"
              style={{
                background:
                  i <= step
                    ? "linear-gradient(90deg,var(--primary),var(--accent))"
                    : "var(--sand)",
              }}
            />
          </div>
        ))}
      </div>
      <p className="mt-3 text-[13px] font-semibold text-ink-soft">
        Step {step + 1} of {STEPS.length} · {STEPS[step]}
      </p>

      <div className="glass mt-4 rounded-[24px] p-6 sm:p-7">
        {/* STEP 1 — about you */}
        {step === 0 && (
          <div className="space-y-5">
            <div>
              <span className={labelClass}>Where are you in your career?</span>
              <div className="grid grid-cols-2 gap-2">
                {(["fresher", "experienced"] as const).map((lv) => (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => setExperienceLevel(lv)}
                    className="rounded-[14px] border px-4 py-3 text-[14px] font-semibold capitalize transition"
                    style={
                      experienceLevel === lv
                        ? {
                            background:
                              "linear-gradient(150deg,var(--primary),var(--primary-deep))",
                            color: "#fff5ea",
                            borderColor: "transparent",
                          }
                        : { borderColor: "var(--hairline)", color: "var(--ink)" }
                    }
                  >
                    {lv === "fresher" ? "Fresher / new grad" : "Experienced"}
                  </button>
                ))}
              </div>
            </div>

            {experienceLevel === "experienced" && (
              <div>
                <label htmlFor="years" className={labelClass}>
                  Years of experience — {yearsExperience}
                </label>
                <input
                  id="years"
                  type="range"
                  min={1}
                  max={20}
                  value={yearsExperience}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full accent-[color:var(--primary)]"
                />
              </div>
            )}

            <div>
              <label htmlFor="domain" className={labelClass}>
                Domain of work
              </label>
              <select
                id="domain"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className={inputClass}
              >
                <option value="">Select your field…</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="role" className={labelClass}>
                Current or target role{" "}
                <span className="font-normal text-ink-faint">(optional)</span>
              </label>
              <input
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Frontend Engineer"
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* STEP 2 — skills & projects */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <span className={labelClass}>Your skills</span>
              <ChipInput
                values={skills}
                onChange={setSkills}
                placeholder="Type a skill and press Enter"
              />
            </div>
            <div>
              <label htmlFor="projects" className={labelClass}>
                Notable projects{" "}
                <span className="font-normal text-ink-faint">(optional)</span>
              </label>
              <textarea
                id="projects"
                rows={5}
                value={projects}
                onChange={(e) => setProjects(e.target.value)}
                placeholder="Briefly describe 1–3 projects and their impact…"
                className={`${inputClass} resize-y`}
              />
            </div>
          </div>
        )}

        {/* STEP 3 — preferences */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <label htmlFor="location" className={labelClass}>
                Location
              </label>
              <input
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Bengaluru, India"
                className={inputClass}
              />
            </div>
            <div>
              <span className={labelClass}>Work preference</span>
              <div className="grid grid-cols-3 gap-2">
                {prefs.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setWorkPreference(p)}
                    className="rounded-[14px] border px-3 py-2.5 text-[14px] font-semibold transition"
                    style={
                      workPreference === p
                        ? {
                            background:
                              "linear-gradient(150deg,var(--primary),var(--primary-deep))",
                            color: "#fff5ea",
                            borderColor: "transparent",
                          }
                        : { borderColor: "var(--hairline)", color: "var(--ink)" }
                    }
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className={labelClass}>Languages</span>
              <ChipInput
                values={languages}
                onChange={setLanguages}
                placeholder="e.g. English, Hindi"
              />
            </div>
          </div>
        )}

        {/* STEP 4 — resume */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <span className={labelClass}>Upload your resume</span>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex w-full flex-col items-center gap-2 rounded-[16px] border border-dashed border-hairline bg-sand/50 px-4 py-8 text-center transition hover:bg-sand"
              >
                <span
                  className="grid h-11 w-11 place-items-center rounded-full text-white"
                  style={{
                    background:
                      "linear-gradient(150deg,var(--primary),var(--primary-deep))",
                  }}
                >
                  <IconResume className="h-5 w-5" />
                </span>
                <span className="text-[14px] font-semibold text-ink">
                  {resumeName ?? "Choose a PDF or Word file"}
                </span>
                <span className="text-[12px] text-ink-faint">
                  We&apos;ll analyse it and match you to roles
                </span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0] ?? null;
                  setResumeFile(f);
                  setResumeName(f?.name);
                }}
              />
            </div>

            <button
              type="button"
              onClick={runAnalysis}
              disabled={analyzing}
              className="btn btn-primary w-full text-[15px] disabled:opacity-60"
            >
              {analyzing ? "Analysing your resume…" : "Analyse & match me"}
              {!analyzing && <IconBolt className="h-4 w-4" />}
            </button>
            <p className="text-center text-[12px] text-ink-faint">
              You can add a resume later — analysis works from your profile too.
            </p>
          </div>
        )}

        {/* nav */}
        {step < 3 && (
          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="btn btn-ghost text-[14px] disabled:opacity-40"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canContinue}
              className="btn btn-primary text-[14px] disabled:opacity-50"
            >
              Continue <IconArrow className="h-4 w-4" />
            </button>
          </div>
        )}
        {step === 3 && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="btn btn-ghost text-[14px]"
            >
              Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

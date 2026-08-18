import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PhoneMock from "@/components/PhoneMock";
import JobCard from "@/components/JobCard";
import { getJobs } from "@/lib/data/jobs";
import {
  IconMatch,
  IconResume,
  IconPen,
  IconDashboard,
  IconSalary,
  IconSkill,
  IconBell,
  IconGlobe,
  IconChat,
  IconArrow,
  IconCheck,
} from "@/components/icons";

const features = [
  {
    icon: IconMatch,
    title: "AI job matching",
    body: "Ranked against your real skills and experience — not keyword soup. Every role comes with a match score you can trust.",
  },
  {
    icon: IconResume,
    title: "Resume optimization",
    body: "Tailors your resume to each posting, surfacing the phrasing and proof points that make recruiters lean in.",
  },
  {
    icon: IconPen,
    title: "AI cover letters",
    body: "A specific, human-sounding letter for every application in seconds — grounded in your history and the company's voice.",
  },
  {
    icon: IconDashboard,
    title: "Application tracking",
    body: "One warm dashboard for every application, stage and follow-up. Nothing slips, nothing forgotten.",
  },
  {
    icon: IconSalary,
    title: "Salary predictions",
    body: "Data-backed ranges before you apply, plus negotiation insight for the offer conversation.",
  },
  {
    icon: IconSkill,
    title: "Skill-gap analysis",
    body: "See exactly what stands between you and the role you want — with learning paths to close the gap.",
  },
  {
    icon: IconBell,
    title: "Only relevant alerts",
    body: "We stay quiet until something genuinely fits. High signal, zero doom-scroll.",
  },
  {
    icon: IconGlobe,
    title: "True-remote eligibility",
    body: "Filters by country and time-zone overlap, so “remote” actually means remote for you.",
  },
  {
    icon: IconChat,
    title: "Community insights",
    body: "Real interview experiences and honest notes on how responsive each company actually is.",
  },
];

const steps = [
  {
    n: "01",
    title: "Tell us who you are",
    body: "Import a resume or answer a few questions. Remotva builds a private profile of your skills, constraints and time zone.",
  },
  {
    n: "02",
    title: "Get matched, not spammed",
    body: "Our AI reads every fresh remote role and only surfaces the ones worth your attention — each with a match score and salary range.",
  },
  {
    n: "03",
    title: "Apply like you have a concierge",
    body: "Tuned resume, drafted cover letter, tracked application and negotiation notes — all handled, all in one place.",
  },
];

export default async function Home() {
  const jobs = await getJobs();
  return (
    <div className="relative">
      <SiteHeader />

      {/* ---------------- HERO ---------------- */}
      <section id="top" className="relative px-4 pb-10 pt-14 sm:pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rise">
            <span className="chip">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: "var(--accent)" }}
              />
              Now matching 40,000+ true-remote roles
            </span>

            <h1 className="mt-5 text-[clamp(2.4rem,6vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
              Your remote career,
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(120deg,var(--primary),var(--accent-strong))",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                handled like a concierge.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">
              Remotva reads every fresh remote job, matches it to your real
              skills and time zone, then tunes your resume, drafts the cover
              letter and tracks the whole thing. You just show up to interviews.
            </p>

            {/* search bar */}
            <form action="/jobs" className="mt-7 max-w-xl">
              <div className="card-warm flex items-center gap-2 p-2 pl-4">
                <IconMatch className="h-5 w-5 shrink-0 text-ink-faint" />
                <input
                  name="q"
                  aria-label="Search remote roles"
                  placeholder="Search “product designer”, “Go”, “growth”…"
                  className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-ink outline-none placeholder:text-ink-faint"
                />
                <button type="submit" className="btn btn-primary text-[14px]">
                  Match me <IconArrow className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px] text-ink-faint">
                <span className="font-medium">Popular:</span>
                {["Design", "Engineering", "Marketing", "Data", "Support"].map(
                  (t) => (
                    <Link key={t} href={`/jobs?q=${t}`} className="chip transition hover:text-ink">
                      {t}
                    </Link>
                  )
                )}
              </div>
            </form>

            {/* trust stats */}
            <div className="mt-9 flex flex-wrap gap-x-9 gap-y-4">
              {[
                { k: "40k+", v: "Remote roles" },
                { k: "96%", v: "Avg. top match" },
                { k: "120+", v: "Countries eligible" },
              ].map((s) => (
                <div key={s.v}>
                  <div className="tabular text-[26px] font-extrabold leading-none text-ink">
                    {s.k}
                  </div>
                  <div className="mt-1 text-[13px] font-medium text-ink-soft">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* hero phone */}
          <div className="relative flex justify-center lg:justify-end">
            <PhoneMock />
          </div>
        </div>
      </section>

      {/* ---------------- TRUST MARQUEE ---------------- */}
      <section className="overflow-hidden py-8">
        <p className="mb-5 text-center text-[13px] font-medium uppercase tracking-[0.16em] text-ink-faint">
          Sourcing roles from the teams building remote-first
        </p>
        <div className="relative mx-auto max-w-5xl [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="marquee-track gap-12 px-6">
            {[...Array(2)].flatMap((_, dup) =>
              [
                "Lumen Labs",
                "Cadence",
                "Marlow",
                "Fathom",
                "Beacon",
                "Meridian",
                "Northwind",
                "Halcyon",
              ].map((name) => (
                <span
                  key={`${dup}-${name}`}
                  className="whitespace-nowrap text-[19px] font-bold tracking-tight text-ink-faint"
                >
                  {name}
                </span>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ---------------- FEATURES ---------------- */}
      <section id="features" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">The whole job hunt, quietly handled</p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-[-0.02em] text-ink">
              Nine ways Remotva does the heavy lifting
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
              Each one runs on your profile — private, specific, and tuned to the
              exact role in front of you.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="glass group h-full rounded-[22px] p-6 transition duration-300 hover:-translate-y-1"
              >
                <span
                  className="grid h-11 w-11 place-items-center rounded-[14px] text-white transition group-hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(150deg,var(--primary),var(--primary-deep))",
                    boxShadow: "0 8px 20px -8px var(--shadow-strong)",
                  }}
                >
                  <f.icon className="h-[22px] w-[22px]" />
                </span>
                <h3 className="mt-4 text-[17px] font-bold tracking-tight text-ink">
                  {f.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section id="how" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="eyebrow">How it works</p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-[-0.02em] text-ink">
              Three steps to a shortlist that fits
            </h2>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="card-warm relative p-7">
                <span className="tabular text-[15px] font-bold text-accent-strong">
                  {s.n}
                </span>
                <h3 className="mt-3 text-[19px] font-extrabold tracking-tight text-ink">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-soft">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- JOB BOARD PREVIEW ---------------- */}
      <section id="jobs" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">Fresh today</p>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-[-0.02em] text-ink">
                Real roles, ranked for you
              </h2>
            </div>
            <Link
              href="/jobs"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-strong transition hover:gap-2.5"
            >
              See all matches <IconArrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-3.5 lg:grid-cols-2">
            {jobs.slice(0, 6).map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- COMMUNITY INSIGHT ---------------- */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="glass overflow-hidden rounded-[28px] p-8 sm:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="eyebrow">Community insights</p>
                <h2 className="mt-3 text-[clamp(1.7rem,3.5vw,2.4rem)] font-extrabold tracking-[-0.02em] text-ink">
                  Walk into interviews already knowing the room
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
                  Members share honest interview experiences and how responsive
                  each company really is — so you spend your energy on the teams
                  that actually reply.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {[
                    "Avg. reply time, per company",
                    "Real interview questions",
                    "Offer & negotiation notes",
                  ].map((t) => (
                    <span key={t} className="chip">
                      <IconCheck className="h-3.5 w-3.5 text-accent-strong" /> {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {[
                  {
                    q: "“Two rounds, both async-friendly. Heard back in 3 days — genuinely respectful of my time zone.”",
                    a: "Priya · Frontend Engineer",
                    tag: "Cadence",
                  },
                  {
                    q: "“The salary range Remotva predicted was spot on. I used the negotiation notes and got the top of the band.”",
                    a: "Marcus · Product Designer",
                    tag: "Lumen Labs",
                  },
                ].map((c) => (
                  <figure key={c.a} className="card-warm p-5">
                    <blockquote className="text-[15px] leading-relaxed text-ink">
                      {c.q}
                    </blockquote>
                    <figcaption className="mt-3 flex items-center justify-between text-[13px]">
                      <span className="font-semibold text-ink-soft">{c.a}</span>
                      <span className="chip">{c.tag}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- FOR COMPANIES ---------------- */}
      <section id="companies" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div
            className="wish-glow relative overflow-hidden rounded-[28px] p-8 text-center sm:p-14"
            style={{
              background:
                "linear-gradient(150deg,var(--primary),var(--primary-deep))",
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(80% 60% at 50% 0%, var(--glow-soft), transparent 60%)",
              }}
            />
            <div className="relative mx-auto max-w-2xl text-[#fdf3e7]">
              <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#f0c078]">
                For companies
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-[-0.02em]">
                Post a role, reach only the people who fit
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-[#fdf3e7]/85">
                Remotva puts your opening in front of candidates whose skills and
                time zone actually match — no more sifting through hundreds of
                unqualified applications.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/post"
                  className="btn text-[15px]"
                  style={{ background: "#f0c078", color: "#3a2a14" }}
                >
                  Post a job <IconArrow className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="btn text-[15px]"
                  style={{
                    color: "#fdf3e7",
                    border: "1px solid rgba(253,243,231,0.35)",
                  }}
                >
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- FINAL CTA ---------------- */}
      <section id="cta" className="px-4 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-extrabold tracking-[-0.03em] text-ink">
            Stop scrolling job boards.
            <br />
            Start getting matched.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">
            Build your profile in two minutes and see your first ranked matches
            today. Free to start — no résumé black holes.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/signup" className="btn btn-primary px-7 text-[16px]">
              Get started free <IconArrow className="h-4 w-4" />
            </Link>
            <Link href="/#features" className="btn btn-ghost px-7 text-[16px]">
              See how it works
            </Link>
          </div>
          <p className="mt-5 text-[13px] text-ink-faint">
            No credit card · Cancel anytime · Your data stays private
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

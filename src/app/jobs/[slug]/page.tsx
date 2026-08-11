import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ApplyPanel from "@/components/ApplyPanel";
import JobCard from "@/components/JobCard";
import { postedLabel } from "@/data/jobs";
import { getJobs, getJobBySlug } from "@/lib/data/jobs";
import { IconCheck, IconArrow, IconSkill } from "@/components/icons";

export async function generateStaticParams() {
  const jobs = await getJobs();
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) return { title: "Role not found · Remotva" };
  return {
    title: `${job.role} at ${job.company} · Remotva`,
    description: job.summary,
  };
}

function Section({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h2 className="text-[18px] font-extrabold tracking-tight text-ink">
        {title}
      </h2>
      <ul className="mt-3 space-y-2.5">
        {items.map((it) => (
          <li key={it} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
            <IconCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent-strong" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function JobDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) notFound();

  const all = await getJobs();
  const similar = all
    .filter((j) => j.id !== job.id && j.category === job.category)
    .slice(0, 2);
  const fallback = all.filter((j) => j.id !== job.id).slice(0, 2);
  const related = similar.length > 0 ? similar : fallback;

  return (
    <div className="relative min-h-screen">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 pb-16">
        {/* breadcrumb */}
        <nav className="pt-8 text-[13px] font-medium text-ink-faint">
          <Link href="/jobs" className="transition hover:text-ink">
            Find jobs
          </Link>
          <span className="px-1.5">/</span>
          <span className="text-ink-soft">{job.category}</span>
        </nav>

        {/* header */}
        <header className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start">
          <div
            className="grid h-16 w-16 shrink-0 place-items-center rounded-[18px] text-[32px]"
            style={{ background: "var(--sand)" }}
          >
            {job.logo}
          </div>
          <div className="flex-1">
            <h1 className="text-[clamp(1.7rem,3.5vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em] text-ink">
              {job.role}
            </h1>
            <p className="mt-1.5 text-[16px] font-medium text-ink-soft">
              {job.company} · {job.region} · {postedLabel(job.postedDays)}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {job.tags.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* body grid */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          {/* content */}
          <article className="space-y-9">
            <p className="text-[17px] leading-relaxed text-ink">{job.summary}</p>

            <div className="card-warm p-6">
              <h2 className="text-[15px] font-bold tracking-tight text-ink">
                About {job.company}
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                {job.about}
              </p>
            </div>

            <Section title="What you'll do" items={job.responsibilities} />
            <Section title="What we're looking for" items={job.requirements} />
            <Section title="Nice to have" items={job.niceToHave} />

            {/* skill-gap teaser — the amber concierge accent */}
            <div
              className="relative overflow-hidden rounded-[22px] p-6"
              style={{ background: "var(--glow-soft)" }}
            >
              <div className="flex items-start gap-4">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] text-white"
                  style={{
                    background:
                      "linear-gradient(150deg,var(--primary),var(--primary-deep))",
                  }}
                >
                  <IconSkill className="h-[22px] w-[22px]" />
                </span>
                <div>
                  <h3 className="text-[16px] font-extrabold tracking-tight text-ink">
                    You&apos;re a {job.match}% fit for this role
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-soft">
                    Remotva sees strong overlap on {job.tags[0]} and{" "}
                    {job.tags[1] ?? "core skills"}. Close the last gap with a
                    short learning path before you apply.
                  </p>
                  <button className="btn btn-ghost mt-3 text-[13.5px]">
                    See skill-gap analysis
                  </button>
                </div>
              </div>
            </div>

            <Section title="Benefits" items={job.benefits} />
          </article>

          {/* apply sidebar */}
          <ApplyPanel job={job} />
        </div>

        {/* related */}
        <section className="mt-16">
          <div className="flex items-center justify-between">
            <h2 className="text-[20px] font-extrabold tracking-tight text-ink">
              Similar roles
            </h2>
            <Link
              href="/jobs"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent-strong transition hover:gap-2.5"
            >
              Browse all <IconArrow className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-5 grid gap-3.5 lg:grid-cols-2">
            {related.map((j) => (
              <JobCard key={j.id} job={j} />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

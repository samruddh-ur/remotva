import Link from "next/link";
import { type Job, salaryLabel, postedLabel } from "@/data/jobs";
import { IconGlobe, IconPin, IconBolt } from "./icons";

export default function JobCard({ job }: { job: Job }) {
  return (
    <Link
      href={`/jobs/${job.slug}`}
      className="glass group flex items-center gap-4 rounded-[22px] p-5 transition hover:-translate-y-0.5"
    >
      <div
        className="grid h-14 w-14 shrink-0 place-items-center rounded-[16px] text-[26px]"
        style={{ background: "var(--sand)" }}
      >
        {job.logo}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-[16.5px] font-bold tracking-tight text-ink transition group-hover:text-primary">
          {job.role}
        </h3>
        <p className="text-[13.5px] font-medium text-ink-soft">
          {job.company} · {job.type}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="chip tabular">
            {salaryLabel(job.salaryLow, job.salaryHigh)}
          </span>
          <span className="chip">
            <IconGlobe className="h-3.5 w-3.5" /> {job.region}
          </span>
          <span className="chip">
            <IconPin className="h-3.5 w-3.5" /> {job.timezone}
          </span>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2 self-stretch">
        <span
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-bold"
          style={{
            color: "var(--accent-strong)",
            background: "var(--glow-soft)",
            boxShadow: "inset 0 0 0 1px rgba(233,176,92,0.3)",
          }}
        >
          <IconBolt className="h-3.5 w-3.5" />
          <span className="tabular">{job.match}%</span>
        </span>
        <span className="tabular text-[12px] font-medium text-ink-faint">
          {postedLabel(job.postedDays)}
        </span>
      </div>
    </Link>
  );
}

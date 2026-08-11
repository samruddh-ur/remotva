"use client";

import { useMemo, useState } from "react";
import { categories, type Category, type Job } from "@/data/jobs";
import JobCard from "./JobCard";
import { IconMatch, IconGlobe } from "./icons";

type Sort = "match" | "newest" | "salary";

const sortOptions: { key: Sort; label: string }[] = [
  { key: "match", label: "Best match" },
  { key: "newest", label: "Newest" },
  { key: "salary", label: "Salary" },
];

export default function JobBoard({
  initialQuery = "",
  jobs,
}: {
  initialQuery?: string;
  jobs: Job[];
}) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCats, setActiveCats] = useState<Category[]>([]);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("match");

  function toggleCat(c: Category) {
    setActiveCats((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = jobs.filter((j) => {
      const matchesQuery =
        !q ||
        j.role.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.category.toLowerCase().includes(q) ||
        j.tags.some((t) => t.toLowerCase().includes(q));
      const matchesCat = activeCats.length === 0 || activeCats.includes(j.category);
      const matchesRemote = !remoteOnly || j.region === "Worldwide";
      return matchesQuery && matchesCat && matchesRemote;
    });

    list = [...list].sort((a, b) => {
      if (sort === "newest") return a.postedDays - b.postedDays;
      if (sort === "salary") return b.salaryHigh - a.salaryHigh;
      return b.match - a.match;
    });
    return list;
  }, [query, activeCats, remoteOnly, sort]);

  const hasFilters = query || activeCats.length > 0 || remoteOnly;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      {/* header */}
      <div className="pt-10">
        <p className="eyebrow">Find jobs</p>
        <h1 className="mt-3 text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-[-0.03em] text-ink">
          Every fresh remote role, ranked for you
        </h1>
        <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-ink-soft">
          Only genuinely remote positions, with true-remote eligibility and an AI
          match score on each one.
        </p>
      </div>

      {/* search */}
      <div className="card-warm mt-7 flex items-center gap-2 p-2 pl-4">
        <IconMatch className="h-5 w-5 shrink-0 text-ink-faint" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search remote roles"
          placeholder="Search role, company, or skill…"
          className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-ink outline-none placeholder:text-ink-faint"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="btn btn-ghost px-3 py-1.5 text-[13px]"
          >
            Clear
          </button>
        )}
      </div>

      {/* filter row */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {categories.map((c) => {
          const on = activeCats.includes(c);
          return (
            <button
              key={c}
              onClick={() => toggleCat(c)}
              aria-pressed={on}
              className="chip transition"
              style={
                on
                  ? {
                      background:
                        "linear-gradient(150deg,var(--primary),var(--primary-deep))",
                      color: "#fff5ea",
                      borderColor: "transparent",
                    }
                  : undefined
              }
            >
              {c}
            </button>
          );
        })}
        <span className="mx-1 h-5 w-px bg-hairline" />
        <button
          onClick={() => setRemoteOnly((v) => !v)}
          aria-pressed={remoteOnly}
          className="chip transition"
          style={
            remoteOnly
              ? {
                  background: "var(--glow-soft)",
                  color: "var(--accent-strong)",
                  borderColor: "rgba(233,176,92,0.4)",
                }
              : undefined
          }
        >
          <IconGlobe className="h-3.5 w-3.5" /> Worldwide only
        </button>
      </div>

      {/* results header + sort */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[14px] font-medium text-ink-soft">
          <span className="tabular font-bold text-ink">{results.length}</span>{" "}
          {results.length === 1 ? "role" : "roles"}
          {hasFilters && " matching"}
        </p>
        <div className="flex items-center gap-1 rounded-full border border-hairline p-1">
          {sortOptions.map((o) => (
            <button
              key={o.key}
              onClick={() => setSort(o.key)}
              className="rounded-full px-3 py-1.5 text-[13px] font-semibold transition"
              style={
                sort === o.key
                  ? { background: "var(--sand)", color: "var(--ink)" }
                  : { color: "var(--ink-soft)" }
              }
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* results */}
      {results.length > 0 ? (
        <div className="mt-5 grid gap-3.5 lg:grid-cols-2">
          {results.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="card-warm mt-5 p-12 text-center">
          <p className="text-[17px] font-bold text-ink">No roles match yet</p>
          <p className="mt-2 text-[14.5px] text-ink-soft">
            Try clearing a filter or broadening your search.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setActiveCats([]);
              setRemoteOnly(false);
            }}
            className="btn btn-primary mt-5 text-[14px]"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

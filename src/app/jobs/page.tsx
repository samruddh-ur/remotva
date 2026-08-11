import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JobBoard from "@/components/JobBoard";
import { getJobs } from "@/lib/data/jobs";

export const metadata: Metadata = {
  title: "Find remote jobs · Remotva",
  description:
    "Browse genuinely remote roles ranked by AI match score, with true-remote eligibility and salary ranges.",
};

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const jobs = await getJobs();

  return (
    <div className="relative min-h-screen">
      <SiteHeader />
      <JobBoard initialQuery={q ?? ""} jobs={jobs} />
      <SiteFooter />
    </div>
  );
}

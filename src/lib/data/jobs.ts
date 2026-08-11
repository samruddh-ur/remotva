import {
  jobs as mockJobs,
  type Job,
  type Category,
  type Level,
  type EmploymentType,
} from "@/data/jobs";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { db } from "@/lib/db";
import type { Prisma } from "@prisma/client";

/**
 * Job data-access layer. Reads from the database once Supabase is configured;
 * otherwise (and on any error) falls back to the bundled mock data so the app
 * keeps working before the backend is provisioned.
 */

const categoryLabel: Record<string, Category> = {
  ENGINEERING: "Engineering",
  DESIGN: "Design",
  PRODUCT: "Product",
  MARKETING: "Marketing",
  DATA: "Data",
  CUSTOMER_SUCCESS: "Customer Success",
};
const levelLabel: Record<string, Level> = {
  JUNIOR: "Junior",
  MID: "Mid",
  SENIOR: "Senior",
  STAFF: "Staff",
  LEAD: "Lead",
};
const typeLabel: Record<string, EmploymentType> = {
  FULL_TIME: "Full-time",
  PART_TIME: "Part-time",
  CONTRACT: "Contract",
};

type JobWithCompany = Prisma.JobGetPayload<{ include: { company: true } }>;

// Deterministic placeholder match score until AI matching lands (Phase 3).
function placeholderMatch(slug: string): number {
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) & 0xffff;
  return 78 + (h % 20); // 78–97
}

function mapJob(row: JobWithCompany): Job {
  return {
    id: row.id,
    slug: row.slug,
    role: row.role,
    company: row.company.name,
    logo: row.company.logo,
    category: categoryLabel[row.category] ?? "Engineering",
    level: levelLabel[row.level] ?? "Mid",
    type: typeLabel[row.type] ?? "Full-time",
    tags: row.tags,
    salaryLow: row.salaryLow,
    salaryHigh: row.salaryHigh,
    timezone: row.timezone,
    region: row.region,
    postedDays: Math.max(
      0,
      Math.floor((Date.now() - row.postedAt.getTime()) / 86_400_000)
    ),
    match: placeholderMatch(row.slug),
    summary: row.summary,
    about: row.about,
    responsibilities: row.responsibilities,
    requirements: row.requirements,
    niceToHave: row.niceToHave,
    benefits: row.benefits,
  };
}

export async function getJobs(): Promise<Job[]> {
  if (!isSupabaseConfigured()) return mockJobs;
  try {
    const rows = await db.job.findMany({
      include: { company: true },
      orderBy: { postedAt: "desc" },
    });
    return rows.length ? rows.map(mapJob) : mockJobs;
  } catch {
    return mockJobs;
  }
}

export async function getJobBySlug(slug: string): Promise<Job | undefined> {
  if (!isSupabaseConfigured()) return mockJobs.find((j) => j.slug === slug);
  try {
    const row = await db.job.findUnique({
      where: { slug },
      include: { company: true },
    });
    return row ? mapJob(row) : undefined;
  } catch {
    return mockJobs.find((j) => j.slug === slug);
  }
}

"use server";

import { revalidatePath } from "next/cache";
import type { Category, Level, EmploymentType } from "@prisma/client";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Create an employer job posting. Wire into PostJobForm once the DB is live.
 * Inert until Supabase is configured and a user is signed in.
 */

function slugify(role: string, company: string) {
  return `${role}-${company}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createJob(formData: FormData) {
  if (!isSupabaseConfigured())
    throw new Error("Database not connected yet — see SETUP.md.");
  const user = await getCurrentUser();
  if (!user) throw new Error("You need to be signed in to post a job.");

  const role = String(formData.get("role") ?? "").trim();
  const companyName = String(formData.get("company") ?? "").trim();
  if (!role || !companyName) throw new Error("Role and company are required.");

  const company = await db.company.create({
    data: { name: companyName, ownerId: user.id },
  });

  const tags = String(formData.get("tags") ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const job = await db.job.create({
    data: {
      slug: `${slugify(role, companyName)}-${Date.now().toString(36)}`,
      role,
      companyId: company.id,
      category: String(formData.get("category") ?? "ENGINEERING") as Category,
      level: String(formData.get("level") ?? "MID") as Level,
      type: String(formData.get("type") ?? "FULL_TIME") as EmploymentType,
      tags,
      salaryLow: Number(formData.get("salaryLow") ?? 0),
      salaryHigh: Number(formData.get("salaryHigh") ?? 0),
      timezone: String(formData.get("timezone") ?? ""),
      region: String(formData.get("region") ?? "Worldwide"),
      summary: String(formData.get("summary") ?? ""),
      about: String(formData.get("description") ?? ""),
      responsibilities: [],
      requirements: [],
      niceToHave: [],
      benefits: [],
      source: "EMPLOYER",
    },
  });

  revalidatePath("/jobs");
  return { slug: job.slug };
}

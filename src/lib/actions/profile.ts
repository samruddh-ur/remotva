"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { SeekerProfile } from "@/lib/resume";

/**
 * Persist the onboarding answers to the user's profile. Inert until Supabase
 * is configured and a user is signed in; the wizard works on mock data either
 * way.
 */
export async function saveOnboarding(p: SeekerProfile) {
  if (!isSupabaseConfigured()) return;
  const user = await getCurrentUser();
  if (!user) return;

  const data = {
    headline: p.role || `${p.domain} · ${p.experienceLevel}`,
    domain: p.domain,
    experienceLevel: p.experienceLevel,
    yearsExperience: p.yearsExperience,
    skills: p.skills,
    projects: p.projects,
    location: p.location,
    workPreference: p.workPreference,
    languages: p.languages,
  };

  await db.profile.upsert({
    where: { userId: user.id },
    update: data,
    create: { userId: user.id, ...data },
  });

  revalidatePath("/dashboard");
}

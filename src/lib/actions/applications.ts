"use server";

import { revalidatePath } from "next/cache";
import type { Stage } from "@prisma/client";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Server actions for the application tracker. Wire these into JobCard,
 * ApplyPanel and the pipeline once the DB is live (see SETUP.md). They are
 * inert until Supabase is configured and a user is signed in.
 */

async function requireUser() {
  if (!isSupabaseConfigured())
    throw new Error("Database not connected yet — see SETUP.md.");
  const user = await getCurrentUser();
  if (!user) throw new Error("You need to be signed in.");
  return user;
}

export async function saveJob(jobId: string) {
  const user = await requireUser();
  await db.savedJob.upsert({
    where: { userId_jobId: { userId: user.id, jobId } },
    update: {},
    create: { userId: user.id, jobId },
  });
  // Mirror as a SAVED application so it shows on the tracker.
  await db.application.upsert({
    where: { userId_jobId: { userId: user.id, jobId } },
    update: {},
    create: { userId: user.id, jobId, stage: "SAVED" },
  });
  revalidatePath("/dashboard");
}

export async function unsaveJob(jobId: string) {
  const user = await requireUser();
  await db.savedJob.deleteMany({ where: { userId: user.id, jobId } });
  revalidatePath("/dashboard");
}

export async function applyToJob(jobId: string) {
  const user = await requireUser();
  await db.application.upsert({
    where: { userId_jobId: { userId: user.id, jobId } },
    update: { stage: "APPLIED" },
    create: { userId: user.id, jobId, stage: "APPLIED" },
  });
  revalidatePath("/dashboard");
}

export async function updateStage(applicationId: string, stage: Stage) {
  const user = await requireUser();
  // Scope by userId so a user can only move their own applications.
  await db.application.updateMany({
    where: { id: applicationId, userId: user.id },
    data: { stage },
  });
  revalidatePath("/dashboard");
}

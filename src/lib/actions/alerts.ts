"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Persist a user's alert rules. Wire into the Alerts page toggles once the DB
 * is live. Inert until Supabase is configured and a user is signed in.
 */
export async function updateAlertRules(rules: {
  minMatch?: number;
  minSalary?: number;
  minTzOverlap?: number;
  worldwideOnly?: boolean;
  digest?: boolean;
}) {
  if (!isSupabaseConfigured())
    throw new Error("Database not connected yet — see SETUP.md.");
  const user = await getCurrentUser();
  if (!user) throw new Error("You need to be signed in.");

  const existing = await db.alert.findFirst({ where: { userId: user.id } });
  if (existing) {
    await db.alert.update({ where: { id: existing.id }, data: rules });
  } else {
    await db.alert.create({ data: { userId: user.id, ...rules } });
  }
  revalidatePath("/dashboard/alerts");
}

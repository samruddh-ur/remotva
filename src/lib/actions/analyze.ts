"use server";

import {
  analyzeResume,
  type SeekerProfile,
  type ResumeAnalysis,
} from "@/lib/resume";
import { isAiConfigured } from "@/lib/ai/config";
import { geminiAnalyzeResume } from "@/lib/ai/gemini";

export type AnalysisResult = ResumeAnalysis & { source: "ai" | "mock" };

/**
 * Analyse a seeker profile. Uses the real AI provider (Gemini) when a key is
 * configured; otherwise — and on any API error — falls back to the built-in
 * mock engine so the flow always works.
 */
export async function analyzeResumeAction(
  profile: SeekerProfile
): Promise<AnalysisResult> {
  if (isAiConfigured()) {
    try {
      const result = await geminiAnalyzeResume(profile);
      return { ...result, source: "ai" };
    } catch {
      // fall through to mock
    }
  }
  return { ...analyzeResume(profile), source: "mock" };
}

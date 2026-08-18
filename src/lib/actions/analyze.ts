"use server";

import {
  analyzeResume,
  type SeekerProfile,
  type ResumeAnalysis,
} from "@/lib/resume";
import { isAiConfigured } from "@/lib/ai/config";
import { geminiAnalyzeResume } from "@/lib/ai/gemini";
import { extractResumeText } from "@/lib/resume-extract";

export type AnalysisResult = ResumeAnalysis & {
  source: "ai" | "mock";
  usedResume: boolean; // whether the uploaded file's text was read
};

/**
 * Analyse a seeker profile — and, if a resume file is attached, the extracted
 * text of that file. Uses Gemini when a key is configured, otherwise (and on
 * any error) the built-in mock engine.
 */
export async function analyzeResumeAction(
  profile: SeekerProfile,
  formData?: FormData
): Promise<AnalysisResult> {
  let resumeText = "";
  const file = formData?.get("resume");
  if (file instanceof File && file.size > 0) {
    resumeText = await extractResumeText(file);
  }
  const usedResume = resumeText.length > 20;

  if (isAiConfigured()) {
    try {
      const result = await geminiAnalyzeResume(
        profile,
        usedResume ? resumeText : undefined
      );
      return { ...result, source: "ai", usedResume };
    } catch {
      // fall through to mock
    }
  }

  return { ...analyzeResume(profile), source: "mock", usedResume };
}

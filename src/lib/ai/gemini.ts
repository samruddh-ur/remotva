import { AI_MODEL } from "./config";
import type { SeekerProfile, ResumeAnalysis } from "@/lib/resume";

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models";

const VERDICTS = ["Strong", "Solid", "Promising", "Needs work"] as const;

function fallbackVerdict(score: number): ResumeAnalysis["verdict"] {
  return score >= 85
    ? "Strong"
    : score >= 70
    ? "Solid"
    : score >= 55
    ? "Promising"
    : "Needs work";
}

/**
 * Analyse a seeker's profile with Google Gemini (free tier). Returns strict,
 * validated JSON. Throws on any API/parse error so the caller can fall back to
 * the mock engine.
 */
export async function geminiAnalyzeResume(
  p: SeekerProfile,
  resumeText?: string
): Promise<ResumeAnalysis> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY missing");

  const resumeBlock = resumeText
    ? `\n\nResume text extracted from the uploaded file — base your analysis primarily on this actual resume:\n"""\n${resumeText}\n"""`
    : "";

  const prompt = `You are an expert technical recruiter reviewing a candidate for remote roles.
Score how competitive their profile is from 0-100 and give concise, specific, actionable feedback.

Candidate:
- Experience: ${p.experienceLevel}${
    p.experienceLevel === "experienced" ? ` (${p.yearsExperience} years)` : ""
  }
- Domain: ${p.domain}
- Target role: ${p.role || "n/a"}
- Skills: ${p.skills.join(", ") || "none listed"}
- Projects: ${p.projects || "none described"}
- Location: ${p.location || "n/a"}
- Work preference: ${p.workPreference}
- Languages: ${p.languages.join(", ") || "n/a"}
- Resume file: ${p.resumeName || "not uploaded"}

verdict must be exactly one of: "Strong", "Solid", "Promising", "Needs work".
Give 2-4 strengths, 2-4 improvements, and 2-4 keywords the candidate should add.
Address the candidate as "you".${resumeBlock}`;

  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.4,
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          score: { type: "INTEGER" },
          verdict: { type: "STRING" },
          summary: { type: "STRING" },
          strengths: { type: "ARRAY", items: { type: "STRING" } },
          improvements: { type: "ARRAY", items: { type: "STRING" } },
          keywords: { type: "ARRAY", items: { type: "STRING" } },
        },
        required: [
          "score",
          "verdict",
          "summary",
          "strengths",
          "improvements",
          "keywords",
        ],
      },
    },
  };

  const res = await fetch(
    `${ENDPOINT}/${AI_MODEL}:generateContent?key=${key}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }
  );

  if (!res.ok) {
    throw new Error(`Gemini request failed: ${res.status}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Gemini returned no content");

  const parsed = JSON.parse(text) as ResumeAnalysis;
  const score = Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0)));

  return {
    score,
    verdict: VERDICTS.includes(parsed.verdict)
      ? parsed.verdict
      : fallbackVerdict(score),
    summary: String(parsed.summary ?? ""),
    strengths: (parsed.strengths ?? []).slice(0, 4).map(String),
    improvements: (parsed.improvements ?? []).slice(0, 4).map(String),
    keywords: (parsed.keywords ?? []).slice(0, 4).map(String),
  };
}

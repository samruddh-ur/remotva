import type { Job } from "@/data/jobs";

/**
 * Mock "AI engine" for resume analysis and job matching. Deterministic and
 * responsive to the user's inputs so the flow is demoable today; swap the
 * bodies for a Claude call (server-side) once ANTHROPIC_API_KEY is set.
 */

export type SeekerProfile = {
  experienceLevel: "fresher" | "experienced";
  yearsExperience: number;
  domain: string; // maps to a job category
  role: string;
  skills: string[];
  projects: string;
  location: string;
  workPreference: "Remote" | "Hybrid" | "Onsite";
  languages: string[];
  resumeName?: string;
};

export type ResumeAnalysis = {
  score: number; // 0–100
  verdict: "Strong" | "Solid" | "Promising" | "Needs work";
  summary: string;
  strengths: string[];
  improvements: string[];
  keywords: string[];
};

export function analyzeResume(p: SeekerProfile): ResumeAnalysis {
  let score = 50;
  score += Math.min(p.skills.length, 10) * 3; // up to +30
  if (p.projects.trim().length > 40) score += 8;
  score += Math.min(p.yearsExperience, 8); // up to +8
  if (p.experienceLevel === "experienced") score += 4;
  if (p.resumeName) score += 4;
  score = Math.max(42, Math.min(96, Math.round(score)));

  const verdict: ResumeAnalysis["verdict"] =
    score >= 85 ? "Strong" : score >= 70 ? "Solid" : score >= 55 ? "Promising" : "Needs work";

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (p.skills.length >= 6)
    strengths.push(`Broad, relevant skill set — ${p.skills.length} skills listed`);
  else improvements.push("List more relevant skills — aim for at least 6");

  if (p.projects.trim().length > 40)
    strengths.push("Concrete projects give recruiters something to evaluate");
  else improvements.push("Add 2–3 projects with measurable outcomes");

  if (p.yearsExperience >= 3)
    strengths.push(`${p.yearsExperience} years of experience reads as senior-ready`);
  if (p.experienceLevel === "fresher")
    improvements.push("Highlight internships, coursework and personal projects up top");

  strengths.push(`Clear ${p.workPreference.toLowerCase()}-ready ${p.domain} profile`);
  improvements.push("Quantify impact (%, $, scale) on each role or project");

  const summary =
    verdict === "Strong"
      ? "Your resume is in great shape — a few tweaks and you're ready to apply to top roles."
      : verdict === "Solid"
      ? "A solid resume. Tighten the improvements below to move into the top tier."
      : verdict === "Promising"
      ? "Good foundation. The suggestions below will make it noticeably stronger."
      : "Let's strengthen the basics below before you start applying.";

  return {
    score,
    verdict,
    summary,
    strengths,
    improvements,
    keywords: suggestKeywords(p),
  };
}

function suggestKeywords(p: SeekerProfile): string[] {
  const byDomain: Record<string, string[]> = {
    Engineering: ["System design", "Testing", "CI/CD", "Code review"],
    Design: ["Design systems", "Prototyping", "User research", "Accessibility"],
    Product: ["Roadmapping", "Experimentation", "Analytics", "Discovery"],
    Marketing: ["Lifecycle", "SEO", "Attribution", "Positioning"],
    Data: ["SQL", "Experimentation", "Modeling", "Dashboards"],
    "Customer Success": ["Onboarding", "Retention", "QBRs", "Expansion"],
  };
  const suggested = byDomain[p.domain] ?? [];
  const have = new Set(p.skills.map((s) => s.toLowerCase()));
  return suggested.filter((k) => !have.has(k.toLowerCase())).slice(0, 4);
}

// Re-rank jobs against the seeker's profile. Returns copies with an updated
// `match` score, best first.
export function matchJobsToProfile(jobs: Job[], p: SeekerProfile): Job[] {
  const skillSet = new Set(p.skills.map((s) => s.toLowerCase()));
  return jobs
    .map((j) => {
      let score = 58;
      const exact = j.tags.filter((t) => skillSet.has(t.toLowerCase())).length;
      score += exact * 10;
      const partial = j.tags.filter((t) =>
        [...skillSet].some(
          (s) =>
            s.length > 2 &&
            (t.toLowerCase().includes(s) || s.includes(t.toLowerCase()))
        )
      ).length;
      score += Math.min(partial, 3) * 3;
      if (p.domain && j.category.toLowerCase() === p.domain.toLowerCase())
        score += 14;
      if (p.workPreference === "Remote" && j.region === "Worldwide") score += 4;
      return { ...j, match: Math.max(52, Math.min(98, Math.round(score))) };
    })
    .sort((a, b) => b.match - a.match);
}

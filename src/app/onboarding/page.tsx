import type { Metadata } from "next";
import OnboardingWizard from "@/components/OnboardingWizard";
import { getJobs } from "@/lib/data/jobs";

export const metadata: Metadata = {
  title: "Set up your profile · Remotva",
  description:
    "Tell Remotva about your experience and skills, upload your resume, and get an instant AI review plus matched remote roles.",
};

export default async function OnboardingPage() {
  const jobs = await getJobs();
  return (
    <div className="brand-ground min-h-screen">
      <OnboardingWizard jobs={jobs} />
    </div>
  );
}

import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PostJobForm from "@/components/PostJobForm";

export const metadata: Metadata = {
  title: "Post a remote job · Remotva",
  description:
    "Post a genuinely remote role and reach only candidates who fit — matched on skills and time-zone overlap.",
};

export default function PostPage() {
  return (
    <div className="relative min-h-screen">
      <SiteHeader />
      <PostJobForm />
      <SiteFooter />
    </div>
  );
}

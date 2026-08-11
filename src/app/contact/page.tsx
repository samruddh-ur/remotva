import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactForm from "@/components/ContactForm";
import { IconBolt } from "@/components/icons";

export const metadata: Metadata = {
  title: "Talk to us · Remotva",
  description:
    "Tell us about the roles you're hiring for — Remotva matches your opening to candidates who actually fit.",
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 pb-16">
        <div className="pt-10">
          <span className="chip">
            <IconBolt className="h-3.5 w-3.5 text-accent-strong" /> For companies
          </span>
          <h1 className="mt-4 text-[clamp(2rem,4.5vw,2.8rem)] font-extrabold tracking-[-0.03em] text-ink">
            Talk to us
          </h1>
          <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-ink-soft">
            Hiring remote and want candidates who genuinely fit — on skills and
            time zone? Tell us what you&apos;re looking for and we&apos;ll be in
            touch.
          </p>
        </div>

        <div className="mt-8">
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

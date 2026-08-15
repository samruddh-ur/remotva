import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { IconCheck, IconArrow, IconBolt } from "@/components/icons";
import { createCheckoutSession } from "@/lib/actions/checkout";
import type { PaidPlan } from "@/lib/stripe/config";

export const metadata: Metadata = {
  title: "Pricing · Remotva",
  description:
    "Simple pricing for remote hiring. Start free, pay per post when a role matters, and move to a subscription when you hire continuously.",
};

const trust = [
  "No credit card to start",
  "Pay only when you need more reach",
  "Cancel anytime",
];

const categories = ["Engineering", "Design", "Marketing", "Data", "Product", "Support"];

const logic = [
  {
    name: "Free",
    text: "When you want to test Remotva or make an occasional hire.",
  },
  {
    name: "Growth",
    text: "When one role matters enough to justify more visibility and a stronger candidate flow.",
  },
  {
    name: "Scale",
    text: "When you hire often and want the lowest effective cost per post.",
  },
];

type Plan = {
  name: string;
  price: string;
  cadence: string;
  billing: string;
  badge: string;
  highlight: boolean;
  note?: string;
  blurb: string;
  cta: string;
  href: string;
  planKey?: PaidPlan; // paid plans check out via Stripe
  features: [string, string][];
};

const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    cadence: "",
    billing: "One-time",
    badge: "Start here",
    highlight: false,
    blurb:
      "Best for testing the platform and publishing your first remote role without commitment.",
    cta: "Start free",
    href: "/post",
    features: [
      ["Talent reach", "Standard listing"],
      ["Job posts", "1 / month"],
      ["Applicants", "25 max"],
      ["AI match screening", "Basic"],
      ["Candidate credits", "40 included"],
      ["Auto-refresh", "—"],
      ["Listing duration", "30 days"],
    ],
  },
  {
    name: "Growth",
    price: "$49",
    cadence: "/ post",
    billing: "Per post",
    badge: "Most popular",
    highlight: true,
    note: "A clear upgrade from free when the role matters.",
    blurb:
      "For one important hire that needs more reach, more applicants and stronger visibility.",
    cta: "Choose Growth",
    href: "/post",
    planKey: "growth",
    features: [
      ["Talent reach", "Email push to matches"],
      ["Job posts", "1 post"],
      ["Applicants", "100 max"],
      ["AI match screening", "Full + ranking"],
      ["Candidate credits", "80 included"],
      ["Auto-refresh", "Every 15 days"],
      ["Listing duration", "Extended visibility"],
    ],
  },
  {
    name: "Scale",
    price: "$358",
    cadence: "/ month",
    billing: "Subscription",
    badge: "Best value",
    highlight: false,
    note: "Only $17.90/post if you use all 20 active posts.",
    blurb:
      "For teams hiring continuously who want predictable cost per post and higher throughput.",
    cta: "Choose Scale",
    href: "/contact",
    planKey: "scale",
    features: [
      ["Talent reach", "Priority push + featured"],
      ["Active posts", "20 at once"],
      ["Applicants", "Up to 250 / post"],
      ["AI match screening", "Full + notes"],
      ["Candidate credits", "200 / month"],
      ["Auto-refresh", "Every 7 days"],
      ["Cancellation", "Anytime"],
    ],
  },
];

const advanced = [
  {
    name: "Scale 40",
    price: "$548",
    blurb: "For teams needing up to 40 active posts at the same time.",
  },
  {
    name: "Scale Unlimited",
    price: "$948",
    blurb:
      "For marketplaces, agencies and recruiting-heavy teams hiring continuously.",
  },
];

const faqs = [
  {
    q: "Can I really start for free?",
    a: "Yes — publish your first remote role on the Free plan with no credit card. You only pay when you want more reach.",
  },
  {
    q: "When should I upgrade to Growth?",
    a: "When a specific role matters and you want email push to matched candidates, more applicants, and extended visibility for that post.",
  },
  {
    q: "When does Scale make sense?",
    a: "When you hire continuously. Scale gives you 20 active posts and the lowest effective cost per post, with higher throughput.",
  },
  {
    q: "What's the difference between Growth and Scale?",
    a: "Growth is a one-time boost for a single post. Scale is a monthly subscription built for ongoing hiring with more capacity.",
  },
  {
    q: "Can I cancel Scale anytime?",
    a: "Yes. Scale is month-to-month — cancel whenever you like, no lock-in.",
  },
];

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div
      className={`relative flex h-full flex-col rounded-[24px] p-6 ${
        plan.highlight ? "glass wish-glow" : "glass"
      }`}
      style={
        plan.highlight
          ? { border: "1px solid rgba(233,176,92,0.5)" }
          : undefined
      }
    >
      <div className="flex items-center justify-between">
        <h3 className="text-[18px] font-extrabold tracking-tight text-ink">
          {plan.name}
        </h3>
        <span
          className="chip !text-[11px]"
          style={
            plan.highlight
              ? {
                  background: "var(--glow-soft)",
                  color: "var(--accent-strong)",
                  borderColor: "rgba(233,176,92,0.4)",
                }
              : undefined
          }
        >
          {plan.highlight && <IconBolt className="h-3 w-3" />}
          {plan.badge}
        </span>
      </div>

      <div className="mt-4 flex items-end gap-1.5">
        <span className="tabular text-[38px] font-extrabold leading-none text-ink">
          {plan.price}
        </span>
        {plan.cadence && (
          <span className="pb-1 text-[14px] font-medium text-ink-soft">
            {plan.cadence}
          </span>
        )}
      </div>
      <span className="mt-2 inline-flex w-fit rounded-full bg-sand px-2.5 py-1 text-[11px] font-semibold text-ink-soft">
        {plan.billing}
      </span>

      <p className="mt-4 text-[13.5px] leading-relaxed text-ink-soft">
        {plan.blurb}
      </p>

      {plan.note && (
        <p
          className="mt-3 rounded-[12px] px-3 py-2 text-[12px] font-medium"
          style={{ background: "var(--glow-soft)", color: "var(--accent-strong)" }}
        >
          {plan.note}
        </p>
      )}

      <div className="mt-5 space-y-0.5">
        {plan.features.map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between gap-3 border-t border-hairline py-2.5 text-[13px]"
          >
            <span className="text-ink-soft">{label}</span>
            <span className="text-right font-semibold text-ink">{value}</span>
          </div>
        ))}
      </div>

      {plan.planKey ? (
        <form action={createCheckoutSession} className="mt-6">
          <input type="hidden" name="plan" value={plan.planKey} />
          <button
            type="submit"
            className={`w-full text-[14px] ${
              plan.highlight ? "btn btn-primary" : "btn btn-ghost"
            }`}
          >
            {plan.cta}
            {plan.highlight && <IconArrow className="h-4 w-4" />}
          </button>
        </form>
      ) : (
        <Link
          href={plan.href}
          className={`mt-6 text-[14px] ${
            plan.highlight ? "btn btn-primary" : "btn btn-ghost"
          }`}
        >
          {plan.cta}
        </Link>
      )}
    </div>
  );
}

export default function PricingPage() {
  return (
    <div className="relative min-h-screen">
      <SiteHeader />

      {/* hero */}
      <section className="px-4 pt-12">
        <div className="mx-auto max-w-6xl">
          <span className="eyebrow">Pricing</span>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.4rem,6vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
            Simple pricing for serious remote hiring
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-soft">
            Start free, pay per post when you need more reach, and move to a
            subscription when hiring becomes a consistent part of your growth —
            with true-remote matching and no unnecessary complexity.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/post" className="btn btn-primary text-[15px]">
              Start free <IconArrow className="h-4 w-4" />
            </Link>
            <Link href="#plans" className="btn btn-ghost text-[15px]">
              Compare plans
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-7 gap-y-2.5">
            {trust.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-2 text-[13.5px] font-medium text-ink-soft"
              >
                <IconCheck className="h-4 w-4 text-accent-strong" /> {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((c) => (
              <span key={c} className="chip">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* which plan fits you */}
      <section className="px-4 pt-16">
        <div className="mx-auto max-w-6xl">
          <div className="glass rounded-[28px] p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-extrabold tracking-tight text-ink">
                Which plan fits you?
              </h2>
              <span className="chip !text-[11px]">Pricing logic</span>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {logic.map((l) => (
                <div key={l.name} className="card-warm p-5">
                  <p className="text-[15px] font-extrabold tracking-tight text-ink">
                    {l.name}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">
                    {l.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* plans */}
      <section id="plans" className="px-4 pt-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Plans</span>
            <h2 className="mt-3 text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold tracking-[-0.02em] text-ink">
              Choose the plan that matches your hiring rhythm
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-soft">
              Whether you&apos;re testing the platform, pushing one priority hire,
              or recruiting continuously, each plan maps to a clear stage of need.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-3">
            {plans.map((p) => (
              <PlanCard key={p.name} plan={p} />
            ))}
          </div>

          {/* advanced tiers */}
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {advanced.map((a) => (
              <div
                key={a.name}
                className="card-warm flex items-center justify-between gap-4 p-6"
              >
                <div>
                  <p className="text-[16px] font-extrabold tracking-tight text-ink">
                    {a.name}
                  </p>
                  <p className="mt-1 max-w-sm text-[13.5px] leading-relaxed text-ink-soft">
                    {a.blurb}
                  </p>
                </div>
                <div className="text-right">
                  <p className="tabular text-[22px] font-extrabold text-ink">
                    {a.price}
                  </p>
                  <p className="text-[12px] text-ink-soft">/ month</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pt-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-3 text-[clamp(1.7rem,3.5vw,2.4rem)] font-extrabold tracking-[-0.02em] text-ink">
              Common questions about pricing
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group glass rounded-[18px] px-5 py-4 [&_summary]:list-none"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-[15px] font-bold text-ink">
                  {f.q}
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sand text-ink-soft transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* final CTA */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div
            className="wish-glow relative overflow-hidden rounded-[28px] p-8 text-center sm:p-14"
            style={{
              background:
                "linear-gradient(150deg,var(--primary),var(--primary-deep))",
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(80% 60% at 50% 0%, var(--glow-soft), transparent 60%)",
              }}
            />
            <div className="relative mx-auto max-w-2xl text-[#fdf3e7]">
              <h2 className="text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-[-0.02em]">
                Start free, upgrade when hiring gets serious
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-[#fdf3e7]/85">
                Post your first remote role without friction, upgrade for better
                visibility when it matters, and move to Scale when hiring becomes
                a real growth engine.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/post"
                  className="btn text-[15px]"
                  style={{ background: "#f0c078", color: "#3a2a14" }}
                >
                  Start free <IconArrow className="h-4 w-4" />
                </Link>
                <Link
                  href="/jobs"
                  className="btn text-[15px]"
                  style={{
                    color: "#fdf3e7",
                    border: "1px solid rgba(253,243,231,0.35)",
                  }}
                >
                  Browse talent
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

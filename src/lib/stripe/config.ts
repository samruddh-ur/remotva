// True once Stripe keys are present. Until then the pricing CTAs fall back to
// the ordinary post/contact links so the site works without payments wired.
export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

// Server-side source of truth for what each plan costs — never trust an amount
// sent from the browser.
export type PaidPlan = "growth" | "scale";

export const PLAN_PRICING: Record<
  PaidPlan,
  { name: string; amount: number; mode: "payment" | "subscription" }
> = {
  growth: { name: "Remotva Growth — one job post", amount: 4900, mode: "payment" },
  scale: {
    name: "Remotva Scale — monthly subscription",
    amount: 35800,
    mode: "subscription",
  },
};

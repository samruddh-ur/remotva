"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getStripe } from "@/lib/stripe/client";
import {
  isStripeConfigured,
  PLAN_PRICING,
  type PaidPlan,
} from "@/lib/stripe/config";

// Starts a Stripe Checkout session for a paid plan and redirects the user to
// it. If Stripe isn't configured, falls back to the ordinary sign-up flow so
// the button still does something sensible.
export async function createCheckoutSession(formData: FormData) {
  const plan = String(formData.get("plan") ?? "") as PaidPlan;
  const origin = (await headers()).get("origin") ?? "";

  if (!isStripeConfigured() || !PLAN_PRICING[plan]) {
    redirect("/post");
  }

  const { name, amount, mode } = PLAN_PRICING[plan];
  const stripe = getStripe();

  const session = await stripe.checkout.sessions.create({
    mode,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: amount,
          product_data: { name },
          ...(mode === "subscription"
            ? { recurring: { interval: "month" as const } }
            : {}),
        },
      },
    ],
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/pricing`,
  });

  if (!session.url) redirect("/pricing");
  redirect(session.url);
}

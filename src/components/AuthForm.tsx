"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signIn, signUp, signInWithGoogle } from "@/lib/actions/auth";
import type { AuthState } from "@/lib/actions/types";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { IconArrow, IconCheck, IconGoogle } from "./icons";

const inputClass =
  "w-full rounded-[14px] border border-hairline bg-sand px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink-faint focus:border-[color:var(--accent)] focus:ring-4 focus:ring-[color:var(--glow-soft)]";
const labelClass = "mb-1.5 block text-[13px] font-semibold text-ink";

export default function AuthForm({
  mode,
  next = "/dashboard",
}: {
  mode: "login" | "signup";
  next?: string;
}) {
  const action = mode === "login" ? signIn : signUp;
  const [state, formAction, pending] = useActionState<AuthState, FormData>(
    action,
    undefined
  );
  const configured = isSupabaseConfigured();

  const verb = mode === "login" ? "Sign in" : "Sign up";

  return (
    <div className="space-y-4">
      {!configured && (
        <p className="rounded-[14px] border border-hairline bg-sand/60 px-3.5 py-3 text-[12.5px] leading-relaxed text-ink-soft">
          Accounts aren&apos;t connected yet — add your Supabase credentials to{" "}
          <code className="font-semibold text-ink">.env</code> (see{" "}
          <code className="font-semibold text-ink">SETUP.md</code>) to enable
          sign-in.
        </p>
      )}

      {/* Google OAuth */}
      <form action={signInWithGoogle}>
        <input type="hidden" name="next" value={next} />
        <button
          type="submit"
          disabled={!configured}
          className="btn w-full border border-hairline text-[15px] disabled:opacity-50"
          style={{ background: "var(--glass-bg-strong)", color: "var(--ink)" }}
        >
          <IconGoogle className="h-5 w-5" /> {verb} with Google
        </button>
      </form>

      <div className="flex items-center gap-3 py-0.5 text-[12px] font-medium text-ink-faint">
        <span className="h-px flex-1 bg-hairline" />
        or with email
        <span className="h-px flex-1 bg-hairline" />
      </div>

      <form action={formAction} className="space-y-4">
      {mode === "signup" && (
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Amara Mensah"
            className={inputClass}
          />
        </div>
      )}

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="password" className={labelClass}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          placeholder={mode === "signup" ? "At least 8 characters" : "••••••••"}
          className={inputClass}
        />
      </div>

      <input type="hidden" name="next" value={next} />

      {state?.error && (
        <p className="rounded-[14px] px-3.5 py-3 text-[13px] font-medium"
          style={{ background: "rgba(194,107,74,0.12)", color: "#b5502f" }}>
          {state.error}
        </p>
      )}
      {state?.message && (
        <p
          className="flex items-start gap-2 rounded-[14px] px-3.5 py-3 text-[13px] font-medium"
          style={{ background: "var(--glow-soft)", color: "var(--accent-strong)" }}
        >
          <IconCheck className="mt-0.5 h-4 w-4 shrink-0" /> {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary w-full text-[15px] disabled:opacity-60"
      >
        {pending
          ? "One moment…"
          : mode === "login"
          ? "Sign in"
          : "Create account"}
        {!pending && <IconArrow className="h-4 w-4" />}
      </button>

      </form>

      <p className="pt-1 text-center text-[13.5px] text-ink-soft">
        {mode === "login" ? (
          <>
            New to Remotva?{" "}
            <Link
              href="/signup"
              className="font-semibold text-accent-strong hover:underline"
            >
              Create an account
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-accent-strong hover:underline"
            >
              Sign in
            </Link>
          </>
        )}
      </p>
    </div>
  );
}

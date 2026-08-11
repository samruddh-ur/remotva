"use client";

import { useState } from "react";
import Link from "next/link";
import { formspreeEndpoint } from "@/lib/formspree";
import { IconArrow, IconCheck } from "./icons";

const inputClass =
  "w-full rounded-[14px] border border-hairline bg-sand px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink-faint focus:border-[color:var(--accent)] focus:ring-4 focus:ring-[color:var(--glow-soft)]";
const labelClass = "mb-1.5 block text-[13px] font-semibold text-ink";

type Status = "idle" | "sending" | "done" | "error";

export default function ContactForm() {
  const endpoint = formspreeEndpoint();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!endpoint) return;
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("done");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="glass wish-glow rounded-[24px] p-8 text-center">
        <span
          className="mx-auto grid h-12 w-12 place-items-center rounded-full text-white"
          style={{
            background: "linear-gradient(150deg,var(--primary),var(--primary-deep))",
          }}
        >
          <IconCheck className="h-6 w-6" />
        </span>
        <h2 className="mt-4 text-[20px] font-extrabold tracking-tight text-ink">
          Message sent
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-[14.5px] leading-relaxed text-ink-soft">
          Thanks for reaching out — we&apos;ll get back to you at the email you
          gave us shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="btn btn-ghost mt-5 text-[14px]"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-[24px] p-6 sm:p-8">
      {!endpoint && (
        <p className="mb-5 rounded-[14px] border border-hairline bg-sand/60 px-3.5 py-3 text-[12.5px] leading-relaxed text-ink-soft">
          The enquiry form isn&apos;t connected yet — add your Formspree id to{" "}
          <code className="font-semibold text-ink">NEXT_PUBLIC_FORMSPREE_ID</code>{" "}
          (see <code className="font-semibold text-ink">SETUP.md</code>) to start
          receiving messages by email.
        </p>
      )}

      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelClass}>
              Your name
            </label>
            <input id="name" name="name" required className={inputClass} />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Work email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="company" className={labelClass}>
            Company
          </label>
          <input id="company" name="company" className={inputClass} />
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            How can we help?
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Tell us about the roles you're hiring for…"
            className={`${inputClass} resize-y`}
          />
        </div>

        {status === "error" && (
          <p
            className="rounded-[14px] px-3.5 py-3 text-[13px] font-medium"
            style={{ background: "rgba(194,107,74,0.12)", color: "#b5502f" }}
          >
            Something went wrong sending your message. Please try again.
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={!endpoint || status === "sending"}
            className="btn btn-primary px-7 text-[15px] disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send message"}
            {status !== "sending" && <IconArrow className="h-4 w-4" />}
          </button>
          <Link href="/post" className="btn btn-ghost text-[15px]">
            Or post a job directly
          </Link>
        </div>
      </div>
    </form>
  );
}

import type { Metadata } from "next";
import DashboardShell from "@/components/DashboardShell";
import { companyPulse, experiences } from "@/data/dashboard";
import { IconChat, IconCheck, IconGlobe } from "@/components/icons";

export const metadata: Metadata = { title: "Community insights · Remotva" };

function pulseColor(v: number) {
  if (v >= 85) return "#3f9d6a";
  if (v >= 70) return "var(--accent-strong)";
  return "#c26b4a";
}

export default function CommunityPage() {
  return (
    <DashboardShell title="Community">
      <div className="mb-5">
        <h2 className="text-[22px] font-extrabold tracking-tight text-ink">
          Know the room before you walk in
        </h2>
        <p className="mt-1 text-[14.5px] text-ink-soft">
          Honest interview experiences and how responsive each company really is —
          from people who&apos;ve been through it.
        </p>
      </div>

      {/* company responsiveness */}
      <h3 className="mb-3 flex items-center gap-2 text-[16px] font-extrabold tracking-tight text-ink">
        <IconGlobe className="h-5 w-5 text-accent-strong" /> Company responsiveness
      </h3>
      <div className="grid gap-3.5 md:grid-cols-3">
        {companyPulse.map((c) => (
          <div key={c.company} className="glass rounded-[20px] p-5">
            <div className="flex items-center gap-3">
              <div
                className="grid h-11 w-11 place-items-center rounded-[13px] text-[20px]"
                style={{ background: "var(--sand)" }}
              >
                {c.logo}
              </div>
              <div>
                <p className="text-[15px] font-bold tracking-tight text-ink">
                  {c.company}
                </p>
                <p className="tabular text-[12.5px] font-medium text-ink-soft">
                  Replies in ~{c.avgReply} · {c.interviewRounds} rounds
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-[12px]">
                <span className="font-medium text-ink-soft">Responsiveness</span>
                <span
                  className="tabular font-bold"
                  style={{ color: pulseColor(c.responsiveness) }}
                >
                  {c.responsiveness}%
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-sand">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${c.responsiveness}%`,
                    background: pulseColor(c.responsiveness),
                  }}
                />
              </div>
            </div>

            <p className="mt-3.5 text-[13px] leading-relaxed text-ink-soft">
              {c.vibe}
            </p>
          </div>
        ))}
      </div>

      {/* interview experiences */}
      <h3 className="mb-3 mt-8 flex items-center gap-2 text-[16px] font-extrabold tracking-tight text-ink">
        <IconChat className="h-5 w-5 text-accent-strong" /> Interview experiences
      </h3>
      <div className="grid gap-3.5 md:grid-cols-3">
        {experiences.map((e) => (
          <figure key={e.author} className="glass flex flex-col rounded-[20px] p-5">
            <blockquote className="flex-1 text-[14px] leading-relaxed text-ink">
              “{e.quote}”
            </blockquote>
            <figcaption className="mt-4 flex items-center justify-between border-t border-hairline pt-3.5">
              <div>
                <p className="text-[13px] font-bold text-ink">{e.author}</p>
                <p className="text-[12px] text-ink-soft">
                  {e.role} · {e.company}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-ink-soft">
                <IconCheck className="h-3.5 w-3.5 text-accent-strong" />
                <span className="tabular">{e.helpful}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div
        className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[18px] p-5"
        style={{ background: "var(--glow-soft)" }}
      >
        <p className="text-[14px] font-medium text-ink-soft">
          Been through an interview recently? Help the next person.
        </p>
        <button className="btn btn-primary text-[13.5px]">
          Share your experience
        </button>
      </div>
      <p className="mt-4 text-center text-[12px] text-ink-faint">
        Demo — community data is illustrative mock content.
      </p>
    </DashboardShell>
  );
}

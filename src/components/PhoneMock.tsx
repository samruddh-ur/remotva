import { IconCheck, IconGlobe, IconBolt } from "./icons";

/**
 * The floating hero phone. The screen deliberately renders in the app's
 * *light* Material-3 flavor (raised cards, warm shadow, glossy sheen) so the
 * marketing page shows the real product surface.
 */
export default function PhoneMock() {
  return (
    <div className="relative mx-auto w-[292px] select-none sm:w-[318px]">
      {/* radial amber glow behind the phone */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--glow) 0%, transparent 62%)",
          filter: "blur(8px)",
          animation: "pulse-glow 6s ease-in-out infinite",
        }}
      />

      <div className="float">
        {/* device shell */}
        <div className="sheen relative overflow-hidden rounded-[44px] border border-black/10 bg-[#0f0b08] p-[10px] shadow-[0_40px_90px_-30px_rgba(90,58,34,0.6)]">
          {/* screen — pinned to the app's light cream ground */}
          <div className="relative overflow-hidden rounded-[34px] bg-[#fbf5ef] text-[#2a2019]">
            {/* status bar */}
            <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-semibold tabular text-[#2a2019]">
              <span>9:41</span>
              <span className="flex items-center gap-1 opacity-70">
                <span>􀙇</span>
                <span className="tabular">100%</span>
              </span>
            </div>

            {/* app header */}
            <div className="px-5 pb-2 pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#a56c22]">
                Today · 4 new fits
              </p>
              <h3 className="mt-0.5 text-[20px] font-extrabold tracking-tight text-[#2a2019]">
                Your matches
              </h3>
            </div>

            {/* the "wish granted" match card — the one deliberate amber accent */}
            <div className="mx-4 mb-3">
              <div
                className="sheen relative overflow-hidden rounded-[22px] p-4 text-white"
                style={{
                  background:
                    "linear-gradient(150deg,#8b5a3c 0%,#6e442c 100%)",
                  boxShadow:
                    "0 0 0 1px rgba(233,176,92,0.5),0 16px 34px -12px rgba(233,176,92,0.55)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#f0c078] px-2 py-0.5 text-[11px] font-bold text-[#3a2a14]">
                    <IconBolt className="h-3 w-3" /> 96% match
                  </span>
                  <span className="text-[11px] font-medium opacity-80">2h ago</span>
                </div>
                <h4 className="mt-2 text-[17px] font-bold leading-tight">
                  Senior Product Designer
                </h4>
                <p className="text-[13px] font-medium opacity-85">
                  Lumen Labs · Worldwide
                </p>
                <div className="mt-3 flex items-center gap-2 text-[12px] font-semibold">
                  <span className="tabular rounded-full bg-white/15 px-2 py-1">
                    $135k–165k
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-1">
                    <IconGlobe className="h-3.5 w-3.5" /> TZ ✓
                  </span>
                </div>
              </div>
            </div>

            {/* secondary rows */}
            {[
              { r: "Staff Frontend Engineer", c: "Cadence", m: 92, s: "$170k–210k" },
              { r: "Lifecycle Marketing Lead", c: "Marlow", m: 88, s: "$110k–140k" },
            ].map((j) => (
              <div
                key={j.r}
                className="mx-4 mb-2.5 flex items-center gap-3 rounded-[18px] bg-white p-3 shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_10px_22px_-16px_rgba(90,58,34,0.5)]"
              >
                <div className="grid h-9 w-9 place-items-center rounded-full bg-[#eee2d6] text-[15px]">
                  {j.c[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold text-[#2a2019]">
                    {j.r}
                  </p>
                  <p className="tabular text-[11px] font-medium text-[#2a2019]/60">
                    {j.c} · {j.s}
                  </p>
                </div>
                <span className="tabular text-[12px] font-bold text-[#a56c22]">
                  {j.m}%
                </span>
              </div>
            ))}

            {/* AI insight strip */}
            <div className="mx-4 mb-4 mt-1 flex items-center gap-2 rounded-[16px] border border-[#c0812f]/25 bg-[#eee2d6]/60 px-3 py-2.5">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#c0812f] text-white">
                <IconCheck className="h-3.5 w-3.5" />
              </span>
              <p className="text-[11.5px] font-medium leading-tight text-[#2a2019]/80">
                Resume tuned for this role. Cover letter drafted.
              </p>
            </div>

            {/* bottom tab bar */}
            <div className="flex items-center justify-around border-t border-black/5 bg-white/70 px-4 py-3 text-[10px] font-semibold text-[#2a2019]/50 backdrop-blur">
              <span className="text-[#8b5a3c]">● Matches</span>
              <span>Tracker</span>
              <span>Salary</span>
              <span>Profile</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

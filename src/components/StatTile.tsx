import type { SVGProps, ComponentType } from "react";

export default function StatTile({
  icon: Icon,
  value,
  label,
  accent = false,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div className="glass rounded-[20px] p-5">
      <span
        className="grid h-10 w-10 place-items-center rounded-[12px]"
        style={
          accent
            ? {
                background: "var(--glow-soft)",
                color: "var(--accent-strong)",
                boxShadow: "inset 0 0 0 1px rgba(233,176,92,0.3)",
              }
            : {
                background:
                  "linear-gradient(150deg,var(--primary),var(--primary-deep))",
                color: "#fff",
              }
        }
      >
        <Icon className="h-5 w-5" />
      </span>
      <div className="mt-3.5 tabular text-[26px] font-extrabold leading-none text-ink">
        {value}
      </div>
      <div className="mt-1.5 text-[13px] font-medium text-ink-soft">{label}</div>
    </div>
  );
}

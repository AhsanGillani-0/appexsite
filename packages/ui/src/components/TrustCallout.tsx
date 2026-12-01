import { ShieldAlert, Info } from "lucide-react";

interface TrustCalloutProps {
  readonly title: string;
  readonly body: string;
  readonly tone?: "neutral" | "boundary";
}

export function TrustCallout({
  title,
  body,
  tone = "boundary",
}: TrustCalloutProps) {
  const Icon = tone === "boundary" ? ShieldAlert : Info;

  return (
    <aside
      aria-label={title}
      className="rounded-[8px] border border-[#E2DDD2] bg-[#FFFFFF] p-5 shadow-[var(--shadow-card)] sm:p-6"
      style={{
        borderLeftWidth: "3px",
        borderLeftColor: "var(--division-accent)",
      }}
    >
      <div className="flex items-start gap-3.5">
        <Icon
          className="mt-0.5 h-5 w-5 shrink-0"
          style={{ color: "var(--division-accent)" }}
          aria-hidden="true"
        />
        <div>
          <p className="text-sm font-semibold tracking-wide text-[#0B1426] uppercase">
            {title}
          </p>
          <p className="mt-1.5 text-[0.95rem] leading-relaxed text-[#4A5468]">{body}</p>
        </div>
      </div>
    </aside>
  );
}


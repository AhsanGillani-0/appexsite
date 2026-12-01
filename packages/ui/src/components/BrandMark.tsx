import type { DivisionId } from "@apex/content";

interface BrandMarkProps {
  readonly division: DivisionId;
  readonly inverted?: boolean;
}

const SUBTITLE_BY_DIVISION: Record<DivisionId, string> = {
  group: "HOLDING GROUP",
  consultant: "CONSULTANT",
  courier: "COURIER",
  transport: "TRANSPORT",
};

const ACCENT_BY_DIVISION: Record<DivisionId, string> = {
  group: "#C9A24B",
  consultant: "#0F5C4D",
  courier: "#9E2B25",
  transport: "#1D4E89",
};

export function BrandMark({ division, inverted = false }: BrandMarkProps) {
  const accent = division === "group" && !inverted ? "#7A5C17" : ACCENT_BY_DIVISION[division];
  const primaryStroke = inverted ? "#FAF8F3" : "#0B1426";

  return (
    <span className="inline-flex items-center gap-3.5">
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="36"
          height="36"
          rx="6"
          fill={inverted ? "#12203A" : "#FFFFFF"}
          stroke={inverted ? "rgba(201,162,75,0.45)" : "rgba(11,20,38,0.16)"}
          strokeWidth="1.2"
        />
        <path
          d="M19 7.5L28 27H23.6L19 16.4L14.4 27H10L19 7.5Z"
          fill={primaryStroke}
        />
        <path d="M15.2 22.4H22.8" stroke={accent} strokeWidth="1.8" strokeLinecap="square" />
        <rect x="11" y="29.5" width="16" height="1.8" fill={accent} />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-display)] text-[1.125rem] font-medium tracking-[-0.02em] ${
            inverted ? "text-[#FAF8F3]" : "text-[#0B1426]"
          }`}
        >
          Apex Royale
        </span>
        <span className="mt-1 flex items-center gap-1.5">
          <span
            className="inline-block h-[1px] w-3"
            style={{ backgroundColor: inverted ? "#C9A24B" : accent }}
            aria-hidden="true"
          />
          <span
            className="text-[0.625rem] font-semibold tracking-[0.26em] uppercase"
            style={{ color: inverted ? "#C9A24B" : accent }}
          >
            {SUBTITLE_BY_DIVISION[division]}
          </span>
        </span>
      </span>
    </span>
  );
}

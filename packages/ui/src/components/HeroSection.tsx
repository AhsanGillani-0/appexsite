import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DivisionId } from "@apex/content";
import { Container } from "./Container.tsx";

interface HeroSectionProps {
  readonly division: DivisionId;
  readonly eyebrow: string;
  readonly headline: string;
  readonly description: string;
  readonly primaryCta: { readonly label: string; readonly href: string };
  readonly secondaryCta?: { readonly label: string; readonly href: string } | undefined;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly highlights: ReadonlyArray<{ readonly label: string; readonly value: string }>;
}

const DIVISION_PLATE_CODE: Record<DivisionId, { readonly code: string; readonly label: string }> = {
  group: { code: "ARG // 00", label: "Parent Corporate Holding" },
  consultant: { code: "ARG // 01", label: "International Mobility Desk" },
  courier: { code: "ARG // 02", label: "USA & Canada Courier Desk" },
  transport: { code: "ARG // 03", label: "Heavy-Load Fleet Operations" },
};

export function HeroSection({
  division,
  eyebrow,
  headline,
  description,
  primaryCta,
  secondaryCta,
  imageSrc,
  imageAlt,
  highlights,
}: HeroSectionProps) {
  const btnBg =
    division === "group"
      ? "bg-[#0B1426] hover:bg-[#12203A]"
      : "bg-[var(--division-accent)] hover:opacity-95";
  const plate = DIVISION_PLATE_CODE[division];

  return (
    <section className="border-b border-[#E2DDD2] bg-[#FAF8F3] pt-12 pb-10 md:pt-20 md:pb-14">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-center gap-3">
              <span
                className="h-[2px] w-10"
                style={{ backgroundColor: "var(--division-accent)" }}
                aria-hidden="true"
              />
              <span
                className="text-[0.7rem] font-semibold tracking-[0.26em] uppercase"
                style={{ color: "var(--division-accent)" }}
              >
                {eyebrow}
              </span>
            </div>

            <h1 className="text-[clamp(2.35rem,4.7vw,4.15rem)] font-medium tracking-[-0.03em] text-[#0B1426] leading-[1.04]">
              {headline}
            </h1>

            <p className="mt-6 max-w-xl text-[1.0625rem] leading-[1.75] text-[#4A5468] md:text-[1.15rem]">
              {description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={primaryCta.href}
                className={`group inline-flex min-h-[50px] items-center gap-2.5 rounded-[6px] px-7 py-3.5 text-[0.9375rem] font-semibold text-[#FFFFFF] transition-colors ${btnBg}`}
              >
                <span>{primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex min-h-[50px] items-center rounded-[6px] border border-[#0B1426]/25 bg-[#FFFFFF] px-6 py-3.5 text-[0.9375rem] font-semibold text-[#0B1426] transition-colors hover:border-[#0B1426]"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[8px] border border-[#E2DDD2] bg-[#FFFFFF] p-2 shadow-[var(--shadow-elevated)]">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[6px] bg-[#0B1426]">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-[6px] bg-[#0B1426] px-5 py-3.5 text-xs text-[#FAF8F3]">
                <span className="font-semibold tracking-[0.22em] text-[#C9A24B] uppercase">
                  {plate.code}
                </span>
                <span className="font-medium text-[#B8C0D0]">{plate.label}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Fact Ledger */}
        <dl className="mt-14 grid grid-cols-1 divide-y divide-[#E2DDD2] rounded-[8px] border border-[#E2DDD2] bg-[#FFFFFF] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {highlights.map((item, idx) => (
            <div key={item.label} className="px-6 py-5">
              <dt className="flex items-center gap-2 text-[0.6875rem] font-semibold tracking-[0.2em] text-[#4A5468] uppercase">
                <span style={{ color: "var(--division-accent)" }}>0{idx + 1}</span>
                <span>{item.label}</span>
              </dt>
              <dd className="mt-1.5 font-[family-name:var(--font-display)] text-[1.0625rem] font-medium text-[#0B1426]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

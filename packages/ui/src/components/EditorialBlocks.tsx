import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type {
  DivisionCardContent,
  ProcessStep,
  ServiceDetail,
} from "@apex/content";
import { Container } from "./Container.tsx";
import { TrustCallout } from "./TrustCallout.tsx";

export function DivisionShowcase({
  divisions,
  urls,
}: {
  readonly divisions: readonly DivisionCardContent[];
  readonly urls: { readonly consultant: string; readonly courier: string; readonly transport: string };
}) {
  return (
    <section className="border-b border-[#E2DDD2] bg-[#FAF8F3] py-20 md:py-28">
      <Container>
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#E2DDD2] pb-9 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#7A5C17]" aria-hidden="true" />
              <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#7A5C17] uppercase">
                Operating Divisions
              </p>
            </div>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium text-[#0B1426]">
              Three Specialist Units. One Corporate Standard.
            </h2>
          </div>
          <p className="text-[0.98rem] leading-[1.7] text-[#4A5468] lg:col-span-5">
            Each division runs an independent web platform engineered around its service scope, target markets, and compliance rules.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {divisions.map((div, index) => {
            const href = urls[div.id];
            return (
              <article
                key={div.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[8px] border border-[#E2DDD2] bg-[#FFFFFF] shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-elevated)]"
              >
                <div className="h-[4px] w-full" style={{ backgroundColor: div.accentHex }} />
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between text-[0.6875rem] font-semibold tracking-[0.22em] uppercase">
                      <span style={{ color: div.accentHex }}>Division 0{index + 1}</span>
                      <span className="text-[#4A5468]">{div.markets.length} Markets</span>
                    </div>

                    <h3 className="mt-4 text-[1.65rem] font-medium text-[#0B1426]">{div.name}</h3>
                    <p
                      className="mt-1.5 text-xs font-semibold tracking-wide"
                      style={{ color: div.accentHex }}
                    >
                      {div.tagline}
                    </p>
                    <p className="mt-4 text-[0.95rem] leading-[1.7] text-[#4A5468]">
                      {div.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {div.markets.map((m) => (
                        <span
                          key={m}
                          className="rounded-[6px] border border-[#E2DDD2] bg-[#FAF8F3] px-2.5 py-1 text-xs font-medium text-[#1A2233]"
                        >
                          {m}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-6 space-y-3 border-t border-[#E2DDD2] pt-6">
                      {div.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1A2233]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: div.accentHex }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-[#E2DDD2] pt-6">
                    <a
                      href={href}
                      className="inline-flex min-h-[48px] w-full items-center justify-between rounded-[6px] bg-[#0B1426] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#12203A]"
                    >
                      <span>{div.ctaLabel}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#C9A24B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function CapabilityGrid({
  eyebrow,
  title,
  items,
  tone = "white",
}: {
  readonly eyebrow: string;
  readonly title: string;
  readonly items: ReadonlyArray<{ readonly title: string; readonly description: string }>;
  readonly tone?: "ivory" | "white";
}) {
  const bg = tone === "ivory" ? "bg-[#FAF8F3]" : "bg-[#FFFFFF]";

  return (
    <section className={`border-b border-[#E2DDD2] py-20 md:py-28 ${bg}`}>
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="mb-3 flex items-center gap-3">
                <span
                  className="h-[2px] w-8"
                  style={{ backgroundColor: "var(--division-accent)" }}
                  aria-hidden="true"
                />
                <p
                  className="text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
                  style={{ color: "var(--division-accent)" }}
                >
                  {eyebrow}
                </p>
              </div>
              <h2 className="text-[clamp(1.9rem,3.2vw,2.7rem)] font-medium text-[#0B1426]">
                {title}
              </h2>
              <p className="mt-4 max-w-md text-[0.98rem] leading-[1.75] text-[#4A5468]">
                Built for long-term institutional partnerships, disciplined client intake, and transparent regional representation.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#E2DDD2] border-y border-[#E2DDD2] lg:col-span-7">
            {items.map((item, idx) => (
              <article key={item.title} className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:py-8">
                <div className="sm:col-span-2">
                  <span
                    className="font-[family-name:var(--font-display)] text-3xl font-normal tracking-tight"
                    style={{ color: "var(--division-accent)" }}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <h3 className="text-xl font-medium text-[#0B1426]">{item.title}</h3>
                  <p className="mt-2.5 text-[0.98rem] leading-[1.7] text-[#4A5468]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ProcessTimeline({
  eyebrow,
  title,
  steps,
}: {
  readonly eyebrow: string;
  readonly title: string;
  readonly steps: readonly ProcessStep[];
}) {
  return (
    <section className="bg-[#0B1426] py-20 text-[#FAF8F3] md:py-28">
      <Container>
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/12 pb-9 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#C9A24B]" aria-hidden="true" />
              <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#C9A24B] uppercase">
                {eyebrow}
              </p>
            </div>
            <h2 className="text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium text-[#FAF8F3]">
              {title}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#B8C0D0]">
            Structured verification precedes every commercial commitment or operational handoff.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.stepNumber}
              className="flex flex-col justify-between rounded-[8px] border border-white/12 bg-[#12203A] p-7"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-[family-name:var(--font-display)] text-3xl font-normal text-[#C9A24B]">
                    {step.stepNumber}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#C9A24B]" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-medium text-[#FAF8F3]">{step.title}</h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#B8C0D0]">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CtaBanner({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}: {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly primaryCta: { readonly label: string; readonly href: string };
  readonly secondaryCta?: { readonly label: string; readonly href: string } | undefined;
}) {
  return (
    <section className="border-t border-[#E2DDD2] bg-[#FAF8F3] py-16 md:py-24">
      <Container>
        <div className="overflow-hidden rounded-[10px] border border-[#12203A] bg-[#0B1426] p-8 text-[#FAF8F3] shadow-[var(--shadow-elevated)] md:p-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#C9A24B]" aria-hidden="true" />
                <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#C9A24B] uppercase">
                  {eyebrow}
                </p>
              </div>
              <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium text-[#FAF8F3]">
                {title}
              </h2>
              <p className="mt-3.5 text-[1rem] leading-[1.7] text-[#B8C0D0]">{description}</p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3.5">
              <Link
                href={primaryCta.href}
                className="group inline-flex min-h-[50px] items-center gap-2 rounded-[6px] bg-[#C9A24B] px-7 py-3.5 text-sm font-semibold text-[#0B1426] transition-opacity hover:opacity-95"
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
                  className="inline-flex min-h-[50px] items-center rounded-[6px] border border-white/25 bg-[#12203A] px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:border-[#C9A24B]"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ServiceDetailView({
  service,
  boundaryTitle = "Scope & Compliance Disclosure",
}: {
  readonly service: ServiceDetail;
  readonly boundaryTitle?: string | undefined;
}) {
  return (
    <section className="bg-[#FFFFFF] py-16 md:py-24">
      <Container className="space-y-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-medium text-[#0B1426]">Service Scope & Guidance</h2>
            <ul className="mt-6 space-y-4">
              {service.scopeNotes.map((note, idx) => (
                <li
                  key={note}
                  className="flex items-start gap-4 rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-6"
                >
                  <span
                    className="font-[family-name:var(--font-display)] text-lg font-medium"
                    style={{ color: "var(--division-accent)" }}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-[0.98rem] leading-[1.7] text-[#1A2233]">{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] shadow-[var(--shadow-card)]">
              <div
                className="h-[3px] w-full"
                style={{ backgroundColor: "var(--division-accent)" }}
              />
              <div className="p-7 sm:p-8">
                <h2 className="text-xl font-medium text-[#0B1426]">Key Preparation Focus</h2>
                <ul className="mt-5 space-y-3.5 border-t border-[#E2DDD2] pt-5">
                  {service.preparationFocus.map((focus) => (
                    <li
                      key={focus}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4A5468]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: "var(--division-accent)" }}
                        aria-hidden="true"
                      />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    href={service.ctaHref}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[6px] bg-[var(--division-accent)] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-opacity hover:opacity-95"
                  >
                    {service.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <TrustCallout title={boundaryTitle} body={service.boundaryNotice} />
      </Container>
    </section>
  );
}

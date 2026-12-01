import Link from "next/link";
import { ArrowRight, Globe2, ShieldCheck } from "lucide-react";
import { getPublicEnv } from "@apex/config";
import {
  GROUP_APPROACH_STEPS,
  GROUP_CAPABILITIES,
  GROUP_DIVISIONS,
  GROUP_HERO,
  GROUP_INSIGHTS,
  GROUP_PRESENCE_REGIONS,
  GROUP_TRUST_PRINCIPLES,
} from "@apex/content";
import {
  CapabilityGrid,
  Container,
  CtaBanner,
  DivisionShowcase,
  HeroSection,
  ProcessTimeline,
} from "@apex/ui";

export default function GroupHomePage() {
  const env = getPublicEnv("http://localhost:3000");

  return (
    <>
      {/* 1. Editorial Corporate Hero */}
      <HeroSection
        division="group"
        eyebrow={GROUP_HERO.eyebrow}
        headline={GROUP_HERO.headline}
        description={GROUP_HERO.description}
        primaryCta={GROUP_HERO.primaryCta}
        secondaryCta={GROUP_HERO.secondaryCta}
        imageSrc="/images/hero-group-abstract.jpg"
        imageAlt={GROUP_HERO.imageAlt}
        highlights={[
          { label: "Operating Divisions", value: "Consultant • Courier • Transport" },
          { label: "Confirmed Assets", value: "3 Heavy-Load Trucks in Oman" },
          { label: "Active Corridors", value: "North America, Europe, GCC, Asia" },
        ]}
      />

      {/* 2. Dark Navy Corporate Authority Band */}
      <section className="bg-[#0B1426] py-20 text-[#FAF8F3] md:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#C9A24B]" aria-hidden="true" />
                <p className="text-[0.7rem] font-semibold tracking-[0.26em] text-[#C9A24B] uppercase">
                  Corporate Mandate
                </p>
              </div>
              <h2 className="text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium text-[#FAF8F3]">
                Structured for International Credibility & Operational Clarity
              </h2>
              <p className="mt-5 max-w-xl text-[1.02rem] leading-[1.75] text-[#B8C0D0]">
                Apex Royale Group unites three distinct operating divisions—<strong className="font-semibold text-[#FAF8F3]">Consultant</strong>, <strong className="font-semibold text-[#FAF8F3]">Courier</strong>, and <strong className="font-semibold text-[#FAF8F3]">Transport</strong>—each maintaining its own regulatory boundaries, verified market scope, and dedicated specialist desk.
              </p>
              <div className="mt-7">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#C9A24B] underline-offset-4 hover:underline"
                >
                  Read Corporate Governance Overview
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
              {[
                {
                  index: "01",
                  title: "Independent Division Governance",
                  detail: "Dedicated specialist platforms instead of generic multi-service ambiguity.",
                },
                {
                  index: "02",
                  title: "Strict Factual Verification",
                  detail: "Unconfirmed legal registrations, fleet specs, and rates are never fabricated.",
                },
                {
                  index: "03",
                  title: "One-Click Cross-Navigation",
                  detail: "Direct executive routing across consultancy, courier, and heavy-load logistics.",
                },
              ].map((pillar) => (
                <div
                  key={pillar.index}
                  className="flex items-start gap-4 rounded-[8px] border border-white/12 bg-[#12203A] p-5"
                >
                  <span className="font-[family-name:var(--font-display)] text-xl font-medium text-[#C9A24B]">
                    {pillar.index}
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-[#FAF8F3]">{pillar.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#B8C0D0]">{pillar.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Three Business Divisions */}
      <DivisionShowcase
        divisions={GROUP_DIVISIONS}
        urls={{
          consultant: env.consultantUrl,
          courier: env.courierUrl,
          transport: env.transportUrl,
        }}
      />

      {/* 4. Group Capabilities (Swiss Sticky Split) */}
      <CapabilityGrid
        eyebrow="Group Capabilities"
        title="Cross-Division Coordination & Institutional Discipline"
        items={GROUP_CAPABILITIES}
        tone="white"
      />

      {/* 5. Verified International Presence */}
      <section className="border-b border-[#E2DDD2] bg-[#FAF8F3] py-20 md:py-28">
        <Container>
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#E2DDD2] pb-8 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#7A5C17]" aria-hidden="true" />
                <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#7A5C17] uppercase">
                  Verified Presence
                </p>
              </div>
              <h2 className="text-[clamp(1.9rem,3.2vw,2.65rem)] font-medium text-[#0B1426]">
                Active & Stated Regional Footprints
              </h2>
            </div>
            <Link
              href="/global-presence"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[#E2DDD2] bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#0B1426] hover:border-[#0B1426]"
            >
              <span>Full Presence Breakdown</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {GROUP_PRESENCE_REGIONS.map((item, idx) => (
              <article
                key={item.region}
                className="rounded-[8px] border border-[#E2DDD2] bg-[#FFFFFF] p-7 shadow-[var(--shadow-card)]"
              >
                <div className="flex items-center justify-between border-b border-[#E2DDD2] pb-4">
                  <div className="flex items-center gap-2 text-[#7A5C17]">
                    <Globe2 className="h-4 w-4" aria-hidden="true" />
                    <span className="text-[0.6875rem] font-semibold tracking-[0.18em] uppercase">
                      {item.divisions.join(" / ")}
                    </span>
                  </div>
                  <span className="font-[family-name:var(--font-display)] text-sm text-[#4A5468]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-medium text-[#0B1426]">{item.region}</h3>
                <p className="mt-3 text-[0.95rem] leading-[1.7] text-[#4A5468]">
                  {item.verifiedFact}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Operating Methodology */}
      <ProcessTimeline
        eyebrow="Operating Methodology"
        title="How Apex Royale Group Engages Partners & Clients"
        steps={GROUP_APPROACH_STEPS}
      />

      {/* 7. Corporate Trust & Editorial Insights */}
      <section className="bg-[#FFFFFF] py-20 md:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3]">
                <div className="bg-[#0B1426] px-6 py-5 text-[#FAF8F3]">
                  <p className="text-[0.6875rem] font-semibold tracking-[0.22em] text-[#C9A24B] uppercase">
                    Corporate Trust Charter
                  </p>
                  <h2 className="mt-1.5 text-2xl font-medium text-[#FAF8F3]">
                    Transparency Over Speculation
                  </h2>
                </div>
                <div className="divide-y divide-[#E2DDD2] p-6">
                  {GROUP_TRUST_PRINCIPLES.map((item) => (
                    <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-2.5">
                        <ShieldCheck className="h-4 w-4 text-[#7A5C17]" aria-hidden="true" />
                        <h3 className="text-base font-medium text-[#0B1426]">{item.title}</h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4A5468]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-end justify-between border-b border-[#E2DDD2] pb-5">
                <div>
                  <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#7A5C17] uppercase">
                    Briefings & Insights
                  </p>
                  <h2 className="mt-1.5 text-2xl font-medium text-[#0B1426]">
                    Recent Division Perspectives
                  </h2>
                </div>
                <Link
                  href="/insights"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0B1426] hover:text-[#7A5C17]"
                >
                  All Insights
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="divide-y divide-[#E2DDD2]">
                {GROUP_INSIGHTS.filter((a) => a.published).map((article, idx) => (
                  <article key={article.slug} className="py-6">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#4A5468]">
                      <span className="font-[family-name:var(--font-display)] text-[#7A5C17]">
                        0{idx + 1}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span className="font-semibold tracking-wider text-[#7A5C17] uppercase">
                        {article.divisionTag}
                      </span>
                      <span aria-hidden="true">•</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h3 className="mt-2.5 text-xl font-medium text-[#0B1426]">
                      <Link
                        href={`/insights/${article.slug}`}
                        className="underline-offset-4 hover:text-[#7A5C17] hover:underline"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-[1.7] text-[#4A5468]">
                      {article.excerpt}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 8. Partnership CTA */}
      <CtaBanner
        eyebrow="Corporate & Multi-Division Inquiries"
        title="Initiate a Direct Discussion with Apex Royale Group"
        description="Whether exploring a cross-border commercial partnership or engaging our consultancy, courier, or heavy-load logistics teams, start a verified inquiry."
        primaryCta={{ label: "Submit Partnership Inquiry", href: "/contact" }}
        secondaryCta={{ label: "Compare Divisions", href: "/divisions" }}
      />
    </>
  );
}

import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import {
  TRANSPORT_FAQS,
  TRANSPORT_HERO,
  TRANSPORT_PROCESS,
  TRANSPORT_SERVICES,
} from "@apex/content";
import {
  Container,
  CtaBanner,
  FaqAccordion,
  HeroSection,
  ProcessTimeline,
} from "@apex/ui";

export default function TransportHomePage() {
  return (
    <>
      <HeroSection
        division="transport"
        eyebrow={TRANSPORT_HERO.eyebrow}
        headline={TRANSPORT_HERO.headline}
        description={TRANSPORT_HERO.description}
        primaryCta={TRANSPORT_HERO.primaryCta}
        secondaryCta={TRANSPORT_HERO.secondaryCta}
        imageSrc="/images/hero-transport-abstract.jpg"
        imageAlt={TRANSPORT_HERO.imageAlt}
        highlights={[
          { label: "Active Oman Fleet", value: "3 Heavy-Load Trucks Operating" },
          { label: "Target Markets", value: "Oman, Portugal & Spain" },
          { label: "Quotation Model", value: "Project & Partnership Intake" },
        ]}
      />

      {/* Active Oman Fleet Executive Spotlight Band */}
      <section className="bg-[#0B1426] py-20 text-[#FAF8F3] md:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#8CB6E8]" aria-hidden="true" />
                <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#8CB6E8] uppercase">
                  Verified Active Operations — Oman
                </p>
              </div>
              <h2 className="text-[clamp(1.9rem,3.3vw,2.75rem)] font-medium text-[#FAF8F3]">
                Three Heavy-Load Trucks Currently Operating in Oman
              </h2>
              <p className="mt-4 max-w-2xl text-[1rem] leading-[1.75] text-[#B8C0D0]">
                Alongside dedicated commercial transport outreach across Portugal and Spain, Apex Royale Transport anchors its active road capability on three heavy-load trucks currently operating in the Sultanate of Oman—with every haulage inquiry verified against actual load parameters and dispatch access.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              <div className="rounded-[8px] border border-white/15 bg-[#12203A] p-6">
                <Truck className="h-5 w-5 text-[#8CB6E8]" aria-hidden="true" />
                <p className="mt-3 font-[family-name:var(--font-display)] text-3xl font-medium text-[#FAF8F3]">
                  03 Units
                </p>
                <p className="mt-1 text-xs tracking-wider text-[#B8C0D0] uppercase">
                  Active Heavy-Load Trucks in Oman
                </p>
              </div>
              <div className="rounded-[8px] border border-white/15 bg-[#12203A] p-6">
                <ShieldCheck className="h-5 w-5 text-[#C9A24B]" aria-hidden="true" />
                <p className="mt-3 font-[family-name:var(--font-display)] text-3xl font-medium text-[#FAF8F3]">
                  OM • PT • ES
                </p>
                <p className="mt-1 text-xs tracking-wider text-[#B8C0D0] uppercase">
                  Active & Target Markets
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#E2DDD2] bg-[#FFFFFF] py-20 md:py-28">
        <Container>
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#E2DDD2] pb-8 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#1D4E89]" aria-hidden="true" />
                <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#1D4E89] uppercase">
                  Operations & Services
                </p>
              </div>
              <h2 className="text-[clamp(1.9rem,3.2vw,2.65rem)] font-medium text-[#0B1426]">
                Heavy-Load Logistics & Regional Markets
              </h2>
            </div>
            <Link
              href="/fleet"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[#E2DDD2] bg-[#FAF8F3] px-4 py-2 text-sm font-semibold text-[#1D4E89] hover:border-[#1D4E89]"
            >
              <span>Confirmed Fleet Overview</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {TRANSPORT_SERVICES.map((svc, idx) => (
              <article
                key={svc.slug}
                className="flex flex-col justify-between overflow-hidden rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] shadow-[var(--shadow-card)]"
              >
                <div className="h-[4px] w-full bg-[#1D4E89]" />
                <div className="flex flex-1 flex-col justify-between p-8">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold tracking-[0.18em] text-[#1D4E89] uppercase">
                      <span className="inline-flex items-center gap-2">
                        <Truck className="h-4 w-4" aria-hidden="true" />
                        {svc.eyebrow}
                      </span>
                      <span>0{idx + 1}</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-medium text-[#0B1426]">{svc.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-[1.7] text-[#4A5468]">
                      {svc.summary}
                    </p>
                    <ul className="mt-6 space-y-2.5 border-t border-[#E2DDD2] pt-5">
                      {svc.preparationFocus.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#1A2233]">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4E89]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-[#E2DDD2] pt-6">
                    <Link
                      href={svc.path}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-[6px] bg-[#1D4E89] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:opacity-95"
                    >
                      <span>Explore Scope</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ProcessTimeline
        eyebrow="Dispatch Methodology"
        title="How Commercial Haulage Inquiries Are Assessed"
        steps={TRANSPORT_PROCESS}
      />

      <section className="bg-[#FAF8F3] py-20 md:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#1D4E89]" aria-hidden="true" />
              <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#1D4E89] uppercase">
                Verified Disclosure
              </p>
            </div>
            <h2 className="text-3xl font-medium text-[#0B1426]">
              Fleet, Routing & Compliance FAQs
            </h2>
            <p className="mt-3.5 text-[0.98rem] leading-[1.7] text-[#4A5468]">
              Technical load capacities and permitting conditions are verified directly by operations engineers rather than estimated online.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/operations/oman"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-[#E2DDD2] bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#1D4E89] hover:border-[#1D4E89]"
              >
                Oman Operations <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/safety-compliance"
                className="inline-flex min-h-[44px] items-center rounded-[6px] border border-[#E2DDD2] bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#0B1426] hover:border-[#0B1426]"
              >
                Safety & Compliance
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion items={TRANSPORT_FAQS} />
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow="Commercial Logistics Desk"
        title="Request a Heavy-Load Quote or Business Partnership Discussion"
        description="Submit pickup location, destination, cargo details, and preferred dispatch schedule for specialist review."
        primaryCta={{ label: "Request Transport Quote", href: "/request-quote" }}
        secondaryCta={{ label: "Contact Dispatch", href: "/contact" }}
      />
    </>
  );
}

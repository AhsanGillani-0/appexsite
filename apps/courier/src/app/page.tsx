import Link from "next/link";
import { ArrowRight, CheckCircle2, PackageCheck, ShieldAlert } from "lucide-react";
import {
  COURIER_BOUNDARY_NOTICE,
  COURIER_FAQS,
  COURIER_HERO,
  COURIER_HOW_IT_WORKS,
  COURIER_SERVICES,
} from "@apex/content";
import {
  Container,
  CtaBanner,
  FaqAccordion,
  HeroSection,
  ProcessTimeline,
} from "@apex/ui";

export default function CourierHomePage() {
  return (
    <>
      <HeroSection
        division="courier"
        eyebrow={COURIER_HERO.eyebrow}
        headline={COURIER_HERO.headline}
        description={COURIER_HERO.description}
        primaryCta={COURIER_HERO.primaryCta}
        secondaryCta={COURIER_HERO.secondaryCta}
        imageSrc="/images/hero-courier-abstract.jpg"
        imageAlt={COURIER_HERO.imageAlt}
        highlights={[
          { label: "Operational Markets", value: "United States (USA) & Canada" },
          { label: "Quotation Policy", value: "Custom Verified Specialist Quotes" },
          { label: "Pickup Coordination", value: "Scheduled Dispatch Intake" },
        ]}
      />

      {/* High-Contrast Policy Band */}
      <section className="bg-[#0B1426] py-14 text-[#FAF8F3]">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex max-w-4xl items-start gap-4">
              <ShieldAlert className="mt-1 h-6 w-6 shrink-0 text-[#F2A09B]" aria-hidden="true" />
              <div>
                <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#F2A09B] uppercase">
                  Transparent Quotation & Handling Standard
                </p>
                <p className="mt-2 text-[0.98rem] leading-[1.7] text-[#B8C0D0]">
                  {COURIER_BOUNDARY_NOTICE}
                </p>
              </div>
            </div>
            <Link
              href="/shipping-information"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[6px] border border-white/20 bg-[#12203A] px-5 py-2.5 text-sm font-semibold text-[#FAF8F3] hover:border-[#F2A09B]"
            >
              <span>Shipping Guidelines</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#E2DDD2] bg-[#FFFFFF] py-20 md:py-28">
        <Container>
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#E2DDD2] pb-8 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#9E2B25]" aria-hidden="true" />
                <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#9E2B25] uppercase">
                  Active North American Corridors
                </p>
              </div>
              <h2 className="text-[clamp(1.9rem,3.2vw,2.65rem)] font-medium text-[#0B1426]">
                USA & Canada Courier Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[#E2DDD2] bg-[#FAF8F3] px-4 py-2 text-sm font-semibold text-[#9E2B25] hover:border-[#9E2B25]"
            >
              <span>All Courier Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {COURIER_SERVICES.map((svc, idx) => (
              <article
                key={svc.slug}
                className="flex flex-col justify-between overflow-hidden rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] shadow-[var(--shadow-card)]"
              >
                <div className="h-[4px] w-full bg-[#9E2B25]" />
                <div className="flex flex-1 flex-col justify-between p-8">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold tracking-[0.2em] text-[#9E2B25] uppercase">
                      <span className="inline-flex items-center gap-2">
                        <PackageCheck className="h-4 w-4" aria-hidden="true" />
                        {svc.eyebrow}
                      </span>
                      <span>Corridor 0{idx + 1}</span>
                    </div>
                    <h3 className="mt-4 text-2xl font-medium text-[#0B1426]">{svc.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-[1.7] text-[#4A5468]">
                      {svc.summary}
                    </p>
                    <ul className="mt-6 space-y-2.5 border-t border-[#E2DDD2] pt-5">
                      {svc.preparationFocus.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#1A2233]">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#9E2B25]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3 border-t border-[#E2DDD2] pt-6">
                    <Link
                      href={svc.path}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-[6px] bg-[#9E2B25] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:opacity-95"
                    >
                      <span>View Service Scope</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/pickup-request"
                      className="inline-flex min-h-[46px] items-center rounded-[6px] border border-[#E2DDD2] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#0B1426] hover:border-[#0B1426]"
                    >
                      Pickup Request
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ProcessTimeline
        eyebrow="Dispatch Workflow"
        title="How Courier Coordination Works"
        steps={COURIER_HOW_IT_WORKS}
      />

      <section className="bg-[#FAF8F3] py-20 md:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#9E2B25]" aria-hidden="true" />
              <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#9E2B25] uppercase">
                Clarity & Policies
              </p>
            </div>
            <h2 className="text-3xl font-medium text-[#0B1426]">
              Common Courier Questions
            </h2>
            <p className="mt-3.5 text-[0.98rem] leading-[1.7] text-[#4A5468]">
              Honest coverage details, quotation verification, and policy guidelines for USA and Canada deliveries.
            </p>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion items={COURIER_FAQS} />
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow="Custom Dispatch Desk"
        title="Ready to Request a Quote or Schedule Pickup?"
        description="Submit your pickup city, destination, and approximate dimensions for direct review by our courier team."
        primaryCta={{ label: "Request a Shipping Quote", href: "/request-quote" }}
        secondaryCta={{ label: "Schedule Pickup Request", href: "/pickup-request" }}
      />
    </>
  );
}

import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, ShieldAlert } from "lucide-react";
import {
  CONSULTANT_FAQS,
  CONSULTANT_HERO,
  CONSULTANT_LEGAL_BOUNDARY,
  CONSULTANT_PROCESS,
  CONSULTANT_SERVICES,
} from "@apex/content";
import {
  Container,
  CtaBanner,
  FaqAccordion,
  HeroSection,
  ProcessTimeline,
} from "@apex/ui";

export default function ConsultantHomePage() {
  const workPermits = CONSULTANT_SERVICES.filter(
    (s) => s.published && s.path.startsWith("/services/work-permits/")
  );
  const visitAndAppointments = CONSULTANT_SERVICES.filter(
    (s) => s.published && !s.path.startsWith("/services/work-permits/")
  );

  return (
    <>
      <HeroSection
        division="consultant"
        eyebrow={CONSULTANT_HERO.eyebrow}
        headline={CONSULTANT_HERO.headline}
        description={CONSULTANT_HERO.description}
        primaryCta={CONSULTANT_HERO.primaryCta}
        secondaryCta={CONSULTANT_HERO.secondaryCta}
        imageSrc="/images/hero-consultant-abstract.jpg"
        imageAlt={CONSULTANT_HERO.imageAlt}
        highlights={[
          { label: "Markets Served", value: "USA, Pakistan, UAE, Azerbaijan, Europe" },
          { label: "Work Permit Scope", value: "6 European Countries" },
          { label: "Advisory Boundary", value: "Zero Guarantees • Full Clarity" },
        ]}
      />

      {/* High-Contrast Regulatory & Privacy Boundary Strip */}
      <section className="bg-[#0B1426] py-14 text-[#FAF8F3]">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="flex items-start gap-4 lg:col-span-8">
              <ShieldAlert className="mt-1 h-6 w-6 shrink-0 text-[#63C7B2]" aria-hidden="true" />
              <div>
                <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#63C7B2] uppercase">
                  Independent Private Consultancy Boundary
                </p>
                <p className="mt-2 text-[0.98rem] leading-[1.7] text-[#B8C0D0]">
                  {CONSULTANT_LEGAL_BOUNDARY}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
              {["USA", "Pakistan", "UAE", "Azerbaijan", "Europe"].map((m) => (
                <span
                  key={m}
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-white/15 bg-[#12203A] px-3 py-1.5 text-xs font-medium text-[#FAF8F3]"
                >
                  <Globe2 className="h-3.5 w-3.5 text-[#63C7B2]" aria-hidden="true" />
                  {m}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Work Permit Assistance */}
      <section className="border-b border-[#E2DDD2] bg-[#FFFFFF] py-20 md:py-28">
        <Container>
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#E2DDD2] pb-8 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#0F5C4D]" aria-hidden="true" />
                <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#0F5C4D] uppercase">
                  European Employment Pathways
                </p>
              </div>
              <h2 className="text-[clamp(1.9rem,3.2vw,2.65rem)] font-medium text-[#0B1426]">
                Work Permit Documentation Assistance
              </h2>
            </div>
            <Link
              href="/services/work-permits"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[#E2DDD2] bg-[#FAF8F3] px-4 py-2 text-sm font-semibold text-[#0F5C4D] hover:border-[#0F5C4D]"
            >
              <span>Work Permits Overview</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workPermits.map((item, idx) => (
              <article
                key={item.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-elevated)]"
              >
                <div className="h-[3px] w-full bg-[#0F5C4D]" />
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold tracking-[0.18em] text-[#0F5C4D] uppercase">
                      <span>0{idx + 1}</span>
                      <span>{item.eyebrow}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-medium text-[#0B1426]">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-[1.7] text-[#4A5468]">{item.summary}</p>
                  </div>
                  <div className="mt-6 border-t border-[#E2DDD2] pt-4">
                    <Link
                      href={item.path}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0B1426] group-hover:text-[#0F5C4D]"
                    >
                      <span>Review Guidance</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Visit Visa & Appointment Assistance */}
      <section className="border-b border-[#E2DDD2] bg-[#FAF8F3] py-20 md:py-28">
        <Container>
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#0F5C4D]" aria-hidden="true" />
              <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#0F5C4D] uppercase">
                North America & Scheduling Support
              </p>
            </div>
            <h2 className="text-[clamp(1.9rem,3.2vw,2.65rem)] font-medium text-[#0B1426]">
              Visit Visa & Appointment Assistance
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visitAndAppointments.map((svc) => (
              <article
                key={svc.slug}
                className="flex flex-col justify-between rounded-[8px] border border-[#E2DDD2] bg-[#FFFFFF] p-7 shadow-[var(--shadow-card)] sm:p-8"
              >
                <div>
                  <p className="text-[0.6875rem] font-semibold tracking-[0.2em] text-[#0F5C4D] uppercase">
                    {svc.eyebrow}
                  </p>
                  <h3 className="mt-2.5 text-2xl font-medium text-[#0B1426]">{svc.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-[1.7] text-[#4A5468]">
                    {svc.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-[#E2DDD2] pt-5">
                    {svc.preparationFocus.map((focus) => (
                      <li key={focus} className="flex items-start gap-2.5 text-sm text-[#1A2233]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C4D]"
                          aria-hidden="true"
                        />
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 pt-2">
                  <Link
                    href={svc.path}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-[6px] border border-[#0F5C4D] px-5 py-2.5 text-sm font-semibold text-[#0F5C4D] transition-colors hover:bg-[#0F5C4D] hover:text-[#FFFFFF]"
                  >
                    <span>Explore Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ProcessTimeline
        eyebrow="Consultation Standard"
        title="Four-Step Documentation Workflow"
        steps={CONSULTANT_PROCESS}
      />

      <section className="bg-[#FFFFFF] py-20 md:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#0F5C4D]" aria-hidden="true" />
              <p className="text-[0.7rem] font-semibold tracking-[0.24em] text-[#0F5C4D] uppercase">
                Client Clarity
              </p>
            </div>
            <h2 className="text-3xl font-medium text-[#0B1426]">
              Compliance, Privacy & Advisory FAQs
            </h2>
            <p className="mt-3.5 text-[0.98rem] leading-[1.7] text-[#4A5468]">
              Every applicant consultation protects sensitive identity documents and explicitly distinguishes private preparation from government adjudication.
            </p>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion items={CONSULTANT_FAQS} />
          </div>
        </Container>
      </section>

      <CtaBanner
        eyebrow="Start Safely"
        title="Schedule a Structured Consultation Inquiry"
        description="Share your service interest and destination country—without submitting sensitive passport or ID files online."
        primaryCta={{ label: "Request Consultation", href: "/request-consultation" }}
        secondaryCta={{ label: "Review Full Process", href: "/process" }}
      />
    </>
  );
}

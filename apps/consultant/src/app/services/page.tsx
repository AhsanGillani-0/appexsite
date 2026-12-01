import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getPublicEnv } from "@apex/config";
import { CONSULTANT_LEGAL_BOUNDARY, CONSULTANT_SERVICES } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Consultancy Services | Apex Royale Consultant",
    description:
      "Work permit assistance across six European destinations plus USA/Canada visit visa and appointment preparation.",
    path: "/services",
    env: getPublicEnv("http://localhost:3001"),
    siteName: "Apex Royale Consultant",
  });
}

export default function ConsultantServicesPage() {
  const workPermits = CONSULTANT_SERVICES.filter(
    (s) => s.published && s.path.startsWith("/services/work-permits/")
  );
  const visitVisas = CONSULTANT_SERVICES.filter(
    (s) => s.published && !s.path.startsWith("/services/work-permits/")
  );

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Advisory Catalogue"
        title="International Consultancy Services"
        description="Dedicated file preparation and orientation covering European work permit routes, North American visitor applications, and appointment readiness."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="space-y-14">
          <TrustCallout title="Scope Notice" body={CONSULTANT_LEGAL_BOUNDARY} />

          <div>
            <div className="flex items-end justify-between border-b border-[#E2DDD2] pb-4">
              <h2 className="text-2xl font-semibold text-[#0B1426]">Work Permit Assistance</h2>
              <Link
                href="/services/work-permits"
                className="text-sm font-semibold text-[#0F5C4D] hover:underline"
              >
                Hub Overview →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {workPermits.map((s) => (
                <article
                  key={s.slug}
                  className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-6"
                >
                  <h3 className="text-xl font-semibold text-[#0B1426]">{s.title}</h3>
                  <p className="mt-2 text-sm text-[#4A5468]">{s.summary}</p>
                  <Link
                    href={s.path}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5C4D] hover:underline"
                  >
                    View Scope <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 className="border-b border-[#E2DDD2] pb-4 text-2xl font-semibold text-[#0B1426]">
              Visit Visa & Appointment Support
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {visitVisas.map((s) => (
                <article
                  key={s.slug}
                  className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-6"
                >
                  <h3 className="text-xl font-semibold text-[#0B1426]">{s.title}</h3>
                  <p className="mt-2 text-sm text-[#4A5468]">{s.summary}</p>
                  <Link
                    href={s.path}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5C4D] hover:underline"
                  >
                    View Scope <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}


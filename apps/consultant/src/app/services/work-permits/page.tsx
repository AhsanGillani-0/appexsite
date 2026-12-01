import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getPublicEnv } from "@apex/config";
import { CONSULTANT_LEGAL_BOUNDARY, CONSULTANT_SERVICES } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, CtaBanner, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Work Permit Assistance | Greece, Poland, Portugal, Spain, Finland & Denmark",
    description:
      "Country-specific work permit documentation support across six European destinations.",
    path: "/services/work-permits",
    env: getPublicEnv("http://localhost:3001"),
    siteName: "Apex Royale Consultant",
  });
}

export default function WorkPermitsHubPage() {
  const workPermits = CONSULTANT_SERVICES.filter(
    (s) => s.published && s.path.startsWith("/services/work-permits/")
  );

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Work Permit Assistance" },
        ]}
        eyebrow="European Destinations"
        title="Work Permit Assistance"
        description="Structured private file-preparation guidance tailored for applicants pursuing employment-linked permits across six European jurisdictions."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="space-y-10">
          <TrustCallout title="Compliance & Employment Notice" body={CONSULTANT_LEGAL_BOUNDARY} />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workPermits.map((country) => (
              <article
                key={country.slug}
                className="flex flex-col justify-between rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-6 shadow-[var(--shadow-card)]"
              >
                <div>
                  <h2 className="text-xl font-semibold text-[#0B1426]">{country.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5468]">{country.summary}</p>
                </div>
                <div className="mt-6">
                  <Link
                    href={country.path}
                    className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-[#0F5C4D] hover:underline"
                  >
                    Read Country Guidance <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <CtaBanner
        eyebrow="Personal Review"
        title="Unsure Which Documentation Checklist Applies?"
        description="Book an orientation consultation to clarify document preparation requirements for your target country."
        primaryCta={{ label: "Request Consultation", href: "/request-consultation" }}
      />
    </>
  );
}


import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { GROUP_TRUST_PRINCIPLES } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, CtaBanner, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "About Us | Apex Royale Group",
    description:
      "Corporate architecture, division independence, and verification standards governing Apex Royale Group.",
    path: "/about",
    env: getPublicEnv("http://localhost:3000"),
    siteName: "Apex Royale Group",
  });
}

export default function GroupAboutPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        eyebrow="Corporate Identity"
        title="About Apex Royale Group"
        description="A parent corporate ecosystem designed to unify international consultancy, cross-border courier coordination, and heavy-load transportation under one disciplined standard."
      />

      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="space-y-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 text-[1.02rem] leading-relaxed text-[#4A5468] lg:col-span-7">
              <h2 className="text-2xl font-semibold text-[#0B1426]">
                Multi-Division Clarity Without Unverified Claims
              </h2>
              <p>
                Apex Royale Group serves as the corporate anchor connecting three independently operable business units: Apex Royale Consultant, Apex Royale Courier, and Apex Royale Transport.
              </p>
              <p>
                Every division maintains dedicated regional service definitions, customer intake forms, and strict regulatory disclaimers rather than relying on generic multi-purpose marketing copy.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-5">
              {GROUP_TRUST_PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-5"
                >
                  <h3 className="text-base font-semibold text-[#0B1426]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A5468]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <TrustCallout
            title="Verification Status Notice"
            body="Formal corporate registration identifiers, office street addresses, and executive leadership profiles remain omitted until supplied and confirmed for publication by corporate legal counsel."
          />
        </Container>
      </section>

      <CtaBanner
        eyebrow="Explore Operating Units"
        title="Navigate Directly to Each Business Division"
        description="Inspect service scopes, regional coverage, and direct inquiry workflows across Consultant, Courier, and Transport."
        primaryCta={{ label: "View Our Divisions", href: "/divisions" }}
        secondaryCta={{ label: "Corporate Contact", href: "/contact" }}
      />
    </>
  );
}


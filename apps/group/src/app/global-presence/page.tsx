import type { Metadata } from "next";
import { Globe2 } from "lucide-react";
import { getPublicEnv } from "@apex/config";
import { GROUP_PRESENCE_REGIONS } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, CtaBanner, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Global Presence | Apex Royale Group",
    description:
      "Verified regional markets and confirmed active assets across Oman, North America, Europe, UAE, Pakistan, and Azerbaijan.",
    path: "/global-presence",
    env: getPublicEnv("http://localhost:3000"),
    siteName: "Apex Royale Group",
  });
}

export default function GroupGlobalPresencePage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Global Presence" }]}
        eyebrow="International Footprint"
        title="Verified Markets & Regional Presence"
        description="An honest regional overview reflecting only the operational markets and assets confirmed across our three divisions."
      />

      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="space-y-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {GROUP_PRESENCE_REGIONS.map((item) => (
              <article
                key={item.region}
                className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-7 shadow-[var(--shadow-card)]"
              >
                <div className="flex items-center gap-2.5 text-[#7A5C17]">
                  <Globe2 className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-[0.16em] uppercase">
                    {item.divisions.join(" • ")}
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold text-[#0B1426]">{item.region}</h2>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-[#4A5468]">
                  {item.verifiedFact}
                </p>
              </article>
            ))}
          </div>

          <TrustCallout
            title="Physical Office Address Policy"
            body="Street-level office addresses and LocalBusiness schema entries are withheld until client verification confirms physical branch registrations."
          />
        </Container>
      </section>

      <CtaBanner
        eyebrow="Regional Coordination"
        title="Connect with Our Specialist Market Desks"
        description="Reach the division aligned with your region or submit a general group partnership inquiry."
        primaryCta={{ label: "Contact Group", href: "/contact" }}
      />
    </>
  );
}


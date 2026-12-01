import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { getAllClaims, GROUP_CONTACT_FIELDS, GROUP_FAQS, GROUP_PAGES } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, FaqAccordion, InquiryForm, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  const env = getPublicEnv("http://localhost:3000");
  return buildPageMetadata({
    title: "Design System & Content Verification Preview | Apex Royale Group",
    description: "Internal non-indexable design system showcase and content verification audit.",
    path: "/design-system",
    env,
    siteName: "Apex Royale Group",
    indexable: false,
  });
}

const SWATCHES = [
  { name: "Royal Navy", hex: "#0B1426", role: "Primary authority surfaces & footer", lightText: true },
  { name: "Royal Gold", hex: "#C9A24B", role: "Group accent on dark navy surfaces", lightText: false },
  { name: "Deep Gold", hex: "#7A5C17", role: "Accessible gold text on white/ivory", lightText: true },
  { name: "Ivory", hex: "#FAF8F3", role: "Primary editorial canvas", lightText: false },
  { name: "Ink", hex: "#1A2233", role: "Primary body & heading copy", lightText: true },
  { name: "Slate", hex: "#4A5468", role: "Secondary metadata & descriptions", lightText: true },
  { name: "Consultant Emerald", hex: "#0F5C4D", role: "Consultant division accent", lightText: true },
  { name: "Courier Crimson", hex: "#9E2B25", role: "Courier division accent", lightText: true },
  { name: "Transport Steel Blue", hex: "#1D4E89", role: "Transport division accent", lightText: true },
] as const;

export default function DesignSystemPage() {
  const claims = getAllClaims();
  const gatedPages = GROUP_PAGES.filter((p) => !p.published);

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Design System Preview" }]}
        eyebrow="Phase 2 — Internal Non-Indexable Reference"
        title="Apex Royale Ecosystem Design System"
        description="Unified visual language—Quiet Luxury, Global Confidence, Corporate Excellence—plus live claim verification status across the monorepo."
      />

      <section className="bg-[#FFFFFF] py-14">
        <Container className="space-y-14">
          <TrustCallout
            title="Search Engine Exclusion Active"
            body="This preview route carries robots: noindex, nofollow and X-Robots-Tag headers and is omitted from sitemap.xml."
            tone="neutral"
          />

          {/* Color Palette */}
          <div>
            <h2 className="text-2xl font-semibold text-[#0B1426]">Corporate & Division Palette</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SWATCHES.map((swatch) => (
                <div
                  key={swatch.name}
                  className="overflow-hidden rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3]"
                >
                  <div
                    className={`flex h-24 items-end p-4 text-sm font-semibold ${
                      swatch.lightText ? "text-[#FFFFFF]" : "text-[#0B1426]"
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  >
                    {swatch.hex}
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-[#0B1426]">{swatch.name}</p>
                    <p className="mt-1 text-xs text-[#4A5468]">{swatch.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography */}
          <div className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-8">
            <h2 className="text-2xl font-semibold text-[#0B1426]">Typography Hierarchy</h2>
            <div className="mt-6 space-y-5 border-t border-[#E2DDD2] pt-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#7A5C17] uppercase">
                  Display H1 — Fraunces Fluid Clamp
                </p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3.5rem)] font-semibold text-[#0B1426]">
                  Quiet Luxury. Global Confidence.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#7A5C17] uppercase">
                  Body Copy — Inter (Minimum 16px)
                </p>
                <p className="mt-1 max-w-3xl text-base leading-relaxed text-[#4A5468]">
                  Body typography maintains comfortable 16px+ legibility, restrained contrast ratios meeting WCAG 2.2 AA, and generous whitespace across mobile and desktop viewports.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Accordion & Multi-step Form Preview */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="mb-4 text-2xl font-semibold text-[#0B1426]">FAQ Accordion</h2>
              <FaqAccordion items={GROUP_FAQS} />
            </div>
            <div className="lg:col-span-7">
              <InquiryForm
                division="group"
                fields={GROUP_CONTACT_FIELDS}
                submitLabel="Test Inquiry Form"
                formTitle="Multi-Step Form Component"
                formDescription="Demonstrates 2-step progressive capture, honeypot, and honest unconfigured-email messaging."
                privacyReminder="Never submit sensitive identity or payment credentials in inquiry forms."
              />
            </div>
          </div>

          {/* Live Verification Ledger */}
          <div>
            <h2 className="text-2xl font-semibold text-[#0B1426]">
              Content Accuracy & Verification Ledger
            </h2>
            <p className="mt-2 text-sm text-[#4A5468]">
              Unverified claims (verified: false) and verification-gated pages ({gatedPages.map((p) => p.path).join(", ")}) are strictly excluded from production routes and sitemaps.
            </p>
            <div className="mt-5 overflow-x-auto rounded-[8px] border border-[#E2DDD2]">
              <table className="w-full min-w-[640px] border-collapse bg-[#FFFFFF] text-left text-sm">
                <thead className="bg-[#0B1426] text-xs tracking-wider text-[#FAF8F3] uppercase">
                  <tr>
                    <th className="p-3.5">Claim</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5">Source / Current Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2DDD2]">
                  {claims.map((claim) => (
                    <tr key={claim.id}>
                      <td className="p-3.5 font-medium text-[#0B1426]">{claim.label}</td>
                      <td className="p-3.5">
                        <span
                          className={`inline-flex rounded-[6px] px-2.5 py-1 text-xs font-semibold ${
                            claim.verified
                              ? "bg-[#0F5C4D]/10 text-[#0F5C4D]"
                              : "bg-[#9E2B25]/10 text-[#9E2B25]"
                          }`}
                        >
                          {claim.verified ? "Verified" : "Unverified (Hidden in Prod)"}
                        </span>
                      </td>
                      <td className="p-3.5 text-[#4A5468]">
                        {claim.verified
                          ? Array.isArray(claim.value)
                            ? claim.value.join(", ")
                            : String(claim.value)
                          : `Pending confirmation: ${claim.label}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}


import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getPublicEnv } from "@apex/config";
import { GROUP_INSIGHTS } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, PageHeader } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Insights & Briefings | Apex Royale Group",
    description:
      "Practical editorial guidance across international mobility documentation, courier preparation, and heavy-load freight planning.",
    path: "/insights",
    env: getPublicEnv("http://localhost:3000"),
    siteName: "Apex Royale Group",
  });
}

export default function GroupInsightsPage() {
  const articles = GROUP_INSIGHTS.filter((a) => a.published);

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
        eyebrow="Editorial Briefings"
        title="Corporate & Sector Insights"
        description="Original procedural guidance authored to help clients prepare documentation, courier consignments, and heavy-load cargo accurately."
      />

      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-7 shadow-[var(--shadow-card)]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#4A5468]">
                    <span className="font-semibold text-[#7A5C17] uppercase">
                      {article.category}
                    </span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold text-[#0B1426]">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:text-[#7A5C17] hover:underline"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5468]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E2DDD2] pt-4">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0B1426] hover:text-[#7A5C17]"
                  >
                    Read Briefing
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}


import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { GROUP_INSIGHTS } from "@apex/content";
import { buildArticleJsonLd, buildPageMetadata, normalizeUrl, serializeJsonLd } from "@apex/seo";
import { Container, CtaBanner, PageHeader } from "@apex/ui";

export function generateStaticParams() {
  return GROUP_INSIGHTS.filter((a) => a.published).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = GROUP_INSIGHTS.find((a) => a.slug === slug && a.published);
  if (!article) return {};
  return buildPageMetadata({
    title: `${article.title} | Apex Royale Group Insights`,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    env: getPublicEnv("http://localhost:3000"),
    siteName: "Apex Royale Group",
  });
}

export default async function GroupInsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = GROUP_INSIGHTS.find((a) => a.slug === slug && a.published);
  if (!article) notFound();

  const env = getPublicEnv("http://localhost:3000");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildArticleJsonLd({
              title: article.title,
              description: article.excerpt,
              url: normalizeUrl(env.siteUrl, `/insights/${article.slug}`),
              publisherName: "Apex Royale Group",
              publisherUrl: env.groupUrl,
            })
          ),
        }}
      />

      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: article.category },
        ]}
        eyebrow={`${article.divisionTag} • ${article.readingTime}`}
        title={article.title}
        description={article.excerpt}
      />

      <article className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="max-w-3xl space-y-6 text-[1.0625rem] leading-[1.8] text-[#1A2233]">
          {article.bodyParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </Container>
      </article>

      <CtaBanner
        eyebrow="Direct Specialist Desk"
        title="Need Guidance on a Specific Requirement?"
        description="Connect directly with the Apex Royale Group corporate inquiry desk or select the specialist division."
        primaryCta={{ label: "Contact Group Desk", href: "/contact" }}
        secondaryCta={{ label: "All Insights", href: "/insights" }}
      />
    </>
  );
}


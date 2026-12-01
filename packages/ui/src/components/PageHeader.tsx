import type { BreadcrumbItem } from "./Breadcrumbs.tsx";
import { Breadcrumbs } from "./Breadcrumbs.tsx";
import { Container } from "./Container.tsx";

interface PageHeaderProps {
  readonly breadcrumbs: readonly BreadcrumbItem[];
  readonly eyebrow?: string | undefined;
  readonly title: string;
  readonly description: string;
}

export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <section className="border-b border-[#E2DDD2] bg-[#FAF8F3] py-14 md:py-20">
      <Container>
        <Breadcrumbs items={breadcrumbs} />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            {eyebrow && (
              <div className="mb-4 flex items-center gap-3">
                <span
                  className="h-[2px] w-8"
                  style={{ backgroundColor: "var(--division-accent)" }}
                  aria-hidden="true"
                />
                <span
                  className="text-[0.7rem] font-semibold tracking-[0.24em] uppercase"
                  style={{ color: "var(--division-accent)" }}
                >
                  {eyebrow}
                </span>
              </div>
            )}
            <h1 className="text-[clamp(2.15rem,4vw,3.5rem)] font-medium tracking-[-0.025em] text-[#0B1426] leading-[1.08]">
              {title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="border-l-2 border-[#E2DDD2] pl-5 text-[1rem] leading-[1.7] text-[#4A5468]">
              {description}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

import Link from "next/link";
import { Container } from "@apex/ui";

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="max-w-xl rounded-[10px] border border-[#E2DDD2] bg-[#FFFFFF] p-8 shadow-[var(--shadow-card)] sm:p-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#1D4E89] uppercase">
            404 — Page Unavailable
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-[#0B1426] sm:text-4xl">
            Requested Page Not Found
          </h1>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-[#4A5468]">
            The requested transport route or document is unavailable. Explore our confirmed Oman operations or request a quote.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[46px] items-center rounded-[6px] bg-[#1D4E89] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF]"
            >
              Return Home
            </Link>
            <Link
              href="/request-quote"
              className="inline-flex min-h-[46px] items-center rounded-[6px] border border-[#E2DDD2] bg-[#FAF8F3] px-5 py-2.5 text-sm font-semibold text-[#0B1426]"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}


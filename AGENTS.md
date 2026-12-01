# AGENTS.md — Apex Royale Group Master Digital Ecosystem

Permanent architecture, brand, content-integrity, SEO, performance, security, and phase-gate rules governing all development in this repository.

---

## 1. Mission & Ecosystem Scope

Build four independently deployable, architecturally unified Next.js applications in a Turborepo + pnpm monorepo under the **Apex Royale Group** umbrella:

1. `apps/group` — **Apex Royale Group** (Parent Corporate Website)
2. `apps/consultant` — **Apex Royale Consultant** (Visa Consultancy, Work Permit & Travel Assistance)
3. `apps/courier` — **Apex Royale Courier** (International Courier & Delivery Services)
4. `apps/transport` — **Apex Royale Transport** (Transportation & Heavy-Load Logistics)

Shared internal packages:
- `packages/config` — Environment schema (Zod), Tailwind CSS v4 tokens/presets, ESLint, TypeScript base configs
- `packages/content` — Typed content models, verification registry, placeholder guard, CMS-ready repository layer
- `packages/ui` — Shared React Server/Client UI primitives, navigation, division switcher, footer, editorial blocks
- `packages/seo` — Next.js Metadata builders, JSON-LD generators, sitemap/robots helpers, redirect & hreflang utilities
- `packages/forms` — Zod schemas, honeypot/rate-limit middleware, server action / route handlers, email provider adapter

---

## 2. Content Accuracy & Verification Mandate (Highest Priority)

1. **Zero Fabrication Rule**: Never invent company registration details, license numbers, certifications, years of experience, client names, staff profiles, testimonials, business addresses, awards, financial capacity, partnerships, or government approvals.
2. **Typed Verification Metadata**: Every factual business claim in `packages/content` MUST wrap or link to a verification record:
   ```ts
   export interface VerifiableClaim<T = string> {
     value: T;
     verified: boolean;
     source: "client-brief" | "client-confirmed-doc" | "placeholder";
     note?: string;
   }
   ```
3. **Explicit Client Placeholders**: Any unconfirmed required business field MUST use `[CLIENT TO CONFIRM: <Field Name>]`.
4. **Build-Time Publication Gate**:
   - Production builds (`NODE_ENV=production` / `VERCEL_ENV=production` / `BUILD_TARGET=production`) MUST run `validate-content` and **fail hard** if any published page, metadata, JSON-LD, Open Graph image, or sitemap references an unresolved `[CLIENT TO CONFIRM: ...]` string or a `verified: false` claim.
   - Optional pages or sections lacking verified content MUST set `published: false` so they are omitted from routes, navigation menus, internal links, and `sitemap.xml`.
5. **No Lorem Ipsum / No Misleading Imagery**: Never use Lorem Ipsum. Never present stock or AI-generated imagery as actual Apex Royale offices, staff, trucks, or operations; use tasteful abstract architectural/editorial visuals or appropriately licensed editorial imagery until real client photography is supplied.

---

## 3. Division-Specific Compliance & Content Guardrails

### A. Apex Royale Group (`apps/group`)
- Introduces all three divisions with 1-click entry points from navigation and homepage.
- Focuses on corporate credibility, verified international presence, capabilities, partnerships, and corporate inquiry generation.
- Every division site MUST provide clear navigation back to Apex Royale Group.

### B. Apex Royale Consultant (`apps/consultant`)
- Markets mentioned by client: USA, Pakistan, UAE, Azerbaijan, European markets.
- Services mentioned: Work Permit Assistance (Greece, Poland, Portugal, Spain, Finland, Denmark) and Visit Visa / Travel Assistance (USA Visit Visa, Canada Visit Visa, Canada Super Visa, Visa Appointment Assistance).
- **Mandatory Legal/Compliance Boundary**: Never guarantee visa approvals, immigration outcomes, employment, or government appointment availability. Clearly distinguish private consultancy/documentation assistance from government-issued decisions.
- **Data Privacy Boundary**: Never collect passport scans, national ID numbers, or payment credentials in lead forms.
- Country/service pages must only be published when meaningful, unique, verified guidance is authored (no duplicate country templates).

### C. Apex Royale Courier (`apps/courier`)
- Operational markets stated by client: USA, Canada.
- **No Fabricated Operations**: Never invent shipping rates, transit times, tracking numbers, delivery guarantees, or restricted-item policies.
- Real-time shipment tracking MUST NOT be mocked or built unless a real tracking API/provider is supplied by the client.
- Forms (Pickup Request, Quote Request, General Inquiry) must use configurable fields and honest delivery expectations.

### D. Apex Royale Transport (`apps/transport`)
- Markets mentioned by client: Portugal, Spain, Oman.
- Client-stated operational fact: Three heavy-load trucks are currently operating in Oman.
- **No Fabricated Fleet/Routes**: Never invent vehicle capacities, tonnage, dimensions, fleet count beyond the stated three Oman trucks, or unconfirmed routes/schedules.

---

## 4. Technical Stack & Coding Standards

- **Runtime & Package Manager**: Node.js `>=20.9.0` (verified `v24.18.0`), `pnpm` workspaces + `Turborepo` (`turbo` `^2.11.x`).
- **Framework**: Next.js `16.4.x` (App Router), React `19.3.x`.
  - Use async `params`, `searchParams`, `cookies()`, `headers()` per Next.js 16 contract.
  - Use `proxy.ts` (not deprecated `middleware.ts`) for request-boundary headers, redirects, and host/staging controls.
  - Use standard ESLint CLI (`eslint`) instead of removed `next lint`.
  - Avoid deprecated `serverRuntimeConfig`/`publicRuntimeConfig`; use validated env vars.
- **Language**: TypeScript strict mode (`typescript` `5.9.x` or `6.0.x` to satisfy `typescript-eslint` `<6.1.0` peer constraints; `strict: true`, `noUncheckedIndexedAccess: true`, `exactOptionalPropertyTypes: true`).
- **Styling**: Tailwind CSS `4.3.x` (`@tailwindcss/postcss`) CSS-first `@theme` tokens + `@source` directives scanning `packages/ui`.
- **Validation**: Zod `4.6.x` for environment variables, content schemas, and form inputs.
- **Rendering**: React Server Components (RSC) by default; `'use client'` strictly for interactive leaves (mobile drawer, accordions, multi-step forms, consent banner). Static rendering (`SSG`) wherever possible.
- **Zero Hardcoded Domains**: All cross-site URLs, canonicals, sitemaps, and CORS/CSP origins MUST come from validated environment variables (`NEXT_PUBLIC_GROUP_URL`, `NEXT_PUBLIC_CONSULTANT_URL`, `NEXT_PUBLIC_COURIER_URL`, `NEXT_PUBLIC_TRANSPORT_URL`, `NEXT_PUBLIC_SITE_URL`).

---

## 5. Brand Identity & Design System ("Quiet Luxury. Global Confidence. Corporate Excellence.")

### Color Tokens
| Token | Hex | Usage |
|---|---|---|
| Royal Navy | `#0B1426` | Primary dark surfaces, headers, corporate authority sections |
| Royal Gold | `#C9A24B` | Strategic highlights, rules, Parent Group accent (dark/navy surfaces only) |
| Deep Gold | `#7A5C17` | Accessible gold accent where contrast against light backgrounds is verified |
| Ivory | `#FAF8F3` | Primary warm editorial light background |
| White | `#FFFFFF` | Elevated cards, clean surface contrast |
| Ink | `#1A2233` | Primary body & heading text on light surfaces |
| Slate | `#4A5468` | Secondary text, captions, metadata |
| Mist | `#B8C0D0` | Subtle borders, dividers, muted text on dark navy surfaces |

### Division Accent Tokens
- **Group**: `#C9A24B` (Royal Gold)
- **Consultant**: `#0F5C4D` (Emerald)
- **Courier**: `#9E2B25` (Crimson)
- **Transport**: `#1D4E89` (Steel Blue)

### Typography & Layout Rules
- **Max 2 Font Families** via `next/font/google`: `Fraunces` (display/headings, fluid `clamp()`) + `Inter` (body/UI, minimum `16px`).
- **Contrast Guard**: Never place low-contrast gold text (`#C9A24B`) on White or Ivory surfaces; verify WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3:1` large text/UI).
- **Layout Grid**: 12-column responsive grid, `8px` spacing scale, `1200px–1280px` max content container, `6px–10px` border radius.
- **Restraint Rules**: No excessive gradients, no glassmorphism, no emoji icons, no heavy animation libraries, no autoplay hero videos, and NEVER animate or delay the hero LCP image.

---

## 6. SEO, Performance, Accessibility, Forms & Security

- **Technical SEO**: Unique `title`, `description`, canonical URL, OG/Twitter images, `robots.txt`, dynamic `sitemap.xml` (published indexable pages only), custom `not-found.tsx`, 301 redirect map, `noindex, nofollow` enforced on non-production/staging deployments.
- **Structured Data**: JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`, `Service`, `Article`, `ParentOrganization`/`subOrganization`). `LocalBusiness` ONLY for verified physical addresses. Never fabricate ratings/reviews.
- **International Readiness**: English (`en`) initial launch; locale-ready content schemas for future Spanish (`es`) and additional languages; emit `hreflang` ONLY when real translated pages exist.
- **Core Web Vitals & Lighthouse Targets**: `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`; Mobile Lighthouse `>= 95` (Performance, Accessibility, Best Practices, SEO).
- **Accessibility**: WCAG 2.2 AA; skip link, single `<h1>` per page, semantic landmarks, `>= 44px` touch targets, `prefers-reduced-motion`, tested at `320, 375, 390, 768, 1024, 1280, 1440, 1920` px with zero horizontal overflow.
- **Forms & Email Delivery**: Server-side Zod validation, honeypot field, rate limiting, accessible inline errors, no PII in analytics. Email provider configured via env vars (`EMAIL_PROVIDER` / `RESEND_API_KEY` / SMTP). If unconfigured, return an honest configuration error—never simulate success.
- **Security**: Strict `CSP`, production `HSTS`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, safe redirect validation, Privacy Policy & Terms pages marked Draft until legally reviewed.

---

## 7. Phased Delivery & Definition of Done

Development strictly follows Phases 1 through 11. Stop after every phase, report:
1. Completed tasks
2. Files created or modified
3. Features implemented
4. Tests actually executed
5. Exact observed test results
6. Outstanding client information
7. Known limitations
8. Next phase requirements

Wait for explicit user approval before advancing to the next phase. Never claim untested work or hide failures.

---

## 8. Workspace Environment Notes (Windows)

- `npm.ps1` / `npx.ps1` are blocked by default PowerShell execution policy; invoke via `npm.cmd`, `npx.cmd`, `corepack.cmd`, or `cmd /c`.
- Drive `C:` has `0 GB` free disk space (verified during Phase 1 discovery); Drive `D:` has `57.86 GB` free. Package stores/caches (`pnpm` store, `npm` cache, Playwright browsers) must either reside on `D:` or await user cleanup on `C:` before Phase 2 package installation.


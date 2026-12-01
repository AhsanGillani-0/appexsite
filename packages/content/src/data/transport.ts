import type {
  FaqEntry,
  FormFieldConfig,
  NavItem,
  PagePublicationConfig,
  ProcessStep,
  ServiceDetail,
} from "../types.ts";

export const TRANSPORT_BOUNDARY_NOTICE =
  "Operational scope, fleet allocation, and heavy-load routing are confirmed case-by-case by Apex Royale Transport dispatch specialists. Client-verified active assets currently include three heavy-load trucks operating in Oman; detailed payload specs and routes are confirmed directly upon inquiry.";

export const TRANSPORT_HERO = {
  eyebrow: "Apex Royale Transport — Heavy-Load Logistics Division",
  headline: "Reliable Transportation. Global Business Movement.",
  description:
    "Heavy-load cargo coordination and commercial transport inquiries backed by three active heavy-load trucks operating in Oman and dedicated engagement across Portugal and Spain.",
  primaryCta: { label: "Request Transport Quote", href: "/request-quote" },
  secondaryCta: { label: "View Oman Operations", href: "/operations/oman" },
  imageAlt:
    "Minimalist abstract steel-blue, navy, ivory, and slate geometric monoliths symbolizing heavy-load structural stability",
} as const;

export const TRANSPORT_NAV: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Heavy-Load Transportation", href: "/services/heavy-load" },
      { label: "Portugal Services", href: "/services/portugal" },
      { label: "Spain Services", href: "/services/spain" },
      { label: "Oman Operations", href: "/operations/oman" },
    ],
  },
  { label: "Fleet", href: "/fleet" },
  { label: "Safety & Compliance", href: "/safety-compliance" },
  { label: "Request a Quote", href: "/request-quote" },
  { label: "Contact", href: "/contact" },
];

export const TRANSPORT_SERVICES: readonly ServiceDetail[] = [
  {
    slug: "heavy-load",
    path: "/services/heavy-load",
    division: "transport",
    eyebrow: "Core Capability",
    title: "Heavy-Load Transportation",
    summary:
      "Commercial and industrial heavy-load transport coordination designed around verified vehicle availability, cargo safety, and disciplined project scheduling.",
    scopeNotes: [
      "Tailored haulage intake capturing cargo type, approximate weight/dimensions, and loading site conditions.",
      "Anchored by three active heavy-load trucks operating in Oman, alongside market engagement in Portugal and Spain.",
      "All technical route clearances and equipment pairings are confirmed directly by operations staff prior to commitment.",
    ],
    preparationFocus: [
      "Pickup & drop-off site access conditions (crane, ramp, or dock readiness)",
      "Approximate cargo dimensions, unit count, and gross load details",
      "Target dispatch window and commercial contact coordination",
    ],
    boundaryNotice: TRANSPORT_BOUNDARY_NOTICE,
    ctaLabel: "Request Heavy-Load Quote",
    ctaHref: "/request-quote?type=Heavy-Load",
    published: true,
  },
  {
    slug: "portugal",
    path: "/services/portugal",
    division: "transport",
    eyebrow: "European Market Focus",
    title: "Portugal Transportation Services",
    summary:
      "Commercial freight coordination and partnership inquiries supporting cargo transportation requirements connected to Portugal.",
    scopeNotes: [
      "Direct logistics inquiry desk evaluating Portugal origin, transit, and delivery requirements.",
      "Commercial partnership intake for recurring industrial, distribution, and freight coordination.",
      "Exact transit lanes, equipment specs, and schedule windows confirmed individually per assignment.",
    ],
    preparationFocus: [
      "Origin/destination localities across Portugal or cross-border lanes",
      "Cargo classification and handling requirements",
      "Schedule frequency and commercial partnership scope",
    ],
    boundaryNotice: TRANSPORT_BOUNDARY_NOTICE,
    ctaLabel: "Inquire About Portugal Services",
    ctaHref: "/request-quote?market=Portugal",
    published: true,
  },
  {
    slug: "spain",
    path: "/services/spain",
    division: "transport",
    eyebrow: "European Market Focus",
    title: "Spain Transportation Services",
    summary:
      "Dedicated transport quotation and business partnership coordination serving industrial and commercial cargo needs in Spain.",
    scopeNotes: [
      "Structured assessment of cargo specifications, loading readiness, and routing feasibility for Spain.",
      "Supports single-project movements and ongoing B2B logistics partnerships.",
      "Zero unverified claims on transit duration or fleet specifications prior to operations sign-off.",
    ],
    preparationFocus: [
      "Loading and delivery point specifications in Spain",
      "Approximate cargo volume, weight class, and securing requirements",
      "Preferred scheduling window and dispatch point of contact",
    ],
    boundaryNotice: TRANSPORT_BOUNDARY_NOTICE,
    ctaLabel: "Inquire About Spain Services",
    ctaHref: "/request-quote?market=Spain",
    published: true,
  },
  {
    slug: "oman",
    path: "/operations/oman",
    division: "transport",
    eyebrow: "Verified Active Fleet Operations",
    title: "Oman Operations",
    summary:
      "Active heavy-load road transportation in the Sultanate of Oman, operated by three dedicated heavy-load trucks currently in service.",
    scopeNotes: [
      "Verified operational presence: three heavy-load trucks currently operating in Oman.",
      "Direct dispatch scheduling for commercial, industrial, and project cargo movements within Oman.",
      "Specific vehicle availability windows, payload feasibility, and route approvals verified per inquiry.",
    ],
    preparationFocus: [
      "Pickup and destination locations within Oman",
      "Cargo type, approximate sizing, and site loading equipment availability",
      "Required project dispatch timeline and site contact details",
    ],
    boundaryNotice: TRANSPORT_BOUNDARY_NOTICE,
    ctaLabel: "Request Oman Dispatch Quote",
    ctaHref: "/request-quote?market=Oman",
    published: true,
  },
];

export const TRANSPORT_PAGES: readonly PagePublicationConfig[] = [
  {
    path: "/",
    division: "transport",
    title: "Apex Royale Transport",
    seoTitle: "Apex Royale Transport | Heavy-Load Logistics in Oman, Portugal & Spain",
    seoDescription:
      "Heavy-load transportation and commercial logistics operating three heavy-load trucks in Oman with dedicated market services for Portugal and Spain.",
    published: true,
    indexable: true,
    requiredClaims: ["brandName", "transportMarkets", "omanTrucksFact"],
  },
  {
    path: "/about",
    division: "transport",
    title: "About Apex Royale Transport",
    seoTitle: "About | Apex Royale Transport",
    seoDescription:
      "Operational philosophy and verified geographic footprint of Apex Royale Transport under Apex Royale Group.",
    published: true,
    indexable: true,
  },
  {
    path: "/services",
    division: "transport",
    title: "Transportation Services",
    seoTitle: "Transportation & Heavy-Load Services | Apex Royale Transport",
    seoDescription:
      "Heavy-load transport, Oman operations, and commercial logistics inquiries for Portugal and Spain.",
    published: true,
    indexable: true,
  },
  ...TRANSPORT_SERVICES.map((svc) => ({
    path: svc.path,
    division: "transport" as const,
    title: svc.title,
    seoTitle: `${svc.title} | Apex Royale Transport`,
    seoDescription: svc.summary,
    published: svc.published,
    indexable: svc.published,
  })),
  {
    path: "/fleet",
    division: "transport",
    title: "Fleet Overview",
    seoTitle: "Fleet Overview | Three Heavy-Load Trucks in Oman | Apex Royale Transport",
    seoDescription:
      "Overview of confirmed active fleet assets, led by three heavy-load trucks currently operating in Oman.",
    published: true,
    indexable: true,
    requiredClaims: ["omanTrucksFact"],
  },
  {
    path: "/safety-compliance",
    division: "transport",
    title: "Safety & Compliance",
    seoTitle: "Safety & Operational Compliance Approach | Apex Royale Transport",
    seoDescription:
      "How Apex Royale Transport verifies load readiness, site access, and regulatory compliance before every dispatch.",
    published: true,
    indexable: true,
  },
  {
    path: "/request-quote",
    division: "transport",
    title: "Request a Transport Quote",
    seoTitle: "Request a Transport or Partnership Quote | Apex Royale Transport",
    seoDescription:
      "Submit cargo parameters, pickup/destination details, and schedule requirements for a tailored transport quotation.",
    published: true,
    indexable: true,
  },
  {
    path: "/contact",
    division: "transport",
    title: "Contact Apex Royale Transport",
    seoTitle: "Contact | Apex Royale Transport",
    seoDescription:
      "Reach Apex Royale Transport dispatch and commercial partnership coordinators.",
    published: true,
    indexable: true,
  },
  {
    path: "/privacy-policy",
    division: "transport",
    title: "Privacy Policy (Draft)",
    seoTitle: "Privacy Policy (Draft) | Apex Royale Transport",
    seoDescription: "Draft privacy notice pending legal counsel review.",
    published: true,
    indexable: false,
  },
  {
    path: "/terms",
    division: "transport",
    title: "Terms & Conditions (Draft)",
    seoTitle: "Terms & Conditions (Draft) | Apex Royale Transport",
    seoDescription: "Draft transport terms pending legal counsel review.",
    published: true,
    indexable: false,
  },
];

export const TRANSPORT_PROCESS: readonly ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Cargo & Corridor Intake",
    description:
      "Share pickup location, destination, cargo type, approximate dimensions/weight, and preferred timeline via our transport request form.",
  },
  {
    stepNumber: "02",
    title: "Equipment & Feasibility Verification",
    description:
      "Operations personnel assess route suitability, site loading access, and fleet availability across Oman, Portugal, and Spain requirements.",
  },
  {
    stepNumber: "03",
    title: "Confirmed Dispatch & Coordination",
    description:
      "Once formal parameters and commercial terms are approved, dispatch proceeds under strict pre-trip checks and clear communication.",
  },
];

export const TRANSPORT_FAQS: readonly FaqEntry[] = [
  {
    id: "oman-fleet",
    category: "Fleet",
    question: "What fleet assets are currently confirmed in active operation?",
    answer:
      "Per confirmed operational records, Apex Royale Transport currently operates three heavy-load trucks in Oman. Exact payload tolerances, trailer types, and availability windows are confirmed per job upon inquiry.",
  },
  {
    id: "markets",
    category: "Coverage",
    question: "Which markets does Apex Royale Transport support?",
    answer:
      "Our stated operational markets are Oman, Portugal, and Spain. Commercial partnership and project freight inquiries across these regions are handled directly by our logistics desk.",
  },
  {
    id: "specs",
    category: "Specifications",
    question: "Why are exact tonnage figures and fixed route tariffs not listed online?",
    answer:
      "Heavy-load logistics vary substantially based on axle distribution, cargo dimensions, route permitting, and site access. To avoid misleading figures, specifications and pricing are verified directly against your cargo brief.",
  },
];

export const TRANSPORT_FORM_FIELDS: readonly FormFieldConfig[] = [
  {
    name: "pickupLocation",
    label: "Pickup Location",
    type: "text",
    required: true,
    placeholder: "City / Industrial Zone / Port / Country",
    step: 1,
  },
  {
    name: "destination",
    label: "Destination",
    type: "text",
    required: true,
    placeholder: "Delivery City / Region / Country",
    step: 1,
  },
  {
    name: "cargoType",
    label: "Cargo Type",
    type: "select",
    required: true,
    options: [
      "Heavy-Load Industrial Equipment",
      "Construction / Infrastructure Materials",
      "Commercial Palletized Freight",
      "Project Cargo",
      "Long-Term Business Partnership",
    ],
    step: 1,
  },
  {
    name: "cargoDetails",
    label: "Approximate Cargo Details",
    type: "text",
    required: true,
    placeholder: "Approximate weight, dimensions, or unit count",
    step: 1,
  },
  {
    name: "preferredSchedule",
    label: "Preferred Schedule",
    type: "text",
    required: false,
    placeholder: "Target loading date or project window",
    step: 2,
  },
  {
    name: "companyName",
    label: "Company / Organization",
    type: "text",
    required: true,
    placeholder: "Business entity name",
    step: 2,
  },
  {
    name: "fullName",
    label: "Contact Person",
    type: "text",
    required: true,
    placeholder: "Full name",
    step: 2,
  },
  {
    name: "email",
    label: "Business Email",
    type: "email",
    required: true,
    placeholder: "logistics@company.com",
    step: 2,
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    required: true,
    placeholder: "Include country code",
    step: 2,
  },
  {
    name: "message",
    label: "Additional Requirements & Site Access Notes",
    type: "textarea",
    required: false,
    placeholder: "Describe crane/forklift loading conditions, permits, or partnership goals.",
    step: 2,
  },
];

import type {
  DivisionCardContent,
  FaqEntry,
  FormFieldConfig,
  InsightArticle,
  NavItem,
  PagePublicationConfig,
  ProcessStep,
} from "../types.ts";

export const GROUP_NAV: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Divisions", href: "/divisions" },
  { label: "Global Presence", href: "/global-presence" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const GROUP_PAGES: readonly PagePublicationConfig[] = [
  {
    path: "/",
    division: "group",
    title: "Apex Royale Group",
    seoTitle: "Apex Royale Group | International Consultancy, Courier & Heavy-Load Logistics",
    seoDescription:
      "Apex Royale Group unites specialized divisions across international visa consultancy, USA & Canada courier services, and heavy-load transportation across Oman, Portugal, and Spain.",
    published: true,
    indexable: true,
    requiredClaims: ["brandName"],
  },
  {
    path: "/about",
    division: "group",
    title: "About Apex Royale Group",
    seoTitle: "About Us | Apex Royale Group",
    seoDescription:
      "Corporate structure, operating principles, and division governance of Apex Royale Group.",
    published: true,
    indexable: true,
    requiredClaims: ["brandName"],
  },
  {
    path: "/divisions",
    division: "group",
    title: "Our Divisions",
    seoTitle: "Our Three Business Divisions | Apex Royale Group",
    seoDescription:
      "Direct access to Apex Royale Consultant, Apex Royale Courier, and Apex Royale Transport.",
    published: true,
    indexable: true,
    requiredClaims: ["brandName"],
  },
  {
    path: "/leadership",
    division: "group",
    title: "Leadership",
    seoTitle: "Executive Leadership | Apex Royale Group",
    seoDescription: "Leadership governance and executive profiles for Apex Royale Group.",
    published: false,
    indexable: false,
    gatedReason: "Awaiting verified executive leadership names, titles, and biographies.",
    requiredClaims: ["leadershipTeam"],
  },
  {
    path: "/global-presence",
    division: "group",
    title: "Global Presence",
    seoTitle: "Global Presence & Active Markets | Apex Royale Group",
    seoDescription:
      "Verified division footprints spanning North America, Europe, the Middle East, and South Asia.",
    published: true,
    indexable: true,
    requiredClaims: ["consultantMarkets", "courierMarkets", "transportMarkets", "omanTrucksFact"],
  },
  {
    path: "/capabilities",
    division: "group",
    title: "Corporate Capabilities",
    seoTitle: "Corporate Capabilities | Apex Royale Group",
    seoDescription:
      "Cross-border advisory, courier coordination, and heavy-load logistics capabilities across Apex Royale Group.",
    published: true,
    indexable: true,
    requiredClaims: ["brandName"],
  },
  {
    path: "/company-profile",
    division: "group",
    title: "Company Profile",
    seoTitle: "Company Profile | Apex Royale Group",
    seoDescription: "Official corporate profile and verified registration details.",
    published: false,
    indexable: false,
    gatedReason: "Awaiting verified corporate registration entity name and registration numbers.",
    requiredClaims: ["registeredEntityName", "registrationNumber"],
  },
  {
    path: "/insights",
    division: "group",
    title: "Corporate Insights",
    seoTitle: "Insights & Briefings | Apex Royale Group",
    seoDescription:
      "Structured briefings on international mobility preparation, cross-border courier readiness, and heavy-load logistics coordination.",
    published: true,
    indexable: true,
    requiredClaims: ["brandName"],
  },
  {
    path: "/contact",
    division: "group",
    title: "Contact & Corporate Partnerships",
    seoTitle: "Corporate Partnership & Group Inquiries | Apex Royale Group",
    seoDescription:
      "Connect with Apex Royale Group for corporate partnerships, multi-division inquiries, and institutional coordination.",
    published: true,
    indexable: true,
    requiredClaims: ["brandName"],
  },
  {
    path: "/privacy-policy",
    division: "group",
    title: "Privacy Policy (Draft)",
    seoTitle: "Privacy Policy (Draft) | Apex Royale Group",
    seoDescription: "Draft privacy notice pending final corporate legal counsel review.",
    published: true,
    indexable: false,
  },
  {
    path: "/terms",
    division: "group",
    title: "Terms & Conditions (Draft)",
    seoTitle: "Terms & Conditions (Draft) | Apex Royale Group",
    seoDescription: "Draft terms of website use pending final corporate legal counsel review.",
    published: true,
    indexable: false,
  },
];

export const GROUP_HERO = {
  eyebrow: "Apex Royale Group — Corporate Ecosystem",
  headline: "One Group. Three Divisions. Global Opportunities.",
  description:
    "Apex Royale Group coordinates dedicated operating divisions across international visa consultancy, cross-border courier services, and heavy-load transportation—structured for clarity, accountability, and direct executive inquiry.",
  primaryCta: { label: "Explore Our Divisions", href: "/divisions" },
  secondaryCta: { label: "Corporate Partnership Inquiry", href: "/contact" },
  imageAlt:
    "Abstract architectural composition of Royal Navy and Ivory structural planes with brushed brass accents",
} as const;

export const GROUP_DIVISIONS: readonly DivisionCardContent[] = [
  {
    id: "consultant",
    name: "Apex Royale Consultant",
    tagline: "Visa Consultancy, Work Permit & Travel Assistance",
    summary:
      "Dedicated documentation preparation, eligibility orientation, and consultation scheduling support for work permits and visit travel.",
    markets: ["USA", "Pakistan", "UAE", "Azerbaijan", "European Markets"],
    highlights: [
      "Work permit assistance across Greece, Poland, Portugal, Spain, Finland, and Denmark",
      "Visit visa & Super Visa guidance for USA and Canada",
      "Strict separation between private advisory support and government decisions",
    ],
    ctaLabel: "Visit Consultant Division",
    accentHex: "#0F5C4D",
  },
  {
    id: "courier",
    name: "Apex Royale Courier",
    tagline: "International Courier & Delivery Services",
    summary:
      "Structured pickup coordination, shipment quotation review, and client-focused delivery handling across North American corridors.",
    markets: ["USA", "Canada"],
    highlights: [
      "Dedicated USA and Canada courier service coordination",
      "Configurable pickup requests and custom shipment quotation workflow",
      "Transparent handling expectations without unverified automated estimates",
    ],
    ctaLabel: "Visit Courier Division",
    accentHex: "#9E2B25",
  },
  {
    id: "transport",
    name: "Apex Royale Transport",
    tagline: "Transportation & Heavy-Load Logistics",
    summary:
      "Focused heavy-load freight coordination and commercial transport inquiries anchored by active Oman operations and Iberian market reach.",
    markets: ["Oman", "Portugal", "Spain"],
    highlights: [
      "Three heavy-load trucks currently operating in Oman",
      "Dedicated service engagement for Portugal, Spain, and Oman markets",
      "Direct dispatch quotation and commercial partnership intake",
    ],
    ctaLabel: "Visit Transport Division",
    accentHex: "#1D4E89",
  },
];

export const GROUP_CAPABILITIES = [
  {
    title: "Structured Multi-Division Governance",
    description:
      "Each operating division maintains an independent specialist website, dedicated service boundaries, and direct inquiry routing while adhering to one corporate standard.",
  },
  {
    title: "Direct Cross-Border Consultation & Intake",
    description:
      "Clients reach the exact specialist desk they require—immigration file preparation, USA/Canada parcel dispatch, or heavy-load logistics—within a single click.",
  },
  {
    title: "Transparent Operational Scope",
    description:
      "We publish only confirmed geographic footprints, verified active assets, and honest service expectations so commercial partners engage on factual footing.",
  },
  {
    title: "Compliance-First Lead Handling",
    description:
      "Inquiry pipelines minimize sensitive data exposure, exclude passport or financial uploads on web forms, and enforce explicit disclosure boundaries.",
  },
] as const;

export const GROUP_PRESENCE_REGIONS = [
  {
    region: "Middle East — Oman",
    divisions: ["Apex Royale Transport", "Apex Royale Consultant (UAE regional desk)"],
    verifiedFact:
      "Three heavy-load trucks are currently operating in Oman under Apex Royale Transport, alongside consultancy outreach across the UAE.",
  },
  {
    region: "North America — United States & Canada",
    divisions: ["Apex Royale Courier", "Apex Royale Consultant"],
    verifiedFact:
      "Active operational courier markets across the USA and Canada, paired with consultation support for USA Visit Visas, Canada Visit Visas, and Canada Super Visas.",
  },
  {
    region: "Europe — Portugal, Spain & Schengen Markets",
    divisions: ["Apex Royale Transport", "Apex Royale Consultant"],
    verifiedFact:
      "Transport engagement spanning Portugal and Spain, alongside work permit documentation assistance covering Greece, Poland, Portugal, Spain, Finland, and Denmark.",
  },
  {
    region: "South Asia & Caucasus — Pakistan & Azerbaijan",
    divisions: ["Apex Royale Consultant"],
    verifiedFact:
      "Client advisory markets served for international work permit preparation and visit travel documentation guidance.",
  },
] as const;

export const GROUP_APPROACH_STEPS: readonly ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Division Routing & Scope Alignment",
    description:
      "Inquiries are directed straight to the specialist division—Consultant, Courier, or Transport—so requirements are evaluated against active regional capabilities.",
  },
  {
    stepNumber: "02",
    title: "Documentation & Operational Verification",
    description:
      "Specialists review client objectives, shipment parameters, or documentation checklists before issuing realistic scope expectations.",
  },
  {
    stepNumber: "03",
    title: "Disciplined Execution & Communication",
    description:
      "Every engagement prioritizes verifiable facts, compliance clarity, and accountable follow-through rather than speculative promises.",
  },
];

export const GROUP_TRUST_PRINCIPLES = [
  {
    title: "Zero Unverified Claims",
    detail:
      "Corporate communications separate confirmed client facts from pending legal or operational disclosures.",
  },
  {
    title: "Independent Specialist Desks",
    detail:
      "Every division publishes its own tailored requirements, forms, and legal boundaries without generic templates.",
  },
  {
    title: "Privacy-Conscious Intake",
    detail:
      "Standard corporate and division forms collect inquiry context only—never sensitive identity documents or payment credentials.",
  },
] as const;

export const GROUP_INSIGHTS: readonly InsightArticle[] = [
  {
    slug: "preparing-structured-work-permit-documentation",
    title: "Preparing Structured Documentation for European Work Permit Applications",
    excerpt:
      "How organized document verification and realistic expectations reduce avoidable delays prior to formal consular submission.",
    category: "International Mobility",
    readingTime: "4 min read",
    publishedDateLabel: "Editorial Briefing",
    divisionTag: "Apex Royale Consultant",
    published: true,
    bodyParagraphs: [
      "Cross-border work permit applications depend heavily on complete, consistent supporting documentation long before an applicant approaches a consulate or immigration portal. Incomplete translations, mismatched employment dates, or unverified academic credentials frequently trigger administrative postponements.",
      "Within a private consultancy workflow, preparation focuses on organizing identity records, employer-supplied sponsorship paperwork, qualification verifications, and checklist alignment ahead of official submission windows.",
      "Applicants should always recognize that private consultants assist with preparation and clarity—never legal guarantees. Final work permit adjudications and appointment releases remain strictly within the authority of destination-country immigration ministries and embassies.",
    ],
  },
  {
    slug: "cross-border-courier-quote-readiness",
    title: "What Specialists Need to Prepare an Accurate International Courier Quote",
    excerpt:
      "A practical guide to weight, volumetric dimensions, origin-destination clarity, and packaging preparation for USA and Canada shipments.",
    category: "Cross-Border Courier",
    readingTime: "3 min read",
    publishedDateLabel: "Operational Guide",
    divisionTag: "Apex Royale Courier",
    published: true,
    bodyParagraphs: [
      "Accurate international courier quotations require more than a city pair. Carriers evaluate actual scale weight alongside package dimensions, item classification, pickup accessibility, and whether commercial or personal clearance documentation applies.",
      "Providing clear outer carton measurements, approximate gross weight, and an accurate content category during the initial quote or pickup request prevents re-weigh discrepancies at dispatch.",
      "For corridors across the United States and Canada, confirming packaging readiness and item eligibility directly with a dispatch specialist prior to collection ensures transparent expectations from pickup through final delivery.",
    ],
  },
  {
    slug: "planning-heavy-load-cargo-coordination",
    title: "Planning Heavy-Load Cargo Movements: Information Needed Before Dispatch",
    excerpt:
      "Key operational parameters that freight coordinators verify when quoting heavy-load transport across regional and international corridors.",
    category: "Heavy-Load Logistics",
    readingTime: "4 min read",
    publishedDateLabel: "Logistics Note",
    divisionTag: "Apex Royale Transport",
    published: true,
    bodyParagraphs: [
      "Heavy-load road logistics require upfront alignment between cargo characteristics, site access constraints, and available equipment. Under-specified cargo dimensions or loading conditions can invalidate equipment pairing on arrival.",
      "When initiating a heavy-load transport inquiry, commercial shippers benefit from sharing pickup and drop-off coordinates, general cargo type, approximate dimensional envelope, loading-bay or crane availability, and target dispatch windows.",
      "Confirming operational capability case-by-case—whether engaging active heavy-load trucks in Oman or coordinating freight requirements for Portugal and Spain—protects schedule reliability and site safety.",
    ],
  },
];

export const GROUP_CONTACT_FIELDS: readonly FormFieldConfig[] = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    required: true,
    placeholder: "Your full name",
    step: 1,
  },
  {
    name: "organization",
    label: "Company or Organization",
    type: "text",
    required: false,
    placeholder: "Organization name (optional)",
    step: 1,
  },
  {
    name: "email",
    label: "Business Email",
    type: "email",
    required: true,
    placeholder: "name@company.com",
    step: 1,
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    required: false,
    placeholder: "Include country code",
    step: 1,
  },
  {
    name: "inquiryArea",
    label: "Corporate Inquiry Focus",
    type: "select",
    required: true,
    options: [
      "Corporate Partnership",
      "Multi-Division Commercial Engagement",
      "Consultant Division Inquiry",
      "Courier Division Inquiry",
      "Transport Division Inquiry",
      "General Corporate Inquiry",
    ],
    step: 2,
  },
  {
    name: "message",
    label: "Inquiry Summary",
    type: "textarea",
    required: true,
    placeholder: "Share your partnership objectives or inquiry context (do not include passport or financial IDs).",
    step: 2,
  },
];

export const GROUP_FAQS: readonly FaqEntry[] = [
  {
    id: "group-structure",
    category: "Corporate",
    question: "How are the three divisions connected under Apex Royale Group?",
    answer:
      "Apex Royale Group serves as the corporate umbrella connecting three dedicated operating websites: Apex Royale Consultant, Apex Royale Courier, and Apex Royale Transport. Each division handles specialized client workflows while sharing unified standards of clarity and accountability.",
  },
  {
    id: "group-inquiry",
    category: "Partnerships",
    question: "Where should multi-division or institutional partnership inquiries be submitted?",
    answer:
      "Institutional, commercial partnership, and cross-division inquiries can be submitted directly through the Apex Royale Group Contact page or routed to the relevant division site.",
  },
];


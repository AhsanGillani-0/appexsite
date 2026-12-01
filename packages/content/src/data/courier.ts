import type {
  FaqEntry,
  FormFieldConfig,
  NavItem,
  PagePublicationConfig,
  ProcessStep,
  ServiceDetail,
} from "../types.ts";

export const COURIER_BOUNDARY_NOTICE =
  "Quotations, transit expectations, and restricted-item eligibility are confirmed directly by Apex Royale Courier specialists upon review of pickup, destination, and shipment details. No automated prices or unverified transit guarantees are issued online.";

export const COURIER_HERO = {
  eyebrow: "Apex Royale Courier — International Delivery Division",
  headline: "Connecting Deliveries Across Borders.",
  description:
    "Focused international courier coordination across the United States and Canada—offering configurable pickup requests, transparent manual quotations, and attentive consignment handling.",
  primaryCta: { label: "Request a Shipping Quote", href: "/request-quote" },
  secondaryCta: { label: "Schedule Pickup Request", href: "/pickup-request" },
  imageAlt:
    "Minimalist abstract crimson, navy, and ivory angular architectural artwork representing directional courier velocity",
} as const;

export const COURIER_NAV: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "USA Courier Services", href: "/services/usa" },
      { label: "Canada Courier Services", href: "/services/canada" },
    ],
  },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Shipping Information", href: "/shipping-information" },
  { label: "FAQs", href: "/faqs" },
  { label: "Request a Quote", href: "/request-quote" },
  { label: "Pickup Request", href: "/pickup-request" },
  { label: "Contact", href: "/contact" },
];

export const COURIER_SERVICES: readonly ServiceDetail[] = [
  {
    slug: "usa",
    path: "/services/usa",
    division: "courier",
    eyebrow: "North American Operations",
    title: "USA Courier Services",
    summary:
      "Dedicated parcel and document courier coordination for personal, commercial, and business shipments within and connected to the United States.",
    scopeNotes: [
      "Structured intake for pickup address verification, parcel dimensions, weight, and preferred dispatch schedule.",
      "Manual specialist review to confirm service applicability and custom quotation prior to collection.",
      "Direct communication channels for shipment updates—no simulated online tracking portals.",
    ],
    preparationFocus: [
      "Accurate outer packaging dimensions and approximate gross weight",
      "Clear description of shipment category prior to quotation",
      "Confirmed sender pickup availability window and receiver contact details",
    ],
    boundaryNotice: COURIER_BOUNDARY_NOTICE,
    ctaLabel: "Request USA Courier Quote",
    ctaHref: "/request-quote?corridor=USA",
    published: true,
  },
  {
    slug: "canada",
    path: "/services/canada",
    division: "courier",
    eyebrow: "North American Operations",
    title: "Canada Courier Services",
    summary:
      "Reliable international and domestic Canadian courier intake designed around clear documentation, custom quoting, and scheduled pickup.",
    scopeNotes: [
      "Tailored handling coordination for Canadian destination deliveries and cross-border dispatch planning.",
      "Configurable quotation and pickup request forms enabling specialists to confirm commercial or personal requirements.",
      "Honest scheduling guidance confirmed per shipment without fabricated transit SLAs.",
    ],
    preparationFocus: [
      "Exact pickup and Canadian destination postal/city details",
      "Cross-border commercial or personal shipment classification where applicable",
      "Protective packaging verification prior to collection",
    ],
    boundaryNotice: COURIER_BOUNDARY_NOTICE,
    ctaLabel: "Request Canada Courier Quote",
    ctaHref: "/request-quote?corridor=Canada",
    published: true,
  },
];

export const COURIER_PAGES: readonly PagePublicationConfig[] = [
  {
    path: "/",
    division: "courier",
    title: "Apex Royale Courier",
    seoTitle: "Apex Royale Courier | International Courier Services for USA & Canada",
    seoDescription:
      "International courier coordination serving the United States and Canada with configurable pickup requests, shipping quotes, and specialist support.",
    published: true,
    indexable: true,
    requiredClaims: ["brandName", "courierMarkets"],
  },
  {
    path: "/about",
    division: "courier",
    title: "About Apex Royale Courier",
    seoTitle: "About | Apex Royale Courier",
    seoDescription:
      "Learn about the USA and Canada operational focus and service commitments of Apex Royale Courier.",
    published: true,
    indexable: true,
  },
  {
    path: "/services",
    division: "courier",
    title: "Courier Services",
    seoTitle: "Courier Services | Apex Royale Courier",
    seoDescription:
      "Explore international courier coordination across the United States and Canada.",
    published: true,
    indexable: true,
  },
  ...COURIER_SERVICES.map((svc) => ({
    path: svc.path,
    division: "courier" as const,
    title: svc.title,
    seoTitle: `${svc.title} | Apex Royale Courier`,
    seoDescription: svc.summary,
    published: svc.published,
    indexable: svc.published,
  })),
  {
    path: "/how-it-works",
    division: "courier",
    title: "How It Works",
    seoTitle: "How International Courier Coordination Works | Apex Royale Courier",
    seoDescription:
      "From pickup request and dimension verification to specialist quote approval and dispatch.",
    published: true,
    indexable: true,
  },
  {
    path: "/shipping-information",
    division: "courier",
    title: "Shipping Information",
    seoTitle: "Shipping Information & Preparation Guidelines | Apex Royale Courier",
    seoDescription:
      "Shipment preparation guidance and policy verification procedure for USA and Canada courier inquiries.",
    published: true,
    indexable: true,
  },
  {
    path: "/faqs",
    division: "courier",
    title: "Frequently Asked Questions",
    seoTitle: "Courier FAQs | Apex Royale Courier",
    seoDescription:
      "Answers regarding USA and Canada courier coverage, quote requests, pickup scheduling, and shipping policies.",
    published: true,
    indexable: true,
  },
  {
    path: "/request-quote",
    division: "courier",
    title: "Request a Shipping Quote",
    seoTitle: "Request a Shipping Quote | Apex Royale Courier",
    seoDescription:
      "Submit shipment origin, destination, approximate weight, and dimensions for a tailored courier quotation.",
    published: true,
    indexable: true,
  },
  {
    path: "/pickup-request",
    division: "courier",
    title: "Pickup Request",
    seoTitle: "Schedule a Courier Pickup Request | Apex Royale Courier",
    seoDescription:
      "Request parcel or document collection across USA and Canada operational corridors.",
    published: true,
    indexable: true,
  },
  {
    path: "/contact",
    division: "courier",
    title: "Contact Apex Royale Courier",
    seoTitle: "Contact | Apex Royale Courier",
    seoDescription: "Connect with Apex Royale Courier customer handling and dispatch specialists.",
    published: true,
    indexable: true,
  },
  {
    path: "/privacy-policy",
    division: "courier",
    title: "Privacy Policy (Draft)",
    seoTitle: "Privacy Policy (Draft) | Apex Royale Courier",
    seoDescription: "Draft privacy notice pending legal counsel review.",
    published: true,
    indexable: false,
  },
  {
    path: "/terms",
    division: "courier",
    title: "Terms & Conditions (Draft)",
    seoTitle: "Terms & Conditions (Draft) | Apex Royale Courier",
    seoDescription: "Draft courier terms pending legal counsel review.",
    published: true,
    indexable: false,
  },
];

export const COURIER_HOW_IT_WORKS: readonly ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Submit Shipment or Pickup Parameters",
    description:
      "Provide pickup city/region, destination, shipment category, approximate weight, dimensions, and preferred schedule.",
  },
  {
    stepNumber: "02",
    title: "Specialist Review & Tailored Quotation",
    description:
      "Our courier desk evaluates packaging, item eligibility, and route options to confirm an honest quotation and collection plan.",
  },
  {
    stepNumber: "03",
    title: "Scheduled Collection & Dispatch",
    description:
      "Once confirmed by you, pickup is scheduled within the agreed window and handled through verified dispatch coordination.",
  },
];

export const COURIER_FAQS: readonly FaqEntry[] = [
  {
    id: "markets",
    category: "Coverage",
    question: "Which markets does Apex Royale Courier currently serve?",
    answer:
      "Apex Royale Courier's stated operational markets are the United States (USA) and Canada. Cross-corridor or specialized inquiries are reviewed individually upon request.",
  },
  {
    id: "pricing",
    category: "Quotes",
    question: "Why are fixed shipping prices not displayed automatically online?",
    answer:
      "Courier pricing depends on confirmed origin, destination, package weight, volumetric dimensions, and item classification. Rather than quoting inaccurate automated estimates, we prepare verified quotes directly from your shipment details.",
  },
  {
    id: "tracking",
    category: "Tracking",
    question: "Does the website provide live automated tracking numbers?",
    answer:
      "No. We do not display simulated or placeholder tracking portals. Shipment status communications are coordinated directly through our customer support desk once a consignment is active.",
  },
  {
    id: "restricted",
    category: "Policies",
    question: "How do I verify if an item is eligible for shipment?",
    answer:
      "Formal restricted-item policies are currently finalized per client-approved carrier rules. Describe your shipment contents in the quote or pickup form so a specialist can verify eligibility prior to collection.",
  },
];

export const COURIER_FORM_FIELDS: readonly FormFieldConfig[] = [
  {
    name: "pickupLocation",
    label: "Pickup Location (City, State/Province, Country)",
    type: "text",
    required: true,
    placeholder: "e.g., Chicago, IL, USA",
    step: 1,
  },
  {
    name: "destination",
    label: "Destination (City, State/Province, Country)",
    type: "text",
    required: true,
    placeholder: "e.g., Toronto, ON, Canada",
    step: 1,
  },
  {
    name: "shipmentCategory",
    label: "Shipment Category",
    type: "select",
    required: true,
    options: [
      "Commercial Documents",
      "Standard Parcel / Box",
      "Multi-Piece Consignment",
      "Fragile / Special Handling Inquiry",
      "Recurring Business Courier",
    ],
    step: 1,
  },
  {
    name: "approximateWeight",
    label: "Approximate Weight",
    type: "text",
    required: false,
    placeholder: "e.g., 12 kg or 26 lbs (optional)",
    step: 1,
  },
  {
    name: "dimensions",
    label: "Approximate Dimensions (L x W x H)",
    type: "text",
    required: false,
    placeholder: "e.g., 40 x 30 x 25 cm (optional)",
    step: 1,
  },
  {
    name: "preferredSchedule",
    label: "Preferred Pickup / Delivery Window",
    type: "text",
    required: false,
    placeholder: "Preferred date or weekday window",
    step: 2,
  },
  {
    name: "fullName",
    label: "Contact Full Name",
    type: "text",
    required: true,
    placeholder: "Your full name",
    step: 2,
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    required: true,
    placeholder: "name@company.com",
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
    label: "Additional Shipment Notes",
    type: "textarea",
    required: false,
    placeholder: "Packaging details, access notes, or questions (no payment card numbers).",
    step: 2,
  },
];

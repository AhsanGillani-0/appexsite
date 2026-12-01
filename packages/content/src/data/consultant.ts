import type {
  FaqEntry,
  FormFieldConfig,
  NavItem,
  PagePublicationConfig,
  ProcessStep,
  ServiceDetail,
} from "../types.ts";

export const CONSULTANT_LEGAL_BOUNDARY =
  "Apex Royale Consultant provides private visa consultation, document organization, and application-preparation guidance. We are not a government agency, embassy, or law firm, and we never guarantee visa approvals, employment outcomes, immigration decisions, or official appointment availability.";

export const CONSULTANT_HERO = {
  eyebrow: "Apex Royale Consultant — International Mobility Division",
  headline: "Professional Guidance for Your Global Journey.",
  description:
    "Structured work permit preparation and visit visa consultation across the USA, Pakistan, UAE, Azerbaijan, and European markets—built on documentation clarity, privacy discipline, and honest regulatory boundaries.",
  primaryCta: { label: "Request a Consultation", href: "/request-consultation" },
  secondaryCta: { label: "Explore Consultancy Services", href: "/services" },
  imageAlt:
    "Minimalist abstract emerald, navy, ivory, and brass meridian geometry representing structured international guidance",
} as const;

export const CONSULTANT_NAV: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Work Permit Assistance", href: "/services/work-permits" },
      { label: "USA Visit Visa", href: "/services/visit-visas/usa" },
      { label: "Canada Visit Visa", href: "/services/visit-visas/canada" },
      { label: "Canada Super Visa", href: "/services/visit-visas/canada-super-visa" },
      { label: "Visa Appointment Assistance", href: "/services/visa-appointments" },
    ],
  },
  { label: "Process", href: "/process" },
  { label: "FAQs", href: "/faqs" },
  { label: "Request Consultation", href: "/request-consultation" },
  { label: "Contact", href: "/contact" },
];

export const CONSULTANT_SERVICES: readonly ServiceDetail[] = [
  {
    slug: "greece",
    path: "/services/work-permits/greece",
    division: "consultant",
    eyebrow: "European Work Permit Guidance",
    title: "Greece Work Permit Assistance",
    summary:
      "Structured documentation preparation and readiness guidance for candidates pursuing employer-linked employment authorization in Greece.",
    scopeNotes: [
      "Orientation on standard employer-sponsored documentation sequences and supporting personal records.",
      "Review of document completeness, apostille/legalization readiness, and certified translation planning.",
      "Applicant preparation for consular submission expectations across key service markets.",
    ],
    preparationFocus: [
      "Identity and civil-status record consistency checks",
      "Employment contract and sponsor letter file organization",
      "Qualification and experience dossier structuring",
    ],
    boundaryNotice: CONSULTANT_LEGAL_BOUNDARY,
    ctaLabel: "Request Greece Consultation",
    ctaHref: "/request-consultation?service=Greece+Work+Permit",
    published: true,
  },
  {
    slug: "poland",
    path: "/services/work-permits/poland",
    division: "consultant",
    eyebrow: "European Work Permit Guidance",
    title: "Poland Work Permit Assistance",
    summary:
      "Organized consultation support for applicants navigating Voivodeship work-permit documentation and subsequent national visa filing packets.",
    scopeNotes: [
      "Clarity on how Polish employer-initiated permit approvals interface with applicant visa submissions.",
      "Verification of consistent biographical and employment history across application forms.",
      "Checklist guidance covering accommodation proof, travel medical coverage requirements, and submission order.",
    ],
    preparationFocus: [
      "Employer permit alignment and personal dossier matching",
      "National visa form accuracy and supporting evidence review",
      "Pre-submission readiness review prior to consular booking",
    ],
    boundaryNotice: CONSULTANT_LEGAL_BOUNDARY,
    ctaLabel: "Request Poland Consultation",
    ctaHref: "/request-consultation?service=Poland+Work+Permit",
    published: true,
  },
  {
    slug: "portugal",
    path: "/services/work-permits/portugal",
    division: "consultant",
    eyebrow: "European Work Permit Guidance",
    title: "Portugal Work Permit Assistance",
    summary:
      "Consultation and file-preparation guidance for applicants preparing work-related residency visa dossiers for Portugal.",
    scopeNotes: [
      "Structured guidance on assembling employment contracts, NIF/registration prerequisites where applicable, and background records.",
      "Document sequencing review to prevent missing translations or expired civil certificates.",
      "Clear briefing on separating consulate filing stages from in-country residency steps.",
    ],
    preparationFocus: [
      "Employment agreement and sponsor verification checklist",
      "Criminal record, legalization, and translation timeline planning",
      "Submission file indexing for consular appointments",
    ],
    boundaryNotice: CONSULTANT_LEGAL_BOUNDARY,
    ctaLabel: "Request Portugal Consultation",
    ctaHref: "/request-consultation?service=Portugal+Work+Permit",
    published: true,
  },
  {
    slug: "spain",
    path: "/services/work-permits/spain",
    division: "consultant",
    eyebrow: "European Work Permit Guidance",
    title: "Spain Work Permit Assistance",
    summary:
      "Focused advisory support for assembling accurate, translated, and properly authenticated supporting packets for Spanish work authorization pathways.",
    scopeNotes: [
      "Guidance on coordinating employer authorization documents with applicant consular dossier requirements.",
      "Review of sworn translation and Hague Apostille readiness across originating jurisdictions.",
      "Structured consultation to clarify procedural milestones without implying guaranteed outcomes.",
    ],
    preparationFocus: [
      "Consular jurisdiction checklist preparation",
      "Sworn translation and apostille coordination planning",
      "Medical and police clearance document validity checks",
    ],
    boundaryNotice: CONSULTANT_LEGAL_BOUNDARY,
    ctaLabel: "Request Spain Consultation",
    ctaHref: "/request-consultation?service=Spain+Work+Permit",
    published: true,
  },
  {
    slug: "finland",
    path: "/services/work-permits/finland",
    division: "consultant",
    eyebrow: "Nordic Work Permit Guidance",
    title: "Finland Work Permit Assistance",
    summary:
      "Methodical guidance for preparing residence permit for an employed person applications, clarifying digital submission steps and biometric follow-up.",
    scopeNotes: [
      "Guidance on preparing clear employment terms, educational credentials, and personal background entries.",
      "Assistance organizing electronic submission readiness alongside embassy/service-center identity verification stages.",
      "Emphasis on factual accuracy and transparent documentation without speculative promises.",
    ],
    preparationFocus: [
      "Employment terms & credential attachment formatting",
      "Digital intake form consistency verification",
      "Biometric appointment documentation checklist",
    ],
    boundaryNotice: CONSULTANT_LEGAL_BOUNDARY,
    ctaLabel: "Request Finland Consultation",
    ctaHref: "/request-consultation?service=Finland+Work+Permit",
    published: true,
  },
  {
    slug: "denmark",
    path: "/services/work-permits/denmark",
    division: "consultant",
    eyebrow: "Nordic Work Permit Guidance",
    title: "Denmark Work Permit Assistance",
    summary:
      "Structured documentation preparation for applicants assembling employment-based residence and work dossiers for Denmark.",
    scopeNotes: [
      "Guidance on organizing signed employment contracts, salary-and-terms consistency, and qualification proofs.",
      "Preparation of supporting identity, travel history, and biometric submission documentation.",
      "Clear orientation on official review separation from private consultancy preparation.",
    ],
    preparationFocus: [
      "Offer letter & employment terms documentation check",
      "Academic/vocational verification dossier assembly",
      "Biometrics stage checklist & document indexing",
    ],
    boundaryNotice: CONSULTANT_LEGAL_BOUNDARY,
    ctaLabel: "Request Denmark Consultation",
    ctaHref: "/request-consultation?service=Denmark+Work+Permit",
    published: true,
  },
  {
    slug: "usa-visit-visa",
    path: "/services/visit-visas/usa",
    division: "consultant",
    eyebrow: "Visit & Travel Assistance",
    title: "USA Visit Visa Assistance",
    summary:
      "Professional consultation to help travelers prepare accurate non-immigrant visitor visa application profiles and organized supporting records.",
    scopeNotes: [
      "Structured review of travel purpose clarity, employment or business ties, and itinerary documentation.",
      "Accuracy check across application questionnaire entries to avoid clerical contradictions.",
      "Calm, practical orientation on what consular officers typically verify during interviews—with zero approval guarantees.",
    ],
    preparationFocus: [
      "Background, employment, and travel history consistency review",
      "Purpose-of-visit and supporting documentation organization",
      "Interview readiness orientation (factual & calm communication)",
    ],
    boundaryNotice: CONSULTANT_LEGAL_BOUNDARY,
    ctaLabel: "Request USA Visa Consultation",
    ctaHref: "/request-consultation?service=USA+Visit+Visa",
    published: true,
  },
  {
    slug: "canada-visit-visa",
    path: "/services/visit-visas/canada",
    division: "consultant",
    eyebrow: "Visit & Travel Assistance",
    title: "Canada Visit Visa Assistance",
    summary:
      "Thorough documentation planning and narrative clarity for Temporary Resident Visa (visitor) applicants preparing trips to Canada.",
    scopeNotes: [
      "Guidance on organizing home-country ties, financial sufficiency records, and clear purpose-of-travel explanations.",
      "Review of invitation letters, travel itineraries, and supporting relationship documents where visiting family or hosts.",
      "Honest consultation identifying weak documentation gaps before submission.",
    ],
    preparationFocus: [
      "Home-tie and financial documentation alignment",
      "Letter of explanation & itinerary structure review",
      "Invitation & host document completeness check",
    ],
    boundaryNotice: CONSULTANT_LEGAL_BOUNDARY,
    ctaLabel: "Request Canada Visa Consultation",
    ctaHref: "/request-consultation?service=Canada+Visit+Visa",
    published: true,
  },
  {
    slug: "canada-super-visa",
    path: "/services/visit-visas/canada-super-visa",
    division: "consultant",
    eyebrow: "Family Visit Guidance",
    title: "Canada Super Visa Assistance",
    summary:
      "Dedicated documentation preparation for parents and grandparents seeking extended family visits to Canada under Super Visa requirements.",
    scopeNotes: [
      "Detailed checklist review covering host invitation letters, proof of relationship, and medical insurance readiness.",
      "Orientation on organizing host income documentation and applicant medical-exam sequence readiness.",
      "Strict compliance framing clarifying that eligibility assessments rest solely with Canadian authorities.",
    ],
    preparationFocus: [
      "Parent/grandparent relationship & civil document verification",
      "Host financial & invitation packet organization",
      "Qualifying medical insurance & upfront exam checklist planning",
    ],
    boundaryNotice: CONSULTANT_LEGAL_BOUNDARY,
    ctaLabel: "Request Super Visa Consultation",
    ctaHref: "/request-consultation?service=Canada+Super+Visa",
    published: true,
  },
  {
    slug: "visa-appointment-assistance",
    path: "/services/visa-appointments",
    division: "consultant",
    eyebrow: "Scheduling & Filing Support",
    title: "Visa Appointment Assistance",
    summary:
      "Administrative guidance helping applicants organize prerequisite reference numbers, application confirmations, and readiness checklists for visa center scheduling.",
    scopeNotes: [
      "Preparation of required confirmation IDs, fee receipts, and supporting dossier pages ahead of official booking portals.",
      "Structured coordination for applicants managing schedules across USA, Pakistan, UAE, Azerbaijan, and Europe.",
      "Explicit disclosure: appointment slot inventory is released strictly by embassies and authorized visa application centers—we do not claim priority access or guaranteed slot dates.",
    ],
    preparationFocus: [
      "Prerequisite form & reference validation before portal intake",
      "Applicant availability & travel-window alignment",
      "Appointment-day physical dossier preparation",
    ],
    boundaryNotice: CONSULTANT_LEGAL_BOUNDARY,
    ctaLabel: "Request Appointment Guidance",
    ctaHref: "/request-consultation?service=Visa+Appointment+Assistance",
    published: true,
  },
];

export const CONSULTANT_PAGES: readonly PagePublicationConfig[] = [
  {
    path: "/",
    division: "consultant",
    title: "Apex Royale Consultant",
    seoTitle: "Apex Royale Consultant | International Work Permit & Visit Visa Guidance",
    seoDescription:
      "Private visa consultancy and documentation guidance across USA, Pakistan, UAE, Azerbaijan, and European markets for work permits and visit visas.",
    published: true,
    indexable: true,
    requiredClaims: ["brandName", "consultantMarkets"],
  },
  {
    path: "/about",
    division: "consultant",
    title: "About Apex Royale Consultant",
    seoTitle: "About | Apex Royale Consultant",
    seoDescription:
      "Our advisory standards, documentation discipline, and transparent boundaries as a division of Apex Royale Group.",
    published: true,
    indexable: true,
  },
  {
    path: "/services",
    division: "consultant",
    title: "Consultancy Services",
    seoTitle: "Visa & Work Permit Consultancy Services | Apex Royale Consultant",
    seoDescription:
      "Explore European work permit documentation support and North American visit visa guidance.",
    published: true,
    indexable: true,
  },
  {
    path: "/services/work-permits",
    division: "consultant",
    title: "Work Permit Assistance",
    seoTitle: "European Work Permit Assistance | Greece, Poland, Portugal, Spain, Finland, Denmark",
    seoDescription:
      "Work permit documentation preparation and consultation across Greece, Poland, Portugal, Spain, Finland, and Denmark.",
    published: true,
    indexable: true,
  },
  ...CONSULTANT_SERVICES.map((svc) => ({
    path: svc.path,
    division: "consultant" as const,
    title: svc.title,
    seoTitle: `${svc.title} | Apex Royale Consultant`,
    seoDescription: svc.summary,
    published: svc.published,
    indexable: svc.published,
  })),
  {
    path: "/process",
    division: "consultant",
    title: "Our Consultation Process",
    seoTitle: "Our Consultation Process | Apex Royale Consultant",
    seoDescription:
      "Step-by-step documentation review, preparation, and submission readiness process.",
    published: true,
    indexable: true,
  },
  {
    path: "/faqs",
    division: "consultant",
    title: "Frequently Asked Questions",
    seoTitle: "Consultancy FAQs | Apex Royale Consultant",
    seoDescription:
      "Answers on service scope, non-guarantee policy, data privacy, and consultation booking.",
    published: true,
    indexable: true,
  },
  {
    path: "/request-consultation",
    division: "consultant",
    title: "Request Consultation",
    seoTitle: "Request a Consultation | Apex Royale Consultant",
    seoDescription:
      "Book a structured visa or work-permit documentation consultation without submitting sensitive identity documents.",
    published: true,
    indexable: true,
  },
  {
    path: "/contact",
    division: "consultant",
    title: "Contact Apex Royale Consultant",
    seoTitle: "Contact | Apex Royale Consultant",
    seoDescription:
      "Reach Apex Royale Consultant serving clients across USA, Pakistan, UAE, Azerbaijan, and European markets.",
    published: true,
    indexable: true,
  },
  {
    path: "/privacy-policy",
    division: "consultant",
    title: "Privacy Policy (Draft)",
    seoTitle: "Privacy Policy (Draft) | Apex Royale Consultant",
    seoDescription: "Draft privacy notice pending legal review.",
    published: true,
    indexable: false,
  },
  {
    path: "/terms",
    division: "consultant",
    title: "Terms & Conditions (Draft)",
    seoTitle: "Terms & Conditions (Draft) | Apex Royale Consultant",
    seoDescription: "Draft terms of consultation engagement pending legal review.",
    published: true,
    indexable: false,
  },
];

export const CONSULTANT_PROCESS: readonly ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Initial Inquiry & Profile Orientation",
    description:
      "Submit your service interest and destination country through our inquiry form without uploading passports or identity numbers.",
  },
  {
    stepNumber: "02",
    title: "Document Readiness Assessment",
    description:
      "A consultant reviews your intended pathway—work permit or visit visa—to outline relevant checklist categories, translation needs, and compliance requirements.",
  },
  {
    stepNumber: "03",
    title: "Structured File Organization",
    description:
      "We help verify clarity and chronological consistency across your forms, employer or host records, and supporting evidence.",
  },
  {
    stepNumber: "04",
    title: "Submission & Appointment Readiness",
    description:
      "You proceed to official government portals or authorized visa application centers prepared, while final adjudication remains strictly with the issuing authority.",
  },
];

export const CONSULTANT_FAQS: readonly FaqEntry[] = [
  {
    id: "guarantee",
    category: "Compliance",
    question: "Does Apex Royale Consultant guarantee visa or work permit approval?",
    answer:
      "No. Under no circumstances can any private consultancy guarantee visa issuance, work permits, job placement, or appointment slot availability. Official decisions are made exclusively by government immigration authorities and embassies.",
  },
  {
    id: "documents-form",
    category: "Privacy",
    question: "Should I send passport scans or national ID copies through the website form?",
    answer:
      "No. Our web consultation form intentionally excludes passport uploads, national ID numbers, and payment details to protect applicant privacy. Only general inquiry context and contact details should be entered online.",
  },
  {
    id: "markets",
    category: "Markets",
    question: "Which markets and destination services do you focus on?",
    answer:
      "We serve clients across the USA, Pakistan, UAE, Azerbaijan, and European markets, providing work permit assistance for Greece, Poland, Portugal, Spain, Finland, and Denmark, alongside USA Visit Visa, Canada Visit Visa, Canada Super Visa, and Visa Appointment guidance.",
  },
  {
    id: "government",
    category: "Scope",
    question: "Are you affiliated with any embassy or government agency?",
    answer:
      "No. Apex Royale Consultant is an independent private consultancy division of Apex Royale Group and is not affiliated with any government ministry, consulate, or official visa application center.",
  },
];

export const CONSULTANT_FORM_FIELDS: readonly FormFieldConfig[] = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    required: true,
    placeholder: "Applicant full name",
    step: 1,
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    required: true,
    placeholder: "you@example.com",
    step: 1,
  },
  {
    name: "phone",
    label: "Phone / WhatsApp Number",
    type: "tel",
    required: true,
    placeholder: "Include country code",
    step: 1,
  },
  {
    name: "applicantLocation",
    label: "Current Country / Market",
    type: "select",
    required: true,
    options: ["USA", "Pakistan", "UAE", "Azerbaijan", "European Market", "Other"],
    step: 1,
  },
  {
    name: "serviceInterest",
    label: "Service Interest",
    type: "select",
    required: true,
    options: [
      "Work Permit Assistance",
      "USA Visit Visa",
      "Canada Visit Visa",
      "Canada Super Visa",
      "Visa Appointment Assistance",
      "General Consultation",
    ],
    step: 2,
  },
  {
    name: "destinationCountry",
    label: "Destination Country",
    type: "select",
    required: true,
    options: [
      "Greece",
      "Poland",
      "Portugal",
      "Spain",
      "Finland",
      "Denmark",
      "United States",
      "Canada",
      "Undecided / Advisory Needed",
    ],
    step: 2,
  },
  {
    name: "message",
    label: "Consultation Objectives & Questions",
    type: "textarea",
    required: true,
    placeholder:
      "Briefly describe your inquiry. Security reminder: Do NOT include passport numbers, national IDs, or sensitive financial details.",
    helperText: "Privacy safeguard: Never submit passport scans or ID numbers here.",
    step: 2,
  },
];

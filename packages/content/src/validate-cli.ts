import {
  CONSULTANT_FAQS,
  CONSULTANT_FORM_FIELDS,
  CONSULTANT_HERO,
  CONSULTANT_PAGES,
  CONSULTANT_PROCESS,
  CONSULTANT_SERVICES,
  COURIER_FAQS,
  COURIER_FORM_FIELDS,
  COURIER_HERO,
  COURIER_HOW_IT_WORKS,
  COURIER_PAGES,
  COURIER_SERVICES,
  GROUP_APPROACH_STEPS,
  GROUP_CAPABILITIES,
  GROUP_CONTACT_FIELDS,
  GROUP_DIVISIONS,
  GROUP_FAQS,
  GROUP_HERO,
  GROUP_INSIGHTS,
  GROUP_PAGES,
  GROUP_PRESENCE_REGIONS,
  GROUP_TRUST_PRINCIPLES,
  TRANSPORT_FAQS,
  TRANSPORT_FORM_FIELDS,
  TRANSPORT_HERO,
  TRANSPORT_PAGES,
  TRANSPORT_PROCESS,
  TRANSPORT_SERVICES,
  getClaimMap,
  validatePublicationRegistry,
} from "./index.ts";

const allPages = [...GROUP_PAGES, ...CONSULTANT_PAGES, ...COURIER_PAGES, ...TRANSPORT_PAGES];
const publishedPayloads = [
  { division: "group" as const, target: "group-hero", payload: GROUP_HERO },
  { division: "group" as const, target: "group-divisions", payload: GROUP_DIVISIONS },
  { division: "group" as const, target: "group-capabilities", payload: GROUP_CAPABILITIES },
  { division: "group" as const, target: "group-presence", payload: GROUP_PRESENCE_REGIONS },
  { division: "group" as const, target: "group-approach", payload: GROUP_APPROACH_STEPS },
  { division: "group" as const, target: "group-trust", payload: GROUP_TRUST_PRINCIPLES },
  {
    division: "group" as const,
    target: "group-insights",
    payload: GROUP_INSIGHTS.filter((a) => a.published),
  },
  { division: "group" as const, target: "group-contact-fields", payload: GROUP_CONTACT_FIELDS },
  { division: "group" as const, target: "group-faqs", payload: GROUP_FAQS },

  { division: "consultant" as const, target: "consultant-hero", payload: CONSULTANT_HERO },
  {
    division: "consultant" as const,
    target: "consultant-services",
    payload: CONSULTANT_SERVICES.filter((s) => s.published),
  },
  { division: "consultant" as const, target: "consultant-process", payload: CONSULTANT_PROCESS },
  { division: "consultant" as const, target: "consultant-faqs", payload: CONSULTANT_FAQS },
  {
    division: "consultant" as const,
    target: "consultant-form-fields",
    payload: CONSULTANT_FORM_FIELDS,
  },

  { division: "courier" as const, target: "courier-hero", payload: COURIER_HERO },
  {
    division: "courier" as const,
    target: "courier-services",
    payload: COURIER_SERVICES.filter((s) => s.published),
  },
  { division: "courier" as const, target: "courier-process", payload: COURIER_HOW_IT_WORKS },
  { division: "courier" as const, target: "courier-faqs", payload: COURIER_FAQS },
  { division: "courier" as const, target: "courier-form-fields", payload: COURIER_FORM_FIELDS },

  { division: "transport" as const, target: "transport-hero", payload: TRANSPORT_HERO },
  {
    division: "transport" as const,
    target: "transport-services",
    payload: TRANSPORT_SERVICES.filter((s) => s.published),
  },
  { division: "transport" as const, target: "transport-process", payload: TRANSPORT_PROCESS },
  { division: "transport" as const, target: "transport-faqs", payload: TRANSPORT_FAQS },
  {
    division: "transport" as const,
    target: "transport-form-fields",
    payload: TRANSPORT_FORM_FIELDS,
  },
];

const failures = validatePublicationRegistry(allPages, getClaimMap(), publishedPayloads);

if (failures.length > 0) {
  console.error("CONTENT VALIDATION FAILED:");
  for (const failure of failures) {
    console.error(` - [${failure.division}] ${failure.target}: ${failure.reason}`);
  }
  process.exit(1);
}

const publishedCount = allPages.filter((p) => p.published).length;
const gatedCount = allPages.filter((p) => !p.published).length;
console.log(
  `validate-content passed: ${publishedCount} published routes verified clean (${gatedCount} verification-gated routes safely omitted).`
);

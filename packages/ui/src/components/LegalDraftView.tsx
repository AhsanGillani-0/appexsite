import { Container } from "./Container.tsx";
import { TrustCallout } from "./TrustCallout.tsx";

interface LegalDraftViewProps {
  readonly divisionName: string;
  readonly documentType: "privacy" | "terms";
}

export function LegalDraftView({ divisionName, documentType }: LegalDraftViewProps) {
  const isPrivacy = documentType === "privacy";

  return (
    <section className="bg-[#FFFFFF] py-14 md:py-20">
      <Container className="max-w-4xl space-y-8">
        <TrustCallout
          title="Draft Legal Notice — Pending Formal Counsel Review"
          body={`This ${isPrivacy ? "Privacy Policy" : "Terms & Conditions"} document for ${divisionName} is a structural draft prepared prior to legal counsel review and formal corporate registration confirmation.`}
        />

        <div className="space-y-6 rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-7 text-[0.98rem] leading-relaxed text-[#1A2233] sm:p-9">
          {isPrivacy ? (
            <>
              <div>
                <h2 className="text-xl font-semibold text-[#0B1426]">1. Scope of Data Collected</h2>
                <p className="mt-2 text-[#4A5468]">
                  Inquiry forms across {divisionName} are intentionally structured to collect business contact details and service inquiry context only. Visitors are explicitly instructed not to upload or submit passport copies, national identity numbers, or payment credentials through standard contact forms.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[#0B1426]">2. Analytics & Consent</h2>
                <p className="mt-2 text-[#4A5468]">
                  Optional site performance and conversion measurement executes only after visitor consent and excludes personal form inputs.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[#0B1426]">3. Data Controller Details</h2>
                <p className="mt-2 text-[#4A5468]">
                  Registered corporate entity name, statutory registration identifiers, and data protection contact details will be published upon final legal verification.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="text-xl font-semibold text-[#0B1426]">1. Informational Scope</h2>
                <p className="mt-2 text-[#4A5468]">
                  Content presented on {divisionName} provides informational orientation regarding available services and inquiry channels. Submitting an online inquiry does not establish a binding service contract, shipping commitment, transport booking, or guaranteed visa outcome.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[#0B1426]">2. Quotations & Formal Engagement</h2>
                <p className="mt-2 text-[#4A5468]">
                  Any service scope, quotation, schedule, or commercial agreement becomes effective only upon written confirmation issued separately by authorized division specialists.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[#0B1426]">3. Legal Jurisdiction</h2>
                <p className="mt-2 text-[#4A5468]">
                  Governing corporate registration details and applicable legal jurisdiction clauses will be inserted following corporate counsel sign-off.
                </p>
              </div>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}


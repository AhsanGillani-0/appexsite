import type { VerifiableClaim } from "../types.ts";
import { placeholderClaim, verifiedClaim } from "../verification.ts";

/**
 * Centralized verification ledger for all factual company claims across the ecosystem.
 * Any claim with verified: false MUST remain unpublished in production builds.
 */
export const CLAIM_LEDGER = {
  brandName: verifiedClaim(
    "brandName",
    "Corporate Brand Name",
    "Apex Royale Group",
    "client-brief"
  ),
  registeredEntityName: placeholderClaim(
    "registeredEntityName",
    "Registered Legal Company Name",
    "Registered Company Name",
    "Required before listing legal registration or Corporate Profile"
  ),
  registrationNumber: placeholderClaim(
    "registrationNumber",
    "Corporate Registration / License Number",
    "Company Registration Number"
  ),
  headquartersAddress: placeholderClaim(
    "headquartersAddress",
    "Verified Physical Office Address",
    "Verified Physical Office Address",
    "Required before emitting LocalBusiness JSON-LD"
  ),
  corporatePhone: placeholderClaim(
    "corporatePhone",
    "Verified Corporate Telephone",
    "Official Telephone Number"
  ),
  corporateEmail: placeholderClaim(
    "corporateEmail",
    "Verified Corporate Contact Email",
    "Official Corporate Email"
  ),
  leadershipTeam: placeholderClaim(
    "leadershipTeam",
    "Executive Leadership Profiles",
    "Leadership Names, Titles & Bios"
  ),
  consultantMarkets: verifiedClaim(
    "consultantMarkets",
    "Consultant Target Markets",
    ["USA", "Pakistan", "UAE", "Azerbaijan", "European Markets"] as const,
    "client-brief"
  ),
  courierMarkets: verifiedClaim(
    "courierMarkets",
    "Courier Operational Markets",
    ["USA", "Canada"] as const,
    "client-brief"
  ),
  courierRestrictedPolicy: placeholderClaim(
    "courierRestrictedPolicy",
    "Client-Approved Restricted Items Policy",
    "Approved Courier Restricted-Items & Packaging Policy"
  ),
  transportMarkets: verifiedClaim(
    "transportMarkets",
    "Transport Markets Mentioned",
    ["Portugal", "Spain", "Oman"] as const,
    "client-brief"
  ),
  omanTrucksFact: verifiedClaim(
    "omanTrucksFact",
    "Oman Active Fleet Statement",
    "Three heavy-load trucks are currently operating in Oman.",
    "client-brief"
  ),
  transportFleetSpecs: placeholderClaim(
    "transportFleetSpecs",
    "Detailed Fleet Specifications & Tonnage",
    "Verified Vehicle Models, Axle/Tonnage Capacities & Safety Certifications"
  ),
} as const satisfies Record<string, VerifiableClaim<unknown>>;

export function getClaimMap(): ReadonlyMap<string, VerifiableClaim<unknown>> {
  return new Map(Object.entries(CLAIM_LEDGER));
}

export function getAllClaims(): readonly VerifiableClaim<unknown>[] {
  return Object.values(CLAIM_LEDGER);
}


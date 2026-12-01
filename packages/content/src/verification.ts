import type { DivisionId, PagePublicationConfig, VerifiableClaim } from "./types.ts";

export const PLACEHOLDER_PREFIX = "[CLIENT TO CONFIRM:";

export function verifiedClaim<T>(
  id: string,
  label: string,
  value: T,
  source: "client-brief" | "client-confirmed-doc" = "client-brief",
  note?: string
): VerifiableClaim<T> {
  return note === undefined
    ? { id, label, value, verified: true, source }
    : { id, label, value, verified: true, source, note };
}

export function placeholderClaim(
  id: string,
  label: string,
  fieldName: string,
  note?: string
): VerifiableClaim<string> {
  const value = `${PLACEHOLDER_PREFIX} ${fieldName}]`;
  return note === undefined
    ? { id, label, value, verified: false, source: "placeholder" }
    : { id, label, value, verified: false, source: "placeholder", note };
}

export function containsUnresolvedPlaceholder(input: unknown): string | null {
  if (typeof input === "string") {
    return input.includes(PLACEHOLDER_PREFIX) ? input : null;
  }
  if (Array.isArray(input)) {
    for (const item of input) {
      const hit = containsUnresolvedPlaceholder(item);
      if (hit) return hit;
    }
    return null;
  }
  if (input && typeof input === "object") {
    for (const value of Object.values(input)) {
      const hit = containsUnresolvedPlaceholder(value);
      if (hit) return hit;
    }
  }
  return null;
}

export interface ValidationFailure {
  readonly division: DivisionId | "shared";
  readonly target: string;
  readonly reason: string;
}

export function validatePublicationRegistry(
  pages: readonly PagePublicationConfig[],
  claimsById: ReadonlyMap<string, VerifiableClaim<unknown>>,
  publishedPayloads: ReadonlyArray<{ division: DivisionId; target: string; payload: unknown }>
): ValidationFailure[] {
  const failures: ValidationFailure[] = [];

  for (const page of pages) {
    if (!page.published) continue;
    for (const claimId of page.requiredClaims ?? []) {
      const claim = claimsById.get(claimId);
      if (!claim) {
        failures.push({
          division: page.division,
          target: page.path,
          reason: `References missing claim ID "${claimId}".`,
        });
      } else if (!claim.verified) {
        failures.push({
          division: page.division,
          target: page.path,
          reason: `Published route depends on unverified claim "${claimId}" (${claim.label}).`,
        });
      }
    }
    const metaHit = containsUnresolvedPlaceholder([page.title, page.seoTitle, page.seoDescription]);
    if (metaHit) {
      failures.push({
        division: page.division,
        target: page.path,
        reason: `Published route metadata contains unresolved placeholder: "${metaHit}".`,
      });
    }
  }

  for (const entry of publishedPayloads) {
    const hit = containsUnresolvedPlaceholder(entry.payload);
    if (hit) {
      failures.push({
        division: entry.division,
        target: entry.target,
        reason: `Published content payload contains unresolved placeholder: "${hit}".`,
      });
    }
  }

  return failures;
}

